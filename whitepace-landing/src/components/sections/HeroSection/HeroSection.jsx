import PropTypes from 'prop-types';
import Button from '../../ui/Button/Button';
import './HeroSection.css';

function HeroSection({ heading, subheading, buttonText }) {
  return (
    <section className="hero" id="devlog">
      <h1>{heading}</h1>
      <p>{subheading}</p>
      <Button text={buttonText} onClick={() => {}} />
    </section>
  );
}

HeroSection.propTypes = {
  heading: PropTypes.string.isRequired,
  subheading: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
};

export default HeroSection;
