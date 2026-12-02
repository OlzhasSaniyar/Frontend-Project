import { Link } from 'react-router-dom';
import Logo from '../../common/Logo/Logo';
import { useTheme } from '../../../context/ThemeContext';
import { useLanguage } from '../../../context/LanguageContext';
import { socialLinks, logo, logoDark } from '../../../data/site';
import './Footer.css';

function Footer() {
  const { isDarkMode } = useTheme();
  const { ui } = useLanguage();
  const currentLogo = isDarkMode ? logoDark : logo;

  return (
    <footer className="footer">
      <div className="footer__inner">
        <Link to="/" aria-label={ui.header.home}>
          <Logo src={currentLogo.src} altText={currentLogo.altText} width={currentLogo.width} height={currentLogo.height} />
        </Link>
        <ul className="footer__social footer__links">
          <li><Link to="/wiki">{ui.footer.catalog}</Link></li>
          <li><Link to="/products">{ui.footer.shop}</Link></li>
          <li><Link to="/forum">{ui.footer.forum}</Link></li>
          <li><Link to="/about">{ui.footer.about}</Link></li>
          <li><Link to="/labs">{ui.footer.labs}</Link></li>
        </ul>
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
        <p className="footer__copy">{ui.footer.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;
