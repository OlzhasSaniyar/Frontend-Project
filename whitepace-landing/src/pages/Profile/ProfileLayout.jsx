import { NavLink, Outlet } from 'react-router-dom';
import Panel from '../../components/common/Panel/Panel';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import './ProfilePage.css';

const tabClass = ({ isActive }) => (isActive ? 'profile-tab active' : 'profile-tab');

function ProfileLayout() {
  const { ui } = useLanguage();
  const { isAdmin } = useAuth();
  const t = ui.profile;

  useDocumentTitle(t.pageTitle);

  return (
    <div className="portal-grid">
      <Panel title={t.title} span={12}>
        <nav className="profile-tabs">
          <NavLink to="/profile" end className={tabClass}>
            {t.tabs.overview}
          </NavLink>
          <NavLink to="/profile/orders" className={tabClass}>
            {t.tabs.orders}
          </NavLink>
          {isAdmin && (
            <NavLink to="/profile/forms" className={tabClass}>
              {t.tabs.forms}
            </NavLink>
          )}
          <NavLink to="/profile/settings" className={tabClass}>
            {t.tabs.settings}
          </NavLink>
        </nav>
        <Outlet />
      </Panel>
    </div>
  );
}

export default ProfileLayout;
