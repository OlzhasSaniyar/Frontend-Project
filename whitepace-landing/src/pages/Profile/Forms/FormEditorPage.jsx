import { useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../../components/common/Button/Button';
import Loader from '../../../components/common/Loader/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage/ErrorMessage';
import { FormProvider, useForm } from '../../../components/forms/builder/FormProvider';
import FormBuilder from '../../../components/forms/builder/FormBuilder';
import { emptySchema, limitFieldsReducer, MAX_FIELDS } from '../../../components/forms/builder/formReducer';
import useFetch from '../../../hooks/useFetch';
import useDocumentTitle from '../../../hooks/useDocumentTitle';
import { useLanguage } from '../../../context/LanguageContext';
import { useToast } from '../../../context/ToastContext';
import { formsApi } from '../../../services/api';
import { requestErrorText } from '../../../utils/helpers';
import { validateSchema } from '../../../utils/validation';
import './Forms.css';

const maxFieldsReducer = limitFieldsReducer(MAX_FIELDS);

const toSchema = (form) => ({
  title: form.title,
  description: form.description,
  isPublished: form.isPublished,
  fields: form.fields.map((f) => ({ ...f, options: f.options ?? [] })),
});

function SaveButton({ formId, onErrors }) {
  const { schema } = useForm();
  const { ui } = useLanguage();
  const t = ui.formBuilder;
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    const errors = validateSchema(schema.title, schema.fields);
    onErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const payload = {
      ...schema,
      fields: schema.fields.map((f) => ({ ...f, label: f.label.trim(), options: f.type === 'select' ? f.options.map((o) => o.trim()).filter(Boolean) : [] })),
    };
    setIsSaving(true);
    try {
      const saved = formId ? await formsApi.update(formId, payload) : await formsApi.create(payload);
      showToast(t.saved);
      if (!formId) navigate(`/profile/forms/${saved.id}`, { replace: true });
    } catch {
      showToast(t.saveError);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Button size="small" disabled={isSaving} onClick={handleSave}>
      {t.save}
    </Button>
  );
}

SaveButton.propTypes = { formId: PropTypes.number, onErrors: PropTypes.func.isRequired };

function Editor({ formId, initialSchema }) {
  const [schemaErrors, setSchemaErrors] = useState({});

  return (
    <FormProvider initialSchema={initialSchema} reducer={maxFieldsReducer}>
      <FormBuilder schemaErrors={schemaErrors} toolbar={<SaveButton formId={formId} onErrors={setSchemaErrors} />} />
    </FormProvider>
  );
}

Editor.propTypes = { formId: PropTypes.number, initialSchema: PropTypes.object.isRequired };

function FormEditorPage() {
  const { id } = useParams();
  const { ui } = useLanguage();
  const t = ui.formBuilder;
  const isNew = id === undefined;
  const { data: form, loading, error, refetch } = useFetch(isNew ? null : `form:${id}`, (signal) => formsApi.get(id, signal));

  useDocumentTitle(t.pageTitle);

  const renderEditor = () => {
    if (isNew) return <Editor key="new" initialSchema={emptySchema} />;
    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={requestErrorText(error, ui.common)} onRetry={refetch} />;
    return <Editor key={form.id} formId={form.id} initialSchema={toSchema(form)} />;
  };

  return (
    <div className="stack">
      <Link className="auth__switch" to="/profile/forms">
        {t.backToList}
      </Link>
      {renderEditor()}
    </div>
  );
}

export default FormEditorPage;
