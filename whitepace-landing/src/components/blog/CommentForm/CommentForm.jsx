import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../common/Button/Button';
import './CommentForm.css';

function CommentForm({ onSubmit, maxLength = 200, t }) {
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
        placeholder={t.placeholder}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="comment-form__bottom">
        <span className="comment-form__counter">
          {text.length} / {maxLength}
        </span>
        <Button type="submit" disabled={!text.trim()}>{t.send}</Button>
      </div>
    </form>
  );
}

CommentForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  maxLength: PropTypes.number,
  t: PropTypes.object.isRequired,
};

export default CommentForm;
