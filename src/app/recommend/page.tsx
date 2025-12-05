'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import {
  Sparkles,
  Zap,
  Sword,
  Shield,
  Target,
  Coins,
  Brain,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Loader2,
} from 'lucide-react';

// Types for the recommendation form
interface FormData {
  playstyle: string[];
  budget: string;
  playerExperience: string;
  contentFocus: string[];
  class?: string;
  damageType: string[];
}

interface Recommendation {
  build: {
    id: string;
    name: string;
    nameRu?: string;
    class: string;
    ascendancy: string;
    mainSkill: string;
    budget: string;
    difficulty: string;
    tags: string[];
    targetStats: {
      dps: number;
      clearSpeed: number;
      bossKilling: number;
      survivability: number;
    };
  };
  matchScore: number;
  matchReasons: string[];
  warnings?: string[];
}

const PLAYSTYLES = [
  { id: 'melee', label: 'Ближний бой', icon: Sword },
  { id: 'ranged', label: 'Дальний бой', icon: Target },
  { id: 'spell', label: 'Заклинания', icon: Sparkles },
  { id: 'minion', label: 'Миньоны', icon: Brain },
  { id: 'dot', label: 'DoT / Ailments', icon: Zap },
];

const BUDGETS = [
  { id: 'starter', label: 'Стартер', description: '0-5 Divine', color: 'text-green-400' },
  { id: 'budget', label: 'Бюджетный', description: '5-20 Divine', color: 'text-blue-400' },
  { id: 'medium', label: 'Средний', description: '20-50 Divine', color: 'text-yellow-400' },
  { id: 'expensive', label: 'Дорогой', description: '50-150 Divine', color: 'text-orange-400' },
  { id: 'unlimited', label: 'Без ограничений', description: '150+ Divine', color: 'text-red-400' },
];

const EXPERIENCE_LEVELS = [
  { id: 'new', label: 'Новичок', description: 'Первый персонаж в PoE' },
  { id: 'casual', label: 'Казуал', description: 'Играю иногда' },
  { id: 'experienced', label: 'Опытный', description: 'Знаю основы' },
  { id: 'veteran', label: 'Ветеран', description: 'Тысячи часов' },
];

const CONTENT_FOCUS = [
  { id: 'league_start', label: 'Старт лиги' },
  { id: 'mapping', label: 'Маппинг' },
  { id: 'bossing', label: 'Боссинг' },
  { id: 'delve', label: 'Delve' },
];

const DAMAGE_TYPES = [
  { id: 'physical', label: 'Физический' },
  { id: 'fire', label: 'Огонь' },
  { id: 'cold', label: 'Холод' },
  { id: 'lightning', label: 'Молния' },
  { id: 'chaos', label: 'Хаос' },
];

const CLASSES = [
  { id: 'Warrior', label: 'Warrior' },
  { id: 'Ranger', label: 'Ranger' },
  { id: 'Witch', label: 'Witch' },
  { id: 'Sorceress', label: 'Sorceress' },
  { id: 'Mercenary', label: 'Mercenary' },
  { id: 'Monk', label: 'Monk' },
  { id: 'Huntress', label: 'Huntress' },
];

export default function RecommendPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    playstyle: [],
    budget: 'budget',
    playerExperience: 'casual',
    contentFocus: [],
    damageType: [],
  });
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [error, setError] = useState<string | null>(null);

  const toggleArrayItem = (array: string[], item: string) => {
    return array.includes(item)
      ? array.filter(i => i !== item)
      : [...array, item];
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      submitRecommendation();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const submitRecommendation = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setRecommendations(data.recommendations);
        setStep(5); // Results step
      } else {
        setError(data.message || 'Ошибка при получении рекомендаций');
      }
    } catch (err) {
      setError('Не удалось подключиться к серверу');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setFormData({
      playstyle: [],
      budget: 'budget',
      playerExperience: 'casual',
      contentFocus: [],
      damageType: [],
    });
    setRecommendations([]);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="primary" className="mb-4">
            AI Powered
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
            Подбор билда
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ответьте на несколько вопросов, и наша система подберёт оптимальный билд
            под ваш стиль игры и бюджет.
          </p>
        </div>

        {/* Progress Steps */}
        {step < 5 && (
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    s === step
                      ? 'bg-amber-600 text-white'
                      : s < step
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-800 text-gray-500'
                  }`}
                >
                  {s < step ? <CheckCircle className="h-5 w-5" /> : s}
                </div>
                {s < 4 && (
                  <div
                    className={`w-12 h-1 mx-1 ${
                      s < step ? 'bg-green-600' : 'bg-gray-800'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 1: Playstyle */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle>Какой стиль игры вам нравится?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    {PLAYSTYLES.map((style) => {
                      const Icon = style.icon;
                      const isSelected = formData.playstyle.includes(style.id);
                      return (
                        <button
                          key={style.id}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              playstyle: toggleArrayItem(formData.playstyle, style.id),
                            })
                          }
                          className={`p-4 rounded-lg border-2 transition-all ${
                            isSelected
                              ? 'border-amber-500 bg-amber-500/10'
                              : 'border-gray-700 hover:border-gray-600'
                          }`}
                        >
                          <Icon
                            className={`h-8 w-8 mx-auto mb-2 ${
                              isSelected ? 'text-amber-400' : 'text-gray-400'
                            }`}
                          />
                          <div className="text-sm font-medium text-gray-100">
                            {style.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={handleNext}>
                      Далее
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Budget & Experience */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle>Ваш бюджет и опыт</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Budget */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Бюджет на экипировку
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {BUDGETS.map((budget) => (
                          <button
                            key={budget.id}
                            onClick={() =>
                              setFormData({ ...formData, budget: budget.id })
                            }
                            className={`p-3 rounded-lg border-2 transition-all text-left ${
                              formData.budget === budget.id
                                ? 'border-amber-500 bg-amber-500/10'
                                : 'border-gray-700 hover:border-gray-600'
                            }`}
                          >
                            <div className={`font-medium ${budget.color}`}>
                              {budget.label}
                            </div>
                            <div className="text-xs text-gray-500">
                              {budget.description}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Experience */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Ваш уровень опыта в PoE
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {EXPERIENCE_LEVELS.map((exp) => (
                          <button
                            key={exp.id}
                            onClick={() =>
                              setFormData({ ...formData, playerExperience: exp.id })
                            }
                            className={`p-3 rounded-lg border-2 transition-all text-left ${
                              formData.playerExperience === exp.id
                                ? 'border-amber-500 bg-amber-500/10'
                                : 'border-gray-700 hover:border-gray-600'
                            }`}
                          >
                            <div className="font-medium text-gray-100">
                              {exp.label}
                            </div>
                            <div className="text-xs text-gray-500">
                              {exp.description}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button variant="outline" onClick={handleBack}>
                      Назад
                    </Button>
                    <Button onClick={handleNext}>
                      Далее
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Content Focus */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle>На какой контент ориентируетесь?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {CONTENT_FOCUS.map((content) => {
                      const isSelected = formData.contentFocus.includes(content.id);
                      return (
                        <button
                          key={content.id}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              contentFocus: toggleArrayItem(
                                formData.contentFocus,
                                content.id
                              ),
                            })
                          }
                          className={`p-4 rounded-lg border-2 transition-all ${
                            isSelected
                              ? 'border-amber-500 bg-amber-500/10'
                              : 'border-gray-700 hover:border-gray-600'
                          }`}
                        >
                          <div className="font-medium text-gray-100">
                            {content.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={handleBack}>
                      Назад
                    </Button>
                    <Button onClick={handleNext}>
                      Далее
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 4: Additional Preferences */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle>Дополнительные предпочтения</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Damage Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Предпочитаемый тип урона (опционально)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {DAMAGE_TYPES.map((type) => (
                          <button
                            key={type.id}
                            onClick={() =>
                              setFormData({
                                ...formData,
                                damageType: toggleArrayItem(
                                  formData.damageType,
                                  type.id
                                ),
                              })
                            }
                            className={`px-3 py-2 rounded-lg border transition-all ${
                              formData.damageType.includes(type.id)
                                ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                                : 'border-gray-700 text-gray-400 hover:border-gray-600'
                            }`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Class */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Класс (опционально)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {CLASSES.map((cls) => (
                          <button
                            key={cls.id}
                            onClick={() =>
                              setFormData({
                                ...formData,
                                class: formData.class === cls.id ? undefined : cls.id,
                              })
                            }
                            className={`px-3 py-2 rounded-lg border transition-all ${
                              formData.class === cls.id
                                ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                                : 'border-gray-700 text-gray-400 hover:border-gray-600'
                            }`}
                          >
                            {cls.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button variant="outline" onClick={handleBack}>
                      Назад
                    </Button>
                    <Button onClick={handleNext} disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Анализируем...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Получить рекомендации
                        </>
                      )}
                    </Button>
                  </div>

                  {error && (
                    <div className="mt-4 p-4 bg-red-900/20 border border-red-800 rounded-lg flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                      <p className="text-red-400 text-sm">{error}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 5: Results */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <Badge variant="primary" className="mb-2">
                    {recommendations.length} билдов найдено
                  </Badge>
                  <h2 className="text-2xl font-bold text-gray-100">
                    Рекомендованные билды
                  </h2>
                </div>

                <div className="space-y-4">
                  {recommendations.map((rec, index) => (
                    <motion.div
                      key={rec.build.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card
                        className={`${
                          index === 0
                            ? 'border-amber-500/50 glow-amber'
                            : ''
                        }`}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                {index === 0 && (
                                  <Badge variant="primary" size="sm">
                                    Лучший выбор
                                  </Badge>
                                )}
                                <Badge
                                  variant={
                                    rec.build.budget === 'starter'
                                      ? 'starter'
                                      : rec.build.budget === 'budget'
                                      ? 'budget'
                                      : 'medium'
                                  }
                                  size="sm"
                                >
                                  {rec.build.budget}
                                </Badge>
                              </div>
                              <h3 className="text-xl font-bold text-gray-100">
                                {rec.build.name}
                              </h3>
                              <p className="text-gray-400">
                                {rec.build.class} • {rec.build.ascendancy}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-amber-400">
                                {rec.matchScore}%
                              </div>
                              <div className="text-xs text-gray-500">совпадение</div>
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div className="text-center p-2 bg-gray-800 rounded">
                              <Zap className="h-4 w-4 text-yellow-400 mx-auto mb-1" />
                              <div className="text-sm text-gray-100">
                                {rec.build.targetStats.clearSpeed}/10
                              </div>
                              <div className="text-xs text-gray-500">Клир</div>
                            </div>
                            <div className="text-center p-2 bg-gray-800 rounded">
                              <Sword className="h-4 w-4 text-red-400 mx-auto mb-1" />
                              <div className="text-sm text-gray-100">
                                {rec.build.targetStats.bossKilling}/10
                              </div>
                              <div className="text-xs text-gray-500">Боссы</div>
                            </div>
                            <div className="text-center p-2 bg-gray-800 rounded">
                              <Shield className="h-4 w-4 text-blue-400 mx-auto mb-1" />
                              <div className="text-sm text-gray-100">
                                {rec.build.targetStats.survivability}/10
                              </div>
                              <div className="text-xs text-gray-500">Танк</div>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {rec.build.tags.slice(0, 5).map((tag) => (
                              <Badge key={tag} variant="secondary" size="sm">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {/* Match Reasons */}
                          <div className="space-y-1 mb-4">
                            {rec.matchReasons.slice(0, 3).map((reason, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-2 text-sm text-green-400"
                              >
                                <CheckCircle className="h-4 w-4" />
                                {reason}
                              </div>
                            ))}
                          </div>

                          {/* Warnings */}
                          {rec.warnings && rec.warnings.length > 0 && (
                            <div className="space-y-1">
                              {rec.warnings.map((warning, i) => (
                                <div
                                  key={i}
                                  className="flex items-center gap-2 text-sm text-yellow-400"
                                >
                                  <AlertCircle className="h-4 w-4" />
                                  {warning}
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="mt-4 pt-4 border-t border-gray-800">
                            <Link href={`/builds/${rec.build.id}`}>
                              <Button size="sm">
                                Открыть билд
                                <ChevronRight className="h-4 w-4 ml-1" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <Button variant="outline" onClick={resetForm}>
                    Начать заново
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
