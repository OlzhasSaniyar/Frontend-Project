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
import { sortOptions } from '../../../data/items';
import { sortItems } from '../../../utils/sortItems';
import './WikiSection.css';

const ITEMS_PER_PAGE = 6;
const SEARCH_DELAY_MS = 500;

function WikiSection({ categories, favoriteIds, onToggleFavorite }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loadedItems, setLoadedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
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
    setError('');
    fetchItems({ category: activeCategory, query: searchQuery }, controller.signal)
      .then((result) => {
        setLoadedItems(result);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError('Не удалось загрузить предметы');
        setIsLoading(false);
      });
    return () => controller.abort();
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    document.title = activeCategory === categories[0] ? 'Вики — ELIZA;BETH' : `Вики: ${activeCategory} — ELIZA;BETH`;
  }, [activeCategory, categories]);

  useEffect(() => {
    if (previousPage.current === currentPage) return;
    previousPage.current = currentPage;
    document.getElementById('wiki')?.scrollIntoView({ behavior: 'smooth' });
  }, [currentPage]);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const sortedItems = sortItems(loadedItems, sortBy);
  const totalPages = Math.max(1, Math.ceil(sortedItems.length / ITEMS_PER_PAGE));
  const pageStart = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = sortedItems.slice(pageStart, pageStart + ITEMS_PER_PAGE);

  const closeModal = () => setSelectedItem(null);

  return (
    <Panel id="wiki" title="Вики" subtitle="Предметы, броня и боссы игры с описаниями и оценками игроков" span={12}>
      <CategoryFilter categories={categories} activeCategory={activeCategory} onSelect={handleCategorySelect} />
      <div className="wiki-toolbar">
        <SearchBar value={searchInput} onChange={setSearchInput} />
        <SortDropdown value={sortBy} options={sortOptions} onChange={handleSortChange} />
      </div>
      {isLoading && <p className="wiki-status">Загрузка…</p>}
      {!isLoading && error && <p className="wiki-status wiki-status--error">{error}</p>}
      {!isLoading && !error && pageItems.length === 0 && <p className="wiki-status">Ничего не найдено</p>}
      {!isLoading && !error && pageItems.length > 0 && (
        <div className="wiki-grid">
          {pageItems.map((i) => (
            <Card
              key={i.id}
              title={i.title}
              description={i.description}
              imageUrl={i.imageUrl}
              price={i.price}
              rating={i.rating}
              reviewsCount={i.reviewsCount}
              badgeLabel={i.badgeLabel}
              badgeColor={i.badgeColor}
              isLocked={i.isLocked}
              isFavorite={favoriteIds.includes(i.id)}
              onToggleFavorite={() => onToggleFavorite(i)}
              onDetails={() => setSelectedItem(i)}
            />
          ))}
        </div>
      )}
      {!isLoading && !error && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />}
      <Modal isOpen={selectedItem !== null} title={selectedItem ? selectedItem.title : ''} onClose={closeModal}>
        {selectedItem && (
          <ItemDetails
            item={selectedItem}
            isFavorite={favoriteIds.includes(selectedItem.id)}
            onToggleFavorite={() => onToggleFavorite(selectedItem)}
            onClose={closeModal}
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
};

export default WikiSection;
