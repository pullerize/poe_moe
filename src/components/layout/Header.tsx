'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';
import {
  Menu,
  X,
  Sword,
  BookOpen,
  Calculator,
  Search,
  Github,
  ExternalLink,
  PlusCircle,
  Compass,
  Sparkles,
  Bot,
  Layers,
} from 'lucide-react';

const navLinks = [
  { href: '/planner', label: 'Планнер', icon: Layers },
  { href: '/builds', label: 'Билды', icon: Compass },
  { href: '/generator', label: 'AI', icon: Bot },
  { href: '/recommend', label: 'Подбор', icon: Sparkles },
  { href: '/calculator', label: 'Калькулятор', icon: Calculator },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/95 backdrop-blur supports-[backdrop-filter]:bg-gray-950/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-shadow">
                <Sword className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-950" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-100 group-hover:text-amber-400 transition-colors">
                PoE2 Builder
              </h1>
              <p className="text-xs text-gray-500">Patch 0.3.0</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg',
                    'text-sm font-medium text-gray-400',
                    'hover:text-gray-100 hover:bg-gray-800/50',
                    'transition-colors duration-200'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-5 w-5" />
            </Button>

            {/* External Links */}
            <div className="hidden lg:flex items-center gap-2">
              <a
                href="https://poe2db.tw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-500 hover:text-gray-300 flex items-center gap-1"
              >
                poe2db
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://maxroll.gg/poe2"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-500 hover:text-gray-300 flex items-center gap-1"
              >
                maxroll
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex"
            >
              <Button variant="ghost" size="icon">
                <Github className="h-5 w-5" />
              </Button>
            </a>

            {/* CTA Button */}
            <Link href="/planner">
              <Button size="sm" className="hidden sm:flex">
                <Layers className="h-4 w-4 mr-2" />
                Планнер
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-gray-800"
          >
            <nav className="container mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-lg',
                      'text-sm font-medium text-gray-400',
                      'hover:text-gray-100 hover:bg-gray-800/50',
                      'transition-colors duration-200'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-gray-800">
                <Link href="/builder" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full">
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Создать новый билд
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
