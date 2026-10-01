import PropTypes from 'prop-types';
import './SectionHeader.css';

function SectionHeader({ title, subtitle, align = 'left' }) {
  return (
    <div className={`section-header section-header--${align}`}>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['left', 'center']),
};

export default SectionHeader;
