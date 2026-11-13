import { useState } from 'react';
import PropTypes from 'prop-types';
import Search from '../shared/Search';
import Counter from '../shared/Counter';
import NewThreadForm from '../shared/NewThreadForm';
import ThreadChat from '../shared/ThreadChat';
import ThreadList from './ThreadList';
import ThreadStats from './ThreadStats';
import { TAGS, SORT_OPTIONS } from '../shared/threads';
import { filterAndSort } from '../shared/utils';

function App({ initialThreads, seedMessages, currentUser, avatarUrl }) {
  console.log('--- App render (до оптимизации) ---');

  const [threads, setThreads] = useState(initialThreads);
  const [messages, setMessages] = useState(seedMessages);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('Все');
  const [sortBy, setSortBy] = useState('default');
  const [count, setCount] = useState(0);

  console.log('App: фильтрация и сортировка');
  const filtered = filterAndSort(threads, { query, tag, sortBy });

  const handleReact = (id) => {
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, likes: t.likes + 1 } : t)));
  };

  const handleOpen = (id) => setActiveId(id);

  const handleSend = (id, text) => {
    const time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const msg = { id: `${id}-${Date.now()}`, author: currentUser, text, time };
    setMessages((prev) => ({ ...prev, [id]: [...(prev[id] || []), msg] }));
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, replies: t.replies + 1 } : t)));
  };

  const handleCreate = ({ title, tag: newTag, text }) => {
    const id = Date.now();
    const time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const thread = {
      id, tag: newTag, title, author: currentUser, age: 'только что',
      reaction: '👍', likes: 0, preview: text, replies: 1,
    };
    setThreads((prev) => [thread, ...prev]);
    setMessages((prev) => ({ ...prev, [id]: [{ id: `${id}-0`, author: currentUser, text, time }] }));
    setActiveId(id);
  };

  const activeThread = threads.find((t) => t.id === activeId);

  return (
    <div>
      {activeThread && (
        <ThreadChat
          thread={activeThread}
          messages={messages[activeId] || []}
          author={currentUser}
          avatarUrl={avatarUrl}
          onSend={handleSend}
          onBack={() => setActiveId(null)}
        />
      )}

      <div hidden={Boolean(activeThread)}>
        <div className="lab9-topbar">
          <Search value={query} onChange={setQuery} />
          <NewThreadForm onCreate={handleCreate} />
        </div>

        <div className="lab9-filters">
          <label className="lab9-pill">
            ⇅
            <select className="lab9-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Сортировка">
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>
          <label className="lab9-pill">
            🏷️
            <select className="lab9-select" value={tag} onChange={(e) => setTag(e.target.value)} aria-label="Тег">
              {TAGS.map((t) => (
                <option key={t} value={t}>{t === 'Все' ? 'Все теги' : t}</option>
              ))}
            </select>
          </label>
          <Counter
            count={count}
            onIncrement={() => setCount(count + 1)}
            onDecrement={() => setCount(count - 1)}
          />
        </div>

        <ThreadStats threads={filtered} />
        <ThreadList threads={filtered} onReact={handleReact} onOpen={handleOpen} />
      </div>
    </div>
  );
}

App.propTypes = {
  initialThreads: PropTypes.array.isRequired,
  seedMessages: PropTypes.object.isRequired,
  currentUser: PropTypes.string.isRequired,
  avatarUrl: PropTypes.string,
};

export default App;
