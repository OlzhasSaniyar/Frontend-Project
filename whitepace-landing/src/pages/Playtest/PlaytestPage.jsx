import PageLayout from '../../components/layout/PageLayout/PageLayout';
import Card from '../../components/common/Card/Card';
import Button from '../../components/common/Button/Button';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import ErrorMessage from '../../components/common/ErrorMessage/ErrorMessage';
import Loader from '../../components/common/Loader/Loader';
import DataLoader from '../../components/common/DataLoader/DataLoader';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useLanguage } from '../../context/LanguageContext';
import { formsApi } from '../../services/api';
import { requestErrorText } from '../../utils/helpers';
import { format } from '../../utils/localize';
import './PlaytestPage.css';

const loadPublishedForms = (signal) => formsApi.listPublished(signal);

function PlaytestPage() {
  const { ui } = useLanguage();
  const t = ui.playtest;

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
      <DataLoader loadData={loadPublishedForms}>
        {(forms, loading, error, retry) => {
          if (loading) return <Loader />;
          if (error) return <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={retry} />;
          if (forms.length === 0) return <EmptyState message={t.empty} icon="🎮" />;
          return (
            <div className="playtest-grid">
              {forms.map((form) => (
                <Card
                  key={form.id}
                  title={form.title}
                  subtitle={format(t.fields, { count: form.fields.length })}
                  footer={<Button to={`/playtest/${form.id}`}>{t.open}</Button>}
                >
                  <p className="muted">{form.description}</p>
                </Card>
              ))}
            </div>
          );
        }}
      </DataLoader>
    </PageLayout>
  );
}

export default PlaytestPage;
