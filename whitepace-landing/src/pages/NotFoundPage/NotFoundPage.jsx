import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button/Button';
import { useLanguage } from '../../context/LanguageContext';
import './NotFoundPage.css';

function NotFoundPage({ text }) {
  const { ui } = useLanguage();
  const navigate = useNavigate();
  const t = ui.notFound;

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t]);

  return (
    <section className="not-found">
      <p className="not-found__code" aria-hidden="true">{t.code}</p>
      <h1>{t.title}</h1>
      <p className="not-found__text">{text ?? t.text}</p>
      <div className="not-found__actions">
        <Link to="/" className="btn btn--primary">{t.home}</Link>
        <Button text={t.back} variant="outline" onClick={() => navigate(-1)} />
      </div>
    </section>
  );
}

NotFoundPage.propTypes = { text: PropTypes.string };

export default NotFoundPage;
