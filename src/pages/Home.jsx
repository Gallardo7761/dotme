import { Link } from 'react-router-dom';
import Chip from '@/components/Chip';
import Fetch from '@/components/Fetch';
import Section from '@/components/Section';
import useContent from '@/hooks/useContent';
import useRepos from '@/hooks/useRepos';
import { ago, langColor } from '@/util/langs';

const year = () => { const n = new Date(); return n.getFullYear() - 2022 + (n.getMonth() >= 8 ? 1 : 0); };
const split = (s) => String(s ?? '').split(/\s*[·/,]\s*/).filter(Boolean);

// botones de 88x31, como los de las webs de antes
const BADGES = [['arch linux', 'btw'], ['hyprland', 'wm'], ['debian', '13'], ['self', 'hosted']];

export default function Home() {
  const { repos } = useRepos();
  const { interests, featured, services, specs } = useContent();
  const specList = Object.entries(specs).map(([k, v]) => [k, String(v).replace('{curso}', year())]);
  const byName = Object.fromEntries(repos.map((r) => [r.name, r]));
  const lastActivity = repos.reduce((max, r) => (r.updated_at > max ? r.updated_at : max), '');
  const skills = [...split(specs.stack), ...split(specs.ops)];

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <span className="kb-eyebrow">Hoja de datos · rev. {year()}º curso</span>
          <h1>¡Hola! Soy Jose<span className="hero__dot">.</span></h1>
          <p className="hero__aka">aka <b>Gallardo7761</b> · Ingeniería de Computadores · Universidad de Sevilla</p>
          <p className="kb-lead">
            Me paso el día entre Linux, redes, electrónica y lo que haga falta para que el hardware haga cosas raras.
            Todo lo que ves en <a href="https://killobyte.es">killobyte.es</a> corre en mi propio servidor.
          </p>
          <div className="hero__cta">
            <Link className="kb-btn kb-btn--accent" to="/proyectos">Ver proyectos{repos.length ? ` (${repos.length})` : ''}</Link>
            <a className="kb-btn" href="https://git.killobyte.es/Gallardo7761" target="_blank" rel="noopener noreferrer">La Fragua ↗</a>
            <a className="kb-btn kb-btn--ghost" href="mailto:jose@killobyte.es">Escríbeme</a>
          </div>
        </div>
        {interests.length > 0 && (
          <Chip left={interests} right={skills} mark="GALLARDO7761" sub={`IC·US · ${year()}º`} />
        )}
      </section>

      <Section id="sobre-mi" title="Sobre mí">
        <div className="about">
          <figure className="portrait">
            <img alt="Jose" src="https://git.killobyte.es/Gallardo7761.png" width={160} height={160} />
            <figcaption>fig. 2 · el autor, en su hábitat</figcaption>
          </figure>
          <div>
            <p>
              Estoy en {year()}º de Ingeniería de Computadores en la US. Lo mío es el bajo nivel:
              empotrados, IoT, FPGA, Linux y redes. El frontend, lo justo.
            </p>
            {interests.length > 0 && (
              <>
                <p className="kb-muted">Cosas que me gustan:</p>
                <p className="tags">{interests.map((i) => <span key={i} className="kb-tag">{i}</span>)}</p>
              </>
            )}
          </div>
        </div>
      </Section>

      <Section id="setup" title="Mi setup">
        <Fetch specs={specList} />
      </Section>

      <Section id="proyectos" title="Proyectos destacados">
        <div className="kb-grid featured" style={{ '--kb-min': '260px' }}>
          {featured.map((p, i) => {
            const repo = byName[p.title];
            const Tag = repo ? 'a' : 'div';
            return (
              <Tag
                key={p.title}
                className="kb-card project"
                {...(repo ? { href: repo.html_url, target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="project__top">
                  <span className="project__id">P{String(i + 1).padStart(2, '0')}</span>
                  {repo
                    ? <span className="project__lang"><i style={{ background: langColor(repo.language) }} />{repo.language || '—'}</span>
                    : <span className="kb-tag">privado</span>}
                </span>
                <span className="project__name">{p.title}</span>
                <span className="project__desc">{p.desc}</span>
                <span className="project__tags">{split(p.tech).map((t) => <span key={t} className="kb-tag kb-tag--green">{t}</span>)}</span>
                {repo && (
                  <span className="project__meta">★ {repo.stars_count} · actualizado {ago(repo.updated_at)}</span>
                )}
              </Tag>
            );
          })}
        </div>
        <p className="more"><Link to="/proyectos">ver todos mis proyectos{repos.length ? ` (${repos.length})` : ''} →</Link></p>
      </Section>

      <Section id="homelab" title="Mi homelab">
        <p>Servicios que tengo montados en casa:</p>
        <div className="kb-grid homelab" style={{ '--kb-min': '200px', '--kb-gap': '8px' }}>
          {services.map((s) => (
            <a key={s.title} className="kb-card homelab__item" href={s.href ?? `https://${s.host}`} target="_blank" rel="noopener noreferrer">
              <b>{s.title}</b>
              <span className="kb-muted">{s.host}</span>
            </a>
          ))}
        </div>
        <p className="more">…y el resto, con su estado en directo, en <a href="https://killobyte.es" target="_blank" rel="noopener noreferrer">er çentro</a>.</p>
      </Section>

      <div className="signoff">
        <div className="badges" aria-hidden="true">
          {BADGES.map(([name, tag]) => <span key={name} className="badge">{name}<b>{tag}</b></span>)}
        </div>
        {lastActivity && (
          <p className="kb-muted">Última actividad en la Fragua: {ago(lastActivity)}</p>
        )}
      </div>
    </>
  );
}
