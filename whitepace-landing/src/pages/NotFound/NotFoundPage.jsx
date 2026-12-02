import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button/Button';
import { useLanguage } from '../../context/LanguageContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import './NotFoundPage.css';

function NotFoundPage({ text }) {
  const { ui } = useLanguage();
  const navigate = useNavigate();
  const t = ui.notFound;

  useDocumentTitle(t.pageTitle);

  return (
    <section className="not-found">
      <p className="not-found__code" aria-hidden="true">{t.code}</p>
      <h1>{t.title}</h1>
      <p className="not-found__text">{text ?? t.text}</p>
      <div className="not-found__actions">
        <Button to="/">{t.home}</Button>
        <Button variant="outline" onClick={() => navigate(-1)}>{t.back}</Button>
      </div>
    </section>
  );
}

NotFoundPage.propTypes = { text: PropTypes.string };

export default NotFoundPage;
