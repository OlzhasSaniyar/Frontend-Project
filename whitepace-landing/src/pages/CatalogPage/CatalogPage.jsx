import WikiSection from '../../components/sections/WikiSection/WikiSection';
import { categories } from '../../data/items';

// Каталог вики. Все фильтры живут в URL — см. WikiSection (useSearchParams)
function CatalogPage() {
  return (
    <div className="portal-grid">
      <WikiSection categories={categories} />
    </div>
  );
}

export default CatalogPage;
