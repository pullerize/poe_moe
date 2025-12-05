'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBuildPlannerStore, GemLink } from '@/lib/stores/build-planner-store';
import { ALL_SKILL_GEMS, ACTIVE_GEMS, SUPPORT_GEMS, SkillGem } from '@/lib/data/all-skill-gems';
import { Button } from '@/components/ui/Button';
import {
  Plus,
  X,
  Search,
  Gem,
  ChevronDown,
  ChevronUp,
  Power,
  Trash2,
} from 'lucide-react';

const SLOT_LABELS: Record<GemLink['slot'], string> = {
  weapon1: 'Оружие 1',
  weapon2: 'Оружие 2',
  helmet: 'Шлем',
  body: 'Нагрудник',
  gloves: 'Перчатки',
  boots: 'Ботинки',
};

const SLOT_COLORS: Record<GemLink['slot'], string> = {
  weapon1: 'border-red-500/50 bg-red-900/10',
  weapon2: 'border-orange-500/50 bg-orange-900/10',
  helmet: 'border-blue-500/50 bg-blue-900/10',
  body: 'border-green-500/50 bg-green-900/10',
  gloves: 'border-purple-500/50 bg-purple-900/10',
  boots: 'border-cyan-500/50 bg-cyan-900/10',
};

function GemSelector({
  type,
  onSelect,
  onClose,
  currentGemId,
}: {
  type: 'active' | 'support';
  onSelect: (gemId: string) => void;
  onClose: () => void;
  currentGemId?: string | null;
}) {
  const [search, setSearch] = useState('');
  const [selectedAttribute, setSelectedAttribute] = useState<string | null>(null);

  const baseGems = type === 'active' ? ACTIVE_GEMS : SUPPORT_GEMS;
  const gems = baseGems.filter(
    (g) =>
      (!selectedAttribute || g.attribute === selectedAttribute) &&
      (g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.nameRu?.toLowerCase().includes(search.toLowerCase()) ||
        g.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute z-50 top-full left-0 right-0 mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-xl max-h-64 overflow-hidden"
    >
      <div className="p-2 border-b border-gray-800">
        <div className="relative mb-2">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={type === 'active' ? 'Поиск скилла...' : 'Поиск саппорта...'}
            className="w-full pl-8 pr-3 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-amber-500"
            autoFocus
          />
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setSelectedAttribute(null)}
            className={`flex-1 py-1 text-xs rounded ${!selectedAttribute ? 'bg-amber-600 text-white' : 'bg-gray-800 text-gray-400'}`}
          >
            Все
          </button>
          <button
            onClick={() => setSelectedAttribute('strength')}
            className={`flex-1 py-1 text-xs rounded ${selectedAttribute === 'strength' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400'}`}
          >
            Сила
          </button>
          <button
            onClick={() => setSelectedAttribute('dexterity')}
            className={`flex-1 py-1 text-xs rounded ${selectedAttribute === 'dexterity' ? 'bg-green-600 text-white' : 'bg-gray-800 text-gray-400'}`}
          >
            Ловк
          </button>
          <button
            onClick={() => setSelectedAttribute('intelligence')}
            className={`flex-1 py-1 text-xs rounded ${selectedAttribute === 'intelligence' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'}`}
          >
            Инт
          </button>
        </div>
      </div>
      <div className="overflow-y-auto max-h-48">
        {gems.map((gem) => (
          <button
            key={gem.id}
            onClick={() => {
              onSelect(gem.id);
              onClose();
            }}
            className={`w-full px-3 py-2 text-left hover:bg-gray-800 flex items-center gap-2 text-sm ${
              currentGemId === gem.id ? 'bg-amber-900/30' : ''
            }`}
          >
            <div
              className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold ${
                gem.attribute === 'strength'
                  ? 'bg-red-900/50 text-red-400'
                  : gem.attribute === 'dexterity'
                  ? 'bg-green-900/50 text-green-400'
                  : 'bg-blue-900/50 text-blue-400'
              }`}
            >
              {gem.attribute?.[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-gray-100 truncate">{gem.name}</div>
              <div className="text-[10px] text-gray-500 truncate">
                {gem.tags.slice(0, 3).join(', ')}
              </div>
            </div>
          </button>
        ))}
        {gems.length === 0 && (
          <div className="px-3 py-4 text-center text-sm text-gray-500">
            Гемы не найдены
          </div>
        )}
      </div>
      <div className="p-2 border-t border-gray-800">
        <Button variant="ghost" size="sm" onClick={onClose} className="w-full">
          Отмена
        </Button>
      </div>
    </motion.div>
  );
}

function GemLinkCard({ link }: { link: GemLink }) {
  const {
    updateGemLink,
    setMainGem,
    addSupportGem,
    removeSupportGem,
    removeGemLink,
  } = useBuildPlannerStore();

  const [isExpanded, setIsExpanded] = useState(true);
  const [showMainGemSelector, setShowMainGemSelector] = useState(false);
  const [showSupportSelector, setShowSupportSelector] = useState(false);

  const mainGem = link.mainGem.gemId
    ? ALL_SKILL_GEMS.find((g) => g.id === link.mainGem.gemId)
    : null;

  const supportGems = link.supportGems
    .map((s) => ({
      socket: s,
      gem: ALL_SKILL_GEMS.find((g) => g.id === s.gemId),
    }))
    .filter((s) => s.gem);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`border rounded-lg overflow-hidden ${SLOT_COLORS[link.slot]} ${
        !link.isEnabled ? 'opacity-50' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-900/50">
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateGemLink(link.id, { isEnabled: !link.isEnabled })}
            className={`p-1 rounded ${
              link.isEnabled ? 'text-green-400' : 'text-gray-500'
            }`}
          >
            <Power className="h-4 w-4" />
          </button>
          <span className="text-sm font-medium text-gray-100">
            {SLOT_LABELS[link.slot]}
          </span>
          {mainGem && (
            <span className="text-xs text-amber-400">• {mainGem.name}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-gray-400 hover:text-gray-100"
          >
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={() => removeGemLink(link.id)}
            className="p-1 text-gray-400 hover:text-red-400"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-3 space-y-3">
              {/* Main Gem */}
              <div className="relative">
                <label className="block text-xs text-gray-400 mb-1">
                  Основной скилл
                </label>
                <button
                  onClick={() => setShowMainGemSelector(true)}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-left hover:border-amber-500/50 transition-colors flex items-center gap-2"
                >
                  {mainGem ? (
                    <>
                      <div
                        className={`w-8 h-8 rounded flex items-center justify-center ${
                          mainGem.attribute === 'strength'
                            ? 'bg-red-900/50'
                            : mainGem.attribute === 'dexterity'
                            ? 'bg-green-900/50'
                            : 'bg-blue-900/50'
                        }`}
                      >
                        <Gem className="h-4 w-4 text-amber-400" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-100">{mainGem.name}</div>
                        <div className="text-[10px] text-gray-500">
                          Lvl {link.mainGem.level} / {link.mainGem.quality}% qual
                        </div>
                      </div>
                    </>
                  ) : (
                    <span className="text-gray-500 text-sm">
                      Выберите скилл...
                    </span>
                  )}
                </button>
                <AnimatePresence>
                  {showMainGemSelector && (
                    <GemSelector
                      type="active"
                      currentGemId={link.mainGem.gemId}
                      onSelect={(gemId) => setMainGem(link.id, gemId)}
                      onClose={() => setShowMainGemSelector(false)}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Support Gems */}
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Саппорты ({supportGems.length}/5)
                </label>
                <div className="space-y-1">
                  {supportGems.map((s, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-2 py-1.5 bg-gray-800/50 rounded"
                    >
                      <div
                        className={`w-6 h-6 rounded flex items-center justify-center text-[10px] ${
                          s.gem?.attribute === 'strength'
                            ? 'bg-red-900/50 text-red-400'
                            : s.gem?.attribute === 'dexterity'
                            ? 'bg-green-900/50 text-green-400'
                            : 'bg-blue-900/50 text-blue-400'
                        }`}
                      >
                        S
                      </div>
                      <span className="flex-1 text-sm text-gray-100">
                        {s.gem?.name}
                      </span>
                      <button
                        onClick={() => removeSupportGem(link.id, index)}
                        className="p-1 text-gray-500 hover:text-red-400"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}

                  {supportGems.length < 5 && (
                    <div className="relative">
                      <button
                        onClick={() => setShowSupportSelector(true)}
                        className="w-full px-2 py-1.5 border border-dashed border-gray-700 rounded text-sm text-gray-500 hover:text-gray-300 hover:border-gray-600 flex items-center justify-center gap-1"
                      >
                        <Plus className="h-3 w-3" />
                        Добавить саппорт
                      </button>
                      <AnimatePresence>
                        {showSupportSelector && (
                          <GemSelector
                            type="support"
                            onSelect={(gemId) => addSupportGem(link.id, gemId)}
                            onClose={() => setShowSupportSelector(false)}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              </div>

              {/* Gem levels */}
              {mainGem && (
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-[10px] text-gray-500 mb-1">
                      Уровень
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="21"
                      value={link.mainGem.level}
                      onChange={(e) =>
                        updateGemLink(link.id, {
                          mainGem: {
                            ...link.mainGem,
                            level: parseInt(e.target.value) || 1,
                          },
                        })
                      }
                      className="w-full px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm text-center text-gray-100"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] text-gray-500 mb-1">
                      Качество
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="23"
                      value={link.mainGem.quality}
                      onChange={(e) =>
                        updateGemLink(link.id, {
                          mainGem: {
                            ...link.mainGem,
                            quality: parseInt(e.target.value) || 0,
                          },
                        })
                      }
                      className="w-full px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm text-center text-gray-100"
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function GemLinksEditor() {
  const { currentBuild, addGemLink } = useBuildPlannerStore();
  const [showSlotSelector, setShowSlotSelector] = useState(false);

  if (!currentBuild) {
    return (
      <div className="p-4 text-center text-gray-500">
        Создайте билд для редактирования гемов
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-100">Связки гемов</h3>
        <div className="relative">
          <Button
            size="sm"
            onClick={() => setShowSlotSelector(!showSlotSelector)}
          >
            <Plus className="h-4 w-4 mr-1" />
            Добавить
          </Button>

          <AnimatePresence>
            {showSlotSelector && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-full mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 py-1 min-w-[150px]"
              >
                {(Object.keys(SLOT_LABELS) as GemLink['slot'][]).map((slot) => (
                  <button
                    key={slot}
                    onClick={() => {
                      addGemLink(slot);
                      setShowSlotSelector(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-gray-100 hover:bg-gray-800"
                  >
                    {SLOT_LABELS[slot]}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {currentBuild.gemLinks.map((link) => (
            <GemLinkCard key={link.id} link={link} />
          ))}
        </AnimatePresence>

        {currentBuild.gemLinks.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Gem className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">Нет связок гемов</p>
            <p className="text-xs mt-1">
              Нажмите "Добавить" чтобы создать первую связку
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
