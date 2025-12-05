'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { BuildFilters } from '@/components/filters/BuildFilters';
import { META_BUILDS } from '@/lib/data/meta-builds';
import {
  Sword,
  Zap,
  Shield,
  TrendingUp,
  Filter,
  Grid,
  List,
  PlusCircle,
  Search,
  Heart,
  Eye,
  Sparkles,
} from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Популярности' },
  { value: 'newest', label: 'Новизне' },
  { value: 'dps', label: 'DPS' },
  { value: 'budget', label: 'Бюджету' },
];

const budgetLabels: Record<string, { label: string; color: string }> = {
  starter: { label: 'Стартер', color: 'starter' },
  budget: { label: 'Бюджет', color: 'budget' },
  medium: { label: 'Средний', color: 'medium' },
  expensive: { label: 'Дорогой', color: 'expensive' },
  mirror: { label: 'Элитный', color: 'mirror' },
};

const difficultyLabels: Record<string, string> = {
  beginner: 'Для новичков',
  intermediate: 'Средне',
  advanced: 'Сложно',
  expert: 'Эксперт',
};

// Convert META_BUILDS to display format
const BUILDS_DATA = META_BUILDS.map((build) => ({
  id: build.id,
  name: build.name,
  nameRu: build.nameRu,
  description: `${build.class} ${build.ascendancy} с основным скиллом ${build.mainSkill}. ${build.tags.includes('league_starter') ? 'Отличный лига-стартер.' : ''} ${build.tags.includes('beginner_friendly') ? 'Подходит для новичков.' : ''}`.trim(),
  class: build.class,
  classRu: build.class,
  ascendancy: build.ascendancy,
  ascendancyRu: build.ascendancy,
  budget: build.budget.toUpperCase(),
  difficulty: build.difficulty.toUpperCase(),
  ratings: {
    clearSpeed: build.targetStats.clearSpeed,
    bossKilling: build.targetStats.bossKilling,
    survivability: build.targetStats.survivability,
  },
  playstyles: build.playstyle.map(p => p.toUpperCase()),
  dps: build.targetStats.dps,
  life: build.targetStats.life,
  views: Math.floor(Math.random() * 50000) + 1000,
  likes: Math.floor(Math.random() * 3000) + 100,
  author: build.author || 'Community',
  updatedAt: build.updatedAt.toISOString().split('T')[0],
  isFeatured: build.tags.includes('league_starter') || build.tags.includes('beginner_friendly'),
  tags: build.tags,
  mainSkill: build.mainSkill,
}));

export default function BuildsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBuilds = useMemo(() => {
    let builds = [...BUILDS_DATA];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      builds = builds.filter(
        (b) =>
          b.name.toLowerCase().includes(query) ||
          b.nameRu?.toLowerCase().includes(query) ||
          b.class.toLowerCase().includes(query) ||
          b.ascendancy.toLowerCase().includes(query) ||
          b.mainSkill.toLowerCase().includes(query) ||
          b.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    // Sort
    switch (sortBy) {
      case 'dps':
        builds.sort((a, b) => b.dps - a.dps);
        break;
      case 'budget':
        const budgetOrder = ['STARTER', 'BUDGET', 'MEDIUM', 'EXPENSIVE', 'MIRROR'];
        builds.sort((a, b) => budgetOrder.indexOf(a.budget) - budgetOrder.indexOf(b.budget));
        break;
      case 'newest':
        builds.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        break;
      default:
        builds.sort((a, b) => b.views - a.views);
    }

    return builds;
  }, [searchQuery, sortBy]);

  const featuredBuilds = useMemo(() => {
    return filteredBuilds.filter((b) => b.isFeatured).slice(0, 3);
  }, [filteredBuilds]);

  const formatDps = (dps: number) => {
    if (dps >= 1_000_000) return `${(dps / 1_000_000).toFixed(1)}M`;
    if (dps >= 1_000) return `${(dps / 1_000).toFixed(0)}K`;
    return dps.toString();
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-100">Билды PoE2</h1>
              <p className="text-gray-500 mt-1">
                Найдите идеальный билд для вашего стиля игры
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/recommend">
                <Button variant="outline">
                  <Sparkles className="h-4 w-4 mr-2" />
                  AI Подбор
                </Button>
              </Link>
              <Link href="/builder">
                <Button>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Создать билд
                </Button>
              </Link>
            </div>
          </div>

          {/* Search & Sort */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Поиск билдов..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-600"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:outline-none focus:border-amber-600"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    По {option.label}
                  </option>
                ))}
              </select>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              >
                {viewMode === 'grid' ? (
                  <List className="h-4 w-4" />
                ) : (
                  <Grid className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-2" />
                Фильтры
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <BuildFilters variant="sidebar" />
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Featured Builds */}
            {featuredBuilds.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-amber-400" />
                  Рекомендуемые билды
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featuredBuilds.map((build, i) => (
                    <motion.div
                      key={build.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Link href={`/builds/${build.id}`}>
                        <Card className="h-full hover:border-amber-600/50 transition-all cursor-pointer group relative overflow-hidden">
                          <div className="absolute top-0 right-0 px-2 py-1 bg-amber-600 text-xs font-medium rounded-bl-lg">
                            Featured
                          </div>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="w-12 h-12 rounded-lg bg-amber-600/20 flex items-center justify-center flex-shrink-0">
                                <Sword className="h-6 w-6 text-amber-400" />
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-semibold text-gray-100 group-hover:text-amber-400 transition-colors truncate">
                                  {build.name}
                                </h3>
                                <p className="text-sm text-gray-500">
                                  {build.classRu} • {build.ascendancyRu}
                                </p>
                              </div>
                            </div>

                            <p className="text-sm text-gray-400 line-clamp-2 mb-3">
                              {build.description}
                            </p>

                            <div className="grid grid-cols-3 gap-2 mb-3">
                              <RatingMini
                                icon={<Zap className="h-3 w-3 text-yellow-400" />}
                                value={build.ratings.clearSpeed}
                              />
                              <RatingMini
                                icon={<Sword className="h-3 w-3 text-red-400" />}
                                value={build.ratings.bossKilling}
                              />
                              <RatingMini
                                icon={<Shield className="h-3 w-3 text-blue-400" />}
                                value={build.ratings.survivability}
                              />
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <Badge
                                variant={budgetLabels[build.budget.toLowerCase()]?.color as any}
                                size="sm"
                              >
                                {budgetLabels[build.budget.toLowerCase()]?.label}
                              </Badge>
                              <span className="text-amber-400 font-medium">
                                {formatDps(build.dps)} DPS
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* All Builds */}
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-4">
                Все билды ({filteredBuilds.length})
              </h2>

              {filteredBuilds.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Билды не найдены</p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => setSearchQuery('')}
                  >
                    Сбросить поиск
                  </Button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredBuilds.map((build, i) => (
                    <motion.div
                      key={build.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link href={`/builds/${build.id}`}>
                        <Card className="h-full hover:border-amber-600/50 transition-all cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0">
                                <Sword className="h-5 w-5 text-gray-400 group-hover:text-amber-400 transition-colors" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <h3 className="font-semibold text-gray-100 group-hover:text-amber-400 transition-colors truncate">
                                  {build.name}
                                </h3>
                                <p className="text-xs text-gray-500">
                                  {build.classRu} • {build.ascendancyRu}
                                </p>
                              </div>
                              <Badge
                                variant={budgetLabels[build.budget.toLowerCase()]?.color as any}
                                size="sm"
                              >
                                {budgetLabels[build.budget.toLowerCase()]?.label}
                              </Badge>
                            </div>

                            <div className="grid grid-cols-3 gap-2 mb-3">
                              <RatingMini
                                icon={<Zap className="h-3 w-3 text-yellow-400" />}
                                value={build.ratings.clearSpeed}
                              />
                              <RatingMini
                                icon={<Sword className="h-3 w-3 text-red-400" />}
                                value={build.ratings.bossKilling}
                              />
                              <RatingMini
                                icon={<Shield className="h-3 w-3 text-blue-400" />}
                                value={build.ratings.survivability}
                              />
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1 mb-3">
                              {build.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="text-xs px-2 py-0.5 bg-gray-800 text-gray-400 rounded"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-800">
                              <div className="flex items-center gap-3">
                                <span className="flex items-center gap-1">
                                  <Eye className="h-3.5 w-3.5" />
                                  {build.views.toLocaleString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Heart className="h-3.5 w-3.5" />
                                  {build.likes.toLocaleString()}
                                </span>
                              </div>
                              <span className="text-amber-400 font-medium">
                                {formatDps(build.dps)}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredBuilds.map((build, i) => (
                    <motion.div
                      key={build.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link href={`/builds/${build.id}`}>
                        <Card className="hover:border-amber-600/50 transition-all cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0">
                                <Sword className="h-5 w-5 text-gray-400 group-hover:text-amber-400 transition-colors" />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold text-gray-100 group-hover:text-amber-400 transition-colors">
                                    {build.name}
                                  </h3>
                                  <Badge
                                    variant={budgetLabels[build.budget.toLowerCase()]?.color as any}
                                    size="sm"
                                  >
                                    {budgetLabels[build.budget.toLowerCase()]?.label}
                                  </Badge>
                                </div>
                                <p className="text-sm text-gray-500">
                                  {build.classRu} • {build.ascendancyRu} • by{' '}
                                  {build.author}
                                </p>
                              </div>

                              <div className="hidden sm:flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-1 text-yellow-400">
                                  <Zap className="h-4 w-4" />
                                  {build.ratings.clearSpeed}
                                </div>
                                <div className="flex items-center gap-1 text-red-400">
                                  <Sword className="h-4 w-4" />
                                  {build.ratings.bossKilling}
                                </div>
                                <div className="flex items-center gap-1 text-blue-400">
                                  <Shield className="h-4 w-4" />
                                  {build.ratings.survivability}
                                </div>
                              </div>

                              <div className="text-right">
                                <div className="text-amber-400 font-medium">
                                  {formatDps(build.dps)} DPS
                                </div>
                                <div className="text-xs text-gray-500 flex items-center gap-2 justify-end">
                                  <span className="flex items-center gap-1">
                                    <Eye className="h-3 w-3" />
                                    {build.views.toLocaleString()}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Heart className="h-3 w-3" />
                                    {build.likes}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function RatingMini({ icon, value }: { icon: React.ReactNode; value: number }) {
  return (
    <div className="flex items-center gap-1 text-xs">
      {icon}
      <span className="text-gray-400">{value}/10</span>
    </div>
  );
}
