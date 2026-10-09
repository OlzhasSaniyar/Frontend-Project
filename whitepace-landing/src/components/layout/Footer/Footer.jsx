import Logo from '../../ui/Logo/Logo';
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
        <Logo src={currentLogo.src} altText={currentLogo.altText} width={currentLogo.width} height={currentLogo.height} />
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
