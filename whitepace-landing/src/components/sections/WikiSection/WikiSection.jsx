import { useEffect, useMemo, useRef } from 'react';
import PropTypes from 'prop-types';
import Panel from '../../common/Panel/Panel';
import Button from '../../common/Button/Button';
import Select from '../../common/Select/Select';
import SearchInput from '../../common/SearchInput/SearchInput';
import Pagination from '../../common/Pagination/Pagination';
import Loader from '../../common/Loader/Loader';
import ErrorMessage from '../../common/ErrorMessage/ErrorMessage';
import EmptyState from '../../common/EmptyState/EmptyState';
import ItemCard from '../../wiki/ItemCard/ItemCard';
import CategoryFilter from '../../wiki/CategoryFilter/CategoryFilter';
import useDebounce from '../../../hooks/useDebounce';
import useFetch from '../../../hooks/useFetch';
import useUrlFilters from '../../../hooks/useUrlFilters';
import useDocumentTitle from '../../../hooks/useDocumentTitle';
import { fetchItems } from '../../../services/wikiApi';
import { sortValues } from '../../../data/items';
import { sortItems } from '../../../utils/sortItems';
import { useLanguage } from '../../../context/LanguageContext';
import { format } from '../../../utils/localize';
import './WikiSection.css';

const ITEMS_PER_PAGE = 6;
const SEARCH_DELAY_MS = 500;
const FILTER_DEFAULTS = { category: 'all', sort: 'default', page: '1', q: '' };

function WikiSection({ categories }) {
  const { language, locale, ui: t } = useLanguage();
  const { values, update, reset, hasActive } = useUrlFilters(FILTER_DEFAULTS);

  const activeCategory = categories.includes(values.category) ? values.category : FILTER_DEFAULTS.category;
  const sortBy = sortValues.includes(values.sort) ? values.sort : FILTER_DEFAULTS.sort;
  const currentPage = Math.max(1, parseInt(values.page, 10) || 1);
  const debouncedQuery = useDebounce(values.q, SEARCH_DELAY_MS);
  const previousPage = useRef(currentPage);

  const requestKey = `${activeCategory}|${debouncedQuery}|${language}`;
  const { data, loading, error, refetch } = useFetch(requestKey, (signal) =>
    fetchItems({ category: activeCategory, query: debouncedQuery, language }, signal)
  );

  useDocumentTitle(activeCategory === categories[0] ? t.wiki.pageTitle : format(t.wiki.pageTitleCategory, { category: t.categories[activeCategory] }));

  useEffect(() => {
    if (previousPage.current === currentPage) return;
    previousPage.current = currentPage;
    document.getElementById('wiki')?.scrollIntoView({ behavior: 'smooth' });
  }, [currentPage]);

  const sortedItems = useMemo(() => sortItems(data ?? [], sortBy, locale), [data, sortBy, locale]);
  const totalPages = Math.max(1, Math.ceil(sortedItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * ITEMS_PER_PAGE;
  const pageItems = sortedItems.slice(pageStart, pageStart + ITEMS_PER_PAGE);
  const sortOptions = sortValues.map((value) => ({ value, label: t.sort.options[value] }));

  const renderItems = () => {
    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={t.wiki.loadError} onRetry={refetch} />;
    if (pageItems.length === 0) return <EmptyState message={t.wiki.empty} />;
    return (
      <>
        <div className="wiki-grid">
          {pageItems.map((item) => (
            <ItemCard key={item.id} item={item} t={t} />
          ))}
        </div>
        <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={(p) => update({ page: p })} t={t.pagination} />
      </>
    );
  };

  return (
    <Panel id="wiki" title={t.wiki.title} subtitle={t.wiki.subtitle} span={12}>
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelect={(category) => update({ category, page: 1 })}
        labels={t.categories}
      />
      <div className="wiki-toolbar">
        <SearchInput value={values.q} onChange={(q) => update({ q, page: 1 }, true)} label={t.search.label} placeholder={t.search.placeholder} />
        <Select value={sortBy} options={sortOptions} onChange={(sort) => update({ sort, page: 1 })} label={t.sort.label} />
        {hasActive && (
          <Button variant="outline" onClick={reset}>
            {t.wiki.reset}
          </Button>
        )}
      </div>
      {renderItems()}
    </Panel>
  );
}

WikiSection.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default WikiSection;
