import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import Panel from '../../ui/Panel/Panel';
import Modal from '../../ui/Modal/Modal';
import Card from '../../wiki/Card/Card';
import CategoryFilter from '../../wiki/CategoryFilter/CategoryFilter';
import SearchBar from '../../wiki/SearchBar/SearchBar';
import SortDropdown from '../../wiki/SortDropdown/SortDropdown';
import Pagination from '../../wiki/Pagination/Pagination';
import ItemDetails from '../../wiki/ItemDetails/ItemDetails';
import { fetchItems } from '../../../api/fakeApi';
import { sortValues } from '../../../data/items';
import { sortItems } from '../../../utils/sortItems';
import { format } from '../../../utils/localize';
import './WikiSection.css';

const ITEMS_PER_PAGE = 6;
const SEARCH_DELAY_MS = 500;

function WikiSection({ categories, favoriteIds, onToggleFavorite, language, locale, t, searchInput, onSearchChange, activeCategory, onCategoryChange }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [loadedItems, setLoadedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const previousPage = useRef(currentPage);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput);
      setCurrentPage(1);
    }, SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [searchInput]);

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
    setCurrentPage(1);
  }, [activeCategory]);

  useEffect(() => {
    if (previousPage.current === currentPage) return;
    previousPage.current = currentPage;
    document.getElementById('wiki')?.scrollIntoView({ behavior: 'smooth' });
  }, [currentPage]);

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const sortedItems = sortItems(loadedItems, sortBy, locale);
  const totalPages = Math.max(1, Math.ceil(sortedItems.length / ITEMS_PER_PAGE));
  const pageStart = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = sortedItems.slice(pageStart, pageStart + ITEMS_PER_PAGE);

  const sortOptions = sortValues.map((value) => ({ value, label: t.sort.options[value] }));
  const selectedItem = loadedItems.find((i) => i.id === selectedItemId) ?? null;
  const closeModal = () => setSelectedItemId(null);

  return (
    <Panel id="wiki" title={t.wiki.title} subtitle={t.wiki.subtitle} span={12}>
      <CategoryFilter categories={categories} activeCategory={activeCategory} onSelect={onCategoryChange} labels={t.categories} />
      <div className="wiki-toolbar">
        <SearchBar value={searchInput} onChange={onSearchChange} label={t.search.label} placeholder={t.search.placeholder} />
        <SortDropdown value={sortBy} options={sortOptions} onChange={handleSortChange} label={t.sort.label} />
      </div>
      {isLoading && <p className="wiki-status">{t.wiki.loading}</p>}
      {!isLoading && hasError && <p className="wiki-status wiki-status--error">{t.wiki.loadError}</p>}
      {!isLoading && !hasError && pageItems.length === 0 && <p className="wiki-status">{t.wiki.empty}</p>}
      {!isLoading && !hasError && pageItems.length > 0 && (
        <div className="wiki-grid">
          {pageItems.map((i) => (
            <Card
              key={i.id}
              title={i.title}
              description={i.description}
              imageUrl={i.imageUrl}
              rating={i.rating}
              reviewsCount={i.reviewsCount}
              badgeLabel={i.badgeLabel}
              badgeColor={i.badgeColor}
              isLocked={i.isLocked}
              isFavorite={favoriteIds.includes(i.id)}
              onToggleFavorite={() => onToggleFavorite(i)}
              onDetails={() => setSelectedItemId(i.id)}
              t={t}
            />
          ))}
        </div>
      )}
      {!isLoading && !hasError && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} t={t.pagination} />}
      <Modal isOpen={selectedItem !== null} title={selectedItem ? selectedItem.title : ''} onClose={closeModal} t={t.modal}>
        {selectedItem && (
          <ItemDetails
            item={selectedItem}
            isFavorite={favoriteIds.includes(selectedItem.id)}
            onToggleFavorite={() => onToggleFavorite(selectedItem)}
            onClose={closeModal}
            t={t}
          />
        )}
      </Modal>
    </Panel>
  );
}

WikiSection.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  favoriteIds: PropTypes.arrayOf(PropTypes.number).isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  language: PropTypes.string.isRequired,
  locale: PropTypes.string.isRequired,
  t: PropTypes.object.isRequired,
  searchInput: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  activeCategory: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
};

export default WikiSection;
