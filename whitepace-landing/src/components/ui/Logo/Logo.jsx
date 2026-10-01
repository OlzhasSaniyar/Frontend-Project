import PropTypes from 'prop-types';
import './Logo.css';

function Logo({ src, altText, width = 32, height = 32 }) {
  return (
    <span className="logo">
      <img src={src} alt={altText} width={width} height={height} />
      <span className="logo__name">{altText}</span>
    </span>
  );
}

Logo.propTypes = {
  src: PropTypes.string.isRequired,
  altText: PropTypes.string.isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
};

export default Logo;
