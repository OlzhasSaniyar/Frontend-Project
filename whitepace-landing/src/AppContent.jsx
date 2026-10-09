import { useState } from 'react';
import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import Container from './components/ui/Container/Container';
import Panel from './components/ui/Panel/Panel';
import LinkGrid from './components/ui/LinkGrid/LinkGrid';
import ParallaxBanner from './components/ui/ParallaxBanner/ParallaxBanner';
import Toast from './components/ui/Toast/Toast';
import ScrollProgress from './components/ui/ScrollProgress/ScrollProgress';
import AuthModal from './components/auth/AuthModal/AuthModal';
import HeroSection from './components/sections/HeroSection/HeroSection';
import StatsSection from './components/sections/StatsSection/StatsSection';
import WikiSection from './components/sections/WikiSection/WikiSection';
import CommentsSection from './components/sections/CommentsSection/CommentsSection';
import { stats, nextDevlogDate, banner } from './data/site';
import { categories } from './data/items';
import { guides, locations, mechanics, npcs, bosses } from './data/portals';
import { useTheme } from './context/ThemeContext';
import { useLanguage } from './context/LanguageContext';
import { useToast } from './context/ToastContext';
import { withLabels } from './utils/localize';

function AppContent() {
  const { isDarkMode } = useTheme();
  const { ui, content } = useLanguage();
  const { toast } = useToast();
  const [searchInput, setSearchInput] = useState('');
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const handleLinkSearch = (item) => {
    setActiveCategory(categories[0]);
    setSearchInput(item.label);
  };

  return (
    <div className={isDarkMode ? 'app app--dark' : 'app'}>
      <ParallaxBanner src={banner.src} />
      <ScrollProgress />
      <Header />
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
            <CommentsSection />
            <Panel title={ui.panels.characters.title} subtitle={ui.panels.characters.subtitle} span={5}>
              <LinkGrid items={withLabels(npcs, content.npcs)} columns={2} onItemClick={handleLinkSearch} />
            </Panel>
            <Panel title={ui.panels.bosses.title} subtitle={ui.panels.bosses.subtitle} span={7}>
              <LinkGrid items={withLabels(bosses, content.bosses)} columns={3} onItemClick={handleLinkSearch} />
            </Panel>
            <WikiSection
              categories={categories}
              searchInput={searchInput}
              onSearchChange={setSearchInput}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>
        </Container>
      </main>
      <Footer />
      <AuthModal />
      <Toast message={toast} />
    </div>
  );
}

export default AppContent;
