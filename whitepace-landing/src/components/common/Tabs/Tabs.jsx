import { Children, createContext, isValidElement, useContext, useId, useState } from 'react';
import PropTypes from 'prop-types';
import './Tabs.css';

const TabsContext = createContext(null);
const IndexContext = createContext(0);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs.* нужно использовать внутри <Tabs>');
  return ctx;
}

function Tabs({ defaultIndex = 0, index, onChange, children }) {
  const baseId = useId();
  const [innerIndex, setInnerIndex] = useState(defaultIndex);
  const activeIndex = index ?? innerIndex;

  const select = (next) => {
    if (index === undefined) setInnerIndex(next);
    onChange?.(next);
  };

  const childList = Children.toArray(children);
  const isPanel = (child) => isValidElement(child) && child.type === TabsPanel;
  const content = childList.map((child, i) =>
    isPanel(child) ? (
      <IndexContext.Provider key={child.key ?? i} value={childList.slice(0, i).filter(isPanel).length}>
        {child}
      </IndexContext.Provider>
    ) : (
      child
    )
  );

  return (
    <TabsContext.Provider value={{ activeIndex, select, baseId }}>
      <div className="tabs">{content}</div>
    </TabsContext.Provider>
  );
}

function TabsList({ children, label }) {
  return (
    <div className="tabs__list" role="tablist" aria-label={label}>
      {Children.map(children, (child, i) => (
        <IndexContext.Provider value={i}>{child}</IndexContext.Provider>
      ))}
    </div>
  );
}

function TabsTab({ children }) {
  const { activeIndex, select, baseId } = useTabs();
  const index = useContext(IndexContext);
  const isActive = index === activeIndex;

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${index}`}
      aria-selected={isActive}
      aria-controls={`${baseId}-panel-${index}`}
      tabIndex={isActive ? 0 : -1}
      className={isActive ? 'tabs__tab tabs__tab--active' : 'tabs__tab'}
      onClick={() => select(index)}
    >
      {children}
    </button>
  );
}

function TabsPanel({ children }) {
  const { activeIndex, baseId } = useTabs();
  const index = useContext(IndexContext);
  if (index !== activeIndex) return null;

  return (
    <div className="tabs__panel" role="tabpanel" id={`${baseId}-panel-${index}`} aria-labelledby={`${baseId}-tab-${index}`}>
      {children}
    </div>
  );
}

Tabs.propTypes = {
  defaultIndex: PropTypes.number,
  index: PropTypes.number,
  onChange: PropTypes.func,
  children: PropTypes.node.isRequired,
};
TabsList.propTypes = { children: PropTypes.node.isRequired, label: PropTypes.string };
TabsTab.propTypes = { children: PropTypes.node.isRequired };
TabsPanel.propTypes = { children: PropTypes.node };

Tabs.List = TabsList;
Tabs.Tab = TabsTab;
Tabs.Panel = TabsPanel;

export default Tabs;
