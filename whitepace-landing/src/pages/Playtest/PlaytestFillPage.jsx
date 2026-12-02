import { useState } from 'react';
import PropTypes from 'prop-types';
import { useLocation, useParams } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout/PageLayout';
import Button from '../../components/common/Button/Button';
import Loader from '../../components/common/Loader/Loader';
import ErrorMessage from '../../components/common/ErrorMessage/ErrorMessage';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import { FormProvider, useForm } from '../../components/forms/builder/FormProvider';
import FormPreview from '../../components/forms/builder/FormPreview';
import useFetch from '../../hooks/useFetch';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { formsApi } from '../../services/api';
import { requestErrorText } from '../../utils/helpers';
import './PlaytestPage.css';

function SubmissionForm({ formId, onDone }) {
  const { setErrors } = useForm();
  const { ui } = useLanguage();
  const { showToast } = useToast();

  const handleSubmit = async (values) => {
    try {
      await formsApi.submit(formId, values);
      onDone();
    } catch (err) {
      if (err.fields && Object.keys(err.fields).length > 0) setErrors(err.fields);
      else showToast(ui.playtest.submitError);
      throw err;
    }
  };

  return <FormPreview onSubmit={handleSubmit} showResult={false} />;
}

SubmissionForm.propTypes = { formId: PropTypes.number.isRequired, onDone: PropTypes.func.isRequired };

function PlaytestFillPage() {
  const { id } = useParams();
  const location = useLocation();
  const { ui } = useLanguage();
  const t = ui.playtest;
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const { data: form, loading, error, refetch } = useFetch(`playtest:${id}`, (signal) => formsApi.get(id, signal));
  const [isDone, setIsDone] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useDocumentTitle(form ? `${form.title} — ELIZA;BETH` : t.pageTitle);

  const renderBody = () => {
    if (loading || isAuthLoading) return <Loader />;
    if (error?.status === 404) return <EmptyState message={t.notFound} />;
    if (error) return <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={refetch} />;
    if (!isAuthenticated) {
      return (
        <EmptyState message={t.loginRequired} icon="🔒">
          <Button to="/login" state={{ from: location }}>
            {t.login}
          </Button>
        </EmptyState>
      );
    }
    if (isDone) {
      return (
        <div className="playtest-done" role="status">
          <p>{t.submitted}</p>
          <Button
            variant="outline"
            onClick={() => {
              setIsDone(false);
              setAttempt((n) => n + 1);
            }}
          >
            {t.another}
          </Button>
        </div>
      );
    }
    return (
      <FormProvider key={attempt} initialSchema={{ ...form, fields: form.fields.map((f) => ({ ...f, options: f.options ?? [] })) }}>
        <SubmissionForm formId={form.id} onDone={() => setIsDone(true)} />
      </FormProvider>
    );
  };

  return (
    <PageLayout
      header={
        <div className="page-title">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      }
    >
      <div className="playtest-fill">{renderBody()}</div>
    </PageLayout>
  );
}

export default PlaytestFillPage;
