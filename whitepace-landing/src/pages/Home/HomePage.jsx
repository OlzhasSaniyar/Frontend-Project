import { useMemo } from 'react';
import Panel from '../../components/common/Panel/Panel';
import LinkGrid from '../../components/common/LinkGrid/LinkGrid';
import Button from '../../components/common/Button/Button';
import ErrorMessage from '../../components/common/ErrorMessage/ErrorMessage';
import DataLoader from '../../components/common/DataLoader/DataLoader';
import withLoading from '../../components/common/withLoading/withLoading';
import ItemCard from '../../components/wiki/ItemCard/ItemCard';
import ProductList from '../../components/product/ProductList/ProductList';
import HeroSection from '../../components/sections/HeroSection/HeroSection';
import StatsSection from '../../components/sections/StatsSection/StatsSection';
import CommentsSection from '../../components/sections/CommentsSection/CommentsSection';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useLanguage } from '../../context/LanguageContext';
import { productsApi } from '../../services/api';
import { stats, nextDevlogDate } from '../../data/site';
import { items } from '../../data/items';
import { guides, locations, mechanics, npcs, bosses } from '../../data/portals';
import { requestErrorText } from '../../utils/helpers';
import { withLabels, withTexts } from '../../utils/localize';

const NEW_ITEMS_COUNT = 3;
const NEW_PRODUCTS_COUNT = 4;

const ProductListWithLoading = withLoading(ProductList);

const loadNewProducts = (signal) => productsApi.list({ sort: 'newest' }, signal);

function HomePage() {
  const { ui, content } = useLanguage();

  useDocumentTitle(ui.home.pageTitle);

  const newItems = useMemo(
    () => withTexts(items, content.items).filter((i) => !i.isLocked).slice(-NEW_ITEMS_COUNT).reverse(),
    [content]
  );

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
      <Panel title={ui.shop.newTitle} subtitle={ui.shop.newSubtitle} span={12}>
        <DataLoader loadData={loadNewProducts}>
          {(products, loading, error, retry) =>
            error ? (
              <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={retry} />
            ) : (
              <ProductListWithLoading isLoading={loading} products={(products ?? []).slice(0, NEW_PRODUCTS_COUNT)} />
            )
          }
        </DataLoader>
        <p className="home-more">
          <Button to="/products">{ui.shop.toShop}</Button>
        </p>
      </Panel>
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
          {newItems.map((item) => (
            <ItemCard key={item.id} item={item} t={ui} />
          ))}
        </div>
        <p className="home-more">
          <Button to="/wiki">{ui.home.allItems}</Button>
        </p>
      </Panel>
    </div>
  );
}

export default HomePage;
