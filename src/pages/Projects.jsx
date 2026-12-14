import { useState } from 'react';
import useRepos from '@/hooks/useRepos';
import { ago, langColor } from '@/util/langs';

const SORTS = {
  recent: ['recientes', (a, b) => new Date(b.updated_at) - new Date(a.updated_at)],
  stars: ['estrellas', (a, b) => b.stars_count - a.stars_count || new Date(b.updated_at) - new Date(a.updated_at)],
  name: ['nombre', (a, b) => a.name.localeCompare(b.name)],
};

export default function Projects() {
  const { repos, loading, error } = useRepos();
  const [q, setQ] = useState('');
  const [lang, setLang] = useState('');
  const [sort, setSort] = useState('recent');

  const visible = repos.filter((r) => !r.name.startsWith('.'));
  const counts = visible.reduce((acc, r) => (r.language ? { ...acc, [r.language]: (acc[r.language] ?? 0) + 1 } : acc), {});
  const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const list = visible
    .filter((r) => (!lang || r.language === lang) &&
      `${r.owner.login} ${r.name} ${r.description || ''}`.toLowerCase().includes(q.toLowerCase()))
    .sort(SORTS[sort][1]);

  return (
    <>
      <span className="kb-eyebrow">git.killobyte.es · repos públicos</span>
      <h1>Proyectos</h1>
      <p className="kb-lead">
        Todo lo que está en abierto en <a href="https://git.killobyte.es/Gallardo7761" target="_blank" rel="noopener noreferrer">la Fragua</a>:
        lo mío y lo de las organizaciones en las que ando metido.
      </p>

      {langs.length > 0 && (
        <div className="langbar" aria-hidden="true">
          {langs.map(([l, c]) => <i key={l} title={`${l}: ${c}`} style={{ flex: c, background: langColor(l) }} />)}
        </div>
      )}

      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="kb-prompt">
          <span className="kb-sr">Buscar</span>
          <input type="search" value={q} placeholder="buscar repo…" onChange={(e) => setQ(e.target.value)} />
          {!loading && !error && <span className="filters__count">{list.length}/{visible.length}</span>}
        </label>
        <div className="chips" role="group" aria-label="Lenguaje">
          <button type="button" className={`chip-btn${!lang ? ' is-on' : ''}`} onClick={() => setLang('')}>todos</button>
          {langs.map(([l, c]) => (
            <button key={l} type="button" className={`chip-btn${lang === l ? ' is-on' : ''}`} onClick={() => setLang(lang === l ? '' : l)}>
              <i style={{ background: langColor(l) }} />{l} <span>{c}</span>
            </button>
          ))}
        </div>
        <label className="sort">ordenar{' '}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([k, [label]]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </label>
      </form>

      {loading && <p className="kb-muted">Cargando repos…</p>}
      {error && <p>No se ha podido conectar con git.killobyte.es. Recarga en un rato.</p>}
      {!loading && !error && !list.length && <p className="kb-muted">Ningún repo coincide con ese filtro.</p>}

      {list.length > 0 && (
        <ol className="repos">
          {list.map((r, i) => (
            <li key={r.id} className="repo kb-rise" style={{ '--kb-i': Math.min(i, 20) }}>
              <span className="repo__n">{String(i + 1).padStart(2, '0')}</span>
              <div className="repo__main">
                <a className="repo__name" href={r.html_url} target="_blank" rel="noopener noreferrer">
                  <span className="kb-muted">{r.owner.login}/</span>{r.name}
                </a>
                <p className="repo__desc">{r.description || <span className="kb-muted">sin descripción</span>}</p>
              </div>
              <div className="repo__meta">
                <span className="repo__lang"><i style={{ background: langColor(r.language) }} />{r.language || '—'}</span>
                <span title="estrellas">★ {r.stars_count}</span>
                <span title={new Date(r.updated_at).toLocaleString('es-ES')}>{ago(r.updated_at)}</span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
