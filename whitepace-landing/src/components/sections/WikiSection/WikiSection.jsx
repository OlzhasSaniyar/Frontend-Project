import { useState } from 'react';
import PropTypes from 'prop-types';
import Panel from '../../ui/Panel/Panel';
import Modal from '../../ui/Modal/Modal';
import Button from '../../ui/Button/Button';
import Card from '../../wiki/Card/Card';
import CategoryFilter from '../../wiki/CategoryFilter/CategoryFilter';
import './WikiSection.css';

function WikiSection({ items, categories }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedItem, setSelectedItem] = useState(null);

  const visibleItems = activeCategory === categories[0] ? items : items.filter((i) => i.category === activeCategory);

  return (
    <Panel id="wiki" title="Вики" subtitle="Предметы, броня и боссы игры с описаниями и оценками игроков" span={12}>
      <CategoryFilter categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />
      <div className="wiki-grid">
        {visibleItems.map((i) => (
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
            onDetails={() => setSelectedItem(i)}
          />
        ))}
      </div>
      <Modal isOpen={selectedItem !== null} title={selectedItem ? selectedItem.title : ''} onClose={() => setSelectedItem(null)}>
        {selectedItem && (
          <>
            <img src={selectedItem.imageUrl} alt={selectedItem.title} />
            <p>{selectedItem.description}</p>
            <Button text="Закрыть" variant="outline" onClick={() => setSelectedItem(null)} />
          </>
        )}
      </Modal>
    </Panel>
  );
}

WikiSection.propTypes = {
  items: PropTypes.array.isRequired,
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default WikiSection;
