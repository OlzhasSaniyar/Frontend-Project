import PageLayout from '../../components/layout/PageLayout/PageLayout';
import Card from '../../components/common/Card/Card';
import Button from '../../components/common/Button/Button';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useLanguage } from '../../context/LanguageContext';
import './LabsPage.css';

const LABS = [
  { key: 'uiKit', link: '/labs/ui-kit' },
  { key: 'lab9', link: '/labs/lab9' },
  { key: 'users', link: '/labs/users' },
  { key: 'tasks', link: '/labs/tasks' },
];

function LabsPage() {
  const { ui } = useLanguage();
  const t = ui.labs;

  useDocumentTitle(t.pageTitle);

  return (
    <PageLayout
      header={
        <div className="page-title">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      }
    >
      <div className="labs-grid">
        {LABS.map((lab) => (
          <Card key={lab.key} title={t.items[lab.key].title} footer={<Button to={lab.link}>{t.open}</Button>}>
            <p className="muted">{t.items[lab.key].text}</p>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}

export default LabsPage;
