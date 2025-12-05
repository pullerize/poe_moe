'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useBuildPlannerStore } from '@/lib/stores/build-planner-store';
import { StatsPanel } from '@/components/build/StatsPanel';
import { GemLinksEditor } from '@/components/build/GemLinksEditor';
import { EquipmentPanel } from '@/components/build/EquipmentPanel';
import { PassiveTreePanel } from '@/components/passive-tree/PassiveTreePanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { POE2_CLASSES } from '@/lib/data/classes';

// Dynamic import to avoid hydration mismatch with localStorage
const AIChatPanel = dynamic(
  () => import('@/components/build/AIChatPanel').then((mod) => mod.AIChatPanel),
  { ssr: false }
);
import {
  Plus,
  Save,
  Download,
  Upload,
  Settings,
  GitBranch,
  Gem,
  Package,
  BarChart3,
  FileText,
  RefreshCw,
  ChevronDown,
  Trash2,
  Copy,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Bot,
} from 'lucide-react';

const TABS = [
  { id: 'tree', label: 'Дерево', icon: GitBranch },
  { id: 'skills', label: 'Скиллы', icon: Gem },
  { id: 'items', label: 'Предметы', icon: Package },
  { id: 'stats', label: 'Статы', icon: BarChart3 },
  { id: 'notes', label: 'Заметки', icon: FileText },
] as const;

function CreateBuildModal({
  isOpen,
  onClose,
  onCreate,
}: {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (classId: string, name: string) => void;
}) {
  const [name, setName] = useState('Новый билд');
  const [selectedClass, setSelectedClass] = useState('Warrior');

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gray-900 border border-gray-700 rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-xl font-bold text-gray-100 mb-4">
          Создать новый билд
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Название билда
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Класс</label>
            <div className="grid grid-cols-2 gap-2">
              {POE2_CLASSES.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClass(cls.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedClass === cls.id
                      ? 'border-amber-500 bg-amber-900/20'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="text-sm font-medium text-gray-100">
                    {cls.name}
                  </div>
                  <div className="text-xs text-gray-500">{cls.nameRu}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Отмена
          </Button>
          <Button
            onClick={() => {
              onCreate(selectedClass, name);
              onClose();
            }}
            className="flex-1"
          >
            <Plus className="h-4 w-4 mr-2" />
            Создать
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ConfigPanel() {
  const { currentBuild, updateConfig } = useBuildPlannerStore();
  const [isOpen, setIsOpen] = useState(false);

  if (!currentBuild) return null;

  const config = currentBuild.config;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-lg text-sm text-gray-300 hover:bg-gray-700"
      >
        <Settings className="h-4 w-4" />
        Настройки
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 top-full mt-2 w-80 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 p-4"
          >
            <h4 className="font-medium text-gray-100 mb-3">Настройки расчёта</h4>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Уровень</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={config.level}
                  onChange={(e) => updateConfig({ level: parseInt(e.target.value) || 1 })}
                  className="w-full px-3 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-gray-100"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Асценданция</label>
                <select
                  value={config.ascendancy}
                  onChange={(e) => updateConfig({ ascendancy: e.target.value })}
                  className="w-full px-3 py-1.5 bg-gray-800 border border-gray-700 rounded text-sm text-gray-100"
                >
                  <option value="">Нет</option>
                  {POE2_CLASSES.find((c) => c.id === config.class)?.ascendancies.map((asc) => (
                    <option key={asc.id} value={asc.id}>{asc.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-sm text-gray-300">
                  <input
                    type="checkbox"
                    checked={config.isBoss}
                    onChange={(e) => updateConfig({ isBoss: e.target.checked })}
                    className="rounded bg-gray-800 border-gray-700"
                  />
                  Против босса
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1">Frenzy</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={config.frenzyCharges}
                    onChange={(e) => updateConfig({ frenzyCharges: parseInt(e.target.value) || 0 })}
                    className="w-full px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm text-center text-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1">Power</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={config.powerCharges}
                    onChange={(e) => updateConfig({ powerCharges: parseInt(e.target.value) || 0 })}
                    className="w-full px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm text-center text-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 mb-1">Endurance</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={config.enduranceCharges}
                    onChange={(e) => updateConfig({ enduranceCharges: parseInt(e.target.value) || 0 })}
                    className="w-full px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm text-center text-gray-100"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function NotesPanel() {
  const { currentBuild, addNote, removeNote } = useBuildPlannerStore();
  const [newNote, setNewNote] = useState('');

  if (!currentBuild) return null;

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="mb-4">
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Добавить заметку..."
          rows={3}
          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-amber-500 resize-none"
        />
        <Button
          onClick={() => {
            if (newNote.trim()) {
              addNote(newNote.trim());
              setNewNote('');
            }
          }}
          size="sm"
          className="mt-2"
          disabled={!newNote.trim()}
        >
          <Plus className="h-4 w-4 mr-1" />
          Добавить
        </Button>
      </div>

      <div className="space-y-2">
        {currentBuild.notes.map((note) => (
          <div
            key={note.id}
            className={`p-3 rounded-lg border ${
              note.isAiGenerated
                ? 'bg-amber-900/10 border-amber-500/30'
                : 'bg-gray-800/50 border-gray-700'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm text-gray-300 flex-1">{note.content}</p>
              <button
                onClick={() => removeNote(note.id)}
                className="p-1 text-gray-500 hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
            <div className="flex items-center gap-2 mt-2 text-[10px] text-gray-500">
              {note.isAiGenerated && (
                <Badge variant="primary" size="sm">
                  <Sparkles className="h-2 w-2 mr-1" />
                  AI
                </Badge>
              )}
              <span>
                {new Date(note.timestamp).toLocaleString('ru-RU', {
                  day: '2-digit',
                  month: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        ))}

        {currentBuild.notes.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            Нет заметок
          </div>
        )}
      </div>
    </div>
  );
}

export default function PlannerPage() {
  const {
    currentBuild,
    savedBuilds,
    selectedTab,
    isChatOpen,
    createNewBuild,
    loadBuild,
    saveBuild,
    deleteBuild,
    setSelectedTab,
    toggleChat,
    updateFromTrends,
    recalculateStats,
  } = useBuildPlannerStore();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBuildList, setShowBuildList] = useState(false);

  // Auto-update from trends every 5 minutes
  useEffect(() => {
    if (currentBuild) {
      const interval = setInterval(() => {
        updateFromTrends();
      }, 5 * 60 * 1000);

      return () => clearInterval(interval);
    }
  }, [currentBuild, updateFromTrends]);

  // Recalculate stats when build changes
  useEffect(() => {
    if (currentBuild) {
      recalculateStats();
    }
  }, [currentBuild?.gemLinks, currentBuild?.equipment, currentBuild?.config, recalculateStats]);

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-gray-900/50">
        <div className="flex items-center gap-3">
          {/* Build Selector */}
          <div className="relative">
            <button
              onClick={() => setShowBuildList(!showBuildList)}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-lg hover:bg-gray-700"
            >
              {currentBuild ? (
                <>
                  <span className="text-sm font-medium text-gray-100">
                    {currentBuild.name}
                  </span>
                  <Badge size="sm" variant="secondary">
                    {currentBuild.config.class}
                  </Badge>
                </>
              ) : (
                <span className="text-sm text-gray-400">Выберите билд</span>
              )}
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>

            <AnimatePresence>
              {showBuildList && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-0 top-full mt-1 w-64 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50"
                >
                  <div className="p-2 border-b border-gray-800">
                    <Button
                      size="sm"
                      onClick={() => {
                        setShowBuildList(false);
                        setShowCreateModal(true);
                      }}
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Новый билд
                    </Button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {savedBuilds.map((build) => (
                      <div
                        key={build.id}
                        className={`flex items-center justify-between px-3 py-2 hover:bg-gray-800 ${
                          currentBuild?.id === build.id ? 'bg-gray-800' : ''
                        }`}
                      >
                        <button
                          onClick={() => {
                            loadBuild(build.id);
                            setShowBuildList(false);
                          }}
                          className="flex-1 text-left"
                        >
                          <div className="text-sm text-gray-100">{build.name}</div>
                          <div className="text-xs text-gray-500">
                            {build.config.class} • Lvl {build.config.level}
                          </div>
                        </button>
                        <button
                          onClick={() => deleteBuild(build.id)}
                          className="p-1 text-gray-500 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    {savedBuilds.length === 0 && (
                      <div className="px-3 py-4 text-center text-sm text-gray-500">
                        Нет сохранённых билдов
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {currentBuild && (
            <>
              <ConfigPanel />

              {/* Trend score */}
              {currentBuild.trendScore > 0 && (
                <div className="flex items-center gap-1 px-2 py-1 bg-green-900/20 rounded text-xs text-green-400">
                  <TrendingUp className="h-3 w-3" />
                  {currentBuild.trendScore}% мета
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {currentBuild && (
            <>
              <Button variant="ghost" size="sm" onClick={() => updateFromTrends()}>
                <RefreshCw className="h-4 w-4 mr-1" />
                Обновить
              </Button>
              <Button variant="ghost" size="sm" onClick={saveBuild}>
                <Save className="h-4 w-4 mr-1" />
                Сохранить
              </Button>
            </>
          )}
          <Button
            variant={isChatOpen ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleChat}
          >
            <Bot className="h-4 w-4 mr-1" />
            AI Чат
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Stats */}
        <div className="w-64 border-r border-gray-800 bg-gray-900/30 overflow-hidden flex flex-col">
          <StatsPanel />
        </div>

        {/* Center - Main Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-800">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                    selectedTab === tab.id
                      ? 'text-amber-400 border-b-2 border-amber-400'
                      : 'text-gray-400 hover:text-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            {!currentBuild ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <Package className="h-16 w-16 text-gray-700 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-400 mb-2">
                    Нет активного билда
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Создайте новый билд или загрузите существующий
                  </p>
                  <Button onClick={() => setShowCreateModal(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Создать билд
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {selectedTab === 'tree' && <PassiveTreePanel />}
                {selectedTab === 'skills' && <GemLinksEditor />}
                {selectedTab === 'items' && <EquipmentPanel />}
                {selectedTab === 'stats' && (
                  <div className="h-full overflow-y-auto p-4">
                    <StatsPanel />
                  </div>
                )}
                {selectedTab === 'notes' && <NotesPanel />}
              </>
            )}
          </div>
        </div>

        {/* Right Panel - AI Chat */}
        <AnimatePresence>
          {isChatOpen && (
            <AIChatPanel isOpen={isChatOpen} onToggle={toggleChat} />
          )}
        </AnimatePresence>
      </div>

      {/* Create Build Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <CreateBuildModal
            isOpen={showCreateModal}
            onClose={() => setShowCreateModal(false)}
            onCreate={(classId, name) => {
              createNewBuild(classId, name);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
