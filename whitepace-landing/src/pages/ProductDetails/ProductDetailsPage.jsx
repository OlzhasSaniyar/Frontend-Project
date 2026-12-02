import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button/Button';
import Loader from '../../components/common/Loader/Loader';
import ErrorMessage from '../../components/common/ErrorMessage/ErrorMessage';
import ProductDetails from '../../components/product/ProductDetails/ProductDetails';
import NotFoundPage from '../NotFound/NotFoundPage';
import useFetch from '../../hooks/useFetch';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { productsApi } from '../../services/api';
import { pickText, requestErrorText } from '../../utils/helpers';
import { format } from '../../utils/localize';
import './ProductDetailsPage.css';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, locale, ui } = useLanguage();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const { data: product, loading, error, refetch } = useFetch(`product:${id}`, (signal) => productsApi.get(id, signal));
  const title = product ? pickText(product.title, language) : '';

  useDocumentTitle(product ? format(ui.product.pageTitle, { title }) : ui.shop.pageTitle);

  if (loading) return <Loader />;
  if (error?.status === 404) return <NotFoundPage text={ui.product.notFound} />;

  const handleAddToCart = (quantity) => {
    addItem(product, quantity);
    showToast(format(ui.shop.added, { title }));
  };

  return (
    <div className="product-page">
      <nav className="product-page__nav" aria-label="breadcrumbs">
        <Button variant="outline" size="small" onClick={() => navigate(-1)}>
          {ui.product.back}
        </Button>
        <Link to="/products">{ui.product.root}</Link>
        {product && (
          <>
            <span>/</span>
            <Link to={`/products?category=${product.category}`}>{ui.shop.categories[product.category]}</Link>
            <span>/</span>
            <span aria-current="page">{title}</span>
          </>
        )}
      </nav>

      {error ? (
        <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={refetch} />
      ) : (
        <ProductDetails
          product={product}
          language={language}
          locale={locale}
          isFavorite={isFavorite('product', product.id)}
          onToggleFavorite={() => toggleFavorite('product', product.id, title)}
          onAddToCart={handleAddToCart}
          t={ui}
        />
      )}
    </div>
  );
}

export default ProductDetailsPage;
