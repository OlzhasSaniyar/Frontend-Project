import PropTypes from 'prop-types';
import { useLanguage } from '../../../context/LanguageContext';
import './Status.css';

function Loader({ label }) {
  const { ui } = useLanguage();

  return (
    <div className="status status--loading" role="status" aria-live="polite">
      <span className="status__spinner" aria-hidden="true" />
      <span>{label ?? ui.common.loading}</span>
    </div>
  );
}

Loader.propTypes = { label: PropTypes.string };

export default Loader;
