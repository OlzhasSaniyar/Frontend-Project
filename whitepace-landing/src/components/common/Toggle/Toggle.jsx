import { createContext, useContext, useId, useState } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from '../../../context/LanguageContext';
import './Toggle.css';

const ToggleContext = createContext(null);

function useToggle() {
  const ctx = useContext(ToggleContext);
  if (!ctx) throw new Error('Toggle.* нужно использовать внутри <Toggle>');
  return ctx;
}

function Toggle({ defaultOn = false, children }) {
  const [isOn, setIsOn] = useState(defaultOn);
  const contentId = useId();
  const toggle = () => setIsOn((prev) => !prev);

  return (
    <ToggleContext.Provider value={{ isOn, toggle, contentId }}>
      <div className="toggle">{children}</div>
    </ToggleContext.Provider>
  );
}

function ToggleButton({ children }) {
  const { isOn, toggle, contentId } = useToggle();
  const { ui } = useLanguage();
  const label = typeof children === 'function' ? children(isOn) : children ?? (isOn ? ui.common.hide : ui.common.show);

  return (
    <button type="button" className="toggle__button" aria-expanded={isOn} aria-controls={contentId} onClick={toggle}>
      <span className={isOn ? 'toggle__arrow toggle__arrow--open' : 'toggle__arrow'} aria-hidden="true">▸</span>
      {label}
    </button>
  );
}

function ToggleContent({ children }) {
  const { isOn, contentId } = useToggle();
  if (!isOn) return null;

  return (
    <div className="toggle__content" id={contentId}>
      {children}
    </div>
  );
}

Toggle.propTypes = { defaultOn: PropTypes.bool, children: PropTypes.node.isRequired };
ToggleButton.propTypes = { children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]) };
ToggleContent.propTypes = { children: PropTypes.node };

Toggle.Button = ToggleButton;
Toggle.Content = ToggleContent;

export default Toggle;
