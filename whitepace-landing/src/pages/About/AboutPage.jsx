import Button from '../../components/common/Button/Button';
import Panel from '../../components/common/Panel/Panel';
import { useLanguage } from '../../context/LanguageContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import './AboutPage.css';

function AboutPage() {
  const { ui, content } = useLanguage();
  const t = ui.about;

  useDocumentTitle(t.pageTitle);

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
          <Button to="/wiki">{t.toCatalog}</Button>
        </p>
      </Panel>
    </div>
  );
}

export default AboutPage;
