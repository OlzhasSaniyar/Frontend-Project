import { useEffect, useMemo, useState } from 'react';
import Panel from '../../components/ui/Panel/Panel';
import Button from '../../components/ui/Button/Button';
import SearchBar from '../../components/wiki/SearchBar/SearchBar';
import SortDropdown from '../../components/wiki/SortDropdown/SortDropdown';
import UserList from '../../components/users/UserList/UserList';
import useFetch from '../../hooks/useFetch';
import useDebounce from '../../hooks/useDebounce';
import { useLanguage } from '../../context/LanguageContext';
import { fetchErrorText } from '../../utils/fetchErrorText';
import { format } from '../../utils/localize';
import './UsersPage.css';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
const SEARCH_DELAY_MS = 500;
const ALL_COMPANIES = 'all';

function UsersPage() {
  const { ui } = useLanguage();
  const t = ui.users;
  const { data, loading, error, refetch } = useFetch(USERS_URL);
  const [search, setSearch] = useState('');
  const [company, setCompany] = useState(ALL_COMPANIES);
  const debouncedSearch = useDebounce(search, SEARCH_DELAY_MS);
  const activeSearch = search === '' ? '' : debouncedSearch;

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t]);

  const companyOptions = useMemo(() => {
    const names = [...new Set((data ?? []).map((user) => user.company.name))].sort();
    return [{ value: ALL_COMPANIES, label: t.allCompanies }, ...names.map((name) => ({ value: name, label: name }))];
  }, [data, t]);

  const filteredUsers = useMemo(() => {
    const query = activeSearch.trim().toLowerCase();
    return (data ?? []).filter(
      (user) =>
        user.name.toLowerCase().includes(query) && (company === ALL_COMPANIES || user.company.name === company)
    );
  }, [data, activeSearch, company]);

  const handleClear = () => {
    setSearch('');
    setCompany(ALL_COMPANIES);
  };

  return (
    <div className="portal-grid">
      <Panel title={t.title} subtitle={t.subtitle} span={12}>
        <div className="users-toolbar">
          <SearchBar value={search} onChange={setSearch} label={t.searchLabel} placeholder={t.searchPlaceholder} />
          <SortDropdown value={company} options={companyOptions} onChange={setCompany} label={t.companyLabel} />
          <Button text={t.clearSearch} variant="outline" onClick={handleClear} />
          <Button text={t.retry} variant="secondary" isDisabled={loading} onClick={refetch} />
        </div>

        {loading && <p className="users-status">{t.loading}</p>}
        {!loading && error && <p className="users-status users-status--error">{fetchErrorText(error, t)}</p>}
        {!loading && !error && filteredUsers.length === 0 && <p className="users-status">{t.empty}</p>}
        {!loading && !error && filteredUsers.length > 0 && (
          <>
            <p className="users-count">{format(t.found, { count: filteredUsers.length })}</p>
            <UserList users={filteredUsers} t={t.card} />
          </>
        )}
      </Panel>
    </div>
  );
}

export default UsersPage;
