'use client';

import { useBuildPlannerStore, CharacterStats } from '@/lib/stores/build-planner-store';
import { motion } from 'framer-motion';
import {
  Sword,
  Shield,
  Heart,
  Zap,
  Flame,
  Droplet,
  Wind,
  Skull,
  Target,
  Activity,
  TrendingUp,
  Clock,
} from 'lucide-react';

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return Math.round(num).toString();
}

function StatBar({
  label,
  value,
  max,
  color,
  suffix = '',
}: {
  label: string;
  value: number;
  max: number;
  color: string;
  suffix?: string;
}) {
  const percent = Math.min((value / max) * 100, 100);

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-gray-400">{label}</span>
        <span className="text-gray-100">
          {Math.round(value)}
          {suffix}
        </span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.3 }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}

function ResistanceBar({
  type,
  value,
  icon: Icon,
  color,
}: {
  type: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  const capped = Math.min(value, 75);
  const overcap = Math.max(0, value - 75);

  return (
    <div className="flex items-center gap-2">
      <Icon className={`h-4 w-4 ${color}`} />
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-gray-400">{type}</span>
          <span className={value >= 75 ? 'text-green-400' : 'text-red-400'}>
            {value}%{overcap > 0 && <span className="text-gray-500"> (+{overcap})</span>}
          </span>
        </div>
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${value >= 75 ? 'bg-green-500' : value >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
            style={{ width: `${Math.min(value, 75) / 75 * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function StatsPanel() {
  const { currentBuild, isCalculating } = useBuildPlannerStore();

  if (!currentBuild) {
    return (
      <div className="p-4 text-center text-gray-500">
        Создайте билд для просмотра статистики
      </div>
    );
  }

  const stats = currentBuild.calculatedStats;

  return (
    <div className="h-full overflow-y-auto">
      {/* DPS Section */}
      <div className="p-4 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-gray-100 mb-3 flex items-center gap-2">
          <Sword className="h-4 w-4 text-red-400" />
          Урон
        </h3>

        <div className="text-center mb-4">
          <motion.div
            key={stats.dps}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-3xl font-bold text-amber-400"
          >
            {formatNumber(stats.dps)}
          </motion.div>
          <div className="text-xs text-gray-500">DPS</div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-gray-400">Атака/сек</div>
            <div className="text-gray-100 font-medium">{stats.attackSpeed.toFixed(2)}</div>
          </div>
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-gray-400">Крит шанс</div>
            <div className="text-gray-100 font-medium">{stats.critChance.toFixed(1)}%</div>
          </div>
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-gray-400">Крит множитель</div>
            <div className="text-gray-100 font-medium">{stats.critMultiplier}%</div>
          </div>
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-gray-400">Шанс попадания</div>
            <div className="text-gray-100 font-medium">{stats.hitChance}%</div>
          </div>
        </div>
      </div>

      {/* Defense Section */}
      <div className="p-4 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-gray-100 mb-3 flex items-center gap-2">
          <Shield className="h-4 w-4 text-blue-400" />
          Защита
        </h3>

        <div className="space-y-3">
          <StatBar
            label="Здоровье"
            value={stats.life}
            max={10000}
            color="bg-red-500"
          />
          {stats.energyShield > 0 && (
            <StatBar
              label="Энергощит"
              value={stats.energyShield}
              max={5000}
              color="bg-cyan-500"
            />
          )}
          <StatBar
            label="Броня"
            value={stats.armour}
            max={50000}
            color="bg-yellow-600"
          />
          <StatBar
            label="Уклонение"
            value={stats.evasion}
            max={50000}
            color="bg-green-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3 text-xs">
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-gray-400">Блок</div>
            <div className="text-gray-100 font-medium">{stats.blockChance}%</div>
          </div>
          <div className="bg-gray-800/50 rounded p-2">
            <div className="text-gray-400">Spell Block</div>
            <div className="text-gray-100 font-medium">{stats.spellBlockChance}%</div>
          </div>
        </div>
      </div>

      {/* Resistances */}
      <div className="p-4 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-gray-100 mb-3 flex items-center gap-2">
          <Zap className="h-4 w-4 text-yellow-400" />
          Сопротивления
        </h3>

        <div className="space-y-3">
          <ResistanceBar
            type="Огонь"
            value={stats.fireRes}
            icon={Flame}
            color="text-red-400"
          />
          <ResistanceBar
            type="Холод"
            value={stats.coldRes}
            icon={Droplet}
            color="text-blue-400"
          />
          <ResistanceBar
            type="Молния"
            value={stats.lightningRes}
            icon={Zap}
            color="text-yellow-400"
          />
          <ResistanceBar
            type="Хаос"
            value={stats.chaosRes}
            icon={Skull}
            color="text-purple-400"
          />
        </div>
      </div>

      {/* Attributes */}
      <div className="p-4 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-gray-100 mb-3 flex items-center gap-2">
          <Activity className="h-4 w-4 text-green-400" />
          Атрибуты
        </h3>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-red-900/20 rounded p-2">
            <div className="text-lg font-bold text-red-400">{stats.strength}</div>
            <div className="text-[10px] text-gray-500">Сила</div>
          </div>
          <div className="bg-green-900/20 rounded p-2">
            <div className="text-lg font-bold text-green-400">{stats.dexterity}</div>
            <div className="text-[10px] text-gray-500">Ловкость</div>
          </div>
          <div className="bg-blue-900/20 rounded p-2">
            <div className="text-lg font-bold text-blue-400">{stats.intelligence}</div>
            <div className="text-[10px] text-gray-500">Интеллект</div>
          </div>
        </div>
      </div>

      {/* Misc Stats */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-100 mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-purple-400" />
          Прочее
        </h3>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-gray-800/50 rounded p-2 flex items-center gap-2">
            <Heart className="h-3 w-3 text-red-400" />
            <div>
              <div className="text-gray-400">Реген жизни</div>
              <div className="text-gray-100">{stats.lifeRegen}/сек</div>
            </div>
          </div>
          <div className="bg-gray-800/50 rounded p-2 flex items-center gap-2">
            <Droplet className="h-3 w-3 text-blue-400" />
            <div>
              <div className="text-gray-400">Мана</div>
              <div className="text-gray-100">{Math.round(stats.mana)}</div>
            </div>
          </div>
          <div className="bg-gray-800/50 rounded p-2 flex items-center gap-2">
            <Wind className="h-3 w-3 text-cyan-400" />
            <div>
              <div className="text-gray-400">Скорость</div>
              <div className="text-gray-100">{stats.movementSpeed}%</div>
            </div>
          </div>
          <div className="bg-gray-800/50 rounded p-2 flex items-center gap-2">
            <Clock className="h-3 w-3 text-amber-400" />
            <div>
              <div className="text-gray-400">Spirit</div>
              <div className="text-gray-100">{stats.spirit}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Calculating indicator */}
      {isCalculating && (
        <div className="fixed bottom-4 left-4 bg-amber-600 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          Пересчёт...
        </div>
      )}
    </div>
  );
}
