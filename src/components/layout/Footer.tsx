'use client';

import Link from 'next/link';
import { Sword, Github, ExternalLink, Heart } from 'lucide-react';

const footerLinks = {
  builder: [
    { href: '/builds', label: 'Все билды' },
    { href: '/builder', label: 'Создать билд' },
    { href: '/calculator', label: 'DPS калькулятор' },
    { href: '/guides', label: 'Гайды' },
  ],
  resources: [
    { href: 'https://poe2db.tw', label: 'PoE2DB', external: true },
    { href: 'https://maxroll.gg/poe2', label: 'Maxroll', external: true },
    { href: 'https://mobalytics.gg/poe-2', label: 'Mobalytics', external: true },
    { href: 'https://www.pathofexile.com', label: 'Official Site', external: true },
  ],
  community: [
    { href: 'https://reddit.com/r/pathofexile', label: 'Reddit', external: true },
    { href: 'https://discord.gg/pathofexile', label: 'Discord', external: true },
    { href: 'https://github.com', label: 'GitHub', external: true },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                <Sword className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-100">PoE2 Builder</h3>
                <p className="text-xs text-gray-500">Path of Exile 2 Build Planner</p>
              </div>
            </Link>
            <p className="text-sm text-gray-500">
              Создавайте, делитесь и находите лучшие билды для Path of Exile 2.
              Полный билд-планер с пассивным деревом, гемами и экипировкой.
            </p>
            <p className="text-xs text-gray-600">
              Не является официальным продуктом GGG
            </p>
          </div>

          {/* Builder Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-4">Билдер</h4>
            <ul className="space-y-2">
              {footerLinks.builder.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-4">Ресурсы</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-amber-400 transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-4">Сообщество</h4>
            <ul className="space-y-2">
              {footerLinks.community.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-amber-400 transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600 text-center sm:text-left">
              © 2025 PoE2 Builder. Path of Exile is a trademark of Grinding Gear Games.
            </p>
            <div className="flex items-center gap-4">
              <p className="text-xs text-gray-600 flex items-center gap-1">
                Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for PoE community
              </p>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-400 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
