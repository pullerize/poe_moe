'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { POE2_CLASSES } from '@/lib/data/classes';
import {
  Sword,
  Zap,
  Shield,
  Target,
  BookOpen,
  Calculator,
  TrendingUp,
  Users,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { META_BUILDS } from '@/lib/data/meta-builds';

// Format DPS for display
function formatDps(dps: number): string {
  if (dps >= 1000000) {
    return `${(dps / 1000000).toFixed(1)}M`;
  }
  if (dps >= 1000) {
    return `${(dps / 1000).toFixed(0)}K`;
  }
  return dps.toString();
}

// Get featured builds from real data (first 4)
const FEATURED_BUILDS = META_BUILDS.slice(0, 4).map((build) => ({
  id: build.id,
  name: build.name,
  class: build.class,
  ascendancy: build.ascendancy,
  budget: build.budget.charAt(0).toUpperCase() + build.budget.slice(1),
  ratings: {
    clear: build.targetStats.clearSpeed,
    boss: build.targetStats.bossKilling,
    tank: build.targetStats.survivability,
  },
  tags: build.tags.slice(0, 3),
  dps: formatDps(build.targetStats.dps),
}));

const QUICK_STATS = [
  { label: 'Билдов', value: '500+', icon: Sword },
  { label: 'Классов', value: '7', icon: Users },
  { label: 'Ассенденсий', value: '17', icon: Sparkles },
  { label: 'Обновлено', value: '0.3.0', icon: TrendingUp },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-600/10 blur-[120px] rounded-full" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="primary" className="mb-6">
                Patch 0.3.0 - The Third Edict
              </Badge>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="text-gradient">PoE2 Builder</span>
                <br />
                <span className="text-gray-100">Билд-планер нового поколения</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Создавайте мощные билды, находите лучшие сборки сообщества и покоряйте
                Path of Exile 2 с полным контролем над каждым аспектом вашего персонажа.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/builder">
                  <Button size="xl" className="w-full sm:w-auto glow-amber">
                    <Sword className="h-5 w-5 mr-2" />
                    Создать билд
                  </Button>
                </Link>
                <Link href="/builds">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto">
                    <Target className="h-5 w-5 mr-2" />
                    Смотреть билды
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
            >
              {QUICK_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 text-center"
                  >
                    <Icon className="h-6 w-6 text-amber-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-100">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Builds */}
      <section className="py-16 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-100">
                Популярные билды
              </h2>
              <p className="text-gray-500 mt-1">Лучшие билды для патча 0.3.0</p>
            </div>
            <Link href="/builds">
              <Button variant="ghost">
                Все билды
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_BUILDS.map((build, i) => (
              <motion.div
                key={build.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <Link href={`/builds/${build.id}`}>
                  <Card className="h-full hover:border-amber-600/50 transition-all card-hover cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-100">{build.name}</h3>
                          <p className="text-sm text-gray-500">
                            {build.class} • {build.ascendancy}
                          </p>
                        </div>
                        <Badge
                          variant={
                            build.budget === 'Starter'
                              ? 'starter'
                              : build.budget === 'Budget'
                              ? 'budget'
                              : 'medium'
                          }
                          size="sm"
                        >
                          {build.budget}
                        </Badge>
                      </div>

                      {/* Mini ratings */}
                      <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                        <div className="flex items-center gap-1">
                          <Zap className="h-3 w-3 text-yellow-400" />
                          <span className="text-gray-400">{build.ratings.clear}/10</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Sword className="h-3 w-3 text-red-400" />
                          <span className="text-gray-400">{build.ratings.boss}/10</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="h-3 w-3 text-blue-400" />
                          <span className="text-gray-400">{build.ratings.tank}/10</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {build.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-3 pt-3 border-t border-gray-800 flex items-center justify-between">
                        <span className="text-xs text-gray-500">DPS</span>
                        <span className="text-sm font-medium text-amber-400">{build.dps}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Overview */}
      <section className="py-16 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-3">
              Все классы PoE2
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              7 уникальных классов с 17 ассенденсиями. Каждый класс предлагает
              уникальный стиль игры и возможности для кастомизации.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {POE2_CLASSES.map((gameClass, i) => (
              <motion.div
                key={gameClass.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Link href={`/builds?class=${gameClass.id}`}>
                  <Card className="hover:border-amber-600/50 transition-all cursor-pointer group">
                    <CardContent className="p-4 text-center">
                      <div
                        className={`w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center transition-colors ${
                          gameClass.primaryAttr === 'STRENGTH'
                            ? 'bg-red-900/30 group-hover:bg-red-900/50'
                            : gameClass.primaryAttr === 'DEXTERITY'
                            ? 'bg-green-900/30 group-hover:bg-green-900/50'
                            : 'bg-blue-900/30 group-hover:bg-blue-900/50'
                        }`}
                      >
                        <Sword
                          className={`h-7 w-7 ${
                            gameClass.primaryAttr === 'STRENGTH'
                              ? 'text-red-400'
                              : gameClass.primaryAttr === 'DEXTERITY'
                              ? 'text-green-400'
                              : 'text-blue-400'
                          }`}
                        />
                      </div>
                      <h3 className="font-semibold text-gray-100 group-hover:text-amber-400 transition-colors">
                        {gameClass.name}
                      </h3>
                      <p className="text-sm text-gray-500">{gameClass.nameRu}</p>
                      <p className="text-xs text-gray-600 mt-2">
                        {gameClass.ascendancies.length} ассенденсий
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-3">
              Возможности билдера
            </h2>
            <p className="text-gray-500">
              Всё необходимое для создания идеального билда
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: 'Пассивное дерево',
                description:
                  'Интерактивное дерево пассивных навыков с поиском, фильтрами и автоматическим расчётом статов.',
              },
              {
                icon: Sparkles,
                title: 'Гемы и связки',
                description:
                  'Полная база всех скилл-гемов и поддержек. Настройка уровней, качества и слотов.',
              },
              {
                icon: Shield,
                title: 'Экипировка',
                description:
                  'Поиск предметов, уникальных вещей и рекомендации по экипировке для любого бюджета.',
              },
              {
                icon: Calculator,
                title: 'DPS калькулятор',
                description:
                  'Точный расчёт урона с учётом всех модификаторов, баффов и дебаффов.',
              },
              {
                icon: BookOpen,
                title: 'Гайды по прокачке',
                description:
                  'Пошаговые гайды от выбора класса до эндгейм-контента.',
              },
              {
                icon: TrendingUp,
                title: 'Фильтры и поиск',
                description:
                  'Находите билды по классу, бюджету, стилю игры и типу контента.',
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-amber-600/20 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-amber-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-100 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-400">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-4">
              Готовы создать свой билд?
            </h2>
            <p className="text-gray-400 mb-8">
              Начните прямо сейчас — это бесплатно и не требует регистрации
            </p>
            <Link href="/builder">
              <Button size="xl" className="glow-amber">
                <Sword className="h-5 w-5 mr-2" />
                Начать создание билда
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
