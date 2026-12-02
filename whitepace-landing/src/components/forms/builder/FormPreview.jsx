import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../common/Button/Button';
import EmptyState from '../../common/EmptyState/EmptyState';
import Toggle from '../../common/Toggle/Toggle';
import DynamicField from './DynamicField';
import { useForm } from './FormProvider';
import { useLanguage } from '../../../context/LanguageContext';

function FormPreview({ onSubmit, showStructure = false, showResult = true, disabled = false }) {
  const { schema, fields, values, errors, updateValue, validate, resetForm } = useForm();
  const { ui } = useLanguage();
  const t = ui.formBuilder;
  const [submitted, setSubmitted] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(null);
    if (!validate()) return;
    const payload = Object.fromEntries(fields.map((f) => [f.id, String(values[f.id] ?? '').trim()]));
    setIsSubmitting(true);
    try {
      await onSubmit?.(payload);
      setSubmitted(Object.fromEntries(fields.map((f) => [f.label, payload[f.id]])));
    } catch {
      setSubmitted(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    resetForm();
    setSubmitted(null);
  };

  return (
    <div className="form-preview">
      {schema.title && <h3 className="form-preview__title">{schema.title}</h3>}
      {schema.description && <p className="muted">{schema.description}</p>}

      {fields.length === 0 ? (
        <EmptyState message={t.noFields} />
      ) : (
        <form className="form-preview__form" onSubmit={handleSubmit} onReset={handleReset} noValidate>
          {fields.map((field) => (
            <DynamicField
              key={field.id}
              field={field}
              value={values[field.id] ?? ''}
              error={errors[field.id] ? ui.validation[errors[field.id]] : undefined}
              onChange={(value) => updateValue(field.id, value)}
              placeholder={t.selectPlaceholder}
            />
          ))}
          <div className="row">
            <Button type="submit" disabled={disabled || isSubmitting}>
              {t.submit}
            </Button>
            <Button type="reset" variant="outline">
              {t.reset}
            </Button>
          </div>
        </form>
      )}

      {showResult && submitted && (
        <section className="form-preview__result" aria-live="polite">
          <h4>{t.result}</h4>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </section>
      )}

      {showStructure && (
        <Toggle>
          <Toggle.Button>{t.structure}</Toggle.Button>
          <Toggle.Content>
            <pre className="form-preview__structure">{JSON.stringify(schema, null, 2)}</pre>
          </Toggle.Content>
        </Toggle>
      )}
    </div>
  );
}

FormPreview.propTypes = {
  onSubmit: PropTypes.func,
  showStructure: PropTypes.bool,
  showResult: PropTypes.bool,
  disabled: PropTypes.bool,
};

export default FormPreview;
