import { useState } from 'react';
import PropTypes from 'prop-types';
import Panel from '../../ui/Panel/Panel';
import Button from '../../ui/Button/Button';
import Comment from '../../blog/Comment/Comment';
import CommentForm from '../../blog/CommentForm/CommentForm';
import { formatDate } from '../../../utils/localize';
import './CommentsSection.css';

function CommentsSection({ postTitle, comments, user, locale, onLoginClick, t }) {
  const [addedComments, setAddedComments] = useState([]);

  const handleAddComment = (text) => {
    const newComment = { id: Date.now(), isOwn: true, authorName: user.name, authorRole: user.role, avatar: user.avatarUrl, text, date: new Date().toISOString() };
    setAddedComments([...addedComments, newComment]);
  };

  const allComments = [...comments, ...addedComments].map((c) =>
    c.isOwn && user ? { ...c, authorName: user.name, authorRole: user.role } : c
  );

  return (
    <Panel id="forum" title={t.title} subtitle={postTitle} span={4}>
      <div className="comments-list">
        {allComments.map((c) => (
          <Comment key={c.id} authorName={c.authorName} authorRole={c.authorRole} avatar={c.avatar} text={c.text} date={formatDate(c.date, locale)} />
        ))}
      </div>
      {user ? (
        <CommentForm onSubmit={handleAddComment} t={t} />
      ) : (
        <div className="comments-login">
          <p>{t.loginRequired}</p>
          <Button text={t.loginButton} variant="outline" onClick={onLoginClick} />
        </div>
      )}
    </Panel>
  );
}

CommentsSection.propTypes = {
  postTitle: PropTypes.string.isRequired,
  comments: PropTypes.array.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    avatarUrl: PropTypes.string.isRequired,
  }),
  locale: PropTypes.string.isRequired,
  onLoginClick: PropTypes.func.isRequired,
  t: PropTypes.object.isRequired,
};

export default CommentsSection;
