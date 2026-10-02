import PropTypes from 'prop-types';
import Logo from '../../ui/Logo/Logo';
import './Footer.css';

function Footer({ logo, copyrightText, socialLinks }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <Logo src={logo.src} altText={logo.altText} width={logo.width} height={logo.height} />
        <ul className="footer__social">
          {socialLinks.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <img className="footer__icon" src={s.icon} alt="" width="20" height="20" />
                {s.platform}
              </a>
            </li>
          ))}
        </ul>
        <p className="footer__copy">{copyrightText}</p>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  logo: PropTypes.object.isRequired,
  copyrightText: PropTypes.string.isRequired,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      platform: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Footer;
