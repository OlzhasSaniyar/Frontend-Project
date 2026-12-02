import { useMemo } from 'react';
import PageLayout from '../../components/layout/PageLayout/PageLayout';
import Tabs from '../../components/common/Tabs/Tabs';
import Button from '../../components/common/Button/Button';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import ErrorMessage from '../../components/common/ErrorMessage/ErrorMessage';
import DataLoader from '../../components/common/DataLoader/DataLoader';
import withLoading from '../../components/common/withLoading/withLoading';
import ProductList from '../../components/product/ProductList/ProductList';
import ItemCard from '../../components/wiki/ItemCard/ItemCard';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useFavorites } from '../../context/FavoritesContext';
import { useLanguage } from '../../context/LanguageContext';
import { productsApi } from '../../services/api';
import { items } from '../../data/items';
import { requestErrorText } from '../../utils/helpers';
import { withTexts } from '../../utils/localize';

const ProductListWithLoading = withLoading(ProductList);

const loadAllProducts = (signal) => productsApi.list({}, signal);

function FavoritesPage() {
  const { ui, content } = useLanguage();
  const t = ui.favoritesPage;
  const { productIds, itemIds } = useFavorites();

  useDocumentTitle(t.pageTitle);

  const favoriteItems = useMemo(
    () => withTexts(items, content.items).filter((i) => itemIds.includes(i.id)),
    [content, itemIds]
  );

  return (
    <PageLayout
      header={
        <div className="page-title">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      }
    >
      <Tabs>
        <Tabs.List label={t.title}>
          <Tabs.Tab>{`${t.tabs.products} (${productIds.length})`}</Tabs.Tab>
          <Tabs.Tab>{`${t.tabs.items} (${itemIds.length})`}</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel>
          {productIds.length === 0 ? (
            <EmptyState message={t.emptyProducts} icon="♡">
              <Button to="/products">{t.toShop}</Button>
            </EmptyState>
          ) : (
            <DataLoader loadData={loadAllProducts}>
              {(products, loading, error, retry) =>
                error ? (
                  <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={retry} />
                ) : (
                  <ProductListWithLoading isLoading={loading} products={(products ?? []).filter((p) => productIds.includes(p.id))} />
                )
              }
            </DataLoader>
          )}
        </Tabs.Panel>

        <Tabs.Panel>
          {favoriteItems.length === 0 ? (
            <EmptyState message={t.emptyItems} icon="♡">
              <Button to="/wiki">{t.toWiki}</Button>
            </EmptyState>
          ) : (
            <div className="wiki-grid">
              {favoriteItems.map((item) => (
                <ItemCard key={item.id} item={item} t={ui} />
              ))}
            </div>
          )}
        </Tabs.Panel>
      </Tabs>
    </PageLayout>
  );
}

export default FavoritesPage;
