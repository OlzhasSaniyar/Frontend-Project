import { Profiler, useEffect, useState } from 'react';
import AppBefore from './before/App';
import AppAfter from './after/App';
import { threads24, threads1000, SEED_MESSAGES } from './shared/threads';
import { useAuth } from '../../../context/AuthContext';
import './Lab9Page.css';

const MODES = [
  { id: 'before', label: 'До оптимизации' },
  { id: 'memoOnly', label: 'Только React.memo (без useCallback)' },
  { id: 'after', label: 'После оптимизации' },
];

const DATASETS = [
  { id: '24', label: '24 ветки', items: threads24 },
  { id: '1000', label: '1000 веток', items: threads1000 },
];

function logProfiler(id, phase, actualDuration) {
  console.log(`[Profiler] ${id} (${phase}): ${actualDuration.toFixed(1)} мс`);
}

function Lab9Page() {
  const { user } = useAuth();
  const [mode, setMode] = useState('after');
  const [datasetId, setDatasetId] = useState('24');

  useEffect(() => {
    document.title = 'Ветки форума — ELIZA;BETH';
  }, []);

  const dataset = DATASETS.find((d) => d.id === datasetId);
  const currentUser = user?.name || 'Гость';
  const avatarUrl = user?.avatarUrl;

  const appProps = {
    initialThreads: dataset.items,
    seedMessages: SEED_MESSAGES,
    currentUser,
    avatarUrl,
  };

  return (
    <div className="lab9-root">
      <header className="lab9-head">
        <h1># ветки-форума</h1>
        <p>Создайте ветку с тегом, чтобы задать вопрос или просто поговорить об игре. Внутри ветки публичный чат.</p>
      </header>

      <div className="lab9-lab">
        <span className="lab9-muted">ЛР №9:</span>
        {MODES.map((m) => (
          <button
            key={m.id}
            className={m.id === mode ? 'lab9-chip lab9-chip--btn lab9-chip--active' : 'lab9-chip lab9-chip--btn'}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
        <span className="lab9-lab__sep" />
        {DATASETS.map((d) => (
          <button
            key={d.id}
            className={d.id === datasetId ? 'lab9-chip lab9-chip--btn lab9-chip--active' : 'lab9-chip lab9-chip--btn'}
            onClick={() => setDatasetId(d.id)}
          >
            {d.label}
          </button>
        ))}
        <button className="lab9-chip lab9-chip--btn" onClick={() => console.clear()}>Очистить консоль</button>
        <p className="lab9-hint">
          Откройте консоль (F12): вводите поиск, жмите «+» в Counter и на реакцию, следите за логами{' '}
          <code>ThreadItem render</code>. В dev-режиме <code>StrictMode</code> дублирует рендеры — для чистой
          картины используйте <code>npm run build</code> + <code>npm run preview</code>.
        </p>
      </div>

      <Profiler id={`${mode}/${datasetId}`} onRender={logProfiler}>
        {mode === 'before' && <AppBefore key={`b-${datasetId}`} {...appProps} />}
        {mode === 'memoOnly' && <AppAfter key={`m-${datasetId}`} {...appProps} stableCallbacks={false} />}
        {mode === 'after' && <AppAfter key={`a-${datasetId}`} {...appProps} />}
      </Profiler>
    </div>
  );
}

export default Lab9Page;
