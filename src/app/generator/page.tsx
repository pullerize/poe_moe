'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import {
  Sparkles,
  Send,
  Loader2,
  Bot,
  User,
  Wand2,
  MessageSquare,
  Zap,
  RotateCcw,
  Copy,
  Check,
  ChevronDown,
  Sword,
  Target,
  Shield,
  Flame,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  {
    icon: Sword,
    label: 'Билд для новичка',
    prompt: 'Создай простой и эффективный билд для новичка на старте лиги. Бюджет минимальный, сложность низкая.',
  },
  {
    icon: Target,
    label: 'Быстрый маппинг',
    prompt: 'Создай билд для максимально быстрого фарма карт. Нужна высокая скорость передвижения и клира.',
  },
  {
    icon: Shield,
    label: 'Танк для боссов',
    prompt: 'Создай максимально живучий билд для убийства сложных боссов. Выживаемость важнее урона.',
  },
  {
    icon: Flame,
    label: 'Максимальный DPS',
    prompt: 'Создай билд с максимальным уроном. Бюджет неограничен, готов к сложному геймплею.',
  },
];

const PLAYSTYLE_OPTIONS = [
  { id: 'melee', label: 'Ближний бой' },
  { id: 'ranged', label: 'Дальний бой' },
  { id: 'spell', label: 'Заклинания' },
  { id: 'minion', label: 'Миньоны' },
  { id: 'dot', label: 'DoT эффекты' },
];

const BUDGET_OPTIONS = [
  { id: 'starter', label: 'Стартер (0-5 Divine)' },
  { id: 'budget', label: 'Бюджетный (5-20 Divine)' },
  { id: 'medium', label: 'Средний (20-50 Divine)' },
  { id: 'expensive', label: 'Дорогой (50+ Divine)' },
];

const EXPERIENCE_OPTIONS = [
  { id: 'beginner', label: 'Новичок' },
  { id: 'casual', label: 'Казуал' },
  { id: 'experienced', label: 'Опытный' },
  { id: 'veteran', label: 'Ветеран' },
];

export default function GeneratorPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [showQuickBuild, setShowQuickBuild] = useState(false);
  const [quickBuildParams, setQuickBuildParams] = useState({
    playstyle: 'melee',
    budget: 'budget',
    experience: 'casual',
    preferences: '',
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          prompt: content,
          chatHistory: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (data.success) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.response,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `Ошибка: ${data.error || 'Не удалось получить ответ'}`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Ошибка соединения с сервером. Попробуйте позже.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const generateQuickBuild = async () => {
    setLoading(true);
    setShowQuickBuild(false);

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: `Создай билд: ${PLAYSTYLE_OPTIONS.find(p => p.id === quickBuildParams.playstyle)?.label}, ${BUDGET_OPTIONS.find(b => b.id === quickBuildParams.budget)?.label}, опыт: ${EXPERIENCE_OPTIONS.find(e => e.id === quickBuildParams.experience)?.label}${quickBuildParams.preferences ? `, пожелания: ${quickBuildParams.preferences}` : ''}`,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'quick-build',
          ...quickBuildParams,
        }),
      });

      const data = await response.json();

      if (data.success) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.response,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `Ошибка: ${data.error}`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Ошибка соединения с сервером.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const resetChat = () => {
    setMessages([]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="min-h-screen py-6">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-6">
          <Badge variant="primary" className="mb-3">
            <Sparkles className="h-3 w-3 mr-1" />
            Powered by Gemini AI
          </Badge>
          <h1 className="text-3xl font-bold text-gray-100 mb-2">
            AI Генератор билдов
          </h1>
          <p className="text-gray-400">
            Создавайте уникальные билды с помощью искусственного интеллекта
          </p>
        </div>

        {/* Quick Actions */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            {/* Quick Build Generator */}
            <Card className="mb-4">
              <CardHeader className="pb-3">
                <button
                  onClick={() => setShowQuickBuild(!showQuickBuild)}
                  className="flex items-center justify-between w-full"
                >
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Wand2 className="h-5 w-5 text-amber-400" />
                    Быстрая генерация билда
                  </CardTitle>
                  <ChevronDown
                    className={`h-5 w-5 text-gray-400 transition-transform ${
                      showQuickBuild ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </CardHeader>
              <AnimatePresence>
                {showQuickBuild && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <CardContent className="pt-0">
                      <div className="space-y-4">
                        {/* Playstyle */}
                        <div>
                          <label className="block text-sm text-gray-400 mb-2">
                            Стиль игры
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {PLAYSTYLE_OPTIONS.map((opt) => (
                              <button
                                key={opt.id}
                                onClick={() =>
                                  setQuickBuildParams((p) => ({
                                    ...p,
                                    playstyle: opt.id,
                                  }))
                                }
                                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                                  quickBuildParams.playstyle === opt.id
                                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                                    : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Budget */}
                        <div>
                          <label className="block text-sm text-gray-400 mb-2">
                            Бюджет
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {BUDGET_OPTIONS.map((opt) => (
                              <button
                                key={opt.id}
                                onClick={() =>
                                  setQuickBuildParams((p) => ({
                                    ...p,
                                    budget: opt.id,
                                  }))
                                }
                                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                                  quickBuildParams.budget === opt.id
                                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                                    : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Experience */}
                        <div>
                          <label className="block text-sm text-gray-400 mb-2">
                            Ваш опыт
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {EXPERIENCE_OPTIONS.map((opt) => (
                              <button
                                key={opt.id}
                                onClick={() =>
                                  setQuickBuildParams((p) => ({
                                    ...p,
                                    experience: opt.id,
                                  }))
                                }
                                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                                  quickBuildParams.experience === opt.id
                                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
                                    : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Additional preferences */}
                        <div>
                          <label className="block text-sm text-gray-400 mb-2">
                            Дополнительные пожелания (опционально)
                          </label>
                          <input
                            type="text"
                            value={quickBuildParams.preferences}
                            onChange={(e) =>
                              setQuickBuildParams((p) => ({
                                ...p,
                                preferences: e.target.value,
                              }))
                            }
                            placeholder="Например: хочу играть огнём, нужен freeze immune..."
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-amber-500"
                          />
                        </div>

                        <Button
                          onClick={generateQuickBuild}
                          disabled={loading}
                          className="w-full"
                        >
                          {loading ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <Wand2 className="h-4 w-4 mr-2" />
                          )}
                          Сгенерировать билд
                        </Button>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>

            {/* Quick Prompts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {QUICK_PROMPTS.map((prompt) => {
                const Icon = prompt.icon;
                return (
                  <button
                    key={prompt.label}
                    onClick={() => sendMessage(prompt.prompt)}
                    disabled={loading}
                    className="p-4 bg-gray-900 border border-gray-800 rounded-lg hover:border-amber-500/50 hover:bg-gray-800/50 transition-all text-left group"
                  >
                    <Icon className="h-6 w-6 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-sm font-medium text-gray-100">
                      {prompt.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Chat Messages */}
        <div className="mb-4">
          {messages.length > 0 && (
            <div className="flex justify-end mb-3">
              <Button variant="ghost" size="sm" onClick={resetChat}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Новый чат
              </Button>
            </div>
          )}

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex gap-3 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-5 w-5 text-amber-400" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] ${
                      message.role === 'user'
                        ? 'bg-amber-600/20 border-amber-500/30'
                        : 'bg-gray-800 border-gray-700'
                    } border rounded-lg p-4`}
                  >
                    {message.role === 'assistant' ? (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown
                          components={{
                            h2: ({ children }) => (
                              <h2 className="text-lg font-bold text-amber-400 mt-4 mb-2 first:mt-0">
                                {children}
                              </h2>
                            ),
                            h3: ({ children }) => (
                              <h3 className="text-md font-semibold text-gray-100 mt-3 mb-1">
                                {children}
                              </h3>
                            ),
                            strong: ({ children }) => (
                              <strong className="text-amber-400 font-semibold">
                                {children}
                              </strong>
                            ),
                            ul: ({ children }) => (
                              <ul className="list-disc list-inside space-y-1 text-gray-300">
                                {children}
                              </ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="list-decimal list-inside space-y-1 text-gray-300">
                                {children}
                              </ol>
                            ),
                            li: ({ children }) => (
                              <li className="text-gray-300">{children}</li>
                            ),
                            p: ({ children }) => (
                              <p className="text-gray-300 mb-2 last:mb-0">
                                {children}
                              </p>
                            ),
                            code: ({ children }) => (
                              <code className="bg-gray-900 px-1.5 py-0.5 rounded text-amber-400 text-sm">
                                {children}
                              </code>
                            ),
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-gray-100">{message.content}</p>
                    )}

                    {message.role === 'assistant' && (
                      <button
                        onClick={() =>
                          copyToClipboard(message.content, message.id)
                        }
                        className="mt-3 flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {copied === message.id ? (
                          <>
                            <Check className="h-3 w-3" />
                            Скопировано
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Копировать
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-gray-300" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-amber-400" />
                </div>
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Генерирую ответ...</span>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <Card className="sticky bottom-4">
          <CardContent className="p-3">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Спросите что-нибудь о билдах PoE2..."
                  rows={1}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-amber-500 resize-none"
                  style={{ minHeight: '48px', maxHeight: '150px' }}
                />
              </div>
              <Button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="px-4"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                Enter для отправки, Shift+Enter для новой строки
              </span>
              <span className="flex items-center gap-1">
                <Zap className="h-3 w-3" />
                Gemini 1.5 Flash
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
