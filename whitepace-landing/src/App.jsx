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
import { navItems, socialLinks, currentUser, stats, latestPost, logo, logoDark, nextDevlogDate,banner } from './data/site';
import { categories } from './data/items';
import { comments } from './data/comments';
import { aboutText, guides, locations, mechanics, npcs, bosses } from './data/portals';
import { readJson } from './utils/storage';

const TOAST_DURATION_MS = 3000;

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [toast, setToast] = useState('');
  const [isHydrated, setIsHydrated] = useState(false);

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

  const handleToggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const handleToggleFavorite = (item) => {
    const isFavorite = favoriteIds.includes(item.id);
    setFavoriteIds(isFavorite ? favoriteIds.filter((id) => id !== item.id) : [...favoriteIds, item.id]);
    setToast(isFavorite ? `«${item.title}» убран из избранного` : `«${item.title}» добавлен в избранное`);
  };

  const currentLogo = isDarkMode ? logoDark : logo;

  return (
    <div className={isDarkMode ? 'app app--dark' : 'app'}>
      <ParallaxBanner src={banner.src} />
      <ScrollProgress />
      <Header
        logo={currentLogo}
        navItems={navItems}
        user={currentUser}
        buttonText="Войти"
        registerButtonText="Регистрация"
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        favoritesCount={favoriteIds.length}
      />
      <main>
        <Container maxWidth={1400}>
          <div className="portal-grid">
            <HeroSection
              heading="ELIZA;BETH: вики и девлог"
              subheading="Предметы, боссы и заметки о разработке 2D метроидвании в одном месте"
              buttonText="Читать девлог"
              deadline={nextDevlogDate}
            />
            <Panel title="Об игре" subtitle="Руководства и быстрый старт" span={8}>
              <p className="about-text">{aboutText}</p>
              <LinkGrid items={guides} columns={4} />
            </Panel>
            <StatsSection stats={stats} />
            <Panel title="Локации" subtitle="Зоны мира" span={5}>
              <LinkGrid items={locations} columns={2} />
            </Panel>
            <Panel title="Механики" span={3}>
              <LinkGrid items={mechanics} columns={1} />
            </Panel>
            <CommentsSection postTitle={latestPost.title} comments={comments} user={currentUser} />
            <Panel title="Персонажи" subtitle="Кого встретить в мире" span={5}>
              <LinkGrid items={npcs} columns={2} />
            </Panel>
            <Panel title="Боссы" subtitle="Все схватки по порядку" span={7}>
              <LinkGrid items={bosses} columns={3} />
            </Panel>
            <WikiSection categories={categories} favoriteIds={favoriteIds} onToggleFavorite={handleToggleFavorite} />
          </div>
        </Container>
      </main>
      <Footer logo={currentLogo} copyrightText="© 2026 ELIZA;BETH. Все права защищены" socialLinks={socialLinks} />
      <Toast message={toast} />
    </div>
  );
}

export default App;
