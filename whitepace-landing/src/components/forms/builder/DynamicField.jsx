import PropTypes from 'prop-types';
import Input from '../../common/Input/Input';
import Select from '../../common/Select/Select';

function DynamicField({ field, value = '', error, onChange, placeholder }) {
  const label = field.required ? `${field.label} *` : field.label;

  switch (field.type) {
    case 'select':
      return (
        <Select
          label={label}
          name={field.id}
          placeholder={placeholder}
          options={field.options.filter((o) => o.trim()).map((o) => ({ value: o, label: o }))}
          value={value}
          onChange={onChange}
          error={error}
        />
      );
    case 'number':
      return <Input label={label} name={field.id} type="number" inputMode="decimal" value={value} onChange={onChange} error={error} />;
    case 'email':
      return <Input label={label} name={field.id} type="email" autoComplete="email" value={value} onChange={onChange} error={error} />;
    default:
      return <Input label={label} name={field.id} value={value} onChange={onChange} error={error} />;
  }
}

DynamicField.propTypes = {
  field: PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['text', 'email', 'number', 'select']).isRequired,
    required: PropTypes.bool,
    options: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  value: PropTypes.string,
  error: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default DynamicField;
