import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import PropTypes from 'prop-types';
import { createField, createFormState, formActions, formReducer } from './formReducer';
import { validateValues } from '../../../utils/validation';

const FormContext = createContext(null);

export function FormProvider({ initialSchema, reducer, children }) {
  const finalReducer = useCallback(
    (state, action) => {
      const changes = formReducer(state, action);
      return reducer ? reducer(state, action, changes) : changes;
    },
    [reducer]
  );

  const [state, dispatch] = useReducer(finalReducer, initialSchema, createFormState);

  const actions = useMemo(
    () => ({
      load: (schema) => dispatch({ type: formActions.LOAD, schema }),
      setMeta: (patch) => dispatch({ type: formActions.SET_META, patch }),
      addField: (label, type) => {
        const field = createField(label, type);
        dispatch({ type: formActions.ADD_FIELD, field });
        return field;
      },
      removeField: (id) => dispatch({ type: formActions.REMOVE_FIELD, id }),
      updateField: (id, patch) => dispatch({ type: formActions.UPDATE_FIELD, id, patch }),
      updateValue: (id, value) => dispatch({ type: formActions.UPDATE_VALUE, id, value }),
      resetForm: (scope = 'values') => dispatch({ type: formActions.RESET_FORM, scope }),
      setErrors: (errors) => dispatch({ type: formActions.SET_ERRORS, errors }),
      undo: () => dispatch({ type: formActions.UNDO }),
      redo: () => dispatch({ type: formActions.REDO }),
    }),
    []
  );

  const value = useMemo(() => {
    const validate = () => {
      const errors = validateValues(state.present.fields, state.values);
      actions.setErrors(errors);
      return Object.keys(errors).length === 0;
    };
    return {
      schema: state.present,
      fields: state.present.fields,
      values: state.values,
      errors: state.errors,
      canUndo: state.past.length > 0,
      canRedo: state.future.length > 0,
      dispatch,
      validate,
      ...actions,
    };
  }, [state, actions]);

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

FormProvider.propTypes = {
  initialSchema: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    isPublished: PropTypes.bool,
    fields: PropTypes.arrayOf(PropTypes.object),
  }),
  reducer: PropTypes.func,
  children: PropTypes.node.isRequired,
};

export function useForm() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useForm нужно вызывать внутри FormProvider');
  return ctx;
}
