import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import HomePage from '../pages/Home/HomePage';
import ProductsPage from '../pages/Products/ProductsPage';
import ProductDetailsPage from '../pages/ProductDetails/ProductDetailsPage';
import FavoritesPage from '../pages/Favorites/FavoritesPage';
import CartPage from '../pages/Cart/CartPage';
import WikiPage from '../pages/Wiki/WikiPage';
import WikiItemPage from '../pages/WikiItem/WikiItemPage';
import ForumPage from '../pages/Forum/ForumPage';
import AboutPage from '../pages/About/AboutPage';
import PlaytestPage from '../pages/Playtest/PlaytestPage';
import PlaytestFillPage from '../pages/Playtest/PlaytestFillPage';
import LoginPage from '../pages/Login/LoginPage';
import RegisterPage from '../pages/Register/RegisterPage';
import ProfileLayout from '../pages/Profile/ProfileLayout';
import ProfileOverview from '../pages/Profile/ProfileOverview';
import ProfileOrders from '../pages/Profile/ProfileOrders';
import ProfileSettings from '../pages/Profile/ProfileSettings';
import FormsListPage from '../pages/Profile/Forms/FormsListPage';
import FormEditorPage from '../pages/Profile/Forms/FormEditorPage';
import FormResponsesPage from '../pages/Profile/Forms/FormResponsesPage';
import LabsPage from '../pages/Labs/LabsPage';
import UiKitPage from '../pages/Labs/UiKit/UiKitPage';
import Lab9Page from '../pages/Labs/Lab9/Lab9Page';
import UsersPage from '../pages/Labs/Users/UsersPage';
import UserDetailsPage from '../pages/Labs/UserDetails/UserDetailsPage';
import TasksPage from '../pages/Labs/Tasks/TasksPage';
import NotFoundPage from '../pages/NotFound/NotFoundPage';

function LegacyItemRedirect() {
  const { id } = useParams();
  return <Navigate to={`/wiki/${id}`} replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="wiki" element={<WikiPage />} />
        <Route path="wiki/:id" element={<WikiItemPage />} />
        <Route path="forum" element={<ForumPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="playtest" element={<PlaytestPage />} />
        <Route path="playtest/:id" element={<PlaytestFillPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <ProfileLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ProfileOverview />} />
          <Route path="orders" element={<ProfileOrders />} />
          <Route path="settings" element={<ProfileSettings />} />
          <Route
            path="forms"
            element={
              <ProtectedRoute requireAdmin>
                <FormsListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="forms/new"
            element={
              <ProtectedRoute requireAdmin>
                <FormEditorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="forms/:id"
            element={
              <ProtectedRoute requireAdmin>
                <FormEditorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="forms/:id/responses"
            element={
              <ProtectedRoute requireAdmin>
                <FormResponsesPage />
              </ProtectedRoute>
            }
          />
          <Route path="favorites" element={<Navigate to="/favorites" replace />} />
        </Route>

        <Route path="labs" element={<LabsPage />} />
        <Route path="labs/ui-kit" element={<UiKitPage />} />
        <Route path="labs/lab9" element={<Lab9Page />} />
        <Route path="labs/users" element={<UsersPage />} />
        <Route path="labs/users/:id" element={<UserDetailsPage />} />
        <Route path="labs/tasks" element={<TasksPage />} />

        <Route path="catalog" element={<Navigate to="/wiki" replace />} />
        <Route path="item/:id" element={<LegacyItemRedirect />} />

        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
