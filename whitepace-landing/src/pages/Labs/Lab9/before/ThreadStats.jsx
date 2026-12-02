import PropTypes from 'prop-types';
import { average, calculateSomething } from '../shared/utils';

function ThreadStats({ threads }) {
  console.log('ThreadStats render');

  console.log('ThreadStats: считаем среднее число ответов');
  const avgReplies = average(threads, 'replies');

  console.log('ThreadStats: считаем средние реакции');
  const avgLikes = average(threads, 'likes');

  console.time('calculateSomething');
  const activityIndex = calculateSomething(threads);
  console.timeEnd('calculateSomething');

  return (
    <div className="lab9-stats">
      <div><span>Найдено веток</span><strong>{threads.length}</strong></div>
      <div><span>Среднее число ответов</span><strong>{avgReplies.toFixed(1)}</strong></div>
      <div><span>Средние реакции</span><strong>{avgLikes.toFixed(1)}</strong></div>
      <div><span>Индекс активности</span><strong>{activityIndex}</strong></div>
    </div>
  );
}

ThreadStats.propTypes = {
  threads: PropTypes.array.isRequired,
};

export default ThreadStats;
