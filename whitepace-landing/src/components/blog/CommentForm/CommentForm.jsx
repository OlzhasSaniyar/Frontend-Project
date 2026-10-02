import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import './CommentForm.css';

function CommentForm({ onSubmit, maxLength = 200 }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text.trim());
    setText('');
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <textarea
        className="comment-form__input"
        value={text}
        maxLength={maxLength}
        rows={3}
        placeholder="Напишите комментарий…"
        onChange={(e) => setText(e.target.value)}
      />
      <div className="comment-form__bottom">
        <span className="comment-form__counter">
          {text.length} / {maxLength}
        </span>
        <Button text="Отправить" isDisabled={!text.trim()} />
      </div>
    </form>
  );
}

CommentForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  maxLength: PropTypes.number,
};

export default CommentForm;
