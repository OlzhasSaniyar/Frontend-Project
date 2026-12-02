import PropTypes from 'prop-types';
import Panel from '../../common/Panel/Panel';
import StatCard from '../../stats/StatCard/StatCard';
import './StatsSection.css';

function StatsSection({ stats, t }) {
  return (
    <Panel title={t.title} subtitle={t.subtitle} align="center" span={4}>
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.id} title={s.title} value={s.value} change={s.change} isPositive={s.isPositive} periodLabel={t.perWeek} />
        ))}
      </div>
    </Panel>
  );
}

StatsSection.propTypes = {
  stats: PropTypes.array.isRequired,
  t: PropTypes.object.isRequired,
};

export default StatsSection;
