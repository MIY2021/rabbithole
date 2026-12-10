import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Bookmark,
  Check,
  Compass,
  ExternalLink,
  Home,
  Link2,
  MessageCircle,
  MessagesSquare,
  Search,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';

type Discussion = {
  id: string; source: string; place: string; title: string; excerpt: string;
  replies: number; query: string; kind: string;
};

const seed: Discussion[] = [
  {
    id: '1',
    source: 'Reddit',
    place: 'r/Appliances',
    title: 'Are heat pump dryers actually worth the extra money?',
    excerpt: 'Owners compare running costs, drying times and everyday use.',
    replies: 86,
    query: 'heat pump dryers worth it',
    kind: 'Exact match',
  },
  {
    id: '2',
    source: 'Forum',
    place: 'UK Whitegoods',
    title: 'Understanding heat pump dryer maintenance',
    excerpt:
      'A technical discussion about filters, airflow and long-term upkeep.',
    replies: 42,
    query: 'heat pump dryer maintenance forum',
    kind: 'Exact match',
  },
  {
    id: '3',
    source: 'Reddit',
    place: 'r/BuyItForLife',
    title: 'Which tumble dryers have lasted ten years or more?',
    excerpt: 'Long-term ownership stories and the models people still use.',
    replies: 124,
    query: 'tumble dryer long term reliability',
    kind: 'Related',
  },
  {
    id: '4',
    source: 'Forum',
    place: 'DIYnot',
    title: 'Venting, condensation and laundry rooms',
    excerpt:
      'Practical discussion about moisture and ventilation in utility spaces.',
    replies: 31,
    query: 'laundry room condensation ventilation forum',
    kind: 'Related',
  },
  {
    id: '5',
    source: 'Reddit',
    place: 'r/technology',
    title: 'How are household appliances changing energy use?',
    excerpt:
      'A wider conversation about efficiency, electricity prices and changing habits.',
    replies: 203,
    query: 'household appliance energy efficiency',
    kind: 'Related',
  },
];

const related = [
  'Home appliances',
  'Running costs',
  'Maintenance',
  'Energy efficiency',
];

function App() {
  const [page, setPage] = useState('Discover');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [modal, setModal] = useState(false);
  const [input, setInput] = useState('');
  const [topic, setTopic] = useState(
    'Why are heat pump dryers becoming popular?'
  );
  const [message, setMessage] = useState('');

  const feed = useMemo(
    () =>
      seed.filter(item => {
        const sourceOk =
          filter === 'All' ||
          item.source === (filter === 'Forums' ? 'Forum' : filter);
        const savedOk = page !== 'Saved' || saved.includes(item.id);
        const searchOk =
          !search ||
          (item.title + ' ' + item.place + ' ' + item.excerpt)
            .toLowerCase()
            .includes(search.toLowerCase());
        return sourceOk && savedOk && searchOk;
      }),
    [filter, page, saved, search]
  );

  function toggleSave(id: string) {
    setSaved(current =>
      current.includes(id)
        ? current.filter(value => value !== id)
        : [...current, id]
    );
  }

  function explore() {
    if (!input.trim()) {
      setMessage('Add a link or topic to start exploring.');
      return;
    }
    setTopic(input.trim().slice(0, 90));
    setPage('Discover');
    setFilter('All');
    setSearch('');
    setModal(false);
    setMessage(
      'Prototype mode: live discussion discovery will be connected next.'
    );
  }

  function openSource(item: Discussion) {
    const query = encodeURIComponent(item.query);
    const url =
      item.source === 'Reddit'
        ? 'https://www.reddit.com/search/?q=' + query
        : 'https://www.google.com/search?q=' + query;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="mark">
            <ArrowDownRight size={21} />
          </span>
          <span>
            rabbit<span className="gold">hole</span>
          </span>
        </div>
        <button
          className="new-button"
          onClick={() => {
            setModal(true);
            setMessage('');
          }}
        >
          <Link2 size={16} /> Explore something
        </button>
        <div className="nav-label">YOUR SPACE</div>
        <nav>
          <button
            className={page === 'Discover' ? 'nav active' : 'nav'}
            onClick={() => setPage('Discover')}
          >
            <Home size={17} />
            Discover
          </button>
          <button
            className={page === 'Explore' ? 'nav active' : 'nav'}
            onClick={() => setPage('Explore')}
          >
            <Compass size={17} />
            Explore topics
          </button>
          <button
            className={page === 'Saved' ? 'nav active' : 'nav'}
            onClick={() => setPage('Saved')}
          >
            <Bookmark size={17} />
            Saved <span className="count">{saved.length}</span>
          </button>
        </nav>
        <div className="side-bottom">
          <button
            className={page === 'Settings' ? 'nav active' : 'nav'}
            onClick={() => setPage('Settings')}
          >
            <Settings size={17} />
            Settings
          </button>
          <small>● Private by default · No account needed</small>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div className="mobile-brand">
            <span className="mark">
              <ArrowDownRight size={18} />
            </span>
            rabbit<span className="gold">hole</span>
          </div>
          <div className="crumb">
            Your space <span>/</span> {page}
          </div>
          <span className="prototype">
            <i /> Prototype
          </span>
        </header>

        {page === 'Discover' && (
          <section className="content">
            <div className="eyebrow">
              <Sparkles size={13} /> YOUR CURRENT RABBIT HOLE
            </div>
            <div className="title-row">
              <div>
                <h1>{topic}</h1>
                <p className="intro">
                  Conversations from across Reddit and independent forums.
                </p>
              </div>
              <button
                className="outline desktop"
                onClick={() => setModal(true)}
              >
                <Link2 size={15} /> New exploration
              </button>
            </div>
            <div className="topic-banner">
              <div className="topic-icon">
                <MessagesSquare size={20} />
              </div>
              <div>
                <strong>Following the conversation</strong>
                <small>Threads related to the thing you shared</small>
              </div>
              <div className="found">
                <b>34</b>
                <small>sample results</small>
              </div>
            </div>
            {message && (
              <div className="notice">
                {message}
                <button onClick={() => setMessage('')} aria-label="Dismiss">
                  <X size={14} />
                </button>
              </div>
            )}
            <div className="feed-head">
              <div>
                <h2>Discussion feed</h2>
                <small>A mix of communities and perspectives</small>
              </div>
              <div className="tools">
                <label className="search">
                  <Search size={15} />
                  <input
                    aria-label="Search discussions"
                    placeholder="Search this feed"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  {search && (
                    <button
                      onClick={() => setSearch('')}
                      aria-label="Clear search"
                    >
                      <X size={13} />
                    </button>
                  )}
                </label>
              </div>
            </div>
            <div className="filters">
              {['All', 'Reddit', 'Forums'].map(item => (
                <button
                  key={item}
                  className={filter === item ? 'chip selected' : 'chip'}
                  onClick={() => setFilter(item)}
                >
                  {item === 'Reddit' ? (
                    <MessageCircle size={13} />
                  ) : item === 'Forums' ? (
                    <MessagesSquare size={13} />
                  ) : null}
                  {item}
                </button>
              ))}
              <span>{feed.length} conversations</span>
            </div>
            <div className="cards">
              {feed.map(item => (
                <article className="card" key={item.id}>
                  <div className="meta">
                    <span
                      className={
                        item.source === 'Reddit'
                          ? 'source reddit'
                          : 'source forum'
                      }
                    >
                      {item.source === 'Reddit' ? (
                        <MessageCircle size={13} />
                      ) : (
                        <MessagesSquare size={13} />
                      )}
                    </span>
                    <b>{item.place}</b>
                    <span>·</span>
                    <span>Discussion</span>
                    <em>{item.kind}</em>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <footer>
                    <small>
                      <MessageCircle size={13} />
                      {item.replies} replies
                    </small>
                    <div>
                      <button
                        className={
                          saved.includes(item.id) ? 'save saved' : 'save'
                        }
                        onClick={() => toggleSave(item.id)}
                      >
                        {saved.includes(item.id) ? (
                          <Check size={14} />
                        ) : (
                          <Bookmark size={14} />
                        )}{' '}
                        {saved.includes(item.id) ? 'Saved' : 'Save'}
                      </button>
                      <button className="open" onClick={() => openSource(item)}>
                        Find discussion <ExternalLink size={13} />
                      </button>
                    </div>
                  </footer>
                </article>
              ))}
              {feed.length === 0 && (
                <div className="empty">
                  <Search size={24} />
                  <b>No conversations found</b>
                  <small>
                    Try another search or change your source filter.
                  </small>
                  <button
                    onClick={() => {
                      setSearch('');
                      setFilter('All');
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
            <div className="footnote">
              Illustrative sample content · Live discovery is not connected yet.
            </div>
          </section>
        )}

        {page === 'Explore' && (
          <section className="content secondary">
            <div className="eyebrow">
              <Compass size={13} /> DISCOVER SOMETHING NEW
            </div>
            <h1>Follow an interesting thread.</h1>
            <p className="intro">
              Pick a connected topic and see where the conversations lead.
            </p>
            <div className="topic-grid">
              {related.map((item, i) => (
                <button
                  key={item}
                  onClick={() => {
                    setTopic(item);
                    setPage('Discover');
                  }}
                >
                  <small>0{i + 1}</small>
                  <b>{item}</b>
                  <span>
                    Explore conversations <ArrowRight size={14} />
                  </span>
                </button>
              ))}
            </div>
            <div className="callout">
              <Sparkles size={18} />
              <div>
                <b>Your next rabbit hole is one share away.</b>
                <small>
                  Share a webpage, video or image from any app to start
                  exploring.
                </small>
              </div>
              <button onClick={() => setModal(true)}>
                Try it <ArrowRight size={14} />
              </button>
            </div>
          </section>
        )}

        {page === 'Saved' && (
          <section className="content secondary">
            <div className="eyebrow">
              <Bookmark size={13} /> YOUR READING LIST
            </div>
            <h1>Saved conversations.</h1>
            <p className="intro">Threads you want to come back to.</p>
            <div className="cards">
              {feed.map(item => (
                <article className="card" key={item.id}>
                  <div className="meta">
                    <b>{item.place}</b>
                    <em>Saved</em>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <footer>
                    <small>{item.replies} replies</small>
                    <div>
                      <button
                        className="save saved"
                        onClick={() => toggleSave(item.id)}
                      >
                        <Check size={14} /> Remove
                      </button>
                      <button className="open" onClick={() => openSource(item)}>
                        Find discussion <ExternalLink size={13} />
                      </button>
                    </div>
                  </footer>
                </article>
              ))}
              {feed.length === 0 && (
                <div className="empty">
                  <Bookmark size={24} />
                  <b>Nothing saved yet</b>
                  <small>
                    Save a discussion from your feed and it will appear here.
                  </small>
                  <button onClick={() => setPage('Discover')}>
                    Browse discussions
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {page === 'Settings' && (
          <section className="content secondary">
            <div className="eyebrow">
              <Settings size={13} /> PREFERENCES
            </div>
            <h1>Keep it how you like it.</h1>
            <p className="intro">
              A few simple controls for your reading experience.
            </p>
            <div className="setting">
              <div>
                <b>Reading destination</b>
                <small>
                  Open original Reddit and forum discussions in your browser.
                </small>
              </div>
              <span>
                Original sources <Check size={14} />
              </span>
            </div>
            <div className="setting">
              <div>
                <b>Account</b>
                <small>No account is needed for this prototype.</small>
              </div>
              <span>Guest mode</span>
            </div>
            <div className="setting">
              <div>
                <b>Research data</b>
                <small>
                  This preview uses sample discussions. No live research is
                  performed.
                </small>
              </div>
              <span>Demo data</span>
            </div>
          </section>
        )}
      </main>

      <nav className="mobile-nav">
        <button
          onClick={() => setPage('Discover')}
          className={page === 'Discover' ? 'chosen' : ''}
        >
          <Home size={18} />
          Home
        </button>
        <button
          onClick={() => setPage('Explore')}
          className={page === 'Explore' ? 'chosen' : ''}
        >
          <Compass size={18} />
          Explore
        </button>
        <button
          onClick={() => setPage('Saved')}
          className={page === 'Saved' ? 'chosen' : ''}
        >
          <Bookmark size={18} />
          Saved
        </button>
        <button
          onClick={() => setPage('Settings')}
          className={page === 'Settings' ? 'chosen' : ''}
        >
          <Settings size={18} />
          Settings
        </button>
      </nav>

      {modal && (
        <div
          className="backdrop"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setModal(false);
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal-top">
              <span className="topic-icon">
                <Link2 size={18} />
              </span>
              <button onClick={() => setModal(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="eyebrow">START EXPLORING</div>
            <h2 id="modal-title">What caught your attention?</h2>
            <p>
              Paste a link or type a topic. RabbitHole will turn it into a feed
              of conversations.
            </p>
            <textarea
              aria-label="Link or topic"
              placeholder="Paste a webpage link or enter a topic…"
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            <div className="modal-actions">
              <button className="cancel" onClick={() => setModal(false)}>
                Cancel
              </button>
              <button className="submit" onClick={explore}>
                Explore <ArrowRight size={15} />
              </button>
            </div>
            <small>
              Android share-menu integration comes in the next build step.
            </small>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
