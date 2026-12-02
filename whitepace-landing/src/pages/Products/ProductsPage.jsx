import { useEffect, useMemo, useRef } from 'react';
import PageLayout from '../../components/layout/PageLayout/PageLayout';
import SearchInput from '../../components/common/SearchInput/SearchInput';
import Select from '../../components/common/Select/Select';
import Pagination from '../../components/common/Pagination/Pagination';
import ErrorMessage from '../../components/common/ErrorMessage/ErrorMessage';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import withLoading from '../../components/common/withLoading/withLoading';
import ProductList from '../../components/product/ProductList/ProductList';
import ProductFilters from '../../components/product/ProductFilters/ProductFilters';
import useDebounce from '../../hooks/useDebounce';
import useFetch from '../../hooks/useFetch';
import useUrlFilters from '../../hooks/useUrlFilters';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useLanguage } from '../../context/LanguageContext';
import { productsApi } from '../../services/api';
import { productCategories, productSorts } from '../../data/shop';
import { requestErrorText } from '../../utils/helpers';
import { format } from '../../utils/localize';

const ProductListWithLoading = withLoading(ProductList);

const PAGE_SIZE = 8;
const SEARCH_DELAY_MS = 400;
const FILTER_DEFAULTS = { q: '', category: 'all', sort: 'default', minPrice: '', maxPrice: '', inStock: '', page: '1' };

function ProductsPage() {
  const { language, ui } = useLanguage();
  const t = ui.shop;
  const searchRef = useRef(null);
  const { values, update, reset, hasActive } = useUrlFilters(FILTER_DEFAULTS);

  const category = productCategories.includes(values.category) ? values.category : 'all';
  const sort = productSorts.includes(values.sort) ? values.sort : 'default';
  const page = Math.max(1, parseInt(values.page, 10) || 1);

  useDocumentTitle(category === 'all' ? t.pageTitle : format(t.pageTitleCategory, { category: t.categories[category] }));

  const requestParams = JSON.stringify({
    q: values.q.trim(),
    category,
    sort,
    lang: language,
    minPrice: values.minPrice,
    maxPrice: values.maxPrice,
    inStock: values.inStock === '1' ? 'true' : '',
  });
  const debouncedParams = useDebounce(requestParams, SEARCH_DELAY_MS);
  const { data, loading, error, refetch } = useFetch(`products?${debouncedParams}`, (signal) =>
    productsApi.list(JSON.parse(debouncedParams), signal)
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName;
      if (e.key !== '/' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const products = useMemo(() => data ?? [], [data]);
  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(() => products.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE), [products, safePage]);

  const sortOptions = productSorts.map((value) => ({ value, label: t.sort.options[value] }));
  const isWaiting = loading || requestParams !== debouncedParams;

  const handleFilterChange = (patch) => {
    const normalized = 'inStock' in patch ? { ...patch, inStock: patch.inStock ? '1' : '' } : patch;
    update({ ...normalized, page: 1 }, 'minPrice' in patch || 'maxPrice' in patch);
  };

  const renderContent = () => {
    if (error) return <ErrorMessage message={`${t.loadError}. ${requestErrorText(error, ui.common)}`} onRetry={refetch} />;
    if (!isWaiting && products.length === 0) return <EmptyState message={t.empty} />;
    return <ProductListWithLoading isLoading={isWaiting && products.length === 0} products={pageItems} />;
  };

  return (
    <PageLayout
      header={
        <>
          <div className="page-title">
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
          <div className="page-toolbar">
            <SearchInput
              ref={searchRef}
              label={t.search.label}
              placeholder={t.search.placeholder}
              hint={t.search.hint}
              value={values.q}
              onChange={(q) => update({ q, page: 1 }, true)}
            />
            <Select label={t.sort.label} options={sortOptions} value={sort} onChange={(next) => update({ sort: next, page: 1 })} />
          </div>
        </>
      }
      sidebar={
        <ProductFilters
          categories={productCategories}
          values={{ category, minPrice: values.minPrice, maxPrice: values.maxPrice, inStock: values.inStock === '1' }}
          onChange={handleFilterChange}
          onReset={reset}
          hasActive={hasActive}
          t={t}
        />
      }
      footer={
        <div className="page-footer-row">
          <span aria-live="polite">{!isWaiting && !error && format(t.found, { count: products.length })}</span>
          <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={(p) => update({ page: p })} t={ui.pagination} />
        </div>
      }
    >
      {renderContent()}
    </PageLayout>
  );
}

export default ProductsPage;
