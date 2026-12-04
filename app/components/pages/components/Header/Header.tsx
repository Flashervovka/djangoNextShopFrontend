'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { useSidebar } from '@/components/ui/sidebar';

const navItems = [
  { href: '/', label: 'Главная' },
  { href: '/contacts', label: 'Контакты' },
  { href: '/about', label: 'О нас' },
  { href: '/delivery', label: 'Доставка' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { toggleSidebar } = useSidebar();

  // Закрытие по клику вне меню и по Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <header className="relative z-50 flex shrink-0 items-center justify-between gap-4 border-b bg-white py-3">
      {/* ЛЕВАЯ ЧАСТЬ: бургер сайдбара (только мобиль) + лого */}
      <div className="flex items-center gap-3 pl-4">
        {/* Мобильный вариант: бейдж SM открывает/закрывает сайдбар */}
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Открыть меню категорий"
          className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-600 text-sm font-bold text-white transition-colors hover:bg-emerald-700 md:hidden"
        >
          SM
        </button>
      </div>

      {/* ДЕСКТОП-МЕНЮ */}
      <nav className="hidden items-center gap-1 md:flex">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-emerald-700"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* ПРАВАЯ ЧАСТЬ: бургер дропдауна (мобиль) + корзина */}
      <div className="flex items-center gap-2 pr-4">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label="Открыть меню"
          className="grid h-9 w-9 place-items-center rounded-lg bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200 md:hidden"
        >
          {isOpen ? (
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
        >
          Корзина
        </button>
      </div>

      {/* МОБИЛЬНЫЙ ДРОПДАУН */}
      {isOpen && (
        <div
          ref={menuRef}
          className="absolute inset-x-0 top-full z-40 border-b bg-white shadow-lg md:hidden"
        >
          <nav className="flex flex-col p-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-emerald-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
