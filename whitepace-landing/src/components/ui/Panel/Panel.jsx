import PropTypes from 'prop-types';
import SectionHeader from '../SectionHeader/SectionHeader';
import './Panel.css';

function Panel({ id, title, subtitle, align = 'left', span = 12, children }) {
  return (
    <section id={id} className="panel" style={{ '--span': span }}>
      <SectionHeader title={title} subtitle={subtitle} align={align} />
      <div className="panel__body">{children}</div>
    </section>
  );
}

Panel.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['left', 'center']),
  span: PropTypes.number,
  children: PropTypes.node.isRequired,
};

export default Panel;
