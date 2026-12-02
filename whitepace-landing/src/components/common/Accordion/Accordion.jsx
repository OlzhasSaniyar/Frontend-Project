import { Children, createContext, useContext, useId, useState } from 'react';
import PropTypes from 'prop-types';
import './Accordion.css';

const AccordionContext = createContext(null);
const ItemContext = createContext(null);
const ItemIndex = createContext(0);

function useAccordion() {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error('Accordion.* нужно использовать внутри <Accordion>');
  return ctx;
}

function useItem() {
  const ctx = useContext(ItemContext);
  if (!ctx) throw new Error('Accordion.Title и Accordion.Content нужно использовать внутри <Accordion.Item>');
  return ctx;
}

function Accordion({ multiple = false, defaultOpen = [], children }) {
  const [openItems, setOpenItems] = useState(defaultOpen);

  const toggleItem = (index) => {
    setOpenItems((prev) => {
      if (prev.includes(index)) return prev.filter((i) => i !== index);
      return multiple ? [...prev, index] : [index];
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className="accordion">
        {Children.map(children, (child, index) => (
          <ItemIndex.Provider value={index}>{child}</ItemIndex.Provider>
        ))}
      </div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ children }) {
  const { openItems, toggleItem } = useAccordion();
  const index = useContext(ItemIndex);
  const baseId = useId();
  const isOpen = openItems.includes(index);

  return (
    <ItemContext.Provider value={{ isOpen, toggle: () => toggleItem(index), baseId }}>
      <div className={isOpen ? 'accordion__item accordion__item--open' : 'accordion__item'}>{children}</div>
    </ItemContext.Provider>
  );
}

function AccordionTitle({ children }) {
  const { isOpen, toggle, baseId } = useItem();

  return (
    <h3 className="accordion__heading">
      <button
        type="button"
        id={`${baseId}-title`}
        className="accordion__title"
        aria-expanded={isOpen}
        aria-controls={`${baseId}-content`}
        onClick={toggle}
      >
        {children}
        <span className="accordion__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
    </h3>
  );
}

function AccordionContent({ children }) {
  const { isOpen, baseId } = useItem();
  if (!isOpen) return null;

  return (
    <div className="accordion__content" id={`${baseId}-content`} role="region" aria-labelledby={`${baseId}-title`}>
      {children}
    </div>
  );
}

Accordion.propTypes = {
  multiple: PropTypes.bool,
  defaultOpen: PropTypes.arrayOf(PropTypes.number),
  children: PropTypes.node.isRequired,
};
AccordionItem.propTypes = { children: PropTypes.node.isRequired };
AccordionTitle.propTypes = { children: PropTypes.node.isRequired };
AccordionContent.propTypes = { children: PropTypes.node };

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;

export default Accordion;
