import React, { useEffect, useState } from 'react';
import { Locale, PORTFOLIO_CONTENT } from './data/portfolioData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import WorkSection from './components/WorkSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ContactSection from './components/ContactSection';
import EditorialFooter from './components/EditorialFooter';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('haaweejee-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return 'light';
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem('haaweejee-locale');
  if (stored === 'en' || stored === 'id') return stored;
  return 'en';
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  const content = PORTFOLIO_CONTENT[locale];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('haaweejee-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem('haaweejee-locale', locale);
  }, [locale]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div
      className="min-h-screen transition-colors"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
    >
      <a href="#main-content" className="skip-link">
        {content.labels.skipToContent}
      </a>
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        locale={locale}
        onChangeLocale={setLocale}
        content={content}
      />
      <main id="main-content">
        <HeroSection content={content} />
        <ExperienceSection content={content} />
        <WorkSection content={content} />
        <CapabilitiesSection content={content} />
        <ContactSection content={content} />
      </main>
      <EditorialFooter content={content} />
    </div>
  );
};

export default App;
