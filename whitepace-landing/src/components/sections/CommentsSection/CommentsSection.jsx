import { useState } from 'react';
import PropTypes from 'prop-types';
import { useLocation, useNavigate } from 'react-router-dom';
import Panel from '../../common/Panel/Panel';
import Button from '../../common/Button/Button';
import Comment from '../../blog/Comment/Comment';
import CommentForm from '../../blog/CommentForm/CommentForm';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../context/LanguageContext';
import { comments as baseComments } from '../../../data/comments';
import { formatDate, withTexts } from '../../../utils/localize';
import './CommentsSection.css';

function CommentsSection({ id = 'forum', span = 4 }) {
  const { user } = useAuth();
  const { locale, content, ui } = useLanguage();
  const t = ui.comments;
  const navigate = useNavigate();
  const location = useLocation();
  const [addedComments, setAddedComments] = useState([]);

  const handleAddComment = (text) => {
    const newComment = { id: Date.now(), isOwn: true, authorName: user.name, authorRole: user.role, avatar: user.avatarUrl, text, date: new Date().toISOString() };
    setAddedComments([...addedComments, newComment]);
  };

  const allComments = [...withTexts(baseComments, content.comments), ...addedComments].map((c) =>
    c.isOwn && user ? { ...c, authorName: user.name, authorRole: user.role } : c
  );

  return (
    <Panel id={id} title={t.title} subtitle={content.latestPostTitle} span={span}>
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
          <Button variant="outline" onClick={() => navigate('/login', { state: { from: location } })}>{t.loginButton}</Button>
        </div>
      )}
    </Panel>
  );
}

CommentsSection.propTypes = {
  id: PropTypes.string,
  span: PropTypes.number,
};

export default CommentsSection;
