import { useCallback, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout/PageLayout';
import Accordion from '../../components/common/Accordion/Accordion';
import Button from '../../components/common/Button/Button';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import Modal from '../../components/common/Modal/Modal';
import CartList from '../../components/cart/CartList/CartList';
import CartSummary from '../../components/cart/CartSummary/CartSummary';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { pickText } from '../../utils/helpers';
import { format } from '../../utils/localize';
import './CartPage.css';

function CartPage() {
  const { language, locale, ui } = useLanguage();
  const t = ui.cart;
  const { items, count, total, setQuantity, removeItem, clearCart, checkout } = useCart();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingRemove, setPendingRemove] = useState(null);
  const [isClearOpen, setIsClearOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');

  useDocumentTitle(t.pageTitle);

  const closeRemove = useCallback(() => setPendingRemove(null), []);
  const closeClear = useCallback(() => setIsClearOpen(false), []);

  const confirmRemove = () => {
    removeItem(pendingRemove.id);
    setPendingRemove(null);
  };

  const confirmClear = () => {
    clearCart();
    setIsClearOpen(false);
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } });
      return;
    }
    setIsSubmitting(true);
    setOrderError('');
    try {
      const order = await checkout();
      showToast(format(t.ordered, { id: order.id }));
      navigate('/profile/orders');
    } catch (err) {
      setOrderError(err.code === 'outOfStock' ? t.outOfStockError : t.orderError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faq = (
    <section className="cart-faq">
      <h2>{t.faqTitle}</h2>
      <Accordion>
        {t.faq.map((entry) => (
          <Accordion.Item key={entry.question}>
            <Accordion.Title>{entry.question}</Accordion.Title>
            <Accordion.Content>{entry.answer}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion>
    </section>
  );

  return (
    <PageLayout
      header={
        <div className="page-title">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      }
      footer={faq}
    >
      {items.length === 0 ? (
        <EmptyState message={t.empty} icon="🛒">
          <Button to="/products">{t.toShop}</Button>
        </EmptyState>
      ) : (
        <div className="cart-page">
          <CartList items={items} language={language} locale={locale} onQuantityChange={setQuantity} onRemove={setPendingRemove} t={ui} />
          <CartSummary
            count={count}
            total={total}
            locale={locale}
            isAuthenticated={isAuthenticated}
            isSubmitting={isSubmitting}
            error={orderError}
            onCheckout={handleCheckout}
            onClear={() => setIsClearOpen(true)}
            t={t}
          />
        </div>
      )}

      <Modal isOpen={pendingRemove !== null} onClose={closeRemove} title={t.confirmRemoveTitle}>
        {pendingRemove && <p>{format(t.confirmRemoveText, { title: pickText(pendingRemove.title, language) })}</p>}
        <div className="modal__actions">
          <Button variant="outline" onClick={closeRemove}>
            {ui.common.cancel}
          </Button>
          <Button variant="danger" onClick={confirmRemove}>
            {t.remove}
          </Button>
        </div>
      </Modal>

      <Modal isOpen={isClearOpen} onClose={closeClear} title={t.confirmClearTitle}>
        <p>{t.confirmClearText}</p>
        <div className="modal__actions">
          <Button variant="outline" onClick={closeClear}>
            {ui.common.cancel}
          </Button>
          <Button variant="danger" onClick={confirmClear}>
            {ui.common.confirm}
          </Button>
        </div>
      </Modal>
    </PageLayout>
  );
}

export default CartPage;
