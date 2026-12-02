import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import Tabs from '../../common/Tabs/Tabs';
import Input from '../../common/Input/Input';
import Select from '../../common/Select/Select';
import Checkbox from '../../common/Checkbox/Checkbox';
import Button from '../../common/Button/Button';
import CustomInput from '../../common/CustomInput/CustomInput';
import FieldEditor from './FieldEditor';
import FormPreview from './FormPreview';
import { useForm } from './FormProvider';
import { FIELD_TYPES, MAX_FIELDS } from './formReducer';
import { useLanguage } from '../../../context/LanguageContext';
import { format } from '../../../utils/localize';
import './FormBuilder.css';

function FormBuilder({ schemaErrors = {}, toolbar }) {
  const { schema, fields, errors, canUndo, canRedo, setMeta, addField, undo, redo, resetForm } = useForm();
  const { ui } = useLanguage();
  const t = ui.formBuilder;
  const newLabelRef = useRef(null);
  const [newType, setNewType] = useState('text');

  const handleAdd = (e) => {
    e.preventDefault();
    const label = newLabelRef.current.getValue().trim() || t.newField;
    addField(label, newType);
    newLabelRef.current.clear();
  };

  const typeOptions = FIELD_TYPES.map((type) => ({ value: type, label: t.types[type] }));

  return (
    <Tabs>
      <div className="builder__top">
        <Tabs.List label={t.listTitle}>
          <Tabs.Tab>{t.modes.edit}</Tabs.Tab>
          <Tabs.Tab>{t.modes.preview}</Tabs.Tab>
        </Tabs.List>
        <div className="row">
          <Button variant="secondary" size="small" disabled={!canUndo} onClick={undo}>
            {t.undo}
          </Button>
          <Button variant="secondary" size="small" disabled={!canRedo} onClick={redo}>
            {t.redo}
          </Button>
          <Button variant="outline" size="small" onClick={() => resetForm('all')}>
            {t.reset}
          </Button>
          {toolbar}
        </div>
      </div>

      <Tabs.Panel>
        <div className="builder">
          <div className="builder__editor">
            <Input
              label={t.titleLabel}
              value={schema.title}
              onChange={(title) => setMeta({ title })}
              error={schemaErrors.title ? t.titleRequired : undefined}
            />
            <Input label={t.descriptionLabel} multiline rows={2} value={schema.description} onChange={(description) => setMeta({ description })} />
            <Checkbox label={t.publish} checked={schema.isPublished} onChange={(isPublished) => setMeta({ isPublished })} />

            <ol className="builder__fields" aria-label={t.structure}>
              {fields.map((field, index) => (
                <FieldEditor key={field.id} fieldId={field.id} index={index} error={schemaErrors[field.id]} />
              ))}
            </ol>

            <form className="builder__add" onSubmit={handleAdd}>
              <CustomInput ref={newLabelRef} label={t.fieldLabel} placeholder={t.newField} />
              <Select label={t.fieldType} options={typeOptions} value={newType} onChange={setNewType} />
              <Button type="submit">{`+ ${t.addField}`}</Button>
            </form>
            {errors.form === 'maxFields' && (
              <p className="field__error" role="alert">
                {format(t.maxFields, { max: MAX_FIELDS })}
              </p>
            )}
          </div>

          <aside className="builder__live">
            <FormPreview showStructure showResult={false} disabled />
          </aside>
        </div>
      </Tabs.Panel>

      <Tabs.Panel>
        <div className="builder__preview">
          <FormPreview />
        </div>
      </Tabs.Panel>
    </Tabs>
  );
}

FormBuilder.propTypes = {
  schemaErrors: PropTypes.object,
  toolbar: PropTypes.node,
};

export default FormBuilder;
