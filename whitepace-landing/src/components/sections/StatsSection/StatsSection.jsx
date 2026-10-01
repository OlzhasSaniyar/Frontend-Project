import PropTypes from 'prop-types';
import Panel from '../../ui/Panel/Panel';
import StatCard from '../../stats/StatCard/StatCard';
import './StatsSection.css';

function StatsSection({ stats }) {
  return (
    <Panel title="Прогресс проекта" subtitle="Изменения за неделю" align="center" span={4}>
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.id} title={s.title} value={s.value} change={s.change} isPositive={s.isPositive} />
        ))}
      </div>
    </Panel>
  );
}

StatsSection.propTypes = {
  stats: PropTypes.array.isRequired,
};

export default StatsSection;
