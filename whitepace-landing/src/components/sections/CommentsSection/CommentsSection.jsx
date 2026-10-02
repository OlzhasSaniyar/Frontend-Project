import { useState } from 'react';
import PropTypes from 'prop-types';
import Panel from '../../ui/Panel/Panel';
import Comment from '../../blog/Comment/Comment';
import CommentForm from '../../blog/CommentForm/CommentForm';
import { formatDate } from '../../../utils/localize';
import './CommentsSection.css';

function CommentsSection({ postTitle, comments, user, locale, t }) {
  const [addedComments, setAddedComments] = useState([]);

  const handleAddComment = (text) => {
    const newComment = { id: Date.now(), isOwn: true, avatar: user.avatarUrl, text, date: new Date().toISOString() };
    setAddedComments([...addedComments, newComment]);
  };

  const allComments = [...comments, ...addedComments].map((c) =>
    c.isOwn ? { ...c, authorName: user.name, authorRole: user.role } : c
  );

  return (
    <Panel id="forum" title={t.title} subtitle={postTitle} span={4}>
      <div className="comments-list">
        {allComments.map((c) => (
          <Comment key={c.id} authorName={c.authorName} authorRole={c.authorRole} avatar={c.avatar} text={c.text} date={formatDate(c.date, locale)} />
        ))}
      </div>
      <CommentForm onSubmit={handleAddComment} t={t} />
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
  }).isRequired,
  locale: PropTypes.string.isRequired,
  t: PropTypes.object.isRequired,
};

export default CommentsSection;
