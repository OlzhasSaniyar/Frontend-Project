import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Button from '../../common/Button/Button';
import { getTimeLeft, formatCountdown } from '../../../utils/formatCountdown';
import './HeroSection.css';

function HeroSection({ heading, subheading, buttonText, deadline, timerPrefix, timerDone, daysLabel }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(deadline));

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft(deadline)), 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  return (
    <section className="hero" id="devlog">
      <h1>{heading}</h1>
      <p>{subheading}</p>
      <p className="hero__timer">
        {timeLeft > 0 ? (
          <>
            {timerPrefix} <strong>{formatCountdown(timeLeft, daysLabel)}</strong>
          </>
        ) : (
          timerDone
        )}
      </p>
      <Button onClick={() => {}}>{buttonText}</Button>
    </section>
  );
}

HeroSection.propTypes = {
  heading: PropTypes.string.isRequired,
  subheading: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
  deadline: PropTypes.string.isRequired,
  timerPrefix: PropTypes.string.isRequired,
  timerDone: PropTypes.string.isRequired,
  daysLabel: PropTypes.string.isRequired,
};

export default HeroSection;
