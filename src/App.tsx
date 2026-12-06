import { useEffect, useMemo, useState } from 'react';
import Logo from './components/Logo';
import StatusPath from './components/StatusPath';
import JobForm from './components/JobForm';
import ConfirmDelete from './components/ConfirmDelete';
import { STATUSES, type Job, type JobInput, type Status } from './types';

const KEY = 'jobtrack.jobs.v1';

function load(): Job[] {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

const fmt = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function App() {
  const [jobs, setJobs] = useState<Job[]>(load);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Status | 'All'>('All');
  const [editing, setEditing] = useState<Job | 'new' | null>(null);
  const [deleting, setDeleting] = useState<Job | null>(null);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(jobs)); } catch { /* storage full or blocked */ }
  }, [jobs]);

  const counts = useMemo(() => {
    const c = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>;
    jobs.forEach((j) => c[j.status]++);
    return c;
  }, [jobs]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs
      .filter((j) => (filter === 'All' || j.status === filter) &&
        (!q || `${j.company} ${j.role}`.toLowerCase().includes(q)))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [jobs, query, filter]);

  const save = (v: JobInput) => {
    if (editing && editing !== 'new') {
      setJobs((p) => p.map((j) => (j.id === editing.id ? { ...j, ...v } : j)));
    } else {
      setJobs((p) => [{ id: crypto.randomUUID(), ...v }, ...p]);
    }
    setEditing(null);
  };

  const remove = () => {
    if (deleting) setJobs((p) => p.filter((j) => j.id !== deleting.id));
    setDeleting(null);
  };

  return (
    <>
      <a className="skip" href="#list">Skip to applications</a>
      <header className="top">
        <Logo height={44} />
        <button className="btn" onClick={() => setEditing('new')}>Add application</button>
      </header>

      <main>
        <section className="hero">
          <h1>Every application, <em>one winding trail</em> to the offer.</h1>
          <p>{jobs.length === 0
            ? 'Save your first job and watch it travel from saved to offer.'
            : `You are tracking ${jobs.length} ${jobs.length === 1 ? 'application' : 'applications'}.`}</p>
        </section>

        <section aria-label="Status summary and filters" className="tiles">
          <button className="tile all" aria-pressed={filter === 'All'} onClick={() => setFilter('All')}>
            <b>{jobs.length}</b><span>All</span>
          </button>
          {STATUSES.map((s) => (
            <button key={s} className={`tile s-${s}`} aria-pressed={filter === s}
              onClick={() => setFilter(filter === s ? 'All' : s)}>
              <b>{counts[s]}</b><span>{s}</span>
            </button>
          ))}
        </section>

        <div className="search">
          <label htmlFor="search" className="sr">Search by company or role</label>
          <input id="search" type="search" placeholder="Search company or role" value={query}
            onChange={(e) => setQuery(e.target.value)} />
        </div>

        <ul id="list" className="list" aria-live="polite">
          {visible.map((j) => (
            <li key={j.id} className="card">
              <div className="info">
                <h2>{j.role}</h2>
                <p className="co">{j.company}</p>
                <p className="meta">
                  Applied {fmt(j.date)}
                  {j.link && <> · <a href={j.link} target="_blank" rel="noopener noreferrer">View posting</a></>}
                </p>
              </div>
              <div className="trail-wrap">
                <StatusPath status={j.status} />
                <span className={`badge s-${j.status}`}>{j.status}</span>
              </div>
              <div className="card-actions">
                <button className="link" onClick={() => setEditing(j)} aria-label={`Edit ${j.role} at ${j.company}`}>Edit</button>
                <button className="link del" onClick={() => setDeleting(j)} aria-label={`Delete ${j.role} at ${j.company}`}>Delete</button>
              </div>
            </li>
          ))}
        </ul>

        {visible.length === 0 && (
          <div className="empty">
            <svg viewBox="0 0 220 90" aria-hidden="true">
              <path d="M10 70 C50 70 50 20 100 20 S160 70 200 30" className="trail" strokeDasharray="2 9" />
              <circle cx="10" cy="70" r="6" className="node here" />
              <path d="M200 30v-20l16 7-16 7" className="flag" />
            </svg>
            {jobs.length === 0 ? (
              <>
                <h2>Your trail starts here</h2>
                <p>Add the first role you’re eyeing and move it forward as things happen.</p>
                <button className="btn" onClick={() => setEditing('new')}>Add your first application</button>
              </>
            ) : (
              <>
                <h2>No matches</h2>
                <p>Nothing fits that search or status. Try a different word or clear the filter.</p>
                <button className="btn ghost" onClick={() => { setQuery(''); setFilter('All'); }}>Clear search and filter</button>
              </>
            )}
          </div>
        )}
      </main>

      {editing && <JobForm job={editing === 'new' ? undefined : editing} onSave={save} onCancel={() => setEditing(null)} />}
      {deleting && <ConfirmDelete job={deleting} onConfirm={remove} onCancel={() => setDeleting(null)} />}
    </>
  );
}
