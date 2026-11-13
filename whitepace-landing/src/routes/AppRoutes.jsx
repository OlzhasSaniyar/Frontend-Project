import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import HomePage from '../pages/HomePage/HomePage';
import CatalogPage from '../pages/CatalogPage/CatalogPage';
import ItemPage from '../pages/ItemPage/ItemPage';
import ForumPage from '../pages/ForumPage/ForumPage';
import AboutPage from '../pages/AboutPage/AboutPage';
import LoginPage from '../pages/LoginPage/LoginPage';
import RegisterPage from '../pages/RegisterPage/RegisterPage';
import ProfileLayout from '../pages/ProfilePage/ProfileLayout';
import ProfileOverview from '../pages/ProfilePage/ProfileOverview';
import ProfileFavorites from '../pages/ProfilePage/ProfileFavorites';
import ProfileSettings from '../pages/ProfilePage/ProfileSettings';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import Lab9Page from '../pages/Lab9Page/Lab9Page';
import UsersPage from '../pages/UsersPage/UsersPage';
import TasksPage from '../pages/TasksPage/TasksPage';
import UserDetailsPage from '../pages/UserDetailsPage/UserDetailsPage';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="item/:id" element={<ItemPage />} />
        <Route path="forum" element={<ForumPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="lab9" element={<Lab9Page />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="users/:id" element={<UserDetailsPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        {/* Личный кабинет: защищён + вложенные маршруты */}
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <ProfileLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ProfileOverview />} />
          <Route path="favorites" element={<ProfileFavorites />} />
          <Route path="settings" element={<ProfileSettings />} />
        </Route>

        {/* Старые адреса */}
        <Route path="wiki" element={<Navigate to="/catalog" replace />} />
        <Route path="favorites" element={<Navigate to="/profile/favorites" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
