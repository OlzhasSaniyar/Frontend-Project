import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Panel from '../../components/ui/Panel/Panel';
import { useLanguage } from '../../context/LanguageContext';
import './AboutPage.css';

function AboutPage() {
  const { ui, content } = useLanguage();
  const t = ui.about;

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t]);

  return (
    <div className="portal-grid">
      <Panel title={t.title} subtitle={t.subtitle} span={12}>
        <p className="about-text">{content.aboutText}</p>
        <div className="about-sections">
          {t.sections.map((s) => (
            <article className="about-card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <p className="home-more">
          <Link className="btn btn--primary" to="/catalog">{t.toCatalog}</Link>
        </p>
      </Panel>
    </div>
  );
}

export default AboutPage;
