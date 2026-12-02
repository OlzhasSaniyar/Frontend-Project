import Button from '../../components/common/Button/Button';
import Loader from '../../components/common/Loader/Loader';
import ErrorMessage from '../../components/common/ErrorMessage/ErrorMessage';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import useFetch from '../../hooks/useFetch';
import { useLanguage } from '../../context/LanguageContext';
import { ordersApi } from '../../services/api';
import { formatPrice, pickText, requestErrorText } from '../../utils/helpers';
import { format, formatDate } from '../../utils/localize';

function ProfileOrders() {
  const { language, locale, ui } = useLanguage();
  const t = ui.orders;
  const { data: orders, loading, error, refetch } = useFetch('orders', (signal) => ordersApi.list(signal));

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={`${t.loadError}. ${requestErrorText(error, ui.common)}`} onRetry={refetch} />;
  if (orders.length === 0) {
    return (
      <EmptyState message={t.empty} icon="📦">
        <Button to="/products">{ui.shop.toShop}</Button>
      </EmptyState>
    );
  }

  return (
    <ul className="orders">
      {orders.map((order) => (
        <li key={order.id} className="order">
          <div className="order__head">
            <strong>{format(t.number, { id: order.id })}</strong>
            <span className="muted">{formatDate(order.createdAt, locale)}</span>
            <span className="order__status">{t.status[order.status] ?? order.status}</span>
          </div>
          <ul className="order__items">
            {order.items.map((item) => (
              <li key={item.productId}>
                <span>
                  {pickText(item.title, language)} × {item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity, locale)}</span>
              </li>
            ))}
          </ul>
          <p className="order__total">
            {t.total}: <strong>{formatPrice(order.total, locale)}</strong>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default ProfileOrders;
