'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { useBuildStore } from '@/lib/stores/buildStore';
import { POE2_CLASSES, getAllAscendancies } from '@/lib/data/classes';
import { BuildFilters as BuildFiltersType } from '@/types/build';
import { BudgetTier, Difficulty, Playstyle, ContentType } from '@/types/game';
import {
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Search,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';

const BUDGET_OPTIONS: { value: BudgetTier; label: string }[] = [
  { value: 'STARTER', label: 'Стартер (0-5 Div)' },
  { value: 'BUDGET', label: 'Бюджет (5-20 Div)' },
  { value: 'MEDIUM', label: 'Средний (20-50 Div)' },
  { value: 'EXPENSIVE', label: 'Дорогой (50-150 Div)' },
  { value: 'MIRROR_TIER', label: 'Элитный (150+ Div)' },
];

const DIFFICULTY_OPTIONS: { value: Difficulty; label: string }[] = [
  { value: 'BEGINNER', label: 'Новичок' },
  { value: 'EASY', label: 'Легко' },
  { value: 'MEDIUM', label: 'Средне' },
  { value: 'HARD', label: 'Сложно' },
  { value: 'EXPERT', label: 'Эксперт' },
];

const PLAYSTYLE_OPTIONS: { value: Playstyle; label: string }[] = [
  { value: 'MELEE', label: 'Ближний бой' },
  { value: 'RANGED', label: 'Дальний бой' },
  { value: 'SPELL_CASTER', label: 'Заклинания' },
  { value: 'SUMMONER', label: 'Саммонер' },
  { value: 'TOTEM', label: 'Тотемы' },
  { value: 'DOT', label: 'DoT' },
  { value: 'CRIT', label: 'Крит' },
  { value: 'TANK', label: 'Танк' },
  { value: 'SPEED_CLEAR', label: 'Быстрая чистка' },
  { value: 'BOSS_KILLER', label: 'Босс-киллер' },
  { value: 'LEAGUE_STARTER', label: 'Лига-стартер' },
];

const CONTENT_OPTIONS: { value: ContentType; label: string }[] = [
  { value: 'mapping', label: 'Маппинг' },
  { value: 'bossing', label: 'Боссинг' },
  { value: 'delirium', label: 'Делириум' },
  { value: 'breach', label: 'Бреч' },
  { value: 'expedition', label: 'Экспедиция' },
  { value: 'sanctum', label: 'Санктум' },
  { value: 'pinnacle', label: 'Пиннакл боссы' },
];

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-700 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-3 px-2 text-sm font-medium text-gray-300 hover:text-gray-100 transition-colors"
      >
        {title}
        {isOpen ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-3 px-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MultiSelectProps {
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (selected: string[]) => void;
  columns?: number;
}

function MultiSelect({ options, selected, onChange, columns = 2 }: MultiSelectProps) {
  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div className={cn('grid gap-1.5', columns === 2 ? 'grid-cols-2' : 'grid-cols-1')}>
      {options.map((option) => {
        const isSelected = selected.includes(option.value);
        return (
          <button
            key={option.value}
            onClick={() => toggle(option.value)}
            className={cn(
              'px-2.5 py-1.5 text-xs rounded-md transition-all',
              'border text-left',
              isSelected
                ? 'bg-amber-600/20 border-amber-600/50 text-amber-400'
                : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

interface BuildFiltersProps {
  onFiltersChange?: (filters: BuildFiltersType) => void;
  variant?: 'sidebar' | 'modal' | 'inline';
}

export function BuildFilters({ onFiltersChange, variant = 'sidebar' }: BuildFiltersProps) {
  const { filters, setFilter, clearFilters } = useBuildStore();
  const [searchQuery, setSearchQuery] = useState(filters.searchQuery || '');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setFilter('searchQuery', value);
    onFiltersChange?.({ ...filters, searchQuery: value });
  };

  const handleFilterChange = <K extends keyof BuildFiltersType>(
    key: K,
    value: BuildFiltersType[K]
  ) => {
    setFilter(key, value);
    onFiltersChange?.({ ...filters, [key]: value });
  };

  const activeFiltersCount = Object.values(filters).filter(
    (v) => v !== undefined && (Array.isArray(v) ? v.length > 0 : v !== '')
  ).length;

  const FilterContent = () => (
    <div className="space-y-0">
      {/* Search */}
      <div className="p-4 border-b border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Поиск билдов..."
            className="w-full pl-9 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-600"
          />
        </div>
      </div>

      {/* Class Filter */}
      <FilterSection title="Класс">
        <MultiSelect
          options={POE2_CLASSES.map((c) => ({ value: c.id, label: c.nameRu }))}
          selected={filters.classes || []}
          onChange={(v) => handleFilterChange('classes', v)}
        />
      </FilterSection>

      {/* Ascendancy Filter */}
      {filters.classes && filters.classes.length > 0 && (
        <FilterSection title="Ассенденсия">
          <MultiSelect
            options={getAllAscendancies()
              .filter((a) => filters.classes?.includes(a.classId))
              .map((a) => ({ value: a.id, label: a.nameRu }))}
            selected={filters.ascendancies || []}
            onChange={(v) => handleFilterChange('ascendancies', v)}
            columns={1}
          />
        </FilterSection>
      )}

      {/* Budget Filter */}
      <FilterSection title="Бюджет">
        <MultiSelect
          options={BUDGET_OPTIONS}
          selected={filters.budgetTiers || []}
          onChange={(v) => handleFilterChange('budgetTiers', v as BudgetTier[])}
          columns={1}
        />
      </FilterSection>

      {/* Difficulty Filter */}
      <FilterSection title="Сложность">
        <MultiSelect
          options={DIFFICULTY_OPTIONS}
          selected={filters.difficulties || []}
          onChange={(v) => handleFilterChange('difficulties', v as Difficulty[])}
        />
      </FilterSection>

      {/* Playstyle Filter */}
      <FilterSection title="Стиль игры">
        <MultiSelect
          options={PLAYSTYLE_OPTIONS}
          selected={filters.playstyles || []}
          onChange={(v) => handleFilterChange('playstyles', v as Playstyle[])}
        />
      </FilterSection>

      {/* Content Filter */}
      <FilterSection title="Контент" defaultOpen={false}>
        <MultiSelect
          options={CONTENT_OPTIONS}
          selected={filters.contentTypes || []}
          onChange={(v) => handleFilterChange('contentTypes', v as ContentType[])}
        />
      </FilterSection>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <div className="p-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => {
              clearFilters();
              setSearchQuery('');
              onFiltersChange?.({});
            }}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Сбросить фильтры ({activeFiltersCount})
          </Button>
        </div>
      )}
    </div>
  );

  if (variant === 'inline') {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {/* Quick filters */}
        <Badge
          variant="primary"
          className="cursor-pointer hover:bg-amber-600/30"
          onClick={() => handleFilterChange('budgetTiers', ['STARTER', 'BUDGET'])}
        >
          Бюджетные
        </Badge>
        <Badge
          variant="primary"
          className="cursor-pointer hover:bg-amber-600/30"
          onClick={() => handleFilterChange('playstyles', ['LEAGUE_STARTER'])}
        >
          Лига-стартеры
        </Badge>
        <Badge
          variant="primary"
          className="cursor-pointer hover:bg-amber-600/30"
          onClick={() => handleFilterChange('playstyles', ['BOSS_KILLER'])}
        >
          Босс-киллеры
        </Badge>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowMobileFilters(true)}
          className="ml-auto"
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Фильтры
          {activeFiltersCount > 0 && (
            <Badge variant="primary" size="sm" className="ml-2">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </div>
    );
  }

  if (variant === 'modal') {
    return (
      <>
        <Button
          variant="outline"
          onClick={() => setShowMobileFilters(true)}
          className="lg:hidden"
        >
          <Filter className="h-4 w-4 mr-2" />
          Фильтры
          {activeFiltersCount > 0 && (
            <Badge variant="primary" size="sm" className="ml-2">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>

        <AnimatePresence>
          {showMobileFilters && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 z-40"
                onClick={() => setShowMobileFilters(false)}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed left-0 top-0 h-full w-80 bg-gray-900 border-r border-gray-700 z-50 overflow-y-auto"
              >
                <div className="flex items-center justify-between p-4 border-b border-gray-700">
                  <h2 className="text-lg font-semibold text-gray-100">Фильтры</h2>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 hover:bg-gray-800 rounded-md transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <FilterContent />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  // Sidebar variant (default)
  return (
    <Card className="sticky top-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Фильтры
          {activeFiltersCount > 0 && (
            <Badge variant="primary" size="sm">
              {activeFiltersCount}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <FilterContent />
      </CardContent>
    </Card>
  );
}
