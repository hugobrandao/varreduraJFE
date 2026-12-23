// Funções partilhadas por todos os ecrãs
const h = preact.h;
const Ecra = preact.Component;
const ZN = ['Gandra e Saibreiras', 'Palmilheiras', 'Costa e Sonhos', 'Bela e Sampaio', 'Centro'];
const LN = [['Gandra', 'Saibreiras'], ['João de Deus', 'Macieiras'], ['Sonhos', 'Formiga'], ['Sampaio', 'Bela'], ['5 de Outubro', 'Igreja e Estação']];
const DN = ['2.ª', '3.ª', '4.ª', '5.ª', '6.ª', 'Sáb.'];
const DL = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const n1 = (x) => x.toFixed(1).replace('.', ',');
const VZ = { S: {}, B: [], C: [], V: [], Z: [], H: [], BZ: [] };
const mapa = () => window.VAR || VZ;
const ruasDe = (z, d, h) => ((mapa().V[z] || [])[d] || [])[h] || [];
const linha = (ids) => ids.map((k) => mapa().S[k] || '').join('');
const pontos = (p) => (p.match(/[\d.]+ [\d.]+/g) || []).map((a) => a.split(' ').map(Number));
const zona = (b, a, m) => {
  let [x0, y0, x1, y1] = b, w = x1 - x0 + 2 * m, h = y1 - y0 + 2 * m;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  if (w / h > a) h = w / a; else w = h * a;
  return { l: -100 * (cx - w / 2) / w + '%', t: -100 * (cy - h / 2) / h + '%', w: 100000 / w + '%', h: 125000 / h + '%', px: (x) => 100 * (x - cx + w / 2) / w + '%', py: (y) => 100 * (y - cy + h / 2) / h + '%' };
};
const caixa = (p) => { const q = pontos(p); if (!q.length) return [0, 0, 1000, 1250]; const x = q.map((a) => a[0]), y = q.map((a) => a[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
const seg = (on) => (on ? { bg: '#1f4e79', cor: '#fff' } : { bg: '#fff', cor: '#1d2429' });
class Base extends Ecra {
  componentDidMount() { this.t = setInterval(() => { if (window.VAR) { clearInterval(this.t); this.forceUpdate(); } }, 100); }
  componentWillUnmount() { clearInterval(this.t); }
}
const mostrar = (C, ecra) => { C.prototype.render = function () { return ecra(this.renderVals()); }; preact.render(h(C), document.getElementById("app")); const at = document.querySelector(".nv [aria-current]"); if (at) at.parentNode.scrollLeft = at.offsetLeft - 60; };
