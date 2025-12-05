'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getBuildById } from '@/lib/data/meta-builds';
import { getGemById } from '@/lib/data/skill-gems';
import { getUniqueById } from '@/lib/data/unique-items';
import {
  Sword,
  Shield,
  Zap,
  Target,
  ArrowLeft,
  BookOpen,
  Gem,
  Package,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Coins,
  User,
  Calendar,
} from 'lucide-react';

export default function BuildPage() {
  const params = useParams();
  const buildId = params.id as string;

  const build = getBuildById(buildId);

  if (!build) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-100 mb-2">Билд не найден</h1>
            <p className="text-gray-400 mb-6">
              Билд с ID "{buildId}" не существует в базе данных.
            </p>
            <Link href="/builds">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Вернуться к списку билдов
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const mainGem = getGemById(build.mainSkill);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link href="/builds" className="inline-flex items-center text-gray-400 hover:text-gray-200 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Назад к списку билдов
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="primary">{build.class}</Badge>
                <Badge variant="secondary">{build.ascendancy}</Badge>
                <Badge
                  variant={
                    build.budget === 'starter'
                      ? 'starter'
                      : build.budget === 'budget'
                      ? 'budget'
                      : 'medium'
                  }
                >
                  {build.budget === 'starter' && 'Стартер'}
                  {build.budget === 'budget' && 'Бюджетный'}
                  {build.budget === 'medium' && 'Средний'}
                  {build.budget === 'expensive' && 'Дорогой'}
                  {build.budget === 'mirror' && 'Миррор'}
                </Badge>
                <Badge variant="secondary">
                  {build.difficulty === 'beginner' && 'Для новичков'}
                  {build.difficulty === 'intermediate' && 'Средняя сложность'}
                  {build.difficulty === 'advanced' && 'Продвинутый'}
                  {build.difficulty === 'expert' && 'Эксперт'}
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-100">
                {build.name}
              </h1>
              {build.nameRu && (
                <p className="text-lg text-gray-400 mt-1">{build.nameRu}</p>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <BookOpen className="h-4 w-4 mr-2" />
                Экспорт
              </Button>
              <Button size="sm">
                <Target className="h-4 w-4 mr-2" />
                Использовать билд
              </Button>
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            {build.author && (
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {build.author}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Patch {build.patch}
            </span>
            <span className="flex items-center gap-1">
              <Coins className="h-4 w-4" />
              {build.estimatedCost.min}-{build.estimatedCost.max} Divine
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-amber-400" />
                    Характеристики билда
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-gray-800 rounded-lg">
                      <Zap className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-100">
                        {build.targetStats.clearSpeed}/10
                      </div>
                      <div className="text-sm text-gray-500">Скорость клира</div>
                    </div>
                    <div className="text-center p-4 bg-gray-800 rounded-lg">
                      <Sword className="h-6 w-6 text-red-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-100">
                        {build.targetStats.bossKilling}/10
                      </div>
                      <div className="text-sm text-gray-500">Убийство боссов</div>
                    </div>
                    <div className="text-center p-4 bg-gray-800 rounded-lg">
                      <Shield className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-100">
                        {build.targetStats.survivability}/10
                      </div>
                      <div className="text-sm text-gray-500">Выживаемость</div>
                    </div>
                    <div className="text-center p-4 bg-gray-800 rounded-lg">
                      <Target className="h-6 w-6 text-amber-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-100">
                        {(build.targetStats.dps / 1000000).toFixed(1)}M
                      </div>
                      <div className="text-sm text-gray-500">DPS</div>
                    </div>
                  </div>

                  {/* Target Stats Details */}
                  <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Жизнь:</span>
                      <span className="text-green-400">{build.targetStats.life.toLocaleString()}</span>
                    </div>
                    {build.targetStats.energyShield && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">ES:</span>
                        <span className="text-blue-400">{build.targetStats.energyShield.toLocaleString()}</span>
                      </div>
                    )}
                    {build.targetStats.armour && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Броня:</span>
                        <span className="text-gray-300">{build.targetStats.armour.toLocaleString()}</span>
                      </div>
                    )}
                    {build.targetStats.evasion && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Уклонение:</span>
                        <span className="text-gray-300">{build.targetStats.evasion.toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  {/* Resistances */}
                  <div className="mt-4 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <span className="text-sm text-gray-400">Огонь:</span>
                      <span className="text-sm text-gray-200">{build.targetStats.resistances.fire}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-cyan-500 rounded-full" />
                      <span className="text-sm text-gray-400">Холод:</span>
                      <span className="text-sm text-gray-200">{build.targetStats.resistances.cold}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                      <span className="text-sm text-gray-400">Молния:</span>
                      <span className="text-sm text-gray-200">{build.targetStats.resistances.lightning}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full" />
                      <span className="text-sm text-gray-400">Хаос:</span>
                      <span className="text-sm text-gray-200">{build.targetStats.resistances.chaos}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Gem Setups */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gem className="h-5 w-5 text-amber-400" />
                    Гемы и связки
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {build.gemSetups.map((setup, index) => {
                      const gem = getGemById(setup.mainGem);
                      return (
                        <div
                          key={index}
                          className={`p-4 rounded-lg border ${
                            setup.priority === 1
                              ? 'border-amber-600/50 bg-amber-900/10'
                              : 'border-gray-700 bg-gray-800/50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={setup.priority === 1 ? 'primary' : 'secondary'}
                                size="sm"
                              >
                                {setup.slot === 'body' && 'Тело'}
                                {setup.slot === 'helmet' && 'Шлем'}
                                {setup.slot === 'gloves' && 'Перчатки'}
                                {setup.slot === 'boots' && 'Ботинки'}
                                {setup.slot === 'weapon1' && 'Оружие'}
                                {setup.slot === 'weapon2' && 'Оффхенд'}
                              </Badge>
                              {setup.priority === 1 && (
                                <span className="text-xs text-amber-400">Основной скилл</span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-2">
                            <div className="px-3 py-1 rounded bg-red-900/30 border border-red-700/50 text-red-300 text-sm font-medium">
                              {gem?.name || setup.mainGem}
                            </div>
                            {setup.supportGems.map((supportId) => {
                              const supportGem = getGemById(supportId);
                              return (
                                <div
                                  key={supportId}
                                  className="px-3 py-1 rounded bg-gray-700/50 border border-gray-600/50 text-gray-300 text-sm"
                                >
                                  {supportGem?.name || supportId}
                                </div>
                              );
                            })}
                          </div>

                          {setup.notes && (
                            <p className="text-sm text-gray-500 mt-2">{setup.notes}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Equipment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-amber-400" />
                    Экипировка
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(build.equipment).map(([slot, item]) => {
                      if (!item) return null;
                      const uniqueItem = item.uniqueItem ? getUniqueById(item.uniqueItem) : null;

                      return (
                        <div
                          key={slot}
                          className="p-3 rounded-lg border border-gray-700 bg-gray-800/50"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-300 capitalize">
                              {slot === 'weapon1' && 'Оружие'}
                              {slot === 'weapon2' && 'Щит/Оффхенд'}
                              {slot === 'helmet' && 'Шлем'}
                              {slot === 'body' && 'Тело'}
                              {slot === 'gloves' && 'Перчатки'}
                              {slot === 'boots' && 'Ботинки'}
                              {slot === 'belt' && 'Пояс'}
                              {slot === 'amulet' && 'Амулет'}
                              {slot === 'ring1' && 'Кольцо 1'}
                              {slot === 'ring2' && 'Кольцо 2'}
                              {slot.startsWith('flask') && `Флакон ${slot.slice(-1)}`}
                            </span>
                            <Badge
                              variant={
                                item.priority === 'required'
                                  ? 'primary'
                                  : item.priority === 'important'
                                  ? 'secondary'
                                  : 'secondary'
                              }
                              size="sm"
                            >
                              {item.priority === 'required' && 'Обязательно'}
                              {item.priority === 'important' && 'Важно'}
                              {item.priority === 'nice_to_have' && 'Опционально'}
                            </Badge>
                          </div>

                          {uniqueItem ? (
                            <div>
                              <span className="text-amber-400 font-medium">
                                {uniqueItem.name}
                              </span>
                              {item.alternatives && item.alternatives.length > 0 && (
                                <p className="text-xs text-gray-500 mt-1">
                                  Альтернативы: {item.alternatives.join(', ')}
                                </p>
                              )}
                            </div>
                          ) : item.rareRequirements ? (
                            <div>
                              <span className="text-yellow-400 font-medium">Rare</span>
                              {item.rareRequirements.baseType && (
                                <span className="text-gray-400 text-sm ml-2">
                                  ({item.rareRequirements.baseType})
                                </span>
                              )}
                              <div className="mt-1 text-xs text-gray-500">
                                {item.rareRequirements.requiredMods.slice(0, 3).map((mod, i) => (
                                  <div key={i}>• {mod}</div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <span className="text-gray-500">Любой</span>
                          )}

                          {item.notes && (
                            <p className="text-xs text-gray-500 mt-2 italic">{item.notes}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Leveling Guide */}
            {build.levelingGuide && build.levelingGuide.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-amber-400" />
                      Гайд по прокачке
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {build.levelingGuide.map((step, index) => (
                        <div
                          key={index}
                          className="flex gap-4 p-3 rounded-lg border border-gray-700 bg-gray-800/50"
                        >
                          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-600/20 border border-amber-600/50 flex items-center justify-center">
                            <span className="text-amber-400 font-bold">{step.level}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-wrap gap-1 mb-2">
                              {step.skills.map((skill) => (
                                <Badge key={skill} variant="primary" size="sm">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                            <div className="text-sm text-gray-400 mb-1">
                              Приоритет пассивок: {step.passivesPriority.join(' → ')}
                            </div>
                            {step.notes && (
                              <p className="text-sm text-gray-500">{step.notes}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Теги</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {build.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Playstyle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Стиль игры</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {build.playstyle.map((style) => (
                      <div key={style} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <span className="text-gray-300 capitalize">{style}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Content Focus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Подходит для</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {build.contentFocus.map((content) => (
                      <div key={content} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-amber-400" />
                        <span className="text-gray-300 capitalize">
                          {content === 'mapping' && 'Маппинг'}
                          {content === 'bossing' && 'Боссинг'}
                          {content === 'league_start' && 'Старт лиги'}
                          {content === 'delve' && 'Delve'}
                          {content === 'heist' && 'Heist'}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Main Skill Info */}
            {mainGem && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Основной скилл</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-amber-400 mb-1">{mainGem.name}</h4>
                    {mainGem.nameRu && (
                      <p className="text-sm text-gray-500 mb-2">{mainGem.nameRu}</p>
                    )}
                    <p className="text-sm text-gray-400 mb-3">{mainGem.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {mainGem.tags.slice(0, 5).map((tag) => (
                        <Badge key={tag} variant="secondary" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
