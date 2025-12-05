import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import type { PassiveTreeData, ComputedPassiveNode, PassiveTreeGroup } from '@/types/passive-tree';

// Cache the tree data
let cachedTreeData: PassiveTreeData | null = null;
let cachedComputedNodes: ComputedPassiveNode[] | null = null;

async function loadTreeData(): Promise<PassiveTreeData> {
  if (cachedTreeData) {
    return cachedTreeData;
  }

  const filePath = path.join(process.cwd(), 'src/lib/data/passive-tree.json');
  const fileContent = await fs.readFile(filePath, 'utf-8');
  cachedTreeData = JSON.parse(fileContent) as PassiveTreeData;
  return cachedTreeData;
}

function computeNodePosition(
  node: PassiveTreeData['nodes'][string],
  group: PassiveTreeGroup | null,
  constants: PassiveTreeData['constants']
): { x: number; y: number } {
  if (!group || node.orbit === undefined || node.orbitIndex === undefined) {
    return { x: 0, y: 0 };
  }

  const orbitRadius = constants.orbitRadii[node.orbit] || 0;
  const orbitAngles = constants.orbitAnglesByOrbit[node.orbit] || [0];
  const angle = orbitAngles[node.orbitIndex] || 0;

  // Calculate position relative to group center
  const x = group.x + orbitRadius * Math.sin(angle);
  const y = group.y - orbitRadius * Math.cos(angle);

  return { x, y };
}

function getNodeType(node: PassiveTreeData['nodes'][string]): ComputedPassiveNode['type'] {
  if (node.classStartIndex !== undefined) return 'start';
  if (node.isKeystone) return 'keystone';
  if (node.isNotable) return 'notable';
  if (node.isMastery) return 'mastery';
  if (node.isJewelSocket) return 'jewel';
  if (node.ascendancyName) return 'ascendancy';
  return 'small';
}

async function computeNodes(): Promise<ComputedPassiveNode[]> {
  if (cachedComputedNodes) {
    return cachedComputedNodes;
  }

  const treeData = await loadTreeData();
  const nodes: ComputedPassiveNode[] = [];

  for (const [nodeId, node] of Object.entries(treeData.nodes)) {
    // Skip nodes without a group (usually invalid or special nodes)
    if (node.group === undefined) continue;

    const group = treeData.groups[node.group];
    const position = computeNodePosition(node, group, treeData.constants);

    // Get connection IDs
    const connections: string[] = [];
    if (node.connections) {
      for (const conn of node.connections) {
        connections.push(String(conn.id));
      }
    }

    const computedNode: ComputedPassiveNode = {
      id: nodeId,
      skill: node.skill,
      name: node.name || `Node ${nodeId}`,
      x: position.x,
      y: position.y,
      type: getNodeType(node),
      stats: node.stats || [],
      connections,
      allocated: false,
      icon: node.icon,
      ascendancyName: node.ascendancyName,
      classStartIndex: node.classStartIndex,
    };

    nodes.push(computedNode);
  }

  cachedComputedNodes = nodes;
  return nodes;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format') || 'computed';
    const classFilter = searchParams.get('class');

    if (format === 'raw') {
      const treeData = await loadTreeData();
      return NextResponse.json(treeData);
    }

    // Return computed nodes with positions
    let nodes = await computeNodes();
    const treeData = await loadTreeData();

    // Filter by class if specified
    if (classFilter) {
      const classIndex = treeData.classes.findIndex(
        c => c.name?.toLowerCase() === classFilter.toLowerCase()
      );

      if (classIndex !== -1) {
        // Find the start node for this class
        const startNode = nodes.find(n => n.classStartIndex === classIndex);
        if (startNode) {
          // Mark the start node
          nodes = nodes.map(n => ({
            ...n,
            allocated: n.id === startNode.id,
          }));
        }
      }
    }

    // Filter out ascendancy nodes for the main tree view
    const mainTreeNodes = nodes.filter(n => !n.ascendancyName);

    return NextResponse.json({
      nodes: mainTreeNodes,
      classes: treeData.classes.map(c => ({
        name: c.name,
        ascendancies: c.ascendancies.map(a => a.name),
      })),
      bounds: {
        minX: treeData.min_x,
        maxX: treeData.max_x,
        minY: treeData.min_y,
        maxY: treeData.max_y,
      },
    });
  } catch (error) {
    console.error('Error loading passive tree:', error);
    return NextResponse.json(
      { error: 'Failed to load passive tree data' },
      { status: 500 }
    );
  }
}
