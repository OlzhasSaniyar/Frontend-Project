import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Panel from '../../ui/Panel/Panel';
import Button from '../../ui/Button/Button';
import Card from '../../wiki/Card/Card';
import CategoryFilter from '../../wiki/CategoryFilter/CategoryFilter';
import SearchBar from '../../wiki/SearchBar/SearchBar';
import SortDropdown from '../../wiki/SortDropdown/SortDropdown';
import Pagination from '../../wiki/Pagination/Pagination';
import { fetchItems } from '../../../api/fakeApi';
import { sortValues } from '../../../data/items';
import { sortItems } from '../../../utils/sortItems';
import { useLanguage } from '../../../context/LanguageContext';
import { format } from '../../../utils/localize';
import './WikiSection.css';

const ITEMS_PER_PAGE = 6;
const SEARCH_DELAY_MS = 500;

// Значения по умолчанию в URL не пишем, чтобы ссылки были короткими
const DEFAULTS = { category: 'all', sort: 'default', page: '1', q: '' };

function WikiSection({ categories }) {
  const { language, locale, ui: t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Все фильтры читаем из адресной строки: /catalog?category=weapon&sort=title-asc&q=топор&page=2
  const rawCategory = searchParams.get('category');
  const activeCategory = categories.includes(rawCategory) ? rawCategory : DEFAULTS.category;
  const rawSort = searchParams.get('sort');
  const sortBy = sortValues.includes(rawSort) ? rawSort : DEFAULTS.sort;
  const searchQuery = searchParams.get('q') ?? DEFAULTS.q;
  const currentPage = Math.max(1, parseInt(searchParams.get('page'), 10) || 1);

  const [searchInput, setSearchInput] = useState(searchQuery);
  const [loadedItems, setLoadedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const previousPage = useRef(currentPage);

  const updateParams = (patch, replace = false) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(patch).forEach(([key, value]) => {
          if (value === null || value === undefined || String(value) === DEFAULTS[key]) next.delete(key);
          else next.set(key, String(value));
        });
        return next;
      },
      { replace }
    );
  };

  // Поле поиска обновляет URL с задержкой (debounce)
  useEffect(() => {
    if (searchInput === searchQuery) return undefined;
    const timer = setTimeout(() => updateParams({ q: searchInput.trim(), page: 1 }, true), SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  // Кнопки «назад/вперёд» браузера или переход по ссылке меняют q — подтягиваем в поле ввода
  useEffect(() => {
    setSearchInput(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setHasError(false);
    fetchItems({ category: activeCategory, query: searchQuery, language }, controller.signal)
      .then((result) => {
        setLoadedItems(result);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setHasError(true);
        setIsLoading(false);
      });
    return () => controller.abort();
  }, [activeCategory, searchQuery, language]);

  useEffect(() => {
    document.title = activeCategory === categories[0] ? t.wiki.pageTitle : format(t.wiki.pageTitleCategory, { category: t.categories[activeCategory] });
  }, [activeCategory, categories, t]);

  useEffect(() => {
    if (previousPage.current === currentPage) return;
    previousPage.current = currentPage;
    document.getElementById('wiki')?.scrollIntoView({ behavior: 'smooth' });
  }, [currentPage]);

  const sortedItems = sortItems(loadedItems, sortBy, locale);
  const totalPages = Math.max(1, Math.ceil(sortedItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * ITEMS_PER_PAGE;
  const pageItems = sortedItems.slice(pageStart, pageStart + ITEMS_PER_PAGE);
  const hasFilters = searchParams.toString() !== '';

  const sortOptions = sortValues.map((value) => ({ value, label: t.sort.options[value] }));

  return (
    <Panel id="wiki" title={t.wiki.title} subtitle={t.wiki.subtitle} span={12}>
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelect={(c) => updateParams({ category: c, page: 1 })}
        labels={t.categories}
      />
      <div className="wiki-toolbar">
        <SearchBar value={searchInput} onChange={setSearchInput} label={t.search.label} placeholder={t.search.placeholder} />
        <SortDropdown value={sortBy} options={sortOptions} onChange={(v) => updateParams({ sort: v, page: 1 })} label={t.sort.label} />
        {hasFilters && <Button text={t.wiki.reset} variant="outline" onClick={() => setSearchParams({})} />}
      </div>
      {isLoading && <p className="wiki-status">{t.wiki.loading}</p>}
      {!isLoading && hasError && <p className="wiki-status wiki-status--error">{t.wiki.loadError}</p>}
      {!isLoading && !hasError && pageItems.length === 0 && <p className="wiki-status">{t.wiki.empty}</p>}
      {!isLoading && !hasError && pageItems.length > 0 && (
        <div className="wiki-grid">
          {pageItems.map((i) => (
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
              t={t}
            />
          ))}
        </div>
      )}
      {!isLoading && !hasError && (
        <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={(p) => updateParams({ page: p })} t={t.pagination} />
      )}
    </Panel>
  );
}

WikiSection.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default WikiSection;
