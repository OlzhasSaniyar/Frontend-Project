import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Panel from '../../../components/common/Panel/Panel';
import Button from '../../../components/common/Button/Button';
import useFetch from '../../../hooks/useFetch';
import { useLanguage } from '../../../context/LanguageContext';
import { requestErrorText } from '../../../utils/helpers';
import { format } from '../../../utils/localize';
import './UserDetailsPage.css';

const API_URL = 'https://jsonplaceholder.typicode.com';

function UserDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ui } = useLanguage();
  const t = ui.users;
  const d = t.details;

  const { data: user, loading, error, refetch } = useFetch(`${API_URL}/users/${id}`);
  const {
    data: posts,
    loading: postsLoading,
    error: postsError,
    refetch: refetchPosts,
  } = useFetch(`${API_URL}/users/${id}/posts`);

  useEffect(() => {
    document.title = user ? format(d.pageTitle, { name: user.name }) : t.pageTitle;
  }, [user, t, d]);

  const goBack = () => navigate('/labs/users');

  if (loading) {
    return (
      <div className="portal-grid">
        <Panel title={d.title} span={12}>
          <p className="user-details__status">{t.loading}</p>
        </Panel>
      </div>
    );
  }

  if (error) {
    return (
      <div className="portal-grid">
        <Panel title={d.title} span={12}>
          <p className="user-details__status user-details__status--error">{requestErrorText(error, t)}</p>
          <div className="user-details__actions">
            <Button variant="outline" onClick={goBack}>{d.back}</Button>
            {error.status !== 404 && <Button variant="secondary" onClick={refetch}>{t.retry}</Button>}
          </div>
        </Panel>
      </div>
    );
  }

  const rows = [
    { label: t.card.username, value: `@${user.username}` },
    { label: t.card.email, value: user.email },
    { label: t.card.phone, value: user.phone },
    { label: d.website, value: user.website },
    { label: d.city, value: user.address.city },
    { label: t.card.company, value: user.company.name },
  ];

  return (
    <div className="portal-grid">
      <Panel title={user.name} subtitle={user.company.catchPhrase} span={12}>
        <div className="user-details__actions">
          <Button variant="outline" onClick={goBack}>{d.back}</Button>
        </div>

        <dl className="user-details__info">
          {rows.map((row) => (
            <div key={row.label} className="user-details__row">
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="user-details__posts-title">{d.posts}</h2>
        {postsLoading && <p className="user-details__status">{t.loading}</p>}
        {!postsLoading && postsError && (
          <>
            <p className="user-details__status user-details__status--error">{requestErrorText(postsError, t)}</p>
            <div className="user-details__actions">
              <Button variant="secondary" onClick={refetchPosts}>{t.retry}</Button>
            </div>
          </>
        )}
        {!postsLoading && !postsError && posts.length === 0 && <p className="user-details__status">{d.noPosts}</p>}
        {!postsLoading && !postsError && posts.length > 0 && (
          <ul className="user-posts">
            {posts.map((post) => (
              <li key={post.id} className="user-post">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

export default UserDetailsPage;
