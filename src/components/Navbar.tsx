import React, { useEffect, useRef, useState } from 'react';
import { Locale, PortfolioContent } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  content: PortfolioContent;
}

const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  locale,
  onChangeLocale,
  content,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const navItems = [
    { id: 'experience', label: content.labels.nav.experience, href: '#experience' },
    { id: 'work', label: content.labels.nav.work, href: '#work' },
    { id: 'capabilities', label: content.labels.nav.capabilities, href: '#capabilities' },
    { id: 'contact', label: content.labels.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = '';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const isDark = theme === 'dark';

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'var(--nav-glass)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center text-lg font-semibold tracking-tight transition-opacity hover:opacity-80"
          style={{ color: 'var(--ink)' }}
        >
          <span>{content.profile.brand}</span>
          <span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className="relative inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--accent)' : 'var(--ink-muted)',
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1.5 h-[2px]"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language Switcher (EN / ID) */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex min-h-[44px] items-center rounded-sm border p-0.5"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
            }}
          >
            {(['en', 'id'] as Locale[]).map((code) => {
              const selected = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLocale(code)}
                  aria-pressed={selected}
                  className="font-mono-meta inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-sm px-2 text-xs font-semibold uppercase transition-colors"
                  style={{
                    backgroundColor: selected ? 'var(--accent)' : 'transparent',
                    color: selected ? 'var(--accent-ink)' : 'var(--ink-muted)',
                  }}
                >
                  {code}
                </button>
              );
            })}
          </div>

          {/* Animated Sun / Moon Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={
              isDark
                ? content.labels.nav.switchToLight
                : content.labels.nav.switchToDark
            }
            className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center overflow-hidden rounded-sm border transition-colors"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            {/* Sun Icon (visible in Light mode) */}
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`absolute transition-all duration-300 ease-out ${
                isDark
                  ? 'rotate-90 scale-0 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
              }`}
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>

            {/* Moon Icon (visible in Dark mode) */}
            <svg
              aria-hidden="true"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`absolute transition-all duration-300 ease-out ${
                isDark
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-0 opacity-0'
              }`}
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <a
            href={content.profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center rounded-sm border px-4 text-sm font-medium transition-colors sm:inline-flex"
            style={{
              borderColor: 'var(--ink)',
              color: 'var(--ink)',
            }}
          >
            {content.labels.nav.resume}
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-3.5 text-sm font-medium md:hidden"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <span>
              {menuOpen ? content.labels.nav.close : content.labels.nav.menu}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t px-5 py-4 md:hidden"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--border)',
          }}
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className="flex min-h-[44px] items-center justify-between border-b px-1 text-base font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      color: isActive ? 'var(--accent)' : 'var(--ink)',
                    }}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
            <li className="pt-3">
              <a
                href={content.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-sm border text-sm font-semibold"
                style={{
                  borderColor: 'var(--ink)',
                  color: 'var(--ink)',
                }}
              >
                {content.labels.nav.openFullResume}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
