import PropTypes from 'prop-types';
import Input from '../../common/Input/Input';
import Select from '../../common/Select/Select';
import Checkbox from '../../common/Checkbox/Checkbox';
import Button from '../../common/Button/Button';
import { useForm } from './FormProvider';
import { FIELD_TYPES } from './formReducer';
import { useLanguage } from '../../../context/LanguageContext';

const splitOptions = (text) => text.split(',').map((o) => o.trimStart());

function FieldEditor({ fieldId, index, error }) {
  const { fields, updateField, removeField } = useForm();
  const { ui } = useLanguage();
  const t = ui.formBuilder;
  const field = fields.find((f) => f.id === fieldId);
  if (!field) return null;

  const typeOptions = FIELD_TYPES.map((type) => ({ value: type, label: t.types[type] }));

  return (
    <li className="field-editor">
      <span className="field-editor__index">{index + 1}</span>
      <div className="field-editor__grid">
        <Input
          label={t.fieldLabel}
          value={field.label}
          onChange={(label) => updateField(field.id, { label })}
          error={error === 'label' ? t.fieldErrors.label : undefined}
        />
        <Select label={t.fieldType} options={typeOptions} value={field.type} onChange={(type) => updateField(field.id, { type })} />
        {field.type === 'select' && (
          <Input
            className="field-editor__options"
            label={t.options}
            value={field.options.join(',')}
            onChange={(text) => updateField(field.id, { options: splitOptions(text) })}
            error={error === 'options' ? t.fieldErrors.options : undefined}
          />
        )}
      </div>
      <div className="field-editor__side">
        <Checkbox label={t.required} checked={field.required} onChange={(required) => updateField(field.id, { required })} />
        <Button variant="danger" size="small" onClick={() => removeField(field.id)} aria-label={`${t.removeField}: ${field.label}`}>
          {t.removeField}
        </Button>
      </div>
    </li>
  );
}

FieldEditor.propTypes = {
  fieldId: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  error: PropTypes.string,
};

export default FieldEditor;
