import WikiSection from '../../components/sections/WikiSection/WikiSection';
import { categories } from '../../data/items';

function WikiPage() {
  return (
    <div className="portal-grid">
      <WikiSection categories={categories} />
    </div>
  );
}

export default WikiPage;
