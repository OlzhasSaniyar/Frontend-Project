import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { TAG_EMOJI } from './threads';
import { nameColor } from './utils';

function ThreadChat({ thread, messages, author, avatarUrl, onSend, onBack }) {
  const [draft, setDraft] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [messages.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onSend(thread.id, text);
    setDraft('');
  };

  return (
    <section className="lab9-chat">
      <header className="lab9-chat__head">
        <button className="lab9-chip lab9-chip--btn" onClick={onBack}>← К веткам</button>
        <div>
          <h2>{thread.title}</h2>
          <p>
            <span className="lab9-tag" data-tag={thread.tag}>{TAG_EMOJI[thread.tag]} {thread.tag}</span>
            <span className="lab9-muted"> · начал(а) {thread.author} · {thread.age}</span>
          </p>
        </div>
      </header>

      <div className="lab9-chat__log">
        {messages.length === 0 && (
          <p className="lab9-empty">В этой ветке пока тихо. Напишите первым!</p>
        )}
        {messages.map((msg, i) => {
          const grouped = i > 0 && messages[i - 1].author === msg.author;
          const isOwn = msg.author === author;
          return (
            <div key={msg.id} className={grouped ? 'lab9-msg lab9-msg--grouped' : 'lab9-msg'}>
              {!grouped && (
                isOwn && avatarUrl
                  ? <img className="lab9-avatar" src={avatarUrl} alt="" />
                  : <span className="lab9-avatar" style={{ background: nameColor(msg.author) }}>
                      {msg.author.charAt(0).toUpperCase()}
                    </span>
              )}
              <div className="lab9-msg__body">
                {!grouped && (
                  <div className="lab9-msg__head">
                    <strong style={{ color: nameColor(msg.author) }}>{msg.author}</strong>
                    <time>{msg.time}</time>
                  </div>
                )}
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <form className="lab9-chat__input" onSubmit={handleSubmit}>
        <input
          className="lab9-input"
          value={draft}
          maxLength={500}
          placeholder={`Написать в ветку «${thread.title}»`}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button className="lab9-primary" type="submit" disabled={!draft.trim()}>Отправить</button>
      </form>
    </section>
  );
}

ThreadChat.propTypes = {
  thread: PropTypes.object.isRequired,
  messages: PropTypes.array.isRequired,
  author: PropTypes.string.isRequired,
  avatarUrl: PropTypes.string,
  onSend: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
};

export default ThreadChat;
