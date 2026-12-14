import PropTypes from 'prop-types';

const LOGO = [
  '      /\\',
  '     /  \\',
  '    /\\   \\',
  '   /      \\',
  "  /   ,,   \\",
  ' /   |  |  -\\',
  "/_-''    ''-_\\",
].join('\n');

const HOST = 'jomaa@heimdall';
const PALETTE = ['ink', 'err', 'ok', 'warn', 'link', 'accent', 'green-light', 'muted'];

// Como la salida de fastfetch, pero en texto: claves con puntos de relleno hasta la misma columna
export default function Fetch({ specs }) {
  const width = Math.max(0, ...specs.map(([k]) => k.length)) + 2;

  return (
    <div className="term">
      <div className="term__bar" aria-hidden="true">
        <span className="term__title">{HOST}: ~</span>
        <span className="term__size">80×24</span>
      </div>
      <div className="term__body">
        <p className="term__cmd"><span className="term__ps">❯</span> fastfetch</p>
        <div className="fetch">
          <pre className="fetch__logo" aria-hidden="true">{LOGO}</pre>
          <div className="fetch__info">
            <p className="fetch__host"><b>{HOST}</b></p>
            <p className="fetch__rule" aria-hidden="true">{'-'.repeat(HOST.length)}</p>
            <dl>
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}<span aria-hidden="true"> {'.'.repeat(width - k.length)}</span></dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="fetch__palette" aria-hidden="true">
              {PALETTE.map((c) => <i key={c} style={{ background: `var(--kb-${c})` }} />)}
            </p>
          </div>
        </div>
        <p className="term__cmd"><span className="term__ps">❯</span> <span className="term__caret" /></p>
      </div>
    </div>
  );
}

Fetch.propTypes = {
  specs: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
};
