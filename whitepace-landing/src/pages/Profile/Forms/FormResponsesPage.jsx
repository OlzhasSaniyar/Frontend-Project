import { Link, useParams } from 'react-router-dom';
import Loader from '../../../components/common/Loader/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage/ErrorMessage';
import EmptyState from '../../../components/common/EmptyState/EmptyState';
import useFetch from '../../../hooks/useFetch';
import { useLanguage } from '../../../context/LanguageContext';
import { formsApi } from '../../../services/api';
import { requestErrorText } from '../../../utils/helpers';
import { formatDate } from '../../../utils/localize';
import './Forms.css';

const loadResponses = (id) => (signal) => Promise.all([formsApi.get(id, signal), formsApi.submissions(id, signal)]);

function FormResponsesPage() {
  const { id } = useParams();
  const { locale, ui } = useLanguage();
  const t = ui.formBuilder;
  const { data, loading, error, refetch } = useFetch(`responses:${id}`, loadResponses(id));

  const renderTable = () => {
    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={refetch} />;
    const [form, submissions] = data;
    if (submissions.length === 0) return <EmptyState message={t.noResponses} />;
    return (
      <>
        <h2>{form.title}</h2>
        <div className="responses">
          <table>
            <thead>
              <tr>
                <th>{t.user}</th>
                <th>{t.date}</th>
                {form.fields.map((field) => (
                  <th key={field.id}>{field.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {submissions.map((s) => (
                <tr key={s.id}>
                  <td>{s.userName}</td>
                  <td>{formatDate(s.createdAt, locale)}</td>
                  {form.fields.map((field) => (
                    <td key={field.id}>{s.values[field.id] || '—'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  };

  return (
    <div className="stack">
      <Link className="auth__switch" to="/profile/forms">
        {t.backToList}
      </Link>
      {renderTable()}
    </div>
  );
}

export default FormResponsesPage;
