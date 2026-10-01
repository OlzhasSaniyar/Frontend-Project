import PropTypes from 'prop-types';
import './Comment.css';

function Comment({ authorName, authorRole, avatar, text, date }) {
  return (
    <article className="comment">
      <img className="comment__avatar" src={avatar} alt={authorName} width="48" height="48" />
      <div>
        <div className="comment__head">
          <strong>{authorName}</strong>
          <span className="comment__role">{authorRole}</span>
          <time className="comment__date">{date}</time>
        </div>
        <p>{text}</p>
      </div>
    </article>
  );
}

Comment.propTypes = {
  authorName: PropTypes.string.isRequired,
  authorRole: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
};

export default Comment;
