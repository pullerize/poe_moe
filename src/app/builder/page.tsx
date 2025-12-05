'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ClassSelector } from '@/components/build/ClassSelector';
import { useBuildStore } from '@/lib/stores/buildStore';
import {
  Sword,
  GitBranch,
  Gem,
  Package,
  BarChart3,
  Save,
  Share2,
  Download,
  ChevronRight,
  Sparkles,
  Heart,
  Shield,
  Zap,
  Target,
} from 'lucide-react';

type BuilderTab = 'class' | 'passives' | 'gems' | 'items' | 'stats';

const TABS: { id: BuilderTab; label: string; icon: typeof Sword }[] = [
  { id: 'class', label: 'Класс', icon: Sword },
  { id: 'passives', label: 'Пассивки', icon: GitBranch },
  { id: 'gems', label: 'Гемы', icon: Gem },
  { id: 'items', label: 'Предметы', icon: Package },
  { id: 'stats', label: 'Статы', icon: BarChart3 },
];

export default function BuilderPage() {
  const [activeTab, setActiveTab] = useState<BuilderTab>('class');
  const {
    currentBuild,
    selectedClass,
    selectedAscendancy,
    calculatedStats,
    isDirty,
    newBuild,
    saveBuild,
  } = useBuildStore();

  // Initialize new build on mount
  useEffect(() => {
    if (!currentBuild) {
      newBuild();
    }
  }, [currentBuild, newBuild]);

  const canProceed = (tab: BuilderTab): boolean => {
    switch (tab) {
      case 'class':
        return true;
      case 'passives':
        return !!selectedClass;
      case 'gems':
        return !!selectedClass;
      case 'items':
        return !!selectedClass;
      case 'stats':
        return !!selectedClass;
      default:
        return false;
    }
  };

  const handleNextStep = () => {
    const currentIndex = TABS.findIndex((t) => t.id === activeTab);
    if (currentIndex < TABS.length - 1) {
      const nextTab = TABS[currentIndex + 1];
      if (canProceed(nextTab.id)) {
        setActiveTab(nextTab.id);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 sticky top-16 z-40 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Build name */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-600/20 flex items-center justify-center">
                  <Sword className="h-4 w-4 text-amber-400" />
                </div>
                <div>
                  <input
                    type="text"
                    value={currentBuild?.name || 'Новый билд'}
                    onChange={(e) =>
                      useBuildStore.getState().updateBuildField('name', e.target.value)
                    }
                    className="bg-transparent border-none text-gray-100 font-medium focus:outline-none focus:ring-0"
                    placeholder="Название билда"
                  />
                  {selectedClass && (
                    <p className="text-xs text-gray-500">
                      {selectedClass.nameRu}
                      {selectedAscendancy && ` • ${selectedAscendancy.nameRu}`}
                    </p>
                  )}
                </div>
              </div>
              {isDirty && (
                <Badge variant="warning" size="sm">
                  Не сохранено
                </Badge>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Импорт
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Поделиться
              </Button>
              <Button size="sm" onClick={() => saveBuild()}>
                <Save className="h-4 w-4 mr-2" />
                Сохранить
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar - Tabs */}
          <div className="col-span-12 lg:col-span-2">
            <nav className="sticky top-36 space-y-1">
              {TABS.map((tab, index) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                const isDisabled = !canProceed(tab.id);

                return (
                  <button
                    key={tab.id}
                    onClick={() => !isDisabled && setActiveTab(tab.id)}
                    disabled={isDisabled}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all',
                      isActive
                        ? 'bg-amber-600/20 text-amber-400 border border-amber-600/50'
                        : isDisabled
                        ? 'text-gray-600 cursor-not-allowed'
                        : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                    )}
                  >
                    <div
                      className={cn(
                        'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium',
                        isActive
                          ? 'bg-amber-600/30 text-amber-400'
                          : isDisabled
                          ? 'bg-gray-800 text-gray-600'
                          : 'bg-gray-800 text-gray-400'
                      )}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        <span className="font-medium">{tab.label}</span>
                      </div>
                    </div>
                    {isActive && (
                      <ChevronRight className="h-4 w-4 text-amber-400" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Main Content */}
          <div className="col-span-12 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'class' && (
                  <div className="space-y-6">
                    <ClassSelector
                      onSelect={(gameClass, ascendancy) => {
                        if (ascendancy) {
                          handleNextStep();
                        }
                      }}
                    />

                    {selectedAscendancy && (
                      <div className="flex justify-end">
                        <Button onClick={handleNextStep}>
                          Далее: Пассивное дерево
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'passives' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <GitBranch className="h-5 w-5" />
                        Пассивное дерево
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
                        <div className="text-center">
                          <GitBranch className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                          <p className="text-gray-400 mb-2">
                            Интерактивное дерево пассивных навыков
                          </p>
                          <p className="text-sm text-gray-500">
                            Компонент в разработке. Используйте внешние планеры пока.
                          </p>
                          <div className="flex gap-2 justify-center mt-4">
                            <a
                              href="https://maxroll.gg/poe2/passive-tree"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button variant="outline" size="sm">
                                Maxroll Planner
                              </Button>
                            </a>
                            <a
                              href="https://poeplanner.com/poe2"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button variant="outline" size="sm">
                                PoE Planner
                              </Button>
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Ссылка на дерево пассивных навыков
                        </label>
                        <input
                          type="url"
                          placeholder="https://poeplanner.com/..."
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-600"
                        />
                      </div>

                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={() => setActiveTab('class')}>
                          Назад
                        </Button>
                        <Button onClick={() => setActiveTab('gems')}>
                          Далее: Гемы
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {activeTab === 'gems' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gem className="h-5 w-5" />
                        Настройка гемов
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {/* Main skill */}
                        <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="font-medium text-gray-200">
                              Основной скилл
                            </h3>
                            <Badge variant="primary">6L</Badge>
                          </div>
                          <div className="grid grid-cols-6 gap-2">
                            {Array.from({ length: 6 }).map((_, i) => (
                              <button
                                key={i}
                                className="aspect-square bg-gray-700 rounded-lg border-2 border-dashed border-gray-600 hover:border-amber-600 transition-colors flex items-center justify-center"
                              >
                                <Gem className="h-6 w-6 text-gray-500" />
                              </button>
                            ))}
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            Нажмите на слот чтобы добавить гем
                          </p>
                        </div>

                        {/* Auras */}
                        <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="font-medium text-gray-200">Ауры</h3>
                            <Button variant="ghost" size="sm">
                              + Добавить ауру
                            </Button>
                          </div>
                          <div className="text-center py-8 text-gray-500">
                            <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Нет добавленных аур</p>
                          </div>
                        </div>

                        {/* Utility */}
                        <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="font-medium text-gray-200">
                              Вспомогательные скиллы
                            </h3>
                            <Button variant="ghost" size="sm">
                              + Добавить
                            </Button>
                          </div>
                          <div className="text-center py-8 text-gray-500">
                            <Target className="h-8 w-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Нет добавленных скиллов</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={() => setActiveTab('passives')}>
                          Назад
                        </Button>
                        <Button onClick={() => setActiveTab('items')}>
                          Далее: Предметы
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {activeTab === 'items' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Экипировка
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                          'Шлем',
                          'Амулет',
                          'Оружие',
                          'Нагрудник',
                          'Пояс',
                          'Оффхенд',
                          'Перчатки',
                          'Кольцо 1',
                          'Кольцо 2',
                          'Сапоги',
                          'Флакон 1',
                          'Флакон 2',
                        ].map((slot) => (
                          <button
                            key={slot}
                            className="p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-amber-600 transition-colors text-left"
                          >
                            <div className="w-10 h-10 bg-gray-700 rounded-lg mb-2 flex items-center justify-center">
                              <Package className="h-5 w-5 text-gray-500" />
                            </div>
                            <p className="text-sm font-medium text-gray-300">{slot}</p>
                            <p className="text-xs text-gray-500">Нажмите для выбора</p>
                          </button>
                        ))}
                      </div>

                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={() => setActiveTab('gems')}>
                          Назад
                        </Button>
                        <Button onClick={() => setActiveTab('stats')}>
                          Далее: Статы
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {activeTab === 'stats' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Статистика билда
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Offense */}
                        <div className="space-y-4">
                          <h3 className="font-medium text-gray-200 flex items-center gap-2">
                            <Sword className="h-4 w-4 text-red-400" />
                            Урон
                          </h3>
                          <div className="space-y-2">
                            <StatRow label="DPS" value="0" />
                            <StatRow label="Скорость атаки" value="1.00/с" />
                            <StatRow label="Шанс крита" value="5.00%" />
                            <StatRow label="Множитель крита" value="150%" />
                          </div>
                        </div>

                        {/* Defense */}
                        <div className="space-y-4">
                          <h3 className="font-medium text-gray-200 flex items-center gap-2">
                            <Shield className="h-4 w-4 text-blue-400" />
                            Защита
                          </h3>
                          <div className="space-y-2">
                            <StatRow
                              label="Здоровье"
                              value={calculatedStats?.life?.toString() || '0'}
                              color="text-red-400"
                            />
                            <StatRow
                              label="Мана"
                              value={calculatedStats?.mana?.toString() || '0'}
                              color="text-blue-400"
                            />
                            <StatRow
                              label="Энергощит"
                              value={calculatedStats?.energyShield?.toString() || '0'}
                              color="text-cyan-400"
                            />
                            <StatRow label="Броня" value="0" />
                            <StatRow label="Уклонение" value="0" />
                          </div>
                        </div>

                        {/* Resistances */}
                        <div className="space-y-4">
                          <h3 className="font-medium text-gray-200 flex items-center gap-2">
                            <Zap className="h-4 w-4 text-yellow-400" />
                            Сопротивления
                          </h3>
                          <div className="space-y-2">
                            <StatRow
                              label="Огонь"
                              value={`${calculatedStats?.fireRes || 0}%`}
                              color="text-orange-400"
                            />
                            <StatRow
                              label="Холод"
                              value={`${calculatedStats?.coldRes || 0}%`}
                              color="text-cyan-400"
                            />
                            <StatRow
                              label="Молния"
                              value={`${calculatedStats?.lightningRes || 0}%`}
                              color="text-yellow-400"
                            />
                            <StatRow
                              label="Хаос"
                              value={`${calculatedStats?.chaosRes || 0}%`}
                              color="text-purple-400"
                            />
                          </div>
                        </div>

                        {/* Attributes */}
                        <div className="space-y-4">
                          <h3 className="font-medium text-gray-200 flex items-center gap-2">
                            <Heart className="h-4 w-4 text-amber-400" />
                            Атрибуты
                          </h3>
                          <div className="space-y-2">
                            <StatRow
                              label="Сила"
                              value={calculatedStats?.strength?.toString() || '0'}
                              color="text-red-400"
                            />
                            <StatRow
                              label="Ловкость"
                              value={calculatedStats?.dexterity?.toString() || '0'}
                              color="text-green-400"
                            />
                            <StatRow
                              label="Интеллект"
                              value={calculatedStats?.intelligence?.toString() || '0'}
                              color="text-blue-400"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between mt-6">
                        <Button variant="outline" onClick={() => setActiveTab('items')}>
                          Назад
                        </Button>
                        <Button onClick={() => saveBuild()}>
                          <Save className="h-4 w-4 mr-2" />
                          Сохранить билд
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Sidebar - Stats Summary */}
          <div className="col-span-12 lg:col-span-3">
            <div className="sticky top-36 space-y-4">
              {/* Quick Stats */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Быстрые статы</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400 flex items-center gap-2">
                      <Heart className="h-4 w-4 text-red-400" />
                      Здоровье
                    </span>
                    <span className="font-medium text-red-400">
                      {calculatedStats?.life || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400 flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-400" />
                      Энергощит
                    </span>
                    <span className="font-medium text-blue-400">
                      {calculatedStats?.energyShield || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400 flex items-center gap-2">
                      <Sword className="h-4 w-4 text-amber-400" />
                      DPS
                    </span>
                    <span className="font-medium text-amber-400">0</span>
                  </div>
                </CardContent>
              </Card>

              {/* Build Progress */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Прогресс билда</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <ProgressItem
                      label="Класс"
                      done={!!selectedClass}
                      value={selectedClass?.nameRu}
                    />
                    <ProgressItem
                      label="Ассенденсия"
                      done={!!selectedAscendancy}
                      value={selectedAscendancy?.nameRu}
                    />
                    <ProgressItem label="Пассивки" done={false} />
                    <ProgressItem label="Гемы" done={false} />
                    <ProgressItem label="Предметы" done={false} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatRow({
  label,
  value,
  color = 'text-gray-200',
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex items-center justify-between py-1 px-2 bg-gray-800/30 rounded">
      <span className="text-sm text-gray-400">{label}</span>
      <span className={cn('font-medium', color)}>{value}</span>
    </div>
  );
}

function ProgressItem({
  label,
  done,
  value,
}: {
  label: string;
  done: boolean;
  value?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          'w-5 h-5 rounded-full flex items-center justify-center text-xs',
          done ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-500'
        )}
      >
        {done ? '✓' : '○'}
      </div>
      <span className={cn('text-sm', done ? 'text-gray-200' : 'text-gray-500')}>
        {label}
      </span>
      {value && <span className="text-xs text-gray-500 ml-auto">{value}</span>}
    </div>
  );
}
