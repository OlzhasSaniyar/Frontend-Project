export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFieldValue(field, rawValue) {
  const value = String(rawValue ?? '').trim();
  if (value === '') return field.required ? 'required' : null;
  if (field.type === 'email' && !EMAIL_PATTERN.test(value)) return 'email';
  if (field.type === 'number' && !Number.isFinite(Number(value))) return 'number';
  if (field.type === 'select' && !(field.options ?? []).includes(value)) return 'option';
  return null;
}

export function validateValues(fields, values) {
  return fields.reduce((errors, field) => {
    const code = validateFieldValue(field, values[field.id]);
    return code ? { ...errors, [field.id]: code } : errors;
  }, {});
}

export function validateSchema(title, fields) {
  const errors = {};
  if (!title.trim()) errors.title = 'title';
  fields.forEach((field) => {
    if (!field.label.trim()) errors[field.id] = 'label';
    else if (field.type === 'select' && field.options.filter((o) => o.trim()).length === 0) errors[field.id] = 'options';
  });
  return errors;
}
