import PropTypes from 'prop-types';
import Panel from '../../ui/Panel/Panel';
import Comment from '../../blog/Comment/Comment';
import './CommentsSection.css';

function CommentsSection({ postTitle, comments }) {
  return (
    <Panel id="forum" title="Комментарии" subtitle={postTitle} span={4}>
      <div className="comments-list">
        {comments.map((c) => (
          <Comment key={c.id} authorName={c.authorName} authorRole={c.authorRole} avatar={c.avatar} text={c.text} date={c.date} />
        ))}
      </div>
    </Panel>
  );
}

CommentsSection.propTypes = {
  postTitle: PropTypes.string.isRequired,
  comments: PropTypes.array.isRequired,
};

export default CommentsSection;
