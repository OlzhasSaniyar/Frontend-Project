import { useState } from 'react';
import PropTypes from 'prop-types';
import Panel from '../../ui/Panel/Panel';
import Comment from '../../blog/Comment/Comment';
import CommentForm from '../../blog/CommentForm/CommentForm';
import './CommentsSection.css';

function CommentsSection({ postTitle, comments, user }) {
  const [commentList, setCommentList] = useState(comments);

  const handleAddComment = (text) => {
    const date = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(' г.', '');
    const newComment = { id: Date.now(), authorName: user.name, authorRole: user.role, avatar: user.avatarUrl, text, date };
    setCommentList([...commentList, newComment]);
  };

  return (
    <Panel id="forum" title="Комментарии" subtitle={postTitle} span={4}>
      <div className="comments-list">
        {commentList.map((c) => (
          <Comment key={c.id} authorName={c.authorName} authorRole={c.authorRole} avatar={c.avatar} text={c.text} date={c.date} />
        ))}
      </div>
      <CommentForm onSubmit={handleAddComment} />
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
};

export default CommentsSection;
