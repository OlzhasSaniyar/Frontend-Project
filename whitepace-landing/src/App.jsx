import { useState, useEffect } from 'react';
import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import Container from './components/ui/Container/Container';
import Panel from './components/ui/Panel/Panel';
import LinkGrid from './components/ui/LinkGrid/LinkGrid';
import ParallaxBanner from './components/ui/ParallaxBanner/ParallaxBanner';

import Toast from './components/ui/Toast/Toast';
import ScrollProgress from './components/ui/ScrollProgress/ScrollProgress';
import HeroSection from './components/sections/HeroSection/HeroSection';
import StatsSection from './components/sections/StatsSection/StatsSection';
import WikiSection from './components/sections/WikiSection/WikiSection';
import CommentsSection from './components/sections/CommentsSection/CommentsSection';
import { navItems, socialLinks, currentUser, stats, logo, logoDark, nextDevlogDate, banner } from './data/site';
import { categories } from './data/items';
import { comments } from './data/comments';
import { guides, locations, mechanics, npcs, bosses } from './data/portals';
import { languages, uiTexts, contentTexts, DEFAULT_LANGUAGE } from './localization';
import { format, withLabels, withTexts } from './utils/localize';
import { readJson } from './utils/storage';

const TOAST_DURATION_MS = 3000;

const getInitialLanguage = () => {
  const saved = localStorage.getItem('language');
  return saved && uiTexts[saved] ? saved : DEFAULT_LANGUAGE;
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [toast, setToast] = useState('');
  const [isHydrated, setIsHydrated] = useState(false);
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    setFavoriteIds(readJson('favorites', []));
    const savedTheme = localStorage.getItem('theme');
    setIsDarkMode(savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) localStorage.setItem('favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds, isHydrated]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (!localStorage.getItem('theme')) setIsDarkMode(e.matches);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const ui = uiTexts[language];
  const content = contentTexts[language];
  const locale = languages.find((l) => l.code === language).locale;

  const handleToggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const handleLanguageChange = (code) => {
    setLanguage(code);
    localStorage.setItem('language', code);
  };

  const handleToggleFavorite = (item) => {
    const isFavorite = favoriteIds.includes(item.id);
    setFavoriteIds(isFavorite ? favoriteIds.filter((id) => id !== item.id) : [...favoriteIds, item.id]);
    setToast(format(isFavorite ? ui.toast.removed : ui.toast.added, { title: item.title }));
  };

  const currentLogo = isDarkMode ? logoDark : logo;
  const localizedUser = { ...currentUser, ...content.user };

  return (
    <div className={isDarkMode ? 'app app--dark' : 'app'}>
      <ParallaxBanner src={banner.src} />
      <ScrollProgress />
      <Header
        logo={currentLogo}
        navItems={withLabels(navItems, ui.nav)}
        user={localizedUser}
        buttonText={ui.header.login}
        registerButtonText={ui.header.register}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        favoritesCount={favoriteIds.length}
        languages={languages}
        language={language}
        onLanguageChange={handleLanguageChange}
        t={ui}
      />
      <main>
        <Container maxWidth={1400}>
          <div className="portal-grid">
            <HeroSection
              heading={ui.hero.heading}
              subheading={ui.hero.subheading}
              buttonText={ui.hero.readDevlog}
              deadline={nextDevlogDate}
              timerPrefix={ui.hero.timerPrefix}
              timerDone={ui.hero.timerDone}
              daysLabel={ui.hero.daysShort}
            />
            <Panel title={ui.panels.about.title} subtitle={ui.panels.about.subtitle} span={8}>
              <p className="about-text">{content.aboutText}</p>
              <LinkGrid items={withLabels(guides, content.guides)} columns={4} />
            </Panel>
            <StatsSection stats={withLabels(stats, content.stats, 'title')} t={ui.stats} />
            <Panel title={ui.panels.locations.title} subtitle={ui.panels.locations.subtitle} span={5}>
              <LinkGrid items={withLabels(locations, content.locations)} columns={2} />
            </Panel>
            <Panel title={ui.panels.mechanics.title} span={3}>
              <LinkGrid items={withLabels(mechanics, content.mechanics)} columns={1} />
            </Panel>
            <CommentsSection
              postTitle={content.latestPostTitle}
              comments={withTexts(comments, content.comments)}
              user={localizedUser}
              locale={locale}
              t={ui.comments}
            />
            <Panel title={ui.panels.characters.title} subtitle={ui.panels.characters.subtitle} span={5}>
              <LinkGrid items={withLabels(npcs, content.npcs)} columns={2} />
            </Panel>
            <Panel title={ui.panels.bosses.title} subtitle={ui.panels.bosses.subtitle} span={7}>
              <LinkGrid items={withLabels(bosses, content.bosses)} columns={3} />
            </Panel>
            <WikiSection
              categories={categories}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              language={language}
              locale={locale}
              t={ui}
            />
          </div>
        </Container>
      </main>
      <Footer logo={currentLogo} copyrightText={ui.footer.copyright} socialLinks={socialLinks} />
      <Toast message={toast} />
    </div>
  );
}

export default App;
