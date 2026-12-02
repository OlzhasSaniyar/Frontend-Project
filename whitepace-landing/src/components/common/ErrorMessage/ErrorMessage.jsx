import PropTypes from 'prop-types';
import Button from '../Button/Button';
import { useLanguage } from '../../../context/LanguageContext';
import '../Loader/Status.css';

function ErrorMessage({ message, onRetry }) {
  const { ui } = useLanguage();

  return (
    <div className="status status--error" role="alert">
      <span className="status__icon" aria-hidden="true">⚠</span>
      <p>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {ui.common.retry}
        </Button>
      )}
    </div>
  );
}

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func,
};

export default ErrorMessage;
