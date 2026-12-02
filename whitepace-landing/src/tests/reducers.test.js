import { describe, expect, it } from 'vitest';
import { createField, createFormState, formActions, formReducer, limitFieldsReducer } from '../components/forms/builder/formReducer';
import { cartActions, cartReducer, cartTotals } from '../context/cartReducer';
import { validateFieldValue, validateSchema, validateValues } from '../utils/validation';

const run = (actions, state = createFormState()) => actions.reduce(formReducer, state);

describe('formReducer', () => {
  it('ADD_FIELD, UPDATE_FIELD и REMOVE_FIELD меняют структуру формы', () => {
    const field = createField('Ник', 'text');
    const state = run([
      { type: formActions.ADD_FIELD, field },
      { type: formActions.UPDATE_FIELD, id: field.id, patch: { required: true } },
    ]);
    expect(state.present.fields).toEqual([expect.objectContaining({ label: 'Ник', required: true })]);

    const removed = formReducer(state, { type: formActions.REMOVE_FIELD, id: field.id });
    expect(removed.present.fields).toHaveLength(0);
  });

  it('UPDATE_VALUE, SET_ERRORS и RESET_FORM работают со значениями', () => {
    const field = createField('Почта', 'email');
    let state = run([
      { type: formActions.ADD_FIELD, field },
      { type: formActions.SET_ERRORS, errors: { [field.id]: 'required' } },
      { type: formActions.UPDATE_VALUE, id: field.id, value: 'a@b.kz' },
    ]);
    expect(state.values[field.id]).toBe('a@b.kz');
    expect(state.errors).toEqual({});

    state = formReducer(state, { type: formActions.RESET_FORM });
    expect(state.values).toEqual({});
    expect(state.present.fields).toHaveLength(1);
  });

  it('Undo / Redo: add → change → delete → undo → undo → redo', () => {
    const field = createField('Поле', 'text');
    let state = run([
      { type: formActions.ADD_FIELD, field },
      { type: formActions.UPDATE_FIELD, id: field.id, patch: { label: 'Ник' } },
      { type: formActions.REMOVE_FIELD, id: field.id },
    ]);
    expect(state.present.fields).toHaveLength(0);

    state = formReducer(state, { type: formActions.UNDO });
    expect(state.present.fields[0].label).toBe('Ник');

    state = formReducer(state, { type: formActions.UNDO });
    expect(state.present.fields[0].label).toBe('Поле');

    state = formReducer(state, { type: formActions.REDO });
    expect(state.present.fields[0].label).toBe('Ник');
    expect(state.future).toHaveLength(1);
  });

  it('посимвольный ввод в одно поле — один шаг истории', () => {
    const field = createField('', 'text');
    const typing = ['Н', 'Ни', 'Ник'].map((label) => ({ type: formActions.UPDATE_FIELD, id: field.id, patch: { label } }));
    const state = run([{ type: formActions.ADD_FIELD, field }, ...typing]);
    expect(state.past).toHaveLength(2);

    const undone = formReducer(state, { type: formActions.UNDO });
    expect(undone.present.fields[0].label).toBe('');
  });

  it('новое действие после undo очищает future', () => {
    let state = run([{ type: formActions.ADD_FIELD, field: createField('A') }, { type: formActions.UNDO }]);
    expect(state.future).toHaveLength(1);
    state = formReducer(state, { type: formActions.ADD_FIELD, field: createField('B') });
    expect(state.future).toHaveLength(0);
  });

  it('State Reducer Pattern: внешний reducer ограничивает число полей', () => {
    const custom = limitFieldsReducer(1);
    const reducer = (state, action) => custom(state, action, formReducer(state, action));
    let state = createFormState();
    state = reducer(state, { type: formActions.ADD_FIELD, field: createField('A') });
    state = reducer(state, { type: formActions.ADD_FIELD, field: createField('B') });
    expect(state.present.fields).toHaveLength(1);
    expect(state.errors.form).toBe('maxFields');
  });
});

describe('cartReducer', () => {
  const product = { id: 1, title: { ru: 'Футболка' }, price: 100, imageUrl: '', stock: 3 };

  it('ADD объединяет одинаковые товары и не превышает остаток', () => {
    let items = cartReducer([], { type: cartActions.ADD, product, quantity: 2 });
    items = cartReducer(items, { type: cartActions.ADD, product, quantity: 5 });
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(3);
  });

  it('SET_QUANTITY не опускается ниже 1, REMOVE и CLEAR удаляют', () => {
    let items = cartReducer([], { type: cartActions.ADD, product });
    items = cartReducer(items, { type: cartActions.SET_QUANTITY, id: 1, quantity: 0 });
    expect(items[0].quantity).toBe(1);
    expect(cartReducer(items, { type: cartActions.REMOVE, id: 1 })).toEqual([]);
    expect(cartReducer(items, { type: cartActions.CLEAR })).toEqual([]);
  });

  it('cartTotals считает количество и сумму', () => {
    expect(cartTotals([{ price: 100, quantity: 2 }, { price: 50, quantity: 1 }])).toEqual({ count: 3, total: 250 });
  });
});

describe('валидация динамических полей', () => {
  const fields = [
    { id: 'a', label: 'Ник', type: 'text', required: true, options: [] },
    { id: 'b', label: 'Почта', type: 'email', required: false, options: [] },
    { id: 'c', label: 'Часы', type: 'number', required: false, options: [] },
    { id: 'd', label: 'Жанр', type: 'select', required: true, options: ['RPG'] },
  ];

  it('находит пустые обязательные поля, неверный email и не-число', () => {
    expect(validateValues(fields, { b: 'nope', c: 'abc', d: 'Shooter' })).toEqual({ a: 'required', b: 'email', c: 'number', d: 'option' });
  });

  it('пропускает корректные значения', () => {
    expect(validateValues(fields, { a: 'Rina', b: 'r@b.kz', c: '12.5', d: 'RPG' })).toEqual({});
    expect(validateFieldValue(fields[1], '')).toBeNull();
  });

  it('validateSchema требует название анкеты и варианты для списка', () => {
    expect(validateSchema('', [{ id: 'x', label: 'Жанр', type: 'select', options: [' '] }])).toEqual({ title: 'title', x: 'options' });
  });
});
