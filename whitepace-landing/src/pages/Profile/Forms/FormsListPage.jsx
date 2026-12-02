import { useState } from 'react';
import Button from '../../../components/common/Button/Button';
import Badge from '../../../components/common/Badge/Badge';
import Loader from '../../../components/common/Loader/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage/ErrorMessage';
import EmptyState from '../../../components/common/EmptyState/EmptyState';
import Modal from '../../../components/common/Modal/Modal';
import useFetch from '../../../hooks/useFetch';
import { useLanguage } from '../../../context/LanguageContext';
import { useToast } from '../../../context/ToastContext';
import { formsApi } from '../../../services/api';
import { requestErrorText } from '../../../utils/helpers';
import { format, formatDate } from '../../../utils/localize';
import './Forms.css';

function FormsListPage() {
  const { locale, ui } = useLanguage();
  const t = ui.formBuilder;
  const { showToast } = useToast();
  const { data: forms, loading, error, refetch } = useFetch('forms:admin', (signal) => formsApi.listAll(signal));
  const [pendingDelete, setPendingDelete] = useState(null);

  const closeDelete = () => setPendingDelete(null);

  const confirmDelete = async () => {
    try {
      await formsApi.remove(pendingDelete.id);
      refetch();
    } catch (err) {
      showToast(requestErrorText(err, ui.common));
    }
    setPendingDelete(null);
  };

  const renderList = () => {
    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={refetch} />;
    if (forms.length === 0) return <EmptyState message={t.empty} />;
    return (
      <ul className="forms-list">
        {forms.map((form) => (
          <li key={form.id} className="forms-list__item">
            <div className="forms-list__info">
              <strong>{form.title}</strong>
              <span className="muted">{formatDate(form.updatedAt, locale)}</span>
            </div>
            <Badge label={form.isPublished ? t.published : t.draft} colorScheme={form.isPublished ? 'green' : 'yellow'} />
            <div className="row">
              <Button variant="secondary" size="small" to={`/profile/forms/${form.id}/responses`}>
                {format(t.responses, { count: form.submissionsCount })}
              </Button>
              <Button size="small" to={`/profile/forms/${form.id}`}>
                {t.edit}
              </Button>
              <Button variant="danger" size="small" onClick={() => setPendingDelete(form)}>
                {t.delete}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="stack">
      <div className="row forms-head">
        <h2>{t.listTitle}</h2>
        <Button to="/profile/forms/new">{`+ ${t.create}`}</Button>
      </div>
      {renderList()}
      <Modal isOpen={pendingDelete !== null} onClose={closeDelete} title={t.confirmDeleteTitle}>
        {pendingDelete && <p>{format(t.confirmDeleteText, { title: pendingDelete.title })}</p>}
        <div className="modal__actions">
          <Button variant="outline" onClick={closeDelete}>
            {ui.common.cancel}
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            {ui.common.confirm}
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default FormsListPage;
