import { createId } from '../../../utils/helpers';

export const FIELD_TYPES = ['text', 'email', 'number', 'select'];
export const MAX_FIELDS = 30;
const HISTORY_LIMIT = 100;

export const formActions = {
  LOAD: 'LOAD',
  SET_META: 'SET_META',
  ADD_FIELD: 'ADD_FIELD',
  REMOVE_FIELD: 'REMOVE_FIELD',
  UPDATE_FIELD: 'UPDATE_FIELD',
  UPDATE_VALUE: 'UPDATE_VALUE',
  RESET_FORM: 'RESET_FORM',
  SET_ERRORS: 'SET_ERRORS',
  UNDO: 'UNDO',
  REDO: 'REDO',
};

export const emptySchema = { title: '', description: '', isPublished: false, fields: [] };

export function createField(label, type = 'text') {
  return { id: createId(), label, type, required: false, options: [] };
}

export function createFormState(schema = emptySchema) {
  return { initial: schema, past: [], present: schema, future: [], values: {}, errors: {}, lastEdit: null };
}

function commit(state, present, editKey = null) {
  if (editKey !== null && editKey === state.lastEdit) {
    return { ...state, present, lastEdit: editKey };
  }
  return {
    ...state,
    past: [...state.past, state.present].slice(-HISTORY_LIMIT),
    present,
    future: [],
    lastEdit: editKey,
  };
}

const withoutKey = (obj, key) => Object.fromEntries(Object.entries(obj).filter(([k]) => k !== key));

export function formReducer(state, action) {
  const { present } = state;

  switch (action.type) {
    case formActions.LOAD:
      return createFormState(action.schema);

    case formActions.SET_META: {
      const keys = Object.keys(action.patch).sort().join(',');
      return commit(state, { ...present, ...action.patch }, `meta:${keys}`);
    }

    case formActions.ADD_FIELD:
      return commit(state, { ...present, fields: [...present.fields, action.field] });

    case formActions.REMOVE_FIELD:
      return {
        ...commit(state, { ...present, fields: present.fields.filter((f) => f.id !== action.id) }),
        values: withoutKey(state.values, action.id),
        errors: withoutKey(state.errors, action.id),
      };

    case formActions.UPDATE_FIELD: {
      const keys = Object.keys(action.patch).sort().join(',');
      const fields = present.fields.map((f) => (f.id === action.id ? { ...f, ...action.patch } : f));
      const typeChanged = 'type' in action.patch;
      return {
        ...commit(state, { ...present, fields }, `field:${action.id}:${keys}`),
        values: typeChanged ? withoutKey(state.values, action.id) : state.values,
        errors: withoutKey(state.errors, action.id),
      };
    }

    case formActions.UPDATE_VALUE:
      return {
        ...state,
        values: { ...state.values, [action.id]: action.value },
        errors: withoutKey(state.errors, action.id),
      };

    case formActions.RESET_FORM:
      if (action.scope === 'all') return { ...commit(state, state.initial), values: {}, errors: {} };
      return { ...state, values: {}, errors: {} };

    case formActions.SET_ERRORS:
      return { ...state, errors: action.errors };

    case formActions.UNDO: {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return { ...state, past: state.past.slice(0, -1), present: previous, future: [present, ...state.future], lastEdit: null };
    }

    case formActions.REDO: {
      if (state.future.length === 0) return state;
      const [next, ...rest] = state.future;
      return { ...state, past: [...state.past, present], present: next, future: rest, lastEdit: null };
    }

    default:
      return state;
  }
}

export function limitFieldsReducer(max) {
  return (state, action, changes) => {
    if (action.type === formActions.ADD_FIELD && state.present.fields.length >= max) {
      return { ...state, errors: { ...state.errors, form: 'maxFields' } };
    }
    if (action.type !== formActions.SET_ERRORS && changes.errors.form && changes.present.fields.length < max) {
      return { ...changes, errors: withoutKey(changes.errors, 'form') };
    }
    return changes;
  };
}
