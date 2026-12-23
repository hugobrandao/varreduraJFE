// Telemóvel e chefe de equipa
const ecra = (v) => h('div', { class: "ex", style: "font-family: 'Source Sans 3', 'Segoe UI', Arial, sans-serif; font-size: 15px; line-height: 1.35; color: #1d2429; background: #f1f2f2; min-height: 940px; box-sizing: border-box; padding: 26px; display: flex; flex-wrap: wrap; gap: 26px; justify-content: center; align-items: flex-start" }, 
 h('p', { style: "flex: 1 0 100%; margin: 0" }, 
  h('a', { href: "index.html" }, "Voltar à aplicação de gestão"), ". Proposta em demonstração, dados de exemplo."), 
 h('section', { "aria-label": "Telemóvel da equipa", style: "flex: 0 1 390px; min-width: 0" }, 
  h('p', { style: "margin: 0 0 8px; font-weight: 600; font-size: 16px" }, "Telemóvel da equipa"), 
  h('div', { style: "width: 100%; height: 844px; box-sizing: border-box; overflow: hidden; font-family: 'Source Sans 3', 'Segoe UI', Arial, sans-serif; font-size: 17px; line-height: 1.35; color: #1d2429; background: #fff; display: flex; flex-direction: column; border: 1px solid #7b868d; border-radius: 6px" }, v.eInicio ? [
    h('div', { style: "background: #1f4e79; color: #fff; padding: 14px 18px; flex: none" }, 
     h('h1', { style: "margin: 0; font-size: 21px; font-weight: 600" }, "Rota de hoje")), 
    h('div', { style: "position: relative; overflow: hidden; background: #e9e8e3; flex: 1; min-height: 0" }, 
     h('div', { style: `position: absolute; left: ${v.m.l}; top: ${v.m.t}; width: ${v.m.w}; height: ${v.m.h}` }, 
      h('img', { src: "mapa/base2.svg", alt: "", style: "position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block" }), 
      h('svg', { viewBox: "0 0 1000 1250", role: "img", "aria-label": "Rota do dia", style: "position: absolute; left: 0; top: 0; width: 100%; height: 100%" }, 
       h('path', { d: v.pTudo, fill: "none", stroke: "#d9731a", "stroke-width": "4.5", "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }))), 
     h('span', { style: "position: absolute; right: 0; bottom: 0; background: rgba(255,255,255,.88); font-size: 12px; padding: 1px 6px; color: #3d474d" }, "© contribuidores do OpenStreetMap")), 
    h('div', { style: "padding: 16px 18px 20px; flex: none; display: flex; flex-direction: column; gap: 12px" }, 
     h('div', {}, 
      h('div', { style: "font-size: 22px; font-weight: 600" }, "Lado 3A, Sonhos"), 
      h('div', {}, "Cantão 3, Costa e Sonhos")), 
     h('dl', { style: "margin: 0; display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 4px 10px; border-top: 1px solid #d3d8db; padding-top: 10px" }, 
      h('dt', { style: "color: #4c565d" }, "Ruas"), 
      h('dd', { style: "margin: 0" }, v.n), 
      h('dt', { style: "color: #4c565d" }, "Extensão"), 
      h('dd', { style: "margin: 0" }, v.km, " km"), 
      h('dt', { style: "color: #4c565d" }, "Começa em"), 
      h('dd', { style: "margin: 0" }, v.prim)), 
     h('button', { onClick: v.comecar, style: "min-height: 56px; border-radius: 4px; font-weight: 600; font-size: 19px; border: 1px solid #1f4e79; background: #1f4e79; color: #fff" }, "Iniciar rota"), 
     h('p', { style: "margin: 0; font-size: 15px; color: #4c565d" }, "A localização só é usada com a rota iniciada."))] : null, v.eVolta ? [
    h('div', { style: "background: #1f4e79; color: #fff; padding: 14px 18px; flex: none; display: flex; justify-content: space-between; align-items: center; gap: 10px" }, 
     h('h1', { style: "margin: 0; font-size: 21px; font-weight: 600" }, "Lado 3A"), 
     h('span', {}, v.gps)), 
    h('div', { style: "position: relative; overflow: hidden; background: #e9e8e3; flex: 1; min-height: 0" }, 
     h('div', { style: `position: absolute; left: ${v.m.l}; top: ${v.m.t}; width: ${v.m.w}; height: ${v.m.h}` }, 
      h('img', { src: "mapa/base2.svg", alt: "", style: "position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block" }), 
      h('svg', { viewBox: "0 0 1000 1250", role: "img", "aria-label": "Ruas concluídas e por fazer", style: "position: absolute; left: 0; top: 0; width: 100%; height: 100%" }, 
       h('path', { d: v.pAgora, fill: "none", stroke: "#1d2429", "stroke-width": "9", "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }), 
       h('path', { d: v.pFalta, fill: "none", stroke: "#d9731a", "stroke-width": "4.5", "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }), 
       h('path', { d: v.pFeito, fill: "none", stroke: "#1b5fa8", "stroke-width": "4.5", "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }))), 
     h('span', { style: "position: absolute; right: 0; bottom: 0; background: rgba(255,255,255,.88); font-size: 12px; padding: 1px 6px; color: #3d474d" }, "© contribuidores do OpenStreetMap")), 
    h('div', { style: "padding: 14px 18px 18px; flex: none; display: flex; flex-direction: column; gap: 10px" }, 
     h('div', {}, 
      h('div', { style: "color: #4c565d; font-size: 15px" }, "Rua atual"), 
      h('div', { style: "font-size: 21px; font-weight: 600; line-height: 1.2" }, v.rua), 
      h('div', { style: "margin-top: 4px" }, "A seguir: ", v.seguinte)), 
     h('div', { style: "display: flex; align-items: center; gap: 10px" }, 
      h('span', { style: "flex: 1; height: 6px; background: #d3d8db" }, 
       h('i', { style: `display: block; height: 100%; width: ${v.pct}; background: #1b5fa8` })), 
      h('span', { style: "font-size: 15px" }, v.prog)), 
     h('button', { onClick: v.feita, style: "min-height: 56px; border-radius: 4px; font-weight: 600; font-size: 19px; border: 1px solid #1f4e79; background: #1f4e79; color: #fff" }, "Concluir rua"), 
     h('button', { onClick: v.problema, style: "min-height: 56px; border-radius: 4px; font-weight: 600; font-size: 19px; border: 1px solid #1f4e79; background: #fff; color: #1f4e79" }, "Registar ocorrência"), 
     h('div', { style: "display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px" }, 
      h('button', { onClick: v.pausar, style: "min-height: 46px; border: 1px solid #aeb5ba; border-radius: 4px; background: #fff; font-weight: 600" }, v.pt), 
      h('button', { onClick: v.terminar, style: "min-height: 46px; border: 1px solid #aeb5ba; border-radius: 4px; background: #fff; font-weight: 600" }, "Terminar rota")))] : null, v.eProblema ? [
    h('div', { style: "background: #1f4e79; color: #fff; padding: 14px 18px; flex: none" }, 
     h('h1', { style: "margin: 0; font-size: 21px; font-weight: 600" }, "Nova ocorrência"), 
     h('div', {}, v.rua, ", lado 3A")), 
    h('div', { style: "flex: 1; min-height: 0; padding: 14px 18px 18px; display: flex; flex-direction: column; gap: 12px" }, 
     h('div', { role: "group", "aria-label": "Tipo", style: "border: 1px solid #d3d8db; border-radius: 4px" }, v.tipos.map((t) => [
       h('button', { onClick: t.ir, "aria-pressed": t.on, style: `display: flex; align-items: center; gap: 12px; width: 100%; min-height: 46px; padding: 0 14px; border: 0; border-bottom: 1px solid #e4e7e9; background: ${t.bg}; text-align: left; font-weight: ${t.w}` }, 
        h('i', { style: `width: 18px; height: 18px; box-sizing: border-box; border-radius: 9px; flex: none; background: #fff; border: ${t.b} solid ${t.c}` }), t.n)])), 
     h('label', { for: "foto", style: "flex: 1; min-height: 90px; position: relative; overflow: hidden; border: 1px solid #aeb5ba; border-radius: 4px; background: #f7f8f8; display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; cursor: pointer" }, v.temFoto ? [
       h('img', { src: v.foto, alt: "Fotografia da ocorrência", style: "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" })] : null, v.semFoto ? [
       h('svg', { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "#1f4e79", "stroke-width": "1.7", "stroke-linejoin": "round", "aria-hidden": "true" }, 
        h('path', { d: "M3 7h4l2-3h6l2 3h4v12H3z" }), 
        h('circle', { cx: "12", cy: "13", r: "3.600" })), 
       h('span', {}, "Tirar fotografia")] : null, 
      h('input', { id: "foto", type: "file", accept: "image/*", capture: "environment", onChange: v.tirar, style: "position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer" })), 
     h('label', { for: "nota", style: "font-weight: 600" }, "Observações", 
      h('textarea', { id: "nota", rows: "2", value: v.nota, onInput: v.escrever, style: "display: block; width: 100%; box-sizing: border-box; margin-top: 4px; font-weight: 400; border: 1px solid #aeb5ba; border-radius: 4px; padding: 8px 10px; resize: none" })), 
     h('button', { onClick: v.enviar, style: "min-height: 56px; border-radius: 4px; font-weight: 600; font-size: 19px; border: 1px solid #1f4e79; background: #1f4e79; color: #fff" }, "Enviar"), 
     h('button', { onClick: v.cancelar, style: "min-height: 44px; border: 0; background: transparent; color: #1f4e79; font-weight: 600" }, "Cancelar"))] : null, v.eFim ? [
    h('div', { style: "background: #1f4e79; color: #fff; padding: 14px 18px; flex: none" }, 
     h('h1', { style: "margin: 0; font-size: 21px; font-weight: 600" }, "Rota terminada")), 
    h('div', { style: "flex: 1; padding: 20px 18px; display: flex; flex-direction: column; gap: 14px" }, 
     h('div', { style: "font-size: 22px; font-weight: 600" }, "Lado 3A, Sonhos"), 
     h('dl', { style: "margin: 0; display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 8px 10px; border-top: 1px solid #d3d8db; padding-top: 12px" }, 
      h('dt', { style: "color: #4c565d" }, "Ruas"), 
      h('dd', { style: "margin: 0" }, v.prog), 
      h('dt', { style: "color: #4c565d" }, "Ocorrências"), 
      h('dd', { style: "margin: 0" }, v.nreg), 
      h('dt', { style: "color: #4c565d" }, "Localização"), 
      h('dd', { style: "margin: 0" }, "Desligada")), 
     h('button', { onClick: v.repor, style: "margin-top: auto; min-height: 56px; border-radius: 4px; font-weight: 600; font-size: 19px; border: 1px solid #1f4e79; background: #fff; color: #1f4e79" }, "Reiniciar demonstração"))] : null)), 
 h('section', { "aria-label": "Chefe de equipa", style: "flex: 1 1 560px; min-width: 0; max-width: 920px" }, 
  h('p', { style: "margin: 0 0 8px; font-weight: 600; font-size: 16px" }, "Ecrã do chefe de equipa"), 
  h('div', { class: "pn" }, 
   h('div', { style: "display: flex; flex-wrap: wrap; gap: 6px 26px; align-items: center; padding: 12px 16px; border-bottom: 1px solid #d3d8db", role: "status" }, 
    h('b', { style: "font-size: 18px; font-weight: 600" }, "Lado 3A, Sonhos"), 
    h('span', { style: "display: inline-flex; align-items: center; gap: 7px; white-space: nowrap" }, 
     h('i', { style: `width: 9px; height: 9px; flex: none; background: ${v.ec}` }), v.estado), 
    h('span', { style: "margin-left: auto" }, "Ruas concluídas: ", v.prog)), 
   h('div', { style: "position: relative; overflow: hidden; background: #e9e8e3; aspect-ratio: 2 / 1" }, 
    h('div', { style: `position: absolute; left: ${v.c.l}; top: ${v.c.t}; width: ${v.c.w}; height: ${v.c.h}` }, 
     h('img', { src: "mapa/base2.svg", alt: "", style: "position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block" }), 
     h('svg', { viewBox: "0 0 1000 1250", role: "img", "aria-label": "Rota 3A com ruas concluídas e ocorrências", style: "position: absolute; left: 0; top: 0; width: 100%; height: 100%" }, 
      h('path', { d: v.pFalta, fill: "none", stroke: "#d9731a", "stroke-width": "4", "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }), 
      h('path', { d: v.pFeito, fill: "none", stroke: "#1b5fa8", "stroke-width": "4", "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }))), v.regs.map((r) => [
     h('span', { style: `position: absolute; left: ${r.x}; top: ${r.y}; transform: translate(-50%, -50%); min-width: 24px; height: 24px; line-height: 22px; box-sizing: border-box; text-align: center; border: 1px solid #fff; background: #b42318; color: #fff; font-weight: 700; font-size: 14px; border-radius: 2px` }, r.k)]), 
    h('span', { style: "position: absolute; right: 0; bottom: 0; background: rgba(255,255,255,.88); font-size: 12px; padding: 1px 6px; color: #3d474d" }, "© contribuidores do OpenStreetMap")), 
   h('div', { style: "display: flex; flex-wrap: wrap; gap: 4px 18px; padding: 9px 16px; border-top: 1px solid #d3d8db; font-size: 14px" }, 
    h('span', { style: "display: flex; align-items: center; gap: 7px" }, 
     h('i', { style: "width: 20px; height: 4px; background: #1b5fa8" }), "Concluído"), 
    h('span', { style: "display: flex; align-items: center; gap: 7px" }, 
     h('i', { style: "width: 20px; height: 4px; background: #d9731a" }), "Por fazer"), 
    h('span', { style: "display: flex; align-items: center; gap: 7px" }, 
     h('i', { style: "width: 20px; height: 12px; background: #b42318" }), "Ocorrência"))), 
  h('div', { class: "pn", style: "margin-top: 14px" }, 
   h('h2', {}, "Ocorrências recebidas"), v.vazio ? [
    h('p', { style: "margin: 0; padding: 16px; color: #4c565d" }, "Sem ocorrências. Inicia a rota no telemóvel e regista uma.")] : null, v.regs.map((r) => [
    h('div', { style: "display: flex; flex-wrap: wrap; gap: 14px; padding: 12px 16px; border-bottom: 1px solid #e4e7e9; align-items: center" }, 
     h('div', { style: "position: relative; flex: none; width: 116px; height: 84px; overflow: hidden; background: #f1f3f4; border: 1px solid #d3d8db; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #4c565d" }, r.tem ? [
       h('img', { src: r.foto, alt: "Fotografia recebida", style: "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" })] : null, r.sem ? [
       h('span', {}, "Sem fotografia")] : null), 
     h('div', { style: "flex: 1 1 200px" }, 
      h('b', { style: "font-size: 16px; font-weight: 600" }, r.k, ". ", r.t), 
      h('div', {}, r.rua, ", lado 3A"), 
      h('div', { style: "color: #4c565d" }, r.nota)), 
     h('span', { style: "display: inline-flex; align-items: center; gap: 7px; white-space: nowrap" }, 
      h('i', { style: `width: 9px; height: 9px; flex: none; background: ${r.cor}` }), r.e), 
     h('button', { class: "b", onClick: r.passo }, r.b))]))));

const TIPOS = ['Sarjeta entupida', 'Monos ou entulho', 'Ervas', 'Folhas acumuladas', 'Papeleira', 'Outro'];
const PASSO = ['Marcar como vista', 'Marcar como resolvida', 'Resolvida'], EST = ['Nova', 'Vista', 'Resolvida'], ECO = ['#b42318', '#d9731a', '#1b5fa8'];
const ZERO = { ecra: 'inicio', k: 0, pausa: false, tipo: 0, foto: '', nota: '', regs: [] };
class Component extends Base {
  state = ZERO;
  renderVals() {
    const s = this.state, l = ruasDe(2, 2, 0), p = l.map((r) => linha(r[2])), b = caixa(p.join('')), n = l.length, k = Math.min(s.k, n), nm = (i) => (l[i] ? l[i][0] : 'fim da rota');
    const limpo = { tipo: 0, foto: '', nota: '' }, fim = s.ecra === 'fim', ini = s.ecra === 'inicio', rua = n ? l[Math.min(k, n - 1)][0] : '';
    const m = zona(b, s.ecra === 'inicio' ? 0.76 : 0.92, 14), mc = zona(b, 2, 10);
    return { eInicio: ini, eVolta: s.ecra === 'volta', eProblema: s.ecra === 'problema', eFim: fim, m, n, km: n1(l.reduce((a, r) => a + r[1], 0) / 1000), prim: nm(0), rua, seguinte: nm(k + 1),
      pTudo: p.join(''), pFeito: p.slice(0, k).join(''), pFalta: p.slice(k).join(''), pAgora: p[k] || '', prog: k + ' de ' + n, pct: (n ? 100 * k / n : 0) + '%', nreg: s.regs.length, gps: s.pausa ? 'Em pausa' : 'GPS ativo',
      comecar: () => this.setState({ ecra: 'volta' }), feita: () => this.setState(k + 1 >= n ? { k: n, ecra: 'fim' } : { k: k + 1, pausa: false }), pausar: () => this.setState({ pausa: !s.pausa }), pt: s.pausa ? 'Retomar' : 'Pausa', terminar: () => this.setState({ ecra: 'fim', pausa: false }),
      repor: () => this.setState({ ...ZERO, ecra: 'inicio', k: 0 }), problema: () => this.setState({ ecra: 'problema', ...limpo }), cancelar: () => this.setState({ ecra: 'volta', ...limpo }),
      tipos: TIPOS.map((t, i) => { const on = i === s.tipo; return { n: t, on, bg: on ? '#e3ebf2' : '#fff', w: on ? 600 : 400, b: on ? '5px' : '1px', c: on ? '#1f4e79' : '#7b868d', ir: () => this.setState({ tipo: i }) }; }),
      foto: s.foto, temFoto: !!s.foto, semFoto: !s.foto, nota: s.nota, escrever: (e) => this.setState({ nota: e.target.value }),
      tirar: (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => this.setState({ foto: r.result }); r.readAsDataURL(f); },
      enviar: () => this.setState({ ecra: 'volta', regs: [{ t: TIPOS[s.tipo], rua, i: Math.min(k, n - 1), foto: s.foto, nota: s.nota.trim(), e: 0 }, ...s.regs], ...limpo }),
      c: mc, estado: ini ? 'Por iniciar' : fim ? (k === n ? 'Concluída' : 'Terminada com ruas por fazer') : s.pausa ? 'Em pausa' : 'Em curso', ec: ini ? '#9aa4aa' : fim ? (k === n ? '#1b5fa8' : '#b42318') : '#d9731a',
      vazio: !s.regs.length, regs: s.regs.map((r, j) => { const q = pontos(p[r.i] || ''), a = q[q.length >> 1] || [0, 0]; return { k: s.regs.length - j, t: r.t, rua: r.rua, foto: r.foto, tem: !!r.foto, sem: !r.foto, nota: r.nota || 'Sem observações', e: EST[r.e], cor: ECO[r.e], b: PASSO[r.e], x: mc.px(a[0]), y: mc.py(a[1]), passo: () => this.setState({ regs: s.regs.map((o, i) => (i === j ? { ...o, e: Math.min(2, o.e + 1) } : o)) }) }; }) };
  }
}

mostrar(Component, ecra);
