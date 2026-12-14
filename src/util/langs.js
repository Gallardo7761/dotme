const COLORS = {
  C: '#555555', 'C++': '#F34B7D', 'C#': '#178600', CSS: '#663399', Dockerfile: '#384D54', Go: '#00ADD8',
  HTML: '#E34C26', Java: '#B07219', JavaScript: '#F1E05A', Kotlin: '#A97BFF', Lua: '#000080', Makefile: '#427819',
  Nix: '#7E7EFF', Python: '#3572A5', Rust: '#DEA584', SCSS: '#C6538C', Shell: '#89E051', SystemVerilog: '#DAE1C2',
  Tcl: '#E4CC98', TypeScript: '#3178C6', VHDL: '#ADB2CB', Verilog: '#B2B7F8', Vue: '#41B883', Assembly: '#6E4C13',
};

export const langColor = (lang) => COLORS[lang] ?? 'var(--kb-faint)';

const RTF = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });
const STEPS = [['year', 31536e6], ['month', 2592e6], ['week', 6048e5], ['day', 864e5], ['hour', 36e5], ['minute', 6e4]];

export const ago = (date) => {
  const diff = new Date(date) - Date.now();
  for (const [unit, ms] of STEPS) {
    if (Math.abs(diff) >= ms || unit === 'minute') return RTF.format(Math.round(diff / ms), unit);
  }
  return '';
};
