import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './ParallaxBanner.css';

function ParallaxBanner({ src, speed = 0.5 }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div className="banner" style={{ backgroundImage: `url(${src})`, transform: `translateY(${scrollY * speed}px)` }} />;
}

ParallaxBanner.propTypes = {
  src: PropTypes.string.isRequired,
  speed: PropTypes.number,
};

export default ParallaxBanner;