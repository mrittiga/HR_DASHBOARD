import { useMemo, useState } from 'react';
import { contacts } from './data/contacts';

const cityColors = {
  Hyderabad: { bg: 'bg-violet-500/20', text: 'text-violet-300', dot: 'bg-violet-400' },
  Bangalore: { bg: 'bg-cyan-500/20', text: 'text-cyan-300', dot: 'bg-cyan-400' },
  Chennai: { bg: 'bg-amber-500/20', text: 'text-amber-300', dot: 'bg-amber-400' },
};

const levelColors = {
  Manager: 'bg-sky-900/60 text-sky-300',
  'Senior Manager': 'bg-indigo-900/60 text-indigo-300',
  Director: 'bg-purple-900/60 text-purple-300',
  'Vice President': 'bg-rose-900/60 text-rose-300',
};

const outreachTemplate = (name, company, city) =>
  `Hi ${name},\n\nI'm Mrittiga M, a B.Tech IT graduate with hands-on experience in React.js, Node.js, Python, and AI/ML (TensorFlow, OpenCV). I completed internships at Strackit (Full-Stack) and Codex Digital (React.js), and I'm actively looking for an entry-level Software Developer role at ${company} in ${city}.\n\nWould you be open to a referral or a quick chat about open opportunities? I'd love to contribute to your engineering team.\n\nLinkedIn: linkedin.com/in/mrittiga-m-baa813257\nGitHub: github.com/mrittiga\n\nBest regards,\nMrittiga M\n+91 8015632377`;

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all"
      style={{
        background: copied ? 'rgba(34,197,94,0.2)' : 'rgba(6,182,212,0.15)',
        color: copied ? '#86efac' : '#67e8f9',
        border: `1px solid ${copied ? 'rgba(34,197,94,0.3)' : 'rgba(6,182,212,0.25)'}`,
      }}
    >
      {copied ? (
        <>
          <span>✓</span> Copied
        </>
      ) : (
        <>
          <span>✉</span> Copy Message
        </>
      )}
    </button>
  );
}

function Avatar({ logo, name, company }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  if (logo) {
    return (
      <img
        src={logo}
        alt={company}
        className="h-11 w-11 rounded-xl object-cover"
        style={{ background: '#1e293b' }}
        onError={(event) => {
          event.target.style.display = 'none';
          event.target.nextSibling.style.display = 'flex';
        }}
      />
    );
  }

  return (
    <div
      className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold"
      style={{ background: 'rgba(6,182,212,0.15)', color: '#67e8f9' }}
    >
      {initials}
    </div>
  );
}

function ContactCard({ contact, index }) {
  const [expanded, setExpanded] = useState(false);
  const city = cityColors[contact.city] || cityColors.Bangalore;
  const level = levelColors[contact.level] || levelColors.Manager;

  return (
    <div
      className="flex flex-col gap-3 rounded-2xl p-4 transition-all duration-200"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: expanded ? '0 0 0 1px rgba(6,182,212,0.3)' : 'none',
      }}
    >
      <div className="flex items-start gap-3">
        <span className="mt-3 min-w-[20px] text-xs font-mono" style={{ color: 'rgba(100,116,139,0.8)' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex flex-1 items-center gap-3 min-w-0">
          <Avatar logo={contact.logo} name={contact.name} company={contact.company} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-white">{contact.name}</div>
            <div className="mt-0.5 truncate text-xs" style={{ color: '#94a3b8' }}>
              {contact.title}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${city.bg} ${city.text}`}>
                <span className={`mr-1 inline-block h-1.5 w-1.5 rounded-full ${city.dot}`} />
                {contact.city}
              </span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${level}`}>{contact.level}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ml-8 flex items-center gap-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        </svg>
        <span className="text-xs font-medium" style={{ color: '#cbd5e1' }}>
          {contact.company}
        </span>
        <span className="text-xs" style={{ color: '#475569' }}>
          ·
        </span>
        <a
          href={`https://${contact.domain}`}
          target="_blank"
          rel="noreferrer"
          className="text-xs hover:underline"
          style={{ color: '#38bdf8' }}
        >
          {contact.domain}
        </a>
      </div>

      <div className="ml-8 flex items-center gap-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={contact.email === 'available' ? '#4ade80' : '#f59e0b'} strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
        {contact.email === 'available' ? (
          <span className="text-xs" style={{ color: '#4ade80' }}>Email verified ✓</span>
        ) : (
          <span className="text-xs" style={{ color: '#fbbf24' }}>Email enrichment pending</span>
        )}
        {contact.linkedin && (
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="ml-1 text-xs hover:underline" style={{ color: '#38bdf8' }}>
            LinkedIn ↗
          </a>
        )}
      </div>

      <div className="ml-8">
        <button
          onClick={() => setExpanded((current) => !current)}
          className="flex items-center gap-1 text-xs transition-colors"
          style={{ color: '#64748b' }}
        >
          <span>{expanded ? '▲' : '▼'}</span>
          {expanded ? 'Hide' : 'Why reach out?'}
        </button>
        {expanded && (
          <div
            className="mt-2 rounded-xl p-3 text-xs leading-relaxed"
            style={{ background: 'rgba(6,182,212,0.07)', color: '#94a3b8', borderLeft: '2px solid rgba(6,182,212,0.4)' }}
          >
            💡 {contact.tip}
          </div>
        )}
      </div>

      <div className="ml-8 flex items-center gap-2">
        <CopyButton text={outreachTemplate(contact.name, contact.company, contact.city)} />
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const cities = ['All', 'Chennai', 'Bangalore', 'Hyderabad'];

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchCity = filter === 'All' || contact.city === filter;
      const matchSearch =
        !search ||
        contact.name.toLowerCase().includes(search.toLowerCase()) ||
        contact.company.toLowerCase().includes(search.toLowerCase()) ||
        contact.title.toLowerCase().includes(search.toLowerCase());
      return matchCity && matchSearch;
    });
  }, [filter, search]);

  const counts = useMemo(() => ({
    Chennai: contacts.filter((contact) => contact.city === 'Chennai').length,
    Bangalore: contacts.filter((contact) => contact.city === 'Bangalore').length,
    Hyderabad: contacts.filter((contact) => contact.city === 'Hyderabad').length,
  }), []);

  return (
    <div className="min-h-screen font-sans" style={{ background: '#080f1a', color: '#e2e8f0' }}>
      <div className="sticky top-0 z-10 border-b border-white/10 bg-[rgba(8,15,26,0.95)] px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: '#06b6d4' }}>
              HR Outreach Dashboard
            </div>
            <div className="mt-0.5 text-base font-bold text-white">Mrittiga M · Job Search 2025</div>
          </div>
          <div className="rounded-full border border-cyan-400/25 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold" style={{ color: '#67e8f9' }}>
            30 Contacts
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl space-y-5 px-4 py-5">
        <div className="grid grid-cols-3 gap-3">
          {[
            { city: 'Chennai', count: counts.Chennai, color: '#f59e0b', icon: '🌊' },
            { city: 'Bangalore', count: counts.Bangalore, color: '#06b6d4', icon: '🌆' },
            { city: 'Hyderabad', count: counts.Hyderabad, color: '#a78bfa', icon: '🏙️' },
          ].map(({ city, count, color, icon }) => (
            <button
              key={city}
              onClick={() => setFilter((current) => (current === city ? 'All' : city))}
              className="rounded-2xl p-3 text-left transition-all"
              style={{
                background: filter === city ? `${color}18` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${filter === city ? `${color}40` : 'rgba(255,255,255,0.07)'}`,
              }}
            >
              <div className="text-lg">{icon}</div>
              <div className="mt-1 text-xl font-bold" style={{ color }}>
                {count}
              </div>
              <div className="mt-0.5 text-xs" style={{ color: '#64748b' }}>
                {city}
              </div>
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/5 p-4" style={{ background: 'rgba(6,182,212,0.05)' }}>
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: '#06b6d4' }}>
            Your Profile · Matched Against
          </div>
          <div className="flex flex-wrap gap-2">
            {['React.js', 'Node.js', 'Python', 'Java', 'TensorFlow', 'MongoDB', 'Flutter', 'AWS EC2'].map((skill) => (
              <span key={skill} className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium" style={{ color: '#cbd5e1' }}>
                {skill}
              </span>
            ))}
          </div>
          <div className="mt-2 text-xs" style={{ color: '#475569' }}>
            2 internships · 8.3 CGPA · AI/ML Research · LeetCode 150+
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search by name, company, or title…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 outline-none"
          />
          {(filter !== 'All' || search) && (
            <button
              onClick={() => {
                setFilter('All');
                setSearch('');
              }}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs text-slate-400"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setFilter(city)}
              className="rounded-full border px-3 py-1.5 text-xs font-medium transition-all"
              style={{
                background: filter === city ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)',
                color: filter === city ? '#67e8f9' : '#64748b',
                borderColor: filter === city ? 'rgba(6,182,212,0.35)' : 'rgba(255,255,255,0.07)',
              }}
            >
              {city} {city !== 'All' ? `(${counts[city]})` : `(${contacts.length})`}
            </button>
          ))}
        </div>

        <div className="text-xs" style={{ color: '#475569' }}>
          Showing {filteredContacts.length} of {contacts.length} contacts
          {filter !== 'All' ? ` in ${filter}` : ''}
          {search ? ` matching "${search}"` : ''}
        </div>

        <div className="space-y-3">
          {filteredContacts.map((contact, index) => (
            <ContactCard key={contact.id} contact={contact} index={index} />
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed" style={{ color: '#64748b' }}>
          <span className="font-semibold" style={{ color: '#06b6d4' }}>
            Pro tip:
          </span>{' '}
          For the 5 verified email contacts, reach out directly. For the remaining 25, send a LinkedIn connection request first with a short personalised note. Use the "Copy Message" button to generate a tailored outreach template. ✉ 5 emails verified · 25 pending enrichment
        </div>
      </div>
    </div>
  );
}
