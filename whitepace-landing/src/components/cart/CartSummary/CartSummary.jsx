import PropTypes from 'prop-types';
import Button from '../../common/Button/Button';
import { formatPrice } from '../../../utils/helpers';
import { format } from '../../../utils/localize';
import './CartSummary.css';

function CartSummary({ count, total, locale, isAuthenticated, isSubmitting, error, onCheckout, onClear, t }) {
  return (
    <div className="cart-summary">
      <p className="cart-summary__count">{format(t.items, { count })}</p>
      <p className="cart-summary__total">
        <span>{t.total}</span>
        <strong data-testid="cart-total">{formatPrice(total, locale)}</strong>
      </p>
      {error && (
        <p className="cart-summary__error" role="alert">
          {error}
        </p>
      )}
      <Button size="large" disabled={isSubmitting} onClick={onCheckout}>
        {isAuthenticated ? t.checkout : t.checkoutLogin}
      </Button>
      <Button variant="outline" size="small" onClick={onClear}>
        {t.clear}
      </Button>
    </div>
  );
}

CartSummary.propTypes = {
  count: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  locale: PropTypes.string.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
  error: PropTypes.string,
  onCheckout: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default CartSummary;
