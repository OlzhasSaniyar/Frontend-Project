import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Panel from '../../components/ui/Panel/Panel';
import LinkGrid from '../../components/ui/LinkGrid/LinkGrid';
import Card from '../../components/wiki/Card/Card';
import HeroSection from '../../components/sections/HeroSection/HeroSection';
import StatsSection from '../../components/sections/StatsSection/StatsSection';
import CommentsSection from '../../components/sections/CommentsSection/CommentsSection';
import { useNavigate } from 'react-router-dom';
import { stats, nextDevlogDate } from '../../data/site';
import { items } from '../../data/items';
import { guides, locations, mechanics, npcs, bosses } from '../../data/portals';
import { useLanguage } from '../../context/LanguageContext';
import { withLabels, withTexts } from '../../utils/localize';

const NEW_ITEMS_COUNT = 3;

function HomePage() {
  const { ui, content } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = ui.home.pageTitle;
  }, [ui]);

  const newItems = withTexts(items, content.items).filter((i) => !i.isLocked).slice(-NEW_ITEMS_COUNT).reverse();

  return (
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
        <LinkGrid items={withLabels(npcs, content.npcs)} columns={2} />
      </Panel>
      <Panel title={ui.panels.bosses.title} subtitle={ui.panels.bosses.subtitle} span={7}>
        <LinkGrid items={withLabels(bosses, content.bosses)} columns={3} />
      </Panel>
      <Panel title={ui.home.newTitle} subtitle={ui.home.newSubtitle} span={12}>
        <div className="wiki-grid">
          {newItems.map((i) => (
            <Card
              key={i.id}
              id={i.id}
              title={i.title}
              description={i.description}
              imageUrl={i.imageUrl}
              rating={i.rating}
              reviewsCount={i.reviewsCount}
              badgeLabel={i.badgeLabel}
              badgeColor={i.badgeColor}
              isLocked={i.isLocked}
              onDetails={() => navigate(`/item/${i.id}`)}
              t={ui}
            />
          ))}
        </div>
        <p className="home-more">
          <Link className="btn btn--primary" to="/catalog">{ui.home.allItems}</Link>
        </p>
      </Panel>
    </div>
  );
}

export default HomePage;
