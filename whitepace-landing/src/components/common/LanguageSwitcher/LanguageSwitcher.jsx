import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import './LanguageSwitcher.css';

function LanguageSwitcher({ languages, value, onChange, label }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const current = languages.find((l) => l.code === value);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code) => {
    onChange(code);
    setIsOpen(false);
  };

  return (
    <div className="lang" ref={containerRef}>
      <button className="lang__trigger" aria-haspopup="listbox" aria-expanded={isOpen} aria-label={label} onClick={() => setIsOpen(!isOpen)}>
        {current.short} <span aria-hidden="true">▾</span>
      </button>
      {isOpen && (
        <ul className="lang__menu" role="listbox" aria-label={label}>
          {languages.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === value}>
              <button className={l.code === value ? 'lang__option lang__option--active' : 'lang__option'} onClick={() => handleSelect(l.code)}>
                <span className="lang__short">{l.short}</span>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

LanguageSwitcher.propTypes = {
  languages: PropTypes.arrayOf(
    PropTypes.shape({
      code: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      short: PropTypes.string.isRequired,
    })
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
};

export default LanguageSwitcher;
