import { useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Panel from '../../components/ui/Panel/Panel';
import { useLanguage } from '../../context/LanguageContext';
import './ProfilePage.css';

// Каркас личного кабинета: вкладки (NavLink) + <Outlet /> с вложенной страницей
function ProfileLayout() {
  const { ui } = useLanguage();
  const t = ui.profile;

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t]);

  const tabClass = ({ isActive }) => (isActive ? 'profile-tab active' : 'profile-tab');

  return (
    <div className="portal-grid">
      <Panel title={t.title} span={12}>
        <nav className="profile-tabs">
          <NavLink to="/profile" end className={tabClass}>{t.tabs.overview}</NavLink>
          <NavLink to="/profile/favorites" className={tabClass}>{t.tabs.favorites}</NavLink>
          <NavLink to="/profile/settings" className={tabClass}>{t.tabs.settings}</NavLink>
        </nav>
        <Outlet />
      </Panel>
    </div>
  );
}

export default ProfileLayout;
