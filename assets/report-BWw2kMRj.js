import{_ as e,a as t,b as n,c as r,d as i,f as a,g as o,h as s,i as c,l,n as u,o as d,p as f,r as p,s as m,t as h,u as g,x as _,y as v}from"./index-CwubSDKt.js";var y=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),b=[[`Espaço para peões`,e=>e.area.peao,`m²`],[`Espaço para automóveis`,e=>e.area.auto,`m²`],[`Espaço para bicicletas`,e=>e.area.bici,`m²`],[`Faixas BUS (área)`,e=>e.area.bus,`m²`],[`Metro/elétrico (área)`,e=>e.area.tp,`m²`],[`Área verde`,e=>e.area.verde,`m²`],[`Árvores`,e=>e.trees,``],[`Lugares de estacionamento`,e=>e.parking,``],[`Faixa BUS (extensão)`,e=>e.busKm*1e3,`m`],[`Ciclovia (extensão)`,e=>e.bikeKm*1e3,`m`]],x={nenhum:`sem sinal`,prioridade:`prioridade`,cedencia:`cedência`,stop:`STOP`,semaforo:`semáforo`},S=e=>e.direction===`forward`?` ↑`:e.direction===`backward`?` ↓`:e.direction===`both`?` ↕`:``,C=e=>e.map(e=>`${n[e.type].label.toLowerCase()} ${_(e.width)}${S(e)}`).join(` · `);function w(r,l,m={},v=new Date){let S=r.proposal,w=a(S,l),T=r.current&&r.current.roads.length?a(r.current,l):null,E=(e,t)=>{let n=e.roads.findIndex(e=>e.id===t);return e.roads[n]?.name||`Rua ${n+1}`},D=b.map(([e,t,n])=>{let r=t(w.stats),i=T?t(T.stats):null,a=i===null?``:r-i,o=a===``?``:`${a>0?`+`:a<0?`−`:``}${_(Math.abs(a),0)}`;return`<tr><td>${e}</td>${T?`<td class="n">${_(i,0)}</td>`:``}<td class="n">${_(r,0)}</td>${T?`<td class="n ${a!==``&&a>0?`up`:a!==``&&a<0?`down`:``}">${o}</td>`:``}<td>${n}</td></tr>`}).join(``),O=e=>{let t=[[`Peões`,e.area.peao,`#d9d1c1`],[`Bicicleta`,e.area.bici,`#b0473f`],[`BUS`,e.area.bus,`#b5553c`],[`Metro/elétrico`,e.area.tp,`#7d7a70`],[`Automóvel`,e.area.auto,`#4a4d52`]],n=t.reduce((e,t)=>e+t[1],0);return n?`<div class="bar">${t.filter(e=>e[1]>0).map(([e,t,r])=>`<span style="flex-grow:${t};background:${r}" title="${e}">${t/n>=.08?`${e} ${Math.round(t/n*100)}%`:``}</span>`).join(``)}</div>`:``},k=S.roads.map(t=>{let n=g(S,t,l),r=o(e(t.profile)),i=u(t.profile),a=Object.keys(i).filter(e=>i[e]>0).map(e=>`${h[e]} ${_(i[e],0)}`).join(`, `),c=t.structure?t.structure===`viaduto`?`elevada`:t.structure===`tunel`?`subterrânea`:``:t.level===1?`elevada`:t.level===-1?`subterrânea`:``;return`<tr><td>${y(E(S,t.id))}${c?` <span class="tag">${c}</span>`:``}</td><td class="n">${_(n,0)} m</td><td class="n">${_(r.left-r.right)} m</td><td class="n">${s(t)}</td><td class="n">${_(p(i),0)}</td><td class="small">${a}</td></tr>`}).join(``),A={ferro:`Ferrovia`,metro:`Metro`,eletrico:`Elétrico`},j={superficie:`superfície`,viaduto:`viaduto`,tunel:`túnel`,trincheira:`trincheira`,aterro:`aterro`},M=(S.tracks??[]).map((e,t)=>{let n=i(S,e,l),r=e.status??`ativo`,a=e.electrified?`sim${e.voltage?` (${_(e.voltage/1e3,0)} kV${e.frequency?` · ${e.frequency} Hz`:``})`:``}`:`não`;return`<tr><td>${y(e.name||`Via ${t+1}`)}</td><td>${A[e.kind]}</td><td>${r}</td><td class="n">${Math.round(e.gauge*1e3)} mm</td><td class="n">${e.tracks}</td><td class="n">${_(n,0)} m</td><td>${j[e.structure]}</td><td>${a}</td></tr>`}).join(``),N=S.features.filter(e=>e.kind===`estacao`),P=S.nodes.filter(e=>e.rail?.type===`passagem`),F=N.map(e=>`<tr><td>${y(e.label||`Estação`)}</td><td class="n">${_(e.size??0,0)} m</td><td>${e.pos.map(e=>e.toFixed(5)).join(`, `)}</td></tr>`).join(``),I=P.map(e=>`<tr><td>${e.pos.map(e=>e.toFixed(5)).join(`, `)}</td><td>${e.rail?.barriers?`com barreiras`:`sem barreiras`}${e.rail?.lights?` · sinais`:``}</td><td class="n">${_(e.rail?.deckWidth??6,1)} m</td></tr>`).join(``),L=new Map;for(let e of S.roads){let t=[[e.profile,E(S,e.id)],...(e.sections??[]).map((t,n)=>[t.profile,`${E(S,e.id)}, troço ${n+2} (a ${_(t.at,0)} m)`])];for(let[e,n]of t){let t=JSON.stringify(e.map(e=>[e.type,e.width,e.direction]));L.has(t)||L.set(t,{profile:e,where:[]}),L.get(t).where.push(n)}}let R=[...L.values()].map(({profile:e,where:t})=>`
    <figure class="section">
      ${d(e,t[0]).replace(/^<\?xml[^>]*>/,``)}
      <figcaption><b>${y(t.slice(0,4).join(`; `))}${t.length>4?` e mais ${t.length-4}`:``}</b><br><span class="small">${y(C(e))}</span></figcaption>
    </figure>`).join(``),z=new Map;for(let e of S.roads)for(let t of[e.nodeA,e.nodeB])z.set(t,(z.get(t)??0)+1);let B=S.nodes.filter(e=>e.roundabout||(z.get(e.id)??0)>=3),V=B.map(e=>{let t=f(S,e.id,l),n=[...new Set(t.map(e=>E(S,e.road.id)))].join(`, `),r;r=e.roundabout?`Rotunda (raio ${_(e.roundabout.radius,1)} m, anel ${_(e.roundabout.ring,1)} m)`:`Cruzamento de ${t.length} braços${e.raised?`, elevado`:``}`;let i=new Map;for(let n of t){let t=e.control?.[n.key]??(e.roundabout?`cedencia`:`nenhum`);i.set(x[t],(i.get(x[t])??0)+1)}let a=[...i].map(([e,t])=>`${e} ×${t}`).join(`, `),o=Object.values(e.control??{}).includes(`semaforo`)?` · fase de ${e.signalCycle??25} s`:``,s=w.nodeUI.get(e.id),c=s?s.crossings.filter(e=>e.type!==`nenhuma`):[],u=c.reduce((e,t)=>Math.max(e,t.width),0),d=c.length?`${c.length} passadeira(s), a mais longa com ${_(u,1)} m (${_(u/1,0)} s a 1 m/s)`:`sem passadeiras`;return`<tr><td>${y(n)}</td><td>${r}</td><td>${a}${o}</td><td class="small">${d}</td></tr>`}).join(``),H=new Set(r.ignored??[]),U=t(S,l,r.buildings??[]).filter(e=>!H.has(c(e))),W=U.length?`<ul>${U.slice(0,60).map(e=>`<li>${y(e.msg)}${e.roadId?` <span class="small">(${y(E(S,e.roadId))})</span>`:``}</li>`).join(``)}${U.length>60?`<li>… e mais ${U.length-60}</li>`:``}</ul>`:`<p>Sem problemas por resolver.</p>`,G=[...new Set(S.roads.flatMap(e=>[e.profile,...(e.sections??[]).map(e=>e.profile)]).flat().map(e=>e.type))].filter(e=>n[e].ref).map(e=>`<li><b>${n[e].label}</b>: ${y(n[e].ref)}</li>`).join(``),K=v.toLocaleDateString(`pt-PT`,{day:`numeric`,month:`long`,year:`numeric`}),q=[r.meta?.author,r.meta?.organization,r.meta?.projectCode&&`Projeto ${r.meta.projectCode}`,r.meta?.revision&&`Rev. ${r.meta.revision}`].filter(Boolean).map(e=>y(String(e))),J=[m.before&&`<figure><img src="${m.before}" alt="Antes"><figcaption>Antes (estado atual)</figcaption></figure>`,m.after&&`<figure><img src="${m.after}" alt="Depois"><figcaption>${m.before?`Depois (proposta)`:`Proposta`}</figcaption></figure>`,m.view3d&&`<figure class="wide"><img src="${m.view3d}" alt="Vista 3D"><figcaption>Proposta em 3D</figcaption></figure>`].filter(Boolean).join(``);return`<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${y(r.name)} · relatório</title>
<style>
  :root { --ink: #1c1d1f; --muted: #666a70; --line: #d8d6d0; --accent: #b8860b; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 14px/1.5 system-ui, -apple-system, 'Segoe UI', sans-serif; color: var(--ink); background: #fff; }
  main { max-width: 980px; margin: 0 auto; padding: 32px 24px 64px; }
  h1 { font-size: 28px; margin: 0 0 4px; }
  h2 { font-size: 18px; margin: 36px 0 10px; padding-bottom: 4px; border-bottom: 2px solid var(--ink); break-after: avoid; }
  .meta { color: var(--muted); margin: 0 0 16px; }
  .desc { white-space: pre-wrap; }
  table { border-collapse: collapse; width: 100%; }
  th, td { text-align: left; padding: 5px 8px; border-bottom: 1px solid var(--line); vertical-align: top; }
  th { font-size: 12px; text-transform: uppercase; letter-spacing: .04em; color: var(--muted); }
  td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .up { color: #1e7a3c; } .down { color: #b3261e; }
  .small { font-size: 12px; color: var(--muted); }
  .tag { font-size: 11px; background: #eee; border-radius: 4px; padding: 0 5px; color: #444; }
  .imgs { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px; }
  figure { margin: 0; break-inside: avoid; }
  .imgs figure.wide { grid-column: 1 / -1; }
  .imgs figure.wide img { max-height: 340px; object-fit: cover; }
  figure img { width: 100%; display: block; border-radius: 6px; border: 1px solid var(--line); }
  figcaption { font-size: 13px; margin-top: 4px; }
  .bar { display: flex; height: 26px; border-radius: 5px; overflow: hidden; margin: 6px 0 2px; font-size: 11px; }
  .bar span { display: flex; align-items: center; justify-content: center; color: #fff; text-shadow: 0 0 3px #000; white-space: nowrap; overflow: hidden; }
  .section { margin: 14px 0 22px; }
  .section svg { width: 100%; height: auto; max-height: 260px; }
  .toolbar { position: sticky; top: 0; background: #fff; border-bottom: 1px solid var(--line); padding: 8px 24px; display: flex; gap: 8px; justify-content: flex-end; z-index: 1; }
  .toolbar button { font: inherit; padding: 6px 14px; border-radius: 6px; border: 1px solid #999; background: #fff; cursor: pointer; }
  .toolbar button.primary { background: var(--ink); color: #fff; border-color: var(--ink); }
  footer { margin-top: 40px; color: var(--muted); font-size: 12px; }
  @media print {
    .toolbar { display: none; }
    main { padding: 0; max-width: none; }
    h2 { margin-top: 24px; }
    @page { margin: 16mm 14mm; }
  }
  @media (max-width: 600px) { main { padding: 20px 16px 48px; } td, th { padding: 4px 5px; } }
</style>
</head>
<body>
<div class="toolbar"><button onclick="window.close()">Fechar</button><button class="primary" onclick="window.print()">Imprimir / guardar PDF</button></div>
<main>
  <h1>${y(r.name)}</h1>
  <p class="meta">Proposta de rua · ${K} · ${S.roads.length} rua(s), ${B.length} cruzamento(s)${q.length?` · ${q.join(` · `)}`:``}</p>
  ${r.description?`<p class="desc">${y(r.description)}</p>`:``}
  ${J?`<div class="imgs">${J}</div>`:``}

  <h2>Números</h2>
  ${T?`<p class="small">Antes</p>${O(T.stats)}`:``}
  <p class="small">${T?`Depois`:`Distribuição do espaço`}</p>
  ${O(w.stats)}
  <table>
    <thead><tr><th></th>${T?`<th class="n">Antes</th>`:``}<th class="n">${T?`Depois`:`Proposta`}</th>${T?`<th class="n">Diferença</th>`:``}<th></th></tr></thead>
    <tbody>${D}</tbody>
  </table>
  ${T?``:`<p class="small">Sem «Estado atual» desenhado: não há comparação.</p>`}

  <h2>Ruas</h2>
  <table>
    <thead><tr><th>Rua</th><th class="n">Comprimento</th><th class="n">Largura</th><th class="n">km/h</th><th class="n">Pessoas/hora</th><th>Por modo</th></tr></thead>
    <tbody>${k}</tbody>
  </table>
  <p class="small">Capacidade: valores médios por faixa do NACTO Transit Street Design Guide (pessoas por hora e sentido somados).</p>

  ${M?`<h2>Ferrovia</h2>
  <table>
    <thead><tr><th>Via</th><th>Tipo</th><th>Estado</th><th class="n">Bitola</th><th class="n">Vias</th><th class="n">Comprimento</th><th>Estrutura</th><th>Eletrificação</th></tr></thead>
    <tbody>${M}</tbody>
  </table>`:``}
  ${F?`<h2>Estações</h2>
  <table><thead><tr><th>Nome</th><th class="n">Comprimento</th><th>Posição</th></tr></thead><tbody>${F}</tbody></table>`:``}
  ${I?`<h2>Passagens de nível</h2>
  <table><thead><tr><th>Posição</th><th>Proteção</th><th class="n">Deck</th></tr></thead><tbody>${I}</tbody></table>`:``}

  <h2>Cortes transversais</h2>
  ${R}

  ${V?`<h2>Cruzamentos e sinais</h2>
  <table>
    <thead><tr><th>Ruas</th><th>Tipo</th><th>Sinais</th><th>Peões</th></tr></thead>
    <tbody>${V}</tbody>
  </table>`:``}

  <h2>Verificação</h2>
  ${W}
  ${H.size?`<p class="small">${H.size} aviso(s) marcado(s) como ignorado(s) não aparecem.</p>`:``}

  ${G?`<h2>Referências</h2><ul class="small">${G}</ul>`:``}

  <footer>Feito com Rua Nova.${r.meta?.organization?` ${y(r.meta.organization)}.`:``} Medidas indicativas para discussão pública; não substituem um projeto de execução.${m.attribution?` Imagens: ${y(m.attribution)}.`:``}</footer>
</main>
</body>
</html>`}var T={dgt:`Ortofotomapas © DGT`,esri:`© Esri, Maxar, Earthstar Geographics`,google:`© Google`,brute:`OpenFreeMap © OpenMapTiles © contribuidores OpenStreetMap`,"brute-escuro":`OpenFreeMap © OpenMapTiles © contribuidores OpenStreetMap`,"brute-claro":`OpenFreeMap © OpenMapTiles © contribuidores OpenStreetMap`},E=e=>new Promise(t=>setTimeout(t,e));function D(e){return Promise.race([new Promise(t=>e.once(`idle`,()=>t())),E(5e3)])}async function O(e,t,n=window.open(``,`_blank`)){n?.document.write(`<p style="font:16px system-ui,sans-serif;padding:24px">A preparar o relatório…</p>`);let i={attribution:T[t.basemap]};if(e){let n=v.getState(),r={center:e.getCenter(),zoom:e.getZoom(),bearing:e.getBearing(),pitch:e.getPitch()},a={which:n.which,selection:n.selection,multi:n.multi,animate:n.animate,view3d:n.view3d};n.set({selection:null,multi:[],animate:!1,view3d:!1});try{let a=[...t.proposal.nodes,...t.current?.nodes??[]].map(e=>e.pos);if(a.length>1){let t=[Math.min(...a.map(e=>e[0])),Math.min(...a.map(e=>e[1]))],n=[Math.max(...a.map(e=>e[0])),Math.max(...a.map(e=>e[1]))];e.fitBounds([t,n],{padding:50,maxZoom:19,duration:0,bearing:r.bearing,pitch:0})}let o=async()=>(await E(300),e.triggerRepaint(),await D(e),e.getCanvas().toDataURL(`image/jpeg`,.86));t.current?.roads.length&&(n.set({which:`current`}),i.before=await o()),n.set({which:`proposal`}),i.after=await o(),n.set({view3d:!0}),e.jumpTo({pitch:55,zoom:e.getZoom()+.4}),await E(900),i.view3d=await o()}catch(e){console.warn(`relatório: sem imagens do mapa`,e)}finally{v.getState().set(a),e.jumpTo(r)}}let a=w(t,l(t),i);n&&!n.closed?(n.document.open(),n.document.write(a),n.document.close()):m(`${r(t.name)}-relatorio.html`,a,`text/html`)}export{O as openReport};