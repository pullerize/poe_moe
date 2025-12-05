'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBuildPlannerStore } from '@/lib/stores/build-planner-store';
import { Button } from '@/components/ui/Button';
import ReactMarkdown from 'react-markdown';
import {
  Bot,
  User,
  Send,
  Loader2,
  X,
  Minimize2,
  Maximize2,
  Sparkles,
  RefreshCw,
  Lightbulb,
  Copy,
  Check,
  Trash2,
} from 'lucide-react';

interface AIChatPanelProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function AIChatPanel({ isOpen, onToggle }: AIChatPanelProps) {
  const {
    currentBuild,
    chatMessages,
    addChatMessage,
    clearChat,
    updateFromTrends,
    applyAiBuild,
    createNewBuild,
  } = useBuildPlannerStore();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Use build's chat history if available, otherwise use global chatMessages
  const displayMessages = currentBuild?.chatHistory || chatMessages;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [displayMessages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return;

    // If no build exists, create one automatically
    let activeBuild = currentBuild;
    if (!activeBuild) {
      createNewBuild('Warrior', `AI Build ${new Date().toLocaleDateString('ru-RU')}`);
      // Get the newly created build
      activeBuild = useBuildPlannerStore.getState().currentBuild;
    }

    addChatMessage('user', content.trim());
    setInput('');
    setLoading(true);

    try {
      // Include current build context in the message
      const buildContext = activeBuild
        ? `
Current build context:
- Class: ${activeBuild.config.class}
- Ascendancy: ${activeBuild.config.ascendancy || 'Not selected'}
- Level: ${activeBuild.config.level}
- Main skills: ${activeBuild.gemLinks.map((l) => l.mainGem.gemId).filter(Boolean).join(', ') || 'None'}
- DPS: ${activeBuild.calculatedStats.dps.toLocaleString()}
- Life: ${Math.round(activeBuild.calculatedStats.life)}
- Resistances: Fire ${activeBuild.calculatedStats.fireRes}%, Cold ${activeBuild.calculatedStats.coldRes}%, Lightning ${activeBuild.calculatedStats.lightningRes}%
- Passive tree: ${activeBuild.passiveTree.maxrollUrl || 'Not set'}

IMPORTANT: When suggesting a build, ALWAYS include ALL of the following:

1. GEM LINKS - Format like this:
Body: MainSkillName + Support1 + Support2 + Support3 + Support4 + Support5
Helmet: AuraName + Support1 + Support2
Gloves: SkillName + Support1
Boots: MovementSkill + Support
Weapon: SkillName + Support1 + Support2

2. EQUIPMENT - Format like this:
Helmet: UniqueItemName
Body: UniqueItemName
Gloves: UniqueItemName
Boots: UniqueItemName
Belt: UniqueItemName
Amulet: UniqueItemName
Ring 1: UniqueItemName
Ring 2: UniqueItemName
Weapon: UniqueItemName

3. PASSIVE TREE - Provide a Maxroll passive tree link:
Passive Tree: https://maxroll.gg/poe2/passive-tree/XXXX

4. KEY PASSIVE NODES to allocate (keystones and notables):
Keystones: Resolute Technique, Iron Reflexes
Notables: Heart of Oak, Thick Skin

User question: ${content}`
        : `IMPORTANT: When suggesting a build, ALWAYS include ALL of the following:

1. GEM LINKS - Format like this:
Body: MainSkillName + Support1 + Support2 + Support3 + Support4 + Support5
Helmet: AuraName + Support1 + Support2
Gloves: SkillName + Support
Boots: MovementSkill
Weapon: SkillName + Support1

2. EQUIPMENT - Format like this:
Helmet: UniqueItemName
Body: UniqueItemName
Gloves: UniqueItemName
Boots: UniqueItemName
Belt: UniqueItemName
Amulet: UniqueItemName
Ring 1: UniqueItemName
Ring 2: UniqueItemName
Weapon: UniqueItemName

3. PASSIVE TREE - Provide a Maxroll passive tree link:
Passive Tree: https://maxroll.gg/poe2/passive-tree/XXXX

4. KEY PASSIVE NODES to allocate:
Keystones: KeystoneName1, KeystoneName2
Notables: NotableName1, NotableName2

User question: ${content}`;

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          prompt: buildContext,
          chatHistory: displayMessages.slice(-10).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      if (data.success) {
        addChatMessage('assistant', data.response);
        // Автоматически применяем данные билда из ответа AI
        const appliedResult = applyAiBuild(data.response);
        if (appliedResult) {
          const appliedParts: string[] = [];
          if (appliedResult.class) appliedParts.push(`Класс: ${appliedResult.class}`);
          if (appliedResult.gemLinks.length > 0)
            appliedParts.push(`${appliedResult.gemLinks.length} связок гемов`);
          if (Object.keys(appliedResult.equipment).length > 0)
            appliedParts.push(`${Object.keys(appliedResult.equipment).length} предметов`);
          if (appliedResult.passiveTreeUrl)
            appliedParts.push(`Дерево талантов`);
          if (appliedResult.allocatedNodes && appliedResult.allocatedNodes.length > 0)
            appliedParts.push(`${appliedResult.allocatedNodes.length} пассивных нод`);

          if (appliedParts.length > 0) {
            addChatMessage(
              'assistant',
              `✅ Автоматически применено к билду: ${appliedParts.join(', ')}`
            );
          }
        }
      } else {
        addChatMessage('assistant', `Ошибка: ${data.error}`);
      }
    } catch (error) {
      addChatMessage('assistant', 'Ошибка соединения с сервером.');
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      label: 'Создать билд',
      prompt: 'Создай мне оптимальный билд для моего класса. Укажи основной скилл, саппорты (6-link: MainSkill + Support1 + Support2...), экипировку (Body: ItemName, Helmet: ItemName...) и настройки.',
    },
    {
      label: 'Оптимизировать DPS',
      prompt: 'Как увеличить DPS моего текущего билда? Укажи конкретные гемы и предметы в формате: Body: MainSkill + Support1 + Support2...',
    },
    {
      label: 'Улучшить защиту',
      prompt: 'Как улучшить выживаемость билда? Укажи рекомендуемые предметы в формате: Helmet: ItemName, Body: ItemName...',
    },
    {
      label: 'Подобрать гемы',
      prompt: 'Какие саппорт гемы лучше использовать? Укажи в формате: Body: MainSkill + Support1 + Support2 + Support3 + Support4 + Support5',
    },
  ];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={onToggle}
        className="fixed bottom-4 right-4 w-14 h-14 bg-amber-600 hover:bg-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-600/30 z-50"
      >
        <Bot className="h-6 w-6 text-white" />
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className={`fixed right-0 top-16 bottom-0 w-96 bg-gray-900 border-l border-gray-800 flex flex-col z-40 ${
        isMinimized ? 'h-14' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-gray-900/95">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <Bot className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-100">AI Помощник</h3>
            <p className="text-xs text-gray-500">
              {currentBuild ? `Билд: ${currentBuild.name}` : 'Gemini 2.0'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => updateFromTrends()}
            className="p-2 text-gray-400 hover:text-amber-400 transition-colors"
            title="Обновить по трендам"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 text-gray-400 hover:text-gray-100 transition-colors"
          >
            {isMinimized ? (
              <Maximize2 className="h-4 w-4" />
            ) : (
              <Minimize2 className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={onToggle}
            className="p-2 text-gray-400 hover:text-gray-100 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* AI Suggestions */}
          {currentBuild?.aiSuggestions && currentBuild.aiSuggestions.length > 0 && (
            <div className="px-3 py-2 border-b border-gray-800 bg-amber-900/10">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-medium text-amber-400">
                  AI Рекомендации
                </span>
              </div>
              <div className="space-y-1">
                {currentBuild.aiSuggestions.slice(0, 2).map((suggestion, i) => (
                  <p key={i} className="text-xs text-gray-400 line-clamp-1">
                    • {suggestion}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {displayMessages.length === 0 && (
              <div className="text-center py-8">
                <Sparkles className="h-10 w-10 text-amber-400/50 mx-auto mb-3" />
                <p className="text-sm text-gray-400 mb-4">
                  Спросите меня о вашем билде
                </p>
                <div className="space-y-2">
                  {quickActions.map((action) => (
                    <button
                      key={action.label}
                      onClick={() => sendMessage(action.prompt)}
                      className="w-full px-3 py-2 text-left text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {displayMessages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-md bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="h-4 w-4 text-amber-400" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-lg p-2.5 ${
                      message.role === 'user'
                        ? 'bg-amber-600/20 border border-amber-500/30'
                        : 'bg-gray-800 border border-gray-700'
                    }`}
                  >
                    {message.role === 'assistant' ? (
                      <div className="prose prose-invert prose-xs max-w-none">
                        <ReactMarkdown
                          components={{
                            p: ({ children }) => (
                              <p className="text-xs text-gray-300 mb-1 last:mb-0">
                                {children}
                              </p>
                            ),
                            strong: ({ children }) => (
                              <strong className="text-amber-400">{children}</strong>
                            ),
                            ul: ({ children }) => (
                              <ul className="text-xs list-disc list-inside space-y-0.5 text-gray-300">
                                {children}
                              </ul>
                            ),
                            li: ({ children }) => (
                              <li className="text-xs text-gray-300">{children}</li>
                            ),
                            h3: ({ children }) => (
                              <h3 className="text-sm font-semibold text-gray-100 mt-2 mb-1">
                                {children}
                              </h3>
                            ),
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                        <div className="mt-2 flex items-center gap-2 flex-wrap">
                          <button
                            onClick={() =>
                              copyToClipboard(message.content, message.id)
                            }
                            className="text-[10px] text-gray-500 hover:text-gray-300 flex items-center gap-1"
                          >
                            {copied === message.id ? (
                              <>
                                <Check className="h-3 w-3" /> Скопировано
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" /> Копировать
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-100">{message.content}</p>
                    )}
                  </div>

                  {message.role === 'user' && (
                    <div className="w-6 h-6 rounded-md bg-gray-700 flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="h-4 w-4 text-gray-300" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-md bg-amber-500/20 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-amber-400" />
                </div>
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-2.5">
                  <Loader2 className="h-4 w-4 animate-spin text-amber-400" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-800">
            {displayMessages.length > 0 && (
              <button
                onClick={clearChat}
                className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-red-400 mb-2 transition-colors"
              >
                <Trash2 className="h-3 w-3" />
                Очистить чат
              </button>
            )}
            <div className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Спросите о билде..."
                rows={1}
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-amber-500 resize-none"
              />
              <Button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                size="sm"
                className="px-3"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
