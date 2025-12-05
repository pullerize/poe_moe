'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useBuildPlannerStore } from '@/lib/stores/build-planner-store';
import { Button } from '@/components/ui/Button';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Loader2,
  Home,
} from 'lucide-react';
import * as PIXI from 'pixi.js';

// Types matching tree.json structure
interface TreeNode {
  skill: number;
  name?: string;
  icon?: string;
  stats?: string[];
  group?: number;
  orbit?: number;
  orbitIndex?: number;
  connections?: { orbit: number; id: number }[];
  isNotable?: boolean;
  isKeystone?: boolean;
  isMastery?: boolean;
  isJewelSocket?: boolean;
  isAscendancyStart?: boolean;
  ascendancyName?: string;
  classStartIndex?: number;
  classesStart?: string[];
  isOnlyImage?: boolean;
}

interface TreeGroup {
  x: number;
  y: number;
  orbits: number[];
  nodes: number[];
  background?: { image: string; isHalfImage?: boolean };
}

interface TreeConstants {
  orbitRadii: number[];
  skillsPerOrbit: number[];
  orbitAnglesByOrbit?: number[][];
}

interface TreeData {
  nodes: Record<string, TreeNode>;
  groups: (TreeGroup | null)[];
  constants: TreeConstants;
  min_x: number;
  max_x: number;
  min_y: number;
  max_y: number;
  classes: { name?: string; ascendancies: { name: string }[] }[];
  assets?: Record<string, string[]>;
}

interface ComputedNode {
  id: string;
  skill: number;
  name: string;
  x: number;
  y: number;
  type: 'start' | 'small' | 'notable' | 'keystone' | 'mastery' | 'jewel' | 'ascendancy' | 'image';
  stats: string[];
  connections: string[];
  allocated: boolean;
  isHovered?: boolean;
  isPath?: boolean;
  orbit?: number;
  orbitIndex?: number;
  groupId?: number;
}

// Node sizes matching PoB
const NODE_SIZES = {
  small: 26,
  notable: 38,
  keystone: 52,
  mastery: 45,
  jewel: 38,
  start: 45,
  ascendancy: 30,
  image: 0,
};

// Colors matching PoB theme
const COLORS = {
  background: 0x0a0a0f,
  nodeFill: 0x1a1a24,
  nodeStroke: 0x3d3d50,
  nodeStrokeAllocated: 0xffd700,
  nodeStrokePath: 0x4a90d9,
  nodeFillAllocated: 0x2a2a38,

  notableFill: 0x1e1e2a,
  notableStroke: 0x6b5b3a,
  notableStrokeAllocated: 0xffd700,

  keystoneFill: 0x2a1e1e,
  keystoneStroke: 0x8b6914,
  keystoneStrokeAllocated: 0xffd700,

  masteryFill: 0x1e1e2a,
  masteryStroke: 0x5a5a7a,

  jewelFill: 0x1a2a1a,
  jewelStroke: 0x3a8a3a,

  startFill: 0x2a2a38,
  startStroke: 0x888888,

  connectionNormal: 0x3a3a4a,
  connectionIntermediate: 0x5a5a7a,
  connectionActive: 0xffd700,

  textNormal: 0xcccccc,
  textAllocated: 0xffffff,
};

// Calculate orbit angles (from PoB)
function calcOrbitAngles(nodesInOrbit: number): number[] {
  const orbitAngles: number[] = [];

  if (nodesInOrbit === 16) {
    const angles = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
    for (const deg of angles) {
      orbitAngles.push((deg * Math.PI) / 180);
    }
  } else if (nodesInOrbit === 40) {
    const angles = [0, 10, 20, 30, 40, 45, 50, 60, 70, 80, 90, 100, 110, 120, 130, 135, 140, 150, 160, 170, 180, 190, 200, 210, 220, 225, 230, 240, 250, 260, 270, 280, 290, 300, 310, 315, 320, 330, 340, 350];
    for (const deg of angles) {
      orbitAngles.push((deg * Math.PI) / 180);
    }
  } else {
    for (let i = 0; i < nodesInOrbit; i++) {
      orbitAngles.push((2 * Math.PI * i) / nodesInOrbit);
    }
  }
  return orbitAngles;
}

// Compute node position from orbit data
function computeNodePosition(
  node: TreeNode,
  group: TreeGroup | null,
  constants: TreeConstants
): { x: number; y: number } {
  if (!group || node.orbit === undefined || node.orbitIndex === undefined) {
    return { x: 0, y: 0 };
  }

  const orbitRadius = constants.orbitRadii[node.orbit] || 0;
  const nodesInOrbit = constants.skillsPerOrbit[node.orbit] || 1;

  let angle: number;
  if (constants.orbitAnglesByOrbit && constants.orbitAnglesByOrbit[node.orbit]) {
    angle = constants.orbitAnglesByOrbit[node.orbit][node.orbitIndex] || 0;
  } else {
    const orbitAngles = calcOrbitAngles(nodesInOrbit);
    angle = orbitAngles[node.orbitIndex] || 0;
  }

  const x = group.x + orbitRadius * Math.sin(angle);
  const y = group.y - orbitRadius * Math.cos(angle);
  return { x, y };
}

// Determine node type
function getNodeType(node: TreeNode): ComputedNode['type'] {
  if (node.classStartIndex !== undefined || node.classesStart) return 'start';
  if (node.isOnlyImage) return 'image';
  if (node.isKeystone) return 'keystone';
  if (node.isNotable) return 'notable';
  if (node.isMastery) return 'mastery';
  if (node.isJewelSocket) return 'jewel';
  if (node.ascendancyName) return 'ascendancy';
  return 'small';
}

export function PassiveTreePanel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);
  const worldContainerRef = useRef<PIXI.Container | null>(null);
  const [treeData, setTreeData] = useState<TreeData | null>(null);
  const [computedNodes, setComputedNodes] = useState<ComputedNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<ComputedNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [allocatedNodes, setAllocatedNodes] = useState<Set<string>>(new Set());
  const [zoom, setZoom] = useState(0.05);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });

  // Fetch tree data
  useEffect(() => {
    async function loadTree() {
      try {
        setLoading(true);
        const response = await fetch('/api/passive-tree?format=raw');
        if (!response.ok) throw new Error('Failed to load passive tree');
        const data: TreeData = await response.json();
        setTreeData(data);

        // Compute node positions
        const nodes: ComputedNode[] = [];
        const nodeMap = new Map<string, ComputedNode>();

        for (const [nodeId, node] of Object.entries(data.nodes)) {
          if (node.group === undefined) continue;
          if (node.isOnlyImage) continue;

          const group = data.groups[node.group];
          if (!group) continue;

          const pos = computeNodePosition(node, group, data.constants);
          const type = getNodeType(node);

          // Skip ascendancy nodes for main tree
          if (node.ascendancyName) continue;

          const computed: ComputedNode = {
            id: nodeId,
            skill: node.skill,
            name: node.name || `Node ${nodeId}`,
            x: pos.x,
            y: pos.y,
            type,
            stats: node.stats || [],
            connections: (node.connections || []).map(c => String(c.id)),
            allocated: false,
            orbit: node.orbit,
            orbitIndex: node.orbitIndex,
            groupId: node.group,
          };

          nodes.push(computed);
          nodeMap.set(nodeId, computed);
        }

        setComputedNodes(nodes);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load tree');
        setLoading(false);
      }
    }

    loadTree();
  }, []);

  // Initialize PixiJS
  useEffect(() => {
    if (!containerRef.current || loading || computedNodes.length === 0) return;

    const container = containerRef.current;

    // Clean up existing app
    if (appRef.current) {
      appRef.current.destroy(true);
      appRef.current = null;
    }

    // Create new PixiJS application
    const app = new PIXI.Application();

    const initPixi = async () => {
      await app.init({
        width: container.clientWidth,
        height: container.clientHeight,
        backgroundColor: COLORS.background,
        antialias: true,
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
      });

      container.appendChild(app.canvas as HTMLCanvasElement);
      appRef.current = app;

      // Create world container for pan/zoom
      const worldContainer = new PIXI.Container();
      worldContainerRef.current = worldContainer;
      app.stage.addChild(worldContainer);

      // Create containers for different layers
      const connectionLayer = new PIXI.Container();
      const nodeLayer = new PIXI.Container();
      worldContainer.addChild(connectionLayer);
      worldContainer.addChild(nodeLayer);

      // Build node map for connections
      const nodeMap = new Map<string, ComputedNode>();
      computedNodes.forEach(node => nodeMap.set(node.id, node));

      // Draw connections
      const connectionsGraphics = new PIXI.Graphics();
      connectionLayer.addChild(connectionsGraphics);

      for (const node of computedNodes) {
        for (const connId of node.connections) {
          const targetNode = nodeMap.get(connId);
          if (!targetNode) continue;

          // Only draw each connection once (from lower ID to higher)
          if (parseInt(node.id) > parseInt(connId)) continue;

          const bothAllocated = allocatedNodes.has(node.id) && allocatedNodes.has(connId);
          const oneAllocated = allocatedNodes.has(node.id) || allocatedNodes.has(connId);

          const color = bothAllocated ? COLORS.connectionActive :
                       oneAllocated ? COLORS.connectionIntermediate :
                       COLORS.connectionNormal;
          const width = bothAllocated ? 4 : oneAllocated ? 3 : 2;

          connectionsGraphics.moveTo(node.x, node.y);
          connectionsGraphics.lineTo(targetNode.x, targetNode.y);
          connectionsGraphics.stroke({ width, color, alpha: 0.8 });
        }
      }

      // Draw nodes
      for (const node of computedNodes) {
        const isAllocated = allocatedNodes.has(node.id);
        const size = NODE_SIZES[node.type] || NODE_SIZES.small;

        // Create graphics for this node
        const nodeGraphics = new PIXI.Graphics();
        nodeGraphics.eventMode = 'static';
        nodeGraphics.cursor = 'pointer';

        // Get colors based on node type
        let fillColor: number, strokeColor: number;

        switch (node.type) {
          case 'notable':
            fillColor = isAllocated ? COLORS.nodeFillAllocated : COLORS.notableFill;
            strokeColor = isAllocated ? COLORS.notableStrokeAllocated : COLORS.notableStroke;
            break;
          case 'keystone':
            fillColor = isAllocated ? COLORS.nodeFillAllocated : COLORS.keystoneFill;
            strokeColor = isAllocated ? COLORS.keystoneStrokeAllocated : COLORS.keystoneStroke;
            break;
          case 'mastery':
            fillColor = COLORS.masteryFill;
            strokeColor = COLORS.masteryStroke;
            break;
          case 'jewel':
            fillColor = COLORS.jewelFill;
            strokeColor = COLORS.jewelStroke;
            break;
          case 'start':
            fillColor = COLORS.startFill;
            strokeColor = COLORS.startStroke;
            break;
          default:
            fillColor = isAllocated ? COLORS.nodeFillAllocated : COLORS.nodeFill;
            strokeColor = isAllocated ? COLORS.nodeStrokeAllocated : COLORS.nodeStroke;
        }

        // Draw node shape based on type
        if (node.type === 'keystone') {
          // Diamond shape for keystones
          const s = size / 2;
          nodeGraphics.moveTo(node.x, node.y - s);
          nodeGraphics.lineTo(node.x + s, node.y);
          nodeGraphics.lineTo(node.x, node.y + s);
          nodeGraphics.lineTo(node.x - s, node.y);
          nodeGraphics.closePath();
          nodeGraphics.fill({ color: fillColor });
          nodeGraphics.stroke({ width: 3, color: strokeColor });
        } else if (node.type === 'notable') {
          // Hexagon for notables
          const s = size / 2;
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i - Math.PI / 6;
            const px = node.x + s * Math.cos(angle);
            const py = node.y + s * Math.sin(angle);
            if (i === 0) {
              nodeGraphics.moveTo(px, py);
            } else {
              nodeGraphics.lineTo(px, py);
            }
          }
          nodeGraphics.closePath();
          nodeGraphics.fill({ color: fillColor });
          nodeGraphics.stroke({ width: 2.5, color: strokeColor });
        } else if (node.type === 'mastery') {
          // Star shape for mastery
          const outerR = size / 2;
          const innerR = size / 4;
          for (let i = 0; i < 8; i++) {
            const angle = (Math.PI / 4) * i - Math.PI / 2;
            const r = i % 2 === 0 ? outerR : innerR;
            const px = node.x + r * Math.cos(angle);
            const py = node.y + r * Math.sin(angle);
            if (i === 0) {
              nodeGraphics.moveTo(px, py);
            } else {
              nodeGraphics.lineTo(px, py);
            }
          }
          nodeGraphics.closePath();
          nodeGraphics.fill({ color: fillColor });
          nodeGraphics.stroke({ width: 2, color: strokeColor });
        } else if (node.type === 'jewel') {
          // Square with rounded corners for jewel sockets
          nodeGraphics.roundRect(node.x - size/2, node.y - size/2, size, size, 6);
          nodeGraphics.fill({ color: fillColor });
          nodeGraphics.stroke({ width: 2.5, color: strokeColor });
        } else if (node.type === 'start') {
          // Large circle with glow for start nodes
          nodeGraphics.circle(node.x, node.y, size/2);
          nodeGraphics.fill({ color: fillColor });
          nodeGraphics.stroke({ width: 4, color: strokeColor });
          // Inner glow
          nodeGraphics.circle(node.x, node.y, size/2 - 6);
          nodeGraphics.stroke({ width: 2, color: 0x666666 });
        } else {
          // Circle for small nodes
          nodeGraphics.circle(node.x, node.y, size/2);
          nodeGraphics.fill({ color: fillColor });
          nodeGraphics.stroke({ width: 2, color: strokeColor });
        }

        // Add glow effect for allocated nodes
        if (isAllocated && node.type !== 'start') {
          nodeGraphics.circle(node.x, node.y, size/2 + 4);
          nodeGraphics.stroke({ width: 2, color: COLORS.nodeStrokeAllocated, alpha: 0.3 });
        }

        // Store node data for interaction
        (nodeGraphics as any).nodeData = node;

        // Add hover events
        nodeGraphics.on('pointerover', (event: PIXI.FederatedPointerEvent) => {
          const global = event.global;
          setHoveredNode(node);
          setTooltipPos({ x: global.x + 15, y: global.y + 15 });
        });

        nodeGraphics.on('pointerout', () => {
          setHoveredNode(null);
        });

        nodeGraphics.on('pointertap', () => {
          setAllocatedNodes(prev => {
            const newSet = new Set(prev);
            if (newSet.has(node.id)) {
              newSet.delete(node.id);
            } else {
              newSet.add(node.id);
            }
            return newSet;
          });
        });

        nodeLayer.addChild(nodeGraphics);
      }

      // Center the view
      const bounds = nodeLayer.getBounds();
      const centerX = (bounds.x + bounds.width / 2);
      const centerY = (bounds.y + bounds.height / 2);

      worldContainer.pivot.set(centerX, centerY);
      worldContainer.position.set(app.screen.width / 2, app.screen.height / 2);
      worldContainer.scale.set(zoom);

      // Add pan and zoom controls
      app.canvas.addEventListener('wheel', (e: WheelEvent) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        const newZoom = Math.max(0.01, Math.min(0.5, worldContainer.scale.x * delta));
        worldContainer.scale.set(newZoom);
        setZoom(newZoom);
      });

      let isDragging = false;
      let lastPos = { x: 0, y: 0 };

      app.canvas.addEventListener('mousedown', (e: MouseEvent) => {
        isDragging = true;
        lastPos = { x: e.clientX, y: e.clientY };
      });

      app.canvas.addEventListener('mousemove', (e: MouseEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - lastPos.x;
        const dy = e.clientY - lastPos.y;
        worldContainer.position.x += dx;
        worldContainer.position.y += dy;
        lastPos = { x: e.clientX, y: e.clientY };
        setPan({ x: worldContainer.position.x, y: worldContainer.position.y });
      });

      app.canvas.addEventListener('mouseup', () => {
        isDragging = false;
      });

      app.canvas.addEventListener('mouseleave', () => {
        isDragging = false;
      });
    };

    initPixi();

    // Handle resize
    const handleResize = () => {
      if (appRef.current && containerRef.current) {
        appRef.current.renderer.resize(
          containerRef.current.clientWidth,
          containerRef.current.clientHeight
        );
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (appRef.current) {
        appRef.current.destroy(true);
        appRef.current = null;
      }
    };
  }, [computedNodes, loading, allocatedNodes, zoom]);

  const handleZoomIn = () => {
    if (worldContainerRef.current) {
      const newZoom = Math.min(0.5, zoom * 1.2);
      worldContainerRef.current.scale.set(newZoom);
      setZoom(newZoom);
    }
  };

  const handleZoomOut = () => {
    if (worldContainerRef.current) {
      const newZoom = Math.max(0.01, zoom / 1.2);
      worldContainerRef.current.scale.set(newZoom);
      setZoom(newZoom);
    }
  };

  const handleReset = () => {
    if (worldContainerRef.current && appRef.current) {
      const app = appRef.current;
      worldContainerRef.current.position.set(app.screen.width / 2, app.screen.height / 2);
      worldContainerRef.current.scale.set(0.05);
      setZoom(0.05);
      setPan({ x: app.screen.width / 2, y: app.screen.height / 2 });
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-900">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
          <p className="text-sm text-slate-400">Loading passive tree...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-900">
        <div className="flex flex-col items-center gap-4 text-red-400">
          <p>Error: {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-900">
      {/* Main canvas container */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* Tooltip */}
      {hoveredNode && (
        <div
          className="pointer-events-none fixed z-50 max-w-xs rounded-lg border border-slate-600 bg-slate-800/95 px-3 py-2 shadow-xl backdrop-blur-sm"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
        >
          <div className="mb-1 font-semibold text-amber-400">{hoveredNode.name}</div>
          {hoveredNode.stats.length > 0 && (
            <ul className="space-y-0.5 text-sm text-slate-300">
              {hoveredNode.stats.map((stat, i) => (
                <li key={i} className="leading-tight">{stat}</li>
              ))}
            </ul>
          )}
          <div className="mt-2 text-xs text-slate-500">
            {hoveredNode.type.charAt(0).toUpperCase() + hoveredNode.type.slice(1)} •
            {allocatedNodes.has(hoveredNode.id) ? ' Allocated' : ' Click to allocate'}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute right-4 top-4 z-40 flex flex-col gap-2">
        <Button size="sm" variant="secondary" onClick={handleZoomIn} title="Zoom In">
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="secondary" onClick={handleZoomOut} title="Zoom Out">
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="secondary" onClick={handleReset} title="Reset View">
          <Home className="h-4 w-4" />
        </Button>
      </div>

      {/* Stats */}
      <div className="absolute bottom-4 left-4 z-40 rounded-lg bg-slate-800/90 px-3 py-2 text-sm backdrop-blur-sm">
        <div className="text-slate-400">
          Nodes: <span className="text-white">{allocatedNodes.size}</span>
        </div>
        <div className="text-slate-400">
          Zoom: <span className="text-white">{(zoom * 100).toFixed(0)}%</span>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 z-40 rounded-lg bg-slate-800/90 px-3 py-2 text-xs backdrop-blur-sm">
        <div className="mb-1 font-medium text-slate-300">Legend</div>
        <div className="space-y-1 text-slate-400">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-slate-600" />
            <span>Small</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rotate-45 bg-amber-800/50" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
            <span>Notable</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 bg-amber-900/50" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
            <span>Keystone</span>
          </div>
        </div>
      </div>
    </div>
  );
}
