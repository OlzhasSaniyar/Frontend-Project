import { useState } from 'react';
import PropTypes from 'prop-types';
import { TAGS, TAG_EMOJI } from './threads';

function NewThreadForm({ onCreate }) {
  console.log('NewThreadForm render');
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('Вопрос');
  const [text, setText] = useState('');

  const canSubmit = title.trim().length >= 3 && text.trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onCreate({ title: title.trim(), tag, text: text.trim() });
    setTitle('');
    setText('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button className="lab9-primary" onClick={() => setIsOpen(true)}>💬 Новая ветка</button>
    );
  }

  return (
    <form className="lab9-newform" onSubmit={handleSubmit}>
      <h3>Новая ветка</h3>
      <input
        className="lab9-input"
        value={title}
        maxLength={80}
        placeholder="О чём хотите поговорить?"
        onChange={(e) => setTitle(e.target.value)}
      />
      <select className="lab9-select" value={tag} onChange={(e) => setTag(e.target.value)}>
        {TAGS.slice(1).map((t) => (
          <option key={t} value={t}>{TAG_EMOJI[t]} {t}</option>
        ))}
      </select>
      <textarea
        className="lab9-input"
        rows={3}
        value={text}
        placeholder="Опишите вопрос или тему. Если вопроса нет — просто начните разговор."
        onChange={(e) => setText(e.target.value)}
      />
      <div className="lab9-newform__actions">
        <button type="button" className="lab9-chip lab9-chip--btn" onClick={() => setIsOpen(false)}>Отмена</button>
        <button type="submit" className="lab9-primary" disabled={!canSubmit}>Создать ветку</button>
      </div>
    </form>
  );
}

NewThreadForm.propTypes = {
  onCreate: PropTypes.func.isRequired,
};

export default NewThreadForm;
