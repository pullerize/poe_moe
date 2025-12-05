'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBuildPlannerStore, EquipmentItem, EquipmentSlots } from '@/lib/stores/build-planner-store';
import { UNIQUE_ITEMS } from '@/lib/data/unique-items';
import { Button } from '@/components/ui/Button';
import {
  Sword,
  Shield,
  HardHat,
  Shirt,
  Hand,
  Footprints,
  Circle,
  Gem,
  FlaskConical,
  X,
  Search,
  Plus,
} from 'lucide-react';

const SLOT_CONFIG: Record<
  keyof EquipmentSlots,
  { label: string; icon: React.ComponentType<{ className?: string }>; category?: string }
> = {
  weapon1: { label: 'Оружие 1', icon: Sword, category: 'weapon' },
  weapon2: { label: 'Оружие 2', icon: Shield, category: 'weapon' },
  helmet: { label: 'Шлем', icon: HardHat, category: 'armour' },
  body: { label: 'Нагрудник', icon: Shirt, category: 'armour' },
  gloves: { label: 'Перчатки', icon: Hand, category: 'armour' },
  boots: { label: 'Ботинки', icon: Footprints, category: 'armour' },
  belt: { label: 'Пояс', icon: Circle, category: 'accessory' },
  amulet: { label: 'Амулет', icon: Gem, category: 'accessory' },
  ring1: { label: 'Кольцо 1', icon: Circle, category: 'accessory' },
  ring2: { label: 'Кольцо 2', icon: Circle, category: 'accessory' },
  flask1: { label: 'Флакон 1', icon: FlaskConical, category: 'flask' },
  flask2: { label: 'Флакон 2', icon: FlaskConical, category: 'flask' },
  flask3: { label: 'Флакон 3', icon: FlaskConical, category: 'flask' },
  flask4: { label: 'Флакон 4', icon: FlaskConical, category: 'flask' },
  flask5: { label: 'Флакон 5', icon: FlaskConical, category: 'flask' },
};

function ItemSelector({
  slot,
  onSelect,
  onClose,
}: {
  slot: keyof EquipmentSlots;
  onSelect: (item: EquipmentItem | null) => void;
  onClose: () => void;
}) {
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState<'unique' | 'rare'>('unique');

  const slotConfig = SLOT_CONFIG[slot];
  const uniques = UNIQUE_ITEMS.filter(
    (u) =>
      u.category === slotConfig.category &&
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.nameRu?.toLowerCase().includes(search.toLowerCase()))
  );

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
        className="bg-gray-900 border border-gray-700 rounded-lg w-full max-w-md max-h-[80vh] overflow-hidden"
      >
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-100">
              Выбор: {slotConfig.label}
            </h3>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex gap-2 mb-3">
            <button
              onClick={() => setMode('unique')}
              className={`flex-1 py-1.5 text-sm rounded ${
                mode === 'unique'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              Уникальные
            </button>
            <button
              onClick={() => setMode('rare')}
              className={`flex-1 py-1.5 text-sm rounded ${
                mode === 'rare'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              Редкие
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск..."
              className="w-full pl-9 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div className="overflow-y-auto max-h-[50vh]">
          {mode === 'unique' ? (
            <>
              {uniques.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    const equipItem: EquipmentItem = {
                      id: item.id,
                      name: item.name,
                      baseType: item.baseType,
                      rarity: 'unique',
                      uniqueId: item.id,
                      itemLevel: 75,
                      requirements: item.requirements,
                      implicits: item.implicits,
                      explicits: item.explicits,
                      sockets: 6,
                    };
                    onSelect(equipItem);
                    onClose();
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-gray-800 border-b border-gray-800/50"
                >
                  <div className="text-amber-400 font-medium">{item.name}</div>
                  <div className="text-xs text-gray-500">{item.baseType}</div>
                  <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                    {item.explicits.slice(0, 2).map((e) => e.text).join(' • ')}
                  </div>
                </button>
              ))}
              {uniques.length === 0 && (
                <div className="px-4 py-8 text-center text-gray-500">
                  Уникальные предметы не найдены
                </div>
              )}
            </>
          ) : (
            <div className="p-4">
              <div className="text-center text-gray-400 mb-4">
                Создать редкий предмет
              </div>
              <Button
                onClick={() => {
                  const rareItem: EquipmentItem = {
                    id: `rare_${Date.now()}`,
                    name: `Редкий ${slotConfig.label}`,
                    baseType: 'Rare Base',
                    rarity: 'rare',
                    itemLevel: 83,
                    requirements: {},
                    implicits: [],
                    explicits: [
                      { id: 'life', text: '+100 to maximum Life', value: 100 },
                      { id: 'res1', text: '+40% Fire Resistance', value: 40 },
                      { id: 'res2', text: '+40% Cold Resistance', value: 40 },
                    ],
                    sockets: 6,
                  };
                  onSelect(rareItem);
                  onClose();
                }}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Создать редкий
              </Button>
            </div>
          )}
        </div>

        <div className="p-3 border-t border-gray-800">
          <Button
            variant="ghost"
            onClick={() => {
              onSelect(null);
              onClose();
            }}
            className="w-full"
          >
            Убрать предмет
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function EquipmentSlot({
  slot,
  item,
  onClick,
}: {
  slot: keyof EquipmentSlots;
  item: EquipmentItem | null;
  onClick: () => void;
}) {
  const config = SLOT_CONFIG[slot];
  const Icon = config.icon;

  return (
    <button
      onClick={onClick}
      className={`relative w-full aspect-square rounded-lg border-2 transition-all hover:border-amber-500/50 ${
        item
          ? item.rarity === 'unique'
            ? 'border-amber-600/50 bg-amber-900/20'
            : 'border-yellow-600/50 bg-yellow-900/20'
          : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
      }`}
    >
      {item ? (
        <div className="absolute inset-1 flex flex-col items-center justify-center text-center p-1">
          <Icon
            className={`h-6 w-6 mb-1 ${
              item.rarity === 'unique' ? 'text-amber-400' : 'text-yellow-400'
            }`}
          />
          <div
            className={`text-[10px] font-medium leading-tight line-clamp-2 ${
              item.rarity === 'unique' ? 'text-amber-400' : 'text-yellow-400'
            }`}
          >
            {item.name}
          </div>
        </div>
      ) : (
        <div className="absolute inset-1 flex flex-col items-center justify-center">
          <Icon className="h-6 w-6 text-gray-600 mb-1" />
          <div className="text-[9px] text-gray-600">{config.label}</div>
        </div>
      )}
    </button>
  );
}

export function EquipmentPanel() {
  const { currentBuild, equipItem } = useBuildPlannerStore();
  const [selectedSlot, setSelectedSlot] = useState<keyof EquipmentSlots | null>(
    null
  );

  if (!currentBuild) {
    return (
      <div className="p-4 text-center text-gray-500">
        Создайте билд для редактирования экипировки
      </div>
    );
  }

  const equipment = currentBuild.equipment;

  return (
    <div className="h-full overflow-y-auto p-4">
      <h3 className="text-lg font-semibold text-gray-100 mb-4">Экипировка</h3>

      {/* Character paper doll layout */}
      <div className="max-w-sm mx-auto">
        {/* Top row - Weapons and Helmet */}
        <div className="grid grid-cols-3 gap-2 mb-2">
          <EquipmentSlot
            slot="weapon1"
            item={equipment.weapon1}
            onClick={() => setSelectedSlot('weapon1')}
          />
          <EquipmentSlot
            slot="helmet"
            item={equipment.helmet}
            onClick={() => setSelectedSlot('helmet')}
          />
          <EquipmentSlot
            slot="weapon2"
            item={equipment.weapon2}
            onClick={() => setSelectedSlot('weapon2')}
          />
        </div>

        {/* Middle row - Rings, Body, Amulet */}
        <div className="grid grid-cols-4 gap-2 mb-2">
          <EquipmentSlot
            slot="ring1"
            item={equipment.ring1}
            onClick={() => setSelectedSlot('ring1')}
          />
          <div className="col-span-2">
            <EquipmentSlot
              slot="body"
              item={equipment.body}
              onClick={() => setSelectedSlot('body')}
            />
          </div>
          <EquipmentSlot
            slot="amulet"
            item={equipment.amulet}
            onClick={() => setSelectedSlot('amulet')}
          />
        </div>

        {/* Gloves, Belt, Ring2 */}
        <div className="grid grid-cols-3 gap-2 mb-2">
          <EquipmentSlot
            slot="gloves"
            item={equipment.gloves}
            onClick={() => setSelectedSlot('gloves')}
          />
          <EquipmentSlot
            slot="belt"
            item={equipment.belt}
            onClick={() => setSelectedSlot('belt')}
          />
          <EquipmentSlot
            slot="ring2"
            item={equipment.ring2}
            onClick={() => setSelectedSlot('ring2')}
          />
        </div>

        {/* Boots */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div />
          <EquipmentSlot
            slot="boots"
            item={equipment.boots}
            onClick={() => setSelectedSlot('boots')}
          />
          <div />
        </div>

        {/* Flasks */}
        <div className="border-t border-gray-800 pt-4">
          <h4 className="text-sm font-medium text-gray-400 mb-2">Флаконы</h4>
          <div className="grid grid-cols-5 gap-2">
            {(['flask1', 'flask2', 'flask3', 'flask4', 'flask5'] as const).map(
              (flask) => (
                <EquipmentSlot
                  key={flask}
                  slot={flask}
                  item={equipment[flask]}
                  onClick={() => setSelectedSlot(flask)}
                />
              )
            )}
          </div>
        </div>
      </div>

      {/* Selected item details */}
      {currentBuild.equipment.body && (
        <div className="mt-6 p-3 bg-gray-800/50 rounded-lg">
          <h4 className="text-sm font-medium text-amber-400 mb-2">
            {currentBuild.equipment.body.name}
          </h4>
          <div className="space-y-1">
            {currentBuild.equipment.body.explicits.map((mod, i) => (
              <div key={i} className="text-xs text-blue-400">
                {mod.text}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Item selector modal */}
      <AnimatePresence>
        {selectedSlot && (
          <ItemSelector
            slot={selectedSlot}
            onSelect={(item) => equipItem(selectedSlot, item)}
            onClose={() => setSelectedSlot(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
