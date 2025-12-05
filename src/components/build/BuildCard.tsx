'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Build } from '@/types/build';
import { BudgetTier, Difficulty, Playstyle } from '@/types/game';
import {
  Eye,
  Heart,
  Zap,
  Shield,
  Sword,
  Clock,
  ChevronRight,
  Star,
  TrendingUp,
  DollarSign,
} from 'lucide-react';

const budgetLabels: Record<BudgetTier, { label: string; color: string }> = {
  STARTER: { label: '0-5 Divine', color: 'starter' },
  BUDGET: { label: '5-20 Divine', color: 'budget' },
  MEDIUM: { label: '20-50 Divine', color: 'medium' },
  EXPENSIVE: { label: '50-150 Divine', color: 'expensive' },
  MIRROR_TIER: { label: '150+ Divine', color: 'mirror' },
};

const difficultyLabels: Record<Difficulty, { label: string; color: string }> = {
  BEGINNER: { label: 'Новичок', color: 'success' },
  EASY: { label: 'Легко', color: 'success' },
  MEDIUM: { label: 'Средне', color: 'warning' },
  HARD: { label: 'Сложно', color: 'danger' },
  EXPERT: { label: 'Эксперт', color: 'danger' },
};

const playstyleLabels: Record<Playstyle, string> = {
  MELEE: 'Ближний бой',
  RANGED: 'Дальний бой',
  SPELL_CASTER: 'Заклинатель',
  SUMMONER: 'Саммонер',
  TOTEM: 'Тотемы',
  TRAP_MINE: 'Ловушки/Мины',
  DOT: 'Урон во времени',
  CRIT: 'Крит',
  ATTACK: 'Атаки',
  ELEMENTAL: 'Элементальный',
  PHYSICAL: 'Физический',
  CHAOS: 'Хаос',
  TANK: 'Танк',
  SPEED_CLEAR: 'Быстрая чистка',
  BOSS_KILLER: 'Убийца боссов',
  LEAGUE_STARTER: 'Лига-стартер',
  ALL_ROUNDER: 'Универсал',
};

interface BuildCardProps {
  build: Build;
  onSelect?: (build: Build) => void;
  variant?: 'default' | 'compact' | 'featured';
}

export function BuildCard({ build, onSelect, variant = 'default' }: BuildCardProps) {
  const budgetInfo = budgetLabels[build.budgetTier];
  const difficultyInfo = difficultyLabels[build.difficulty];

  if (variant === 'compact') {
    return (
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="cursor-pointer"
        onClick={() => onSelect?.(build)}
      >
        <Card className="hover:border-amber-600/50 transition-colors">
          <CardContent className="p-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center">
                <Sword className="h-6 w-6 text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-100 truncate">{build.name}</h3>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>{build.gameClass.name}</span>
                  {build.ascendancy && (
                    <>
                      <span>•</span>
                      <span>{build.ascendancy.name}</span>
                    </>
                  )}
                </div>
              </div>
              <Badge variant={budgetInfo.color as any} size="sm">
                {budgetInfo.label}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (variant === 'featured') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="cursor-pointer"
        onClick={() => onSelect?.(build)}
      >
        <Card className="relative overflow-hidden border-amber-600/50 bg-gradient-to-br from-amber-900/20 to-gray-900">
          <div className="absolute top-0 right-0 px-3 py-1 bg-amber-600 text-xs font-medium rounded-bl-lg">
            Featured
          </div>
          <CardContent className="p-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-amber-600/30 to-amber-900/30 flex items-center justify-center border border-amber-600/50">
                  <Sword className="h-10 w-10 text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-amber-400">{build.name}</h3>
                  <p className="text-sm text-gray-300 mt-1">
                    {build.gameClass.name}
                    {build.ascendancy && ` • ${build.ascendancy.name}`}
                  </p>
                  <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                    {build.description}
                  </p>
                </div>
              </div>

              {/* Ratings */}
              <div className="grid grid-cols-3 gap-4">
                <RatingBar
                  icon={<Zap className="h-4 w-4 text-yellow-400" />}
                  label="Скорость"
                  value={build.ratings.clearSpeed}
                />
                <RatingBar
                  icon={<Sword className="h-4 w-4 text-red-400" />}
                  label="Боссы"
                  value={build.ratings.bossKilling}
                />
                <RatingBar
                  icon={<Shield className="h-4 w-4 text-blue-400" />}
                  label="Выживание"
                  value={build.ratings.survivability}
                />
              </div>

              {/* Meta badges */}
              <div className="flex flex-wrap gap-2">
                <Badge variant={budgetInfo.color as any}>{budgetInfo.label}</Badge>
                <Badge variant={difficultyInfo.color as any}>{difficultyInfo.label}</Badge>
                {build.playstyles.slice(0, 3).map((playstyle) => (
                  <Badge key={playstyle} variant="secondary">
                    {playstyleLabels[playstyle]}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // Default variant
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer"
      onClick={() => onSelect?.(build)}
    >
      <Card className="h-full hover:border-amber-600/50 transition-all duration-200">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border border-gray-600">
                <Sword className="h-7 w-7 text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-100">{build.name}</h3>
                <p className="text-sm text-gray-400">
                  {build.gameClass.nameRu}
                  {build.ascendancy && ` • ${build.ascendancy.nameRu}`}
                </p>
              </div>
            </div>
            {build.isFeatured && (
              <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Description */}
          {build.description && (
            <p className="text-sm text-gray-400 line-clamp-2">{build.description}</p>
          )}

          {/* Ratings */}
          <div className="grid grid-cols-3 gap-2">
            <RatingBar
              icon={<Zap className="h-3.5 w-3.5 text-yellow-400" />}
              label="Клир"
              value={build.ratings.clearSpeed}
              compact
            />
            <RatingBar
              icon={<Sword className="h-3.5 w-3.5 text-red-400" />}
              label="Боссы"
              value={build.ratings.bossKilling}
              compact
            />
            <RatingBar
              icon={<Shield className="h-3.5 w-3.5 text-blue-400" />}
              label="Танк"
              value={build.ratings.survivability}
              compact
            />
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            {build.estimatedDps && (
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>{formatDps(build.estimatedDps)} DPS</span>
              </div>
            )}
            {build.estimatedLife && (
              <div className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5 text-red-400" />
                <span>{build.estimatedLife.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-1.5">
            <Badge variant={budgetInfo.color as any} size="sm">
              <DollarSign className="h-3 w-3 mr-0.5" />
              {budgetInfo.label}
            </Badge>
            <Badge variant={difficultyInfo.color as any} size="sm">
              {difficultyInfo.label}
            </Badge>
          </div>

          {/* Playstyles */}
          <div className="flex flex-wrap gap-1">
            {build.playstyles.slice(0, 4).map((playstyle) => (
              <Badge key={playstyle} variant="secondary" size="sm">
                {playstyleLabels[playstyle]}
              </Badge>
            ))}
            {build.playstyles.length > 4 && (
              <Badge variant="secondary" size="sm">
                +{build.playstyles.length - 4}
              </Badge>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-700">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {build.views.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5" />
                {build.likes.toLocaleString()}
              </span>
            </div>
            <Button variant="ghost" size="sm" className="h-8 px-2">
              Открыть
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface RatingBarProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  compact?: boolean;
}

function RatingBar({ icon, label, value, compact }: RatingBarProps) {
  return (
    <div className={cn('space-y-1', compact && 'space-y-0.5')}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {icon}
          <span className={cn('text-gray-400', compact ? 'text-[10px]' : 'text-xs')}>
            {label}
          </span>
        </div>
        <span className={cn('font-medium', compact ? 'text-[10px]' : 'text-xs')}>
          {value}/10
        </span>
      </div>
      <div className={cn('bg-gray-700 rounded-full overflow-hidden', compact ? 'h-1' : 'h-1.5')}>
        <motion.div
          className={cn(
            'h-full rounded-full',
            value >= 8 ? 'bg-green-500' : value >= 5 ? 'bg-yellow-500' : 'bg-red-500'
          )}
          initial={{ width: 0 }}
          animate={{ width: `${value * 10}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function formatDps(dps: number): string {
  if (dps >= 1_000_000) return `${(dps / 1_000_000).toFixed(1)}M`;
  if (dps >= 1_000) return `${(dps / 1_000).toFixed(0)}K`;
  return dps.toString();
}
