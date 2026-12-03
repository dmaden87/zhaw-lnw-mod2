'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

// Schutz gegen Datenabfluss (KI-Risiko-Radar D1/X1): Modell-Antworten zeigen keine Bilder
// und keine anklickbaren Links. Sonst könnte ein manipuliertes Dokument das Modell dazu
// bringen, Daten in eine externe Bild- oder Link-URL zu schreiben. Quellen-Links erzeugt die App selbst.
const SAFE_MD = {
  img: () => null,
  a: ({ children }) => <span>{children}</span>,
};
import remarkGfm from 'remark-gfm';
import { IconSearch, IconArrowRight, IconTrash } from '@tabler/icons-react';
import { docHref } from '../lib/slug';
import { requestJson } from '../lib/clientFetch';
import TestModeBar, { RatingPanel } from './TestMode';
import { useMe, atLeast } from '../lib/useMe';
import { Mountains } from './Shell';

const LEVELS = [
  { key: 'instant', label: 'Instant', hint: '5–10 Sek.', camp: 'Basislager', pos: [10, 22] },
  { key: 'basic', label: 'Basic', hint: '≤ 3 Min.', camp: 'Zwischenlager', pos: [20, 17] },
  { key: 'full', label: 'Full', hint: '≤ 15 Min.', camp: 'Gipfel', pos: [26, 9] },
];
// Kleiner Berg mit Markierung der Höhenstufe
const Camp = ({ pos }) => (
  <svg width="38" height="30" viewBox="0 0 38 30" aria-hidden="true" className="camp">
    <path d="M2 28 L14 14 L20 20 L26 12 L36 28Z" fill="#c9d6f3" />
    <circle cx={pos[0]} cy={pos[1]} r="4" fill="#2f5bea" />
  </svg>
);
const LIGHT = { green: 'Sicher', yellow: 'Ziemlich sicher', red: 'Unsicher' };
const EXAMPLES = [
  'Was ist der camt-Standard?',
  'Was passiert bei einem Timeout im Instant Payment?',
  'Welche Datenfelder schickt PayHub an ScreenGuard?',
  'Was wurde zur LSV-Migration entschieden?',
];
const fmt = (ms) => (ms / 1000).toFixed(1).replace('.', ',');

export default function Chat() {
  const [level, setLevel] = useState('instant');
  const [question, setQuestion] = useState('');
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const nextId = useRef(1);
  const me = useMe();
  const [testMode, setTestMode] = useState(false);
  const [summary, setSummary] = useState(null);
  const loadSummary = useCallback(() => { requestJson('/api/ratings').then(setSummary).catch(() => setSummary(null)); }, []);
  useEffect(() => { if (testMode) loadSummary(); }, [testMode, loadSummary]);

  const update = (id, lvl, patch) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, results: { ...it.results, [lvl]: { ...it.results[lvl], ...patch } } } : it)));

  // Eine Frage löst alle drei Stufen parallel aus; angezeigt wird die gewählte Stufe.
  function ask(q) {
    const text = (q ?? question).trim();
    if (!text) { setError('Gib zuerst eine Frage ein.'); inputRef.current?.focus(); return; }
    setError('');
    const id = nextId.current++;
    const t0 = Date.now();
    setItems((prev) => [{ id, question: text, results: Object.fromEntries(LEVELS.map((l) => [l.key, { status: 'load' }])) }, ...prev]);
    setQuestion('');
    LEVELS.forEach(async ({ key }) => {
      try {
        const data = await requestJson('/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: text, level: key }) });
        update(id, key, { status: 'done', data, seconds: fmt(Date.now() - t0) });
      } catch (e) {
        update(id, key, { status: 'fail', error: e.message });
      }
    });
  }

  const latest = items[0];
  return (
    <div>
      <section className="hero" aria-label="Frage stellen">
        <Mountains />
        <div className="hero-in">
          <h1 className="hero-title">Was brauchst du fürs nächste Meeting?</h1>
          <p className="hero-sub">Kompaktes Wissen aus den Dokumenten der Bank, mit Quelle und Ampel.</p>
          <form className="search" onSubmit={(e) => { e.preventDefault(); ask(); }}>
            <IconSearch size={20} stroke={1.8} color="#6b7a8f" style={{ marginTop: 11, flex: 'none' }} aria-hidden="true" />
            <textarea ref={inputRef} rows={1} value={question} aria-label="Frage" placeholder="Was ist der camt-Standard?"
              onChange={(e) => { setQuestion(e.target.value); if (error) setError(''); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(); } }} />
            <button type="submit" className="btn-primary">Briefing holen</button>
          </form>
          {error && <p className="err err-hero" role="alert">{error}</p>}
        </div>
      </section>

      <div className="levels" role="radiogroup" aria-label="Detailstufe anzeigen">
        {LEVELS.map((l) => {
          const st = latest?.results[l.key]?.status;
          return (
            <button key={l.key} type="button" role="radio" aria-checked={level === l.key} className="level" onClick={() => setLevel(l.key)}>
              <Camp pos={l.pos} />
              <span><b>{l.label}</b><small>{st === 'load' ? 'lädt …' : <><span className="camp-name">{l.camp} · </span>{l.hint} lesen</>}</small></span>
            </button>
          );
        })}
      </div>

      {atLeast(me, 'kipm') && <TestModeBar active={testMode} setActive={setTestMode} summary={summary} />}

      {items.length === 0 && (
        <div>
          <p className="label">Beispiele</p>
          <div className="examples">
            {EXAMPLES.map((ex) => (
              <button key={ex} type="button" className="example" onClick={() => ask(ex)}>
                <IconArrowRight size={15} stroke={1.8} color="#6b7a8f" aria-hidden="true" />{ex}
              </button>
            ))}
          </div>
        </div>
      )}

      {items.length > 0 && (
        <div className="history-bar">
          <span className="label" style={{ margin: 0 }}>{items.length === 1 ? '1 Frage' : `${items.length} Fragen`} in dieser Sitzung</span>
          <button type="button" className="btn-clear" onClick={() => { setItems([]); setError(''); inputRef.current?.focus(); }}>
            <IconTrash size={15} stroke={1.8} aria-hidden="true" />Verlauf löschen
          </button>
        </div>
      )}

      {items.map((it) => <Answer key={it.id} it={it} level={level} setLevel={setLevel} onAsk={ask} testMode={testMode} onRated={loadSummary} />)}
    </div>
  );
}

function TrafficLight({ light, loading }) {
  return (
    <div className={`light${loading ? ' loading' : ''}`} aria-hidden="true">
      <i className={light === 'red' ? 'on red' : ''} />
      <i className={light === 'yellow' ? 'on yellow' : ''} />
      <i className={light === 'green' ? 'on green' : ''} />
    </div>
  );
}

function Answer({ it, level, setLevel, onAsk, testMode, onRated }) {
  const r = it.results[level];
  const a = r?.data;
  const lv = LEVELS.find((l) => l.key === level);
  return (
    <section className="answer" aria-label={`Antwort auf: ${it.question}`}>
      <div className={`res ${a ? a.light : 'wait'}`}>
        <div className="amp" title={a?.confidence_reason}>
          <TrafficLight light={a?.light} loading={r.status === 'load'} />
          {a && (
            <>
              <b className="amp-label">{a.blocked ? 'Abgelehnt' : LIGHT[a.light]}</b>
              {!a.blocked && <span className="amp-pct">{a.confidence} %</span>}
              {a.confidence_reason && <small className="amp-why">{a.confidence_reason}</small>}
            </>
          )}
          {r.status === 'load' && <small className="amp-why">Ampel wird bestimmt …</small>}
        </div>
        <div className="ab">
          <span className="ab-tag">{lv.label}{r.seconds ? ` · ${r.seconds} s` : ''}</span>
          <h2 className="q">{it.question}</h2>
          <div className="vtabs" aria-label="Stufe dieser Antwort">
            {LEVELS.map((l) => {
              const st = it.results[l.key].status;
              return (
                <button key={l.key} type="button" className="vtab" aria-pressed={level === l.key} onClick={() => setLevel(l.key)}
                  title={st === 'load' ? 'wird erstellt' : st === 'fail' ? 'fehlgeschlagen' : 'bereit'}>
                  <span className={`st ${st}`} aria-hidden="true" />{l.label}{it.results[l.key].seconds ? ` · ${it.results[l.key].seconds} s` : ''}
                </button>
              );
            })}
          </div>

          {r.status === 'load' && <div className="skeleton"><span className="spin" aria-hidden="true" />{lv.label}-Antwort wird erstellt …</div>}
          {r.status === 'fail' && <p className="err">{r.error}</p>}
          {a && (
            <>
              <div className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]} components={SAFE_MD} skipHtml>{a.answer}</ReactMarkdown></div>
              {a.notices?.map((n) => <div key={n} className="info">{n}</div>)}
              {a.contradictions && <div className="warn"><strong>Widerspruch in den Quellen:</strong> {a.contradictions}</div>}
              {a.suggestions?.length > 0 && (
                <div className="suggest">
                  <p className="label">Meinst du vielleicht …</p>
                  {a.suggestions.map((s) => <button key={s} type="button" className="chip" onClick={() => onAsk(s)}>{s}</button>)}
                </div>
              )}
              {a.contact && <p className="contact"><strong>Ansprechstelle:</strong> {a.contact}</p>}
              {a.sources?.length > 0 && (
                <div className="sources" aria-label="Quellen, öffnen in neuem Tab">
                  {a.sources.map((s) => (
                    <a className="src" key={s.doc_id + s.section} href={docHref(s.doc_id, s.section)} target="_blank" rel="noopener noreferrer"
                      title={[s.title, s.section, s.owner, s.version && `Stand ${s.version}`].filter(Boolean).join(' · ')}
                      aria-label={`${s.doc_id} ${s.title} öffnen, Abschnitt ${s.section}`}>
                      <span className="src-id">{s.doc_id}</span>
                      <span className="src-sec">{s.section}</span>
                      {s.owner && <em className="src-meta">{s.owner}</em>}
                    </a>
                  ))}
                </div>
              )}
              <p className="ai-note">{a.blocked ? 'Antwort einer Schutzregel – keine KI aufgerufen.' : `KI-generiert (${a.model}) – Quellen prüfen, bevor du dich darauf stützt.`}</p>
              {testMode && <RatingPanel key={`${it.id}-${level}`} question={it.question} level={level} data={a} onSaved={onRated} />}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
