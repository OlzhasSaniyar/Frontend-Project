import { memo } from 'react';
import PropTypes from 'prop-types';
import ThreadItem from './ThreadItem';

function ThreadList({ threads, onReact, onOpen }) {
  console.log('ThreadList render');

  if (threads.length === 0) {
    return <p className="lab9-empty">Ничего не найдено. Измените запрос или создайте свою ветку.</p>;
  }

  return (
    <ul className="lab9-grid">
      {threads.map((thread) => (
        <ThreadItem key={thread.id} thread={thread} onReact={onReact} onOpen={onOpen} />
      ))}
    </ul>
  );
}

ThreadList.propTypes = {
  threads: PropTypes.array.isRequired,
  onReact: PropTypes.func.isRequired,
  onOpen: PropTypes.func.isRequired,
};

export default memo(ThreadList);
