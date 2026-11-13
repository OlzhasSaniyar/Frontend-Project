import { memo } from 'react';
import PropTypes from 'prop-types';
import { TAG_EMOJI } from '../shared/threads';

function ThreadItem({ thread, onReact, onOpen }) {
  console.log('ThreadItem render', thread.id);

  return (
    <li className="lab9-card" onClick={() => onOpen(thread.id)}>
      <div className="lab9-card__meta">
        <span className="lab9-card__author">{thread.author}</span>
        <span className="lab9-muted">{thread.age}</span>
      </div>
      <h3 className="lab9-card__title">{thread.title}</h3>
      <div className="lab9-card__preview">
        <p>{thread.preview}</p>
        <span className="lab9-tag" data-tag={thread.tag}>{TAG_EMOJI[thread.tag]} {thread.tag}</span>
      </div>
      <div className="lab9-card__footer">
        <span className="lab9-muted">💬 {thread.replies}</span>
        <button
          className="lab9-react"
          title="Поставить реакцию"
          onClick={(e) => { e.stopPropagation(); onReact(thread.id); }}
        >
          {thread.reaction} {thread.likes}
        </button>
      </div>
    </li>
  );
}

ThreadItem.propTypes = {
  thread: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    tag: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    age: PropTypes.string.isRequired,
    preview: PropTypes.string.isRequired,
    replies: PropTypes.number.isRequired,
    likes: PropTypes.number.isRequired,
    reaction: PropTypes.string.isRequired,
  }).isRequired,
  onReact: PropTypes.func.isRequired,
  onOpen: PropTypes.func.isRequired,
};

export default memo(ThreadItem);
