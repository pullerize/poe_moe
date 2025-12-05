'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { POE2_CLASSES } from '@/lib/data/classes';
import { GameClass, Ascendancy, Attribute } from '@/types/game';
import { useBuildStore } from '@/lib/stores/buildStore';
import {
  Sword,
  Crosshair,
  Wand2,
  Skull,
  Sparkles,
  Hand,
  Target,
  ChevronRight
} from 'lucide-react';

const classIcons: Record<string, typeof Sword> = {
  warrior: Sword,
  ranger: Crosshair,
  mercenary: Target,
  witch: Skull,
  sorceress: Sparkles,
  monk: Hand,
  huntress: Crosshair,
};

const attributeColors: Record<Attribute, string> = {
  STRENGTH: 'text-red-400 bg-red-900/30',
  DEXTERITY: 'text-green-400 bg-green-900/30',
  INTELLIGENCE: 'text-blue-400 bg-blue-900/30',
};

const attributeLabels: Record<Attribute, string> = {
  STRENGTH: 'Сила',
  DEXTERITY: 'Ловкость',
  INTELLIGENCE: 'Интеллект',
};

interface ClassSelectorProps {
  onSelect?: (gameClass: GameClass, ascendancy?: Ascendancy) => void;
}

export function ClassSelector({ onSelect }: ClassSelectorProps) {
  const { selectedClass, selectedAscendancy, selectClass, selectAscendancy } = useBuildStore();
  const [hoveredClass, setHoveredClass] = useState<string | null>(null);
  const [showAscendancies, setShowAscendancies] = useState(false);

  const handleClassSelect = (gameClass: GameClass) => {
    selectClass(gameClass.id);
    setShowAscendancies(true);
    onSelect?.(gameClass);
  };

  const handleAscendancySelect = (ascendancy: Ascendancy) => {
    selectAscendancy(ascendancy.id);
    onSelect?.(selectedClass!, ascendancy);
  };

  return (
    <div className="space-y-6">
      {/* Class Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5" />
            Выберите класс
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {POE2_CLASSES.map((gameClass) => {
              const IconComponent = classIcons[gameClass.id] || Sword;
              const isSelected = selectedClass?.id === gameClass.id;
              const isHovered = hoveredClass === gameClass.id;

              return (
                <motion.div
                  key={gameClass.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onHoverStart={() => setHoveredClass(gameClass.id)}
                  onHoverEnd={() => setHoveredClass(null)}
                >
                  <button
                    onClick={() => handleClassSelect(gameClass)}
                    className={cn(
                      'w-full p-4 rounded-lg border-2 transition-all duration-200',
                      'flex flex-col items-center gap-3 text-center',
                      'bg-gray-800/50 hover:bg-gray-800',
                      isSelected
                        ? 'border-amber-500 bg-amber-900/20'
                        : 'border-gray-700 hover:border-gray-600'
                    )}
                  >
                    <div
                      className={cn(
                        'w-16 h-16 rounded-full flex items-center justify-center',
                        'transition-all duration-200',
                        attributeColors[gameClass.primaryAttr]
                      )}
                    >
                      <IconComponent className="h-8 w-8" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-semibold text-gray-100">{gameClass.name}</h3>
                      <p className="text-xs text-gray-400">{gameClass.nameRu}</p>
                    </div>

                    <div className="flex flex-wrap gap-1 justify-center">
                      <Badge variant={gameClass.primaryAttr.toLowerCase() as any} size="sm">
                        {attributeLabels[gameClass.primaryAttr]}
                      </Badge>
                      {gameClass.secondaryAttr && (
                        <Badge variant={gameClass.secondaryAttr.toLowerCase() as any} size="sm">
                          {attributeLabels[gameClass.secondaryAttr]}
                        </Badge>
                      )}
                    </div>

                    <p className="text-xs text-gray-500 line-clamp-2">
                      {gameClass.description}
                    </p>

                    <div className="text-xs text-gray-400">
                      {gameClass.ascendancies.length} ассенденсий
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Ascendancy Selection */}
      <AnimatePresence>
        {selectedClass && showAscendancies && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ChevronRight className="h-5 w-5" />
                  Выберите ассенденсию для {selectedClass.nameRu}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedClass.ascendancies.map((ascendancy) => {
                    const isSelected = selectedAscendancy?.id === ascendancy.id;

                    return (
                      <motion.div
                        key={ascendancy.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <button
                          onClick={() => handleAscendancySelect(ascendancy)}
                          className={cn(
                            'w-full p-4 rounded-lg border-2 transition-all duration-200',
                            'flex flex-col items-start gap-3 text-left',
                            'bg-gray-800/50 hover:bg-gray-800',
                            isSelected
                              ? 'border-amber-500 bg-amber-900/20'
                              : 'border-gray-700 hover:border-gray-600'
                          )}
                        >
                          <div className="flex items-center gap-3 w-full">
                            <div
                              className={cn(
                                'w-12 h-12 rounded-full flex items-center justify-center',
                                'bg-gradient-to-br from-amber-600/30 to-amber-900/30',
                                'border border-amber-600/50'
                              )}
                            >
                              <Sparkles className="h-6 w-6 text-amber-400" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-100">
                                {ascendancy.name}
                              </h3>
                              <p className="text-xs text-gray-400">
                                {ascendancy.nameRu}
                              </p>
                            </div>
                          </div>

                          <p className="text-sm text-gray-400">
                            {ascendancy.description}
                          </p>

                          {/* Notable nodes preview */}
                          <div className="w-full space-y-2 mt-2">
                            <p className="text-xs text-gray-500 font-medium">
                              Ключевые способности:
                            </p>
                            <div className="space-y-1">
                              {ascendancy.nodes
                                .filter((n) => n.isNotable)
                                .slice(0, 2)
                                .map((node) => (
                                  <div
                                    key={node.id}
                                    className="text-xs text-gray-400 flex items-start gap-2"
                                  >
                                    <span className="text-amber-500">•</span>
                                    <span>
                                      <strong className="text-gray-300">{node.name}</strong>
                                      {' - '}
                                      {node.description.length > 60
                                        ? node.description.slice(0, 60) + '...'
                                        : node.description}
                                    </span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected Summary */}
      <AnimatePresence>
        {selectedClass && selectedAscendancy && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-gradient-to-r from-amber-900/30 to-gray-900/50 rounded-lg p-4 border border-amber-600/30"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-amber-600/20 flex items-center justify-center border border-amber-600/50">
                <Sparkles className="h-8 w-8 text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-amber-400">
                  {selectedAscendancy.name} ({selectedAscendancy.nameRu})
                </h3>
                <p className="text-sm text-gray-400">
                  {selectedClass.name} • {selectedClass.nameRu}
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge variant={selectedClass.primaryAttr.toLowerCase() as any}>
                    {attributeLabels[selectedClass.primaryAttr]}
                  </Badge>
                  {selectedClass.secondaryAttr && (
                    <Badge variant={selectedClass.secondaryAttr.toLowerCase() as any}>
                      {attributeLabels[selectedClass.secondaryAttr]}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
