(function () {
  "use strict";

  const R = window.RICETTE || [];
  const I = window.INGREDIENTI || [];
  const T = window.TECNICHE || [];
  const GRUPPI = window.GRUPPI_INGREDIENTI || [];

  const CATEGORIE = [
    { id: "antipasti", nome: "Antipasti" },
    { id: "primi", nome: "Primi" },
    { id: "secondi", nome: "Secondi" },
    { id: "contorni", nome: "Contorni" },
    { id: "salse", nome: "Salse" },
    { id: "basi", nome: "Basi" },
    { id: "sfiziosita", nome: "Sfiziosità" },
    { id: "dolci", nome: "Dolci" },
    { id: "altro", nome: "Altro" }
  ];

  const byId = (arr) => Object.fromEntries(arr.map((x) => [x.id, x]));
  const RM = byId(R), IM = byId(I), TM = byId(T);
  const catNome = (id) => (CATEGORIE.find((c) => c.id === id) || { nome: id }).nome;

  // Indici inversi: in quali ricette compare un ingrediente / una tecnica
  const ricettePerIngrediente = {};
  const ricettePerTecnica = {};
  R.forEach((r) => {
    (r.gruppi || []).forEach((g) => g.voci.forEach((v) => {
      if (v.i) (ricettePerIngrediente[v.i] = ricettePerIngrediente[v.i] || new Set()).add(r.id);
    }));
    (r.tecniche || []).forEach((t) => (ricettePerTecnica[t] = ricettePerTecnica[t] || new Set()).add(r.id));
    // anche i link nel testo
    JSON.stringify(r).replace(/\{([ti]):([\w-]+)\|/g, (m, k, id) => {
      const idx = k === "t" ? ricettePerTecnica : ricettePerIngrediente;
      (idx[id] = idx[id] || new Set()).add(r.id);
      return m;
    });
  });

  // ---------- utilità ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // **grassetto** e link {t:id|testo}
  function rich(s) {
    let out = esc(s);
    out = out.replace(/\{([tir]):([\w-]+)\|([^}]+)\}/g, (m, k, id, txt) => {
      const exists = (k === "t" ? TM : k === "i" ? IM : RM)[id];
      if (!exists) return txt;
      const route = { t: "tecnica", i: "ingrediente", r: "ricetta" }[k];
      return `<a class="lnk lnk-${k}" href="#/${route}/${id}">${txt}</a>`;
    });
    out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    return out;
  }

  const FRAZ = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
  function fmtNum(x, u) {
    if (u === "g" || u === "ml") {
      if (x >= 100) return String(Math.round(x / 5) * 5);
      if (x >= 10) return String(Math.round(x));
      return String(Math.round(x * 2) / 2).replace(".", ",");
    }
    if (u === "kg" || u === "l") {
      return (Math.round(x * 100) / 100).toString().replace(".", ",");
    }
    const q = Math.round(x * 4) / 4;
    const int = Math.floor(q), fr = +(q - int).toFixed(2);
    if (q === 0) return "un po'";
    if (!fr) return String(int);
    return (int ? int : "") + (FRAZ[fr] || "");
  }
  const UNITA = {
    g: ["g", "g"], kg: ["kg", "kg"], ml: ["ml", "ml"], l: ["l", "l"],
    cucchiaio: ["cucchiaio", "cucchiai"], cucchiaino: ["cucchiaino", "cucchiaini"], pizzico: ["pizzico", "pizzichi"]
  };
  function voce(v, f) {
    const nome = (n, plur) => (Array.isArray(n) ? n[plur ? 1 : 0] : n);
    if (v.q == null) return nome(v.n, false);
    const x = v.u === "pizzico" ? v.q : v.q * f;
    const plur = x > 1.01;
    const num = fmtNum(x, v.u);
    if (!v.u) return `${num} ${nome(v.n, plur)}`;
    const uw = UNITA[v.u] ? UNITA[v.u][plur ? 1 : 0] : v.u;
    if (["g", "kg", "ml", "l"].includes(v.u)) return `${num} ${uw} ${nome(v.n, plur)}`;
    return `${num} ${uw} di ${nome(v.n, plur)}`;
  }

  // ---------- viste ----------
  const app = document.getElementById("app");
  const titleEl = document.getElementById("bar-title");
  const backBtn = document.getElementById("back");

  function setTab(tab) {
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.tab === tab));
  }
  function header(title, showBack) {
    titleEl.textContent = title;
    backBtn.hidden = !showBack;
  }

  const ICONA_SG = `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.8 8.2l2.1 2.1 4.3-4.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const BADGE_SG = `<span class="badge-sg" title="Senza glutine">${ICONA_SG}senza glutine</span>`;
  const BADGE_PSG = `<span class="badge-sg poss" title="Possibile senza glutine scegliendo le marche giuste">${ICONA_SG}possibile senza glutine</span>`;
  const ICONA_FOGLIA = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13c0-6 4-10 10-10 0 6-4 10-10 10z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 13l6-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const badgeDieta = (r) =>
    (r.dieta === "vegano" ? `<span class="badge-diet vegano">${ICONA_FOGLIA}vegano</span>` :
     r.dieta === "vegetariano" ? `<span class="badge-diet vegetariano">${ICONA_FOGLIA}vegetariano</span>` : "") +
    (r.possibileVegano ? `<span class="badge-diet vegano poss">${ICONA_FOGLIA}possibile vegano</span>` : "");
  const badgeGlutine = (r) => r.glutine === "senza" ? BADGE_SG : r.glutine === "possibile" ? BADGE_PSG : "";

  function cardRicetta(r) {
    return `<a class="card" href="#/ricetta/${r.id}">
      <span class="card-t">${esc(r.titolo)}</span>
      <span class="card-m">${esc(r.tempi && r.tempi.totale ? r.tempi.totale : "")}${r.cucina ? " · " + esc(r.cucina) : ""}</span>
      <span class="badges">${badgeDieta(r)}${badgeGlutine(r)}</span>
    </a>`;
  }

  function vistaHome(focus) {
    setTab("ricette"); header("Ricettario", false);
    const cats = CATEGORIE.map((c) => {
      const n = R.filter((r) => r.categoria === c.id).length;
      return `<a class="cat ${n ? "" : "vuota"}" href="#/categoria/${c.id}">
        <span class="cat-n">${esc(c.nome)}</span><span class="cat-c">${n ? n + (n === 1 ? " ricetta" : " ricette") : "ancora vuota"}</span></a>`;
    }).join("");
    app.innerHTML = `
      <form class="search" id="search-form" role="search">
        <input id="q" type="search" placeholder="Cerca ricette, ingredienti, tecniche…" autocomplete="off" aria-label="Cerca">
      </form>
      <h2 class="sec">Categorie</h2>
      <div class="cats">${cats}</div>
      <a class="filtro-sg" href="#/vegano"><span class="badge-diet vegano">${ICONA_FOGLIA}vegano</span><span>${R.filter((r) => r.dieta === "vegano" || r.possibileVegano).length} ricette vegane o adattabili, ${R.filter((r) => r.dieta === "vegetariano").length} vegetariane</span></a>
      ${R.some((r) => r.glutine) ? `<a class="filtro-sg" href="#/senza-glutine">${BADGE_SG}<span>${R.filter((r) => r.glutine).length} ricette senza glutine o adattabili</span></a>` : ""}
      <h2 class="sec">Tutte le ricette</h2>
      ${CATEGORIE.filter((c) => R.some((r) => r.categoria === c.id)).map((c) => `
        <h3 class="sub">${esc(c.nome)}</h3>
        <div class="list">${R.filter((r) => r.categoria === c.id).map(cardRicetta).join("")}</div>`).join("")}
    `;
    bindSearch(focus);
  }

  function vistaCategoria(id) {
    setTab("ricette"); header(catNome(id), true);
    const list = R.filter((r) => r.categoria === id);
    app.innerHTML = list.length
      ? `<div class="list">${list.map(cardRicetta).join("")}</div>`
      : `<p class="empty">Ancora nessuna ricetta in questa categoria.</p>`;
  }

  let porzioniCorrenti = {};
  const varStato = {};
  function vistaRicetta(id) {
    const r = RM[id];
    if (!r) return vistaNonTrovato();
    setTab("ricette"); header(catNome(r.categoria), true);
    const base = r.porzioni ? r.porzioni.n : 1;
    const n = porzioniCorrenti[id] || base;
    const f = n / base;
    const tempi = r.tempi ? Object.entries({ ammollo: "Ammollo", prep: "Preparazione", cottura: "Cottura", riposo: "Riposo", totale: "Totale" })
      .filter(([k]) => r.tempi[k]).map(([k, lab]) => `<div class="tempo ${k === "totale" ? "tot" : ""}"><span>${lab}</span><b>${esc(r.tempi[k])}</b></div>`).join("") : "";
    const tecn = (r.tecniche || []).filter((t) => TM[t]).map((t) => `<a class="chip" href="#/tecnica/${t}">${esc(TM[t].titolo)}</a>`).join("");
    const pn = r.porzioni ? r.porzioni.nome : ["porzione", "porzioni"];
    const porz = r.porzioni ? `
      <div class="porz">
        <button type="button" class="pb" data-d="-1" aria-label="Meno">−</button>
        <span><b>${n}</b> ${esc(n === 1 ? pn[0] : pn[1])}</span>
        <button type="button" class="pb" data-d="1" aria-label="Più">+</button>
        ${n !== base ? `<button type="button" class="reset">dosi originali</button>` : ""}
      </div>` : "";
    // versioni vegana / senza glutine
    const VAR = r.varianti || {};
    const st = varStato[id] || (varStato[id] = { vegano: false, senzaGlutine: false });
    const attive = ["vegano", "senzaGlutine"].filter((k) => VAR[k] && st[k]);
    const gruppiEff = (r.gruppi || []).map((g, gi) => ({ titolo: g.titolo, voci: g.voci.map((v, vi) => {
      let out = { v, mod: false };
      attive.forEach((k) => { const ov = (VAR[k].voci || {})[gi + "." + vi]; if (ov !== undefined) out = { v: ov, mod: true }; });
      return out;
    }) }));
    const passiEff = (r.passi || []).map((p, pi) => {
      let out = { p, mod: false };
      attive.forEach((k) => { const ov = (VAR[k].passi || {})[String(pi)]; if (ov !== undefined) out = { p: ov, mod: true }; });
      return out;
    }).filter((x) => x.p !== null);
    const NOMI_VAR = { vegano: "Versione vegana", senzaGlutine: "Versione senza glutine" };
    const toggles = Object.keys(VAR).length ? `<div class="var-toggle">${["vegano", "senzaGlutine"].filter((k) => VAR[k]).map((k) =>
      `<button type="button" class="vt ${k} ${st[k] ? "on" : ""}" data-k="${k}" aria-pressed="${st[k]}">${k === "vegano" ? ICONA_FOGLIA : ICONA_SG}${NOMI_VAR[k]}</button>`).join("")}</div>
      ${attive.length ? `<p class="var-nota">Stai vedendo la versione ${attive.map((k) => ({ vegano: "vegana", senzaGlutine: "senza glutine" })[k]).join(" e ")}: le righe cambiate sono evidenziate.</p>` : ""}` : "";
    const promemoriaSG = attive.includes("senzaGlutine") ? `<div class="box sg-promemoria"><b>Prima di iniziare: cucinare senza glutine</b><ul class="bul">
      <li>Usa solo prodotti confezionati con la dicitura “senza glutine” (brodi, spezie, salse, legumi secchi).</li>
      <li>Pentole, taglieri, mestoli e piano di lavoro puliti; niente utensili di legno già usati con farina, pane o pasta.</li>
      <li>Non usare acqua, colino od olio già usati per pasta, pane o fritture impanate.</li>
      <li>Cucina prima il piatto senza glutine e tienilo coperto e separato.</li>
      <li>Al momento di servire: niente pane o crostini normali.</li></ul>
      <p><a class="lnk lnk-t" href="#/tecnica/cucina-senza-glutine">Tutte le regole</a></p></div>` : "";
    const differenze = Object.keys(VAR).length ? ["vegano", "senzaGlutine"].filter((k) => VAR[k]).map((k) =>
      `<h2 class="sec">${NOMI_VAR[k]}: cosa cambia</h2><ul class="bul">${VAR[k].differenze.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>`).join("") : "";
    const gruppi = gruppiEff.map((g) => {
      const voci = g.voci.filter((x) => x.v !== null);
      if (!voci.length) return "";
      return `
      ${gruppiEff.length > 1 || g.titolo !== "Ingredienti" ? `<h3 class="sub">${esc(g.titolo)}</h3>` : ""}
      <ul class="ing">${voci.map(({ v, mod }) => {
        const txt = esc(voce(v, f));
        return `<li class="${mod ? "mod" : ""}">${v.i && IM[v.i] ? `<a class="lnk lnk-i" href="#/ingrediente/${v.i}">${txt}</a>` : txt}</li>`;
      }).join("")}</ul>`;
    }).join("");
    const passi = passiEff.map(({ p, mod }) => `<li class="${mod ? "mod" : ""}">${rich(p)}</li>`).join("");
    const extra = (r.extra || []).map((e) => `<h2 class="sec">${esc(e.titolo)}</h2><ul class="bul">${e.testo.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>`).join("");
    const rimedi = (r.rimedi || []).length ? `<h2 class="sec">Se qualcosa va storto</h2><ul class="bul rimedi">${r.rimedi.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>` : "";
    const adattare = (r.adattare || []).length ? `<h2 class="sec">Come adattarla</h2><ul class="bul">${r.adattare.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>` : "";
    const abb = (r.abbinamenti || []).filter((a) => RM[a]);
    const abbin = abb.length ? `<h2 class="sec">Si abbina con</h2><div class="list">${abb.map((a) => cardRicetta(RM[a])).join("")}</div>` : "";

    app.innerHTML = `
      <article class="ricetta">
        <p class="kicker">${esc(catNome(r.categoria))}${r.cucina ? " · cucina " + esc(r.cucina) : ""}</p>
        <h1>${esc(r.titolo)}</h1>
        ${r.dieta || r.possibileVegano ? `<div class="sg-box"><p class="sg-line">${badgeDieta(r)}</p>${r.noteVegano ? `<p class="sg-note"><b>${r.dieta === "vegano" ? "Attenzione a:" : "Versione vegana:"}</b> ${rich(r.noteVegano)}</p>` : ""}</div>` : ""}
        ${r.glutine ? `<div class="sg-box"><p class="sg-line">${badgeGlutine(r)} <a href="#/tecnica/cucina-senza-glutine">cosa controllare</a></p>${r.noteGlutine ? `<p class="sg-note"><b>${r.glutine === "possibile" ? "Basta scegliere:" : "Attenzione a:"}</b> ${rich(r.noteGlutine)}</p>` : ""}</div>` : ""}
        ${r.tecnica ? `<p class="lead">${esc(r.tecnica)}</p>` : ""}
        ${tempi ? `<div class="tempi">${tempi}</div>` : ""}
        ${r.conserva ? `<p class="meta"><b>Si conserva:</b> ${esc(r.conserva)}</p>` : ""}
        ${r.principio ? `<div class="box"><b>Il principio</b><p>${rich(r.principio)}</p></div>` : ""}
        ${tecn ? `<div class="chips"><span class="chips-l">Tecniche</span>${tecn}</div>` : ""}
        ${toggles}
        <h2 class="sec">Ingredienti</h2>
        ${porz}
        ${gruppi}
        ${promemoriaSG}
        <h2 class="sec">Procedimento</h2>
        <ol class="passi">${passi}</ol>
        ${extra}
        ${rimedi}
        ${adattare}
        ${differenze}
        ${abbin}
        ${r.fonte ? `<p class="fonte">Fonte: ${r.fonte.url ? `<a href="${esc(r.fonte.url)}" target="_blank" rel="noopener">${esc(r.fonte.testo)}</a>` : esc(r.fonte.testo)}</p>` : ""}
      </article>`;

    app.querySelectorAll(".pb").forEach((b) => b.addEventListener("click", () => {
      const nn = Math.max(1, n + +b.dataset.d);
      porzioniCorrenti[id] = nn;
      const y = window.scrollY; vistaRicetta(id); window.scrollTo(0, y);
    }));
    app.querySelectorAll(".vt").forEach((b) => b.addEventListener("click", () => {
      st[b.dataset.k] = !st[b.dataset.k];
      const y = window.scrollY; vistaRicetta(id); window.scrollTo(0, y);
    }));
    const rs = app.querySelector(".reset");
    if (rs) rs.addEventListener("click", () => { delete porzioniCorrenti[id]; const y = window.scrollY; vistaRicetta(id); window.scrollTo(0, y); });
  }

  function vistaIngredienti() {
    setTab("ingredienti"); header("Ingredienti", false);
    app.innerHTML = `
      <form class="search" id="filtro-form"><input id="filtro" type="search" placeholder="Filtra ingredienti…" autocomplete="off" aria-label="Filtra ingredienti"></form>
      <div id="ing-list">${GRUPPI.map((g) => {
        const items = I.filter((x) => x.gruppo === g).sort((a, b) => a.nome.localeCompare(b.nome, "it"));
        if (!items.length) return "";
        return `<section class="grp"><h2 class="sec">${esc(g)}</h2><div class="list">${items.map((x) =>
          `<a class="card" href="#/ingrediente/${x.id}" data-k="${esc(norm(x.nome + " " + (x.cos || "")))}"><span class="card-t">${esc(x.nome)}</span></a>`).join("")}</div></section>`;
      }).join("")}</div>`;
    const inp = document.getElementById("filtro");
    document.getElementById("filtro-form").addEventListener("submit", (e) => e.preventDefault());
    inp.addEventListener("input", () => {
      const q = norm(inp.value.trim());
      app.querySelectorAll("#ing-list .card").forEach((c) => (c.hidden = q && !c.dataset.k.includes(q)));
      app.querySelectorAll(".grp").forEach((s) => (s.hidden = ![...s.querySelectorAll(".card")].some((c) => !c.hidden)));
    });
  }

  function campi(obj, defs) {
    return defs.filter(([k]) => obj[k]).map(([k, lab]) => `<h2 class="sec">${lab}</h2><p>${rich(obj[k])}</p>`).join("");
  }
  function usatoIn(set, label) {
    const ids = set ? [...set].filter((x) => RM[x]) : [];
    if (!ids.length) return "";
    return `<h2 class="sec">${label}</h2><div class="list">${ids.map((x) => cardRicetta(RM[x])).join("")}</div>`;
  }

  function vistaIngrediente(id) {
    const x = IM[id];
    if (!x) return vistaNonTrovato();
    setTab("ingredienti"); header("Ingrediente", true);
    app.innerHTML = `<article class="scheda">
      <p class="kicker">${esc(x.gruppo)}</p>
      <h1>${esc(x.nome)}</h1>
      ${campi(x, [["cos", "Cos'è"], ["sapore", "Che sapore ha"], ["uso", "Come si usa"], ["sostituti", "Come sostituirlo"], ["conserva", "Conservazione"], ["note", "Note"]])}
      ${usatoIn(ricettePerIngrediente[id], "Compare in")}
    </article>`;
  }

  function vistaTecniche() {
    setTab("tecniche"); header("Tecniche", false);
    const blocco = (tipo, titolo, intro) => `<h2 class="sec">${titolo}</h2><p class="intro">${intro}</p><div class="list">${T.filter((t) => t.tipo === tipo).map((t) =>
      `<a class="card" href="#/tecnica/${t.id}"><span class="card-t">${esc(t.titolo)}</span><span class="card-m">${esc(t.sintesi)}</span></a>`).join("")}</div>`;
    app.innerHTML = blocco("principio", "Principi", "I concetti da tenere sempre a mente, qualunque cosa cucini.") +
      blocco("tecnica", "Tecniche", "Come si fa: il perché, i segnali per capire che ci sei, gli errori da evitare.");
  }

  function vistaTecnica(id) {
    const t = TM[id];
    if (!t) return vistaNonTrovato();
    setTab("tecniche"); header(t.tipo === "principio" ? "Principio" : "Tecnica", true);
    const lista = (arr, tag, lab) => arr && arr.length ? `<h2 class="sec">${lab}</h2><${tag} class="${tag === "ol" ? "passi" : "bul"}">${arr.map((s) => `<li>${rich(s)}</li>`).join("")}</${tag}>` : "";
    app.innerHTML = `<article class="scheda">
      <p class="kicker">${t.tipo === "principio" ? "Principio" : "Tecnica"}</p>
      <h1>${esc(t.titolo)}</h1>
      <p class="lead">${rich(t.sintesi)}</p>
      ${t.perche ? `<h2 class="sec">Perché funziona</h2>${t.perche.map((p) => `<p>${rich(p)}</p>`).join("")}` : ""}
      ${lista(t.come, "ol", "Come si fa")}
      ${lista(t.segnali, "ul", "Come capire che ci sei")}
      ${lista(t.errori, "ul", "Errori comuni")}
      ${lista(t.adattare, "ul", "Varianti e adattamenti")}
      ${usatoIn(ricettePerTecnica[id], "Usata in")}
    </article>`;
  }

  function vistaCerca(q) {
    setTab("ricette"); header("Cerca", true);
    const nq = norm(q || "");
    const testo = (o) => norm(JSON.stringify(o).replace(/\{[tir]:[\w-]+\|/g, "") + (o.glutine ? " senza glutine celiaco gluten free" : "") + (o.dieta ? " " + o.dieta : "") + (o.possibileVegano ? " vegano" : ""));
    const hit = (o) => nq.split(/\s+/).filter(Boolean).every((w) => testo(o).includes(w));
    const tit = (o, k) => norm(o[k]).includes(nq);
    const ord = (arr, k) => arr.sort((a, b) => tit(b, k) - tit(a, k));
    const rr = nq ? ord(R.filter(hit), "titolo") : [];
    const ii = nq ? ord(I.filter(hit), "nome") : [];
    const tt = nq ? ord(T.filter(hit), "titolo") : [];
    app.innerHTML = `
      <form class="search" id="search-form" role="search"><input id="q" type="search" value="${esc(q || "")}" placeholder="Cerca ricette, ingredienti, tecniche…" autocomplete="off" aria-label="Cerca"></form>
      ${!nq ? "" : !(rr.length + ii.length + tt.length) ? `<p class="empty">Nessun risultato per “${esc(q)}”.</p>` : ""}
      ${rr.length ? `<h2 class="sec">Ricette</h2><div class="list">${rr.map(cardRicetta).join("")}</div>` : ""}
      ${ii.length ? `<h2 class="sec">Ingredienti</h2><div class="list">${ii.map((x) => `<a class="card" href="#/ingrediente/${x.id}"><span class="card-t">${esc(x.nome)}</span></a>`).join("")}</div>` : ""}
      ${tt.length ? `<h2 class="sec">Tecniche e principi</h2><div class="list">${tt.map((t) => `<a class="card" href="#/tecnica/${t.id}"><span class="card-t">${esc(t.titolo)}</span></a>`).join("")}</div>` : ""}`;
    bindSearch(true);
  }

  function bindSearch(keepFocus) {
    const f = document.getElementById("search-form"), q = document.getElementById("q");
    if (!f) return;
    f.addEventListener("submit", (e) => { e.preventDefault(); q.blur(); });
    let timer;
    q.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const v = q.value.trim();
        const target = v ? "#/cerca/" + encodeURIComponent(v) : "#/";
        if (location.hash !== target) history.replaceState(null, "", target);
        render(true);
      }, 200);
    });
    if (keepFocus) { q.focus(); const l = q.value.length; q.setSelectionRange(l, l); }
  }

  function vistaSenzaGlutine() {
    setTab("ricette"); header("Senza glutine", true);
    const sg = R.filter((r) => r.glutine === "senza"), psg = R.filter((r) => r.glutine === "possibile");
    app.innerHTML = `<p class="intro">In ogni caso valgono le regole su etichette e contaminazione in cucina: <a class="lnk lnk-t" href="#/tecnica/cucina-senza-glutine">cucinare per chi è celiaco</a>.</p>
      <h2 class="sec">Senza glutine</h2><p class="intro">Ingredienti naturalmente senza glutine (o già indicati nella versione senza glutine).</p>
      <div class="list">${sg.map(cardRicetta).join("")}</div>
      <h2 class="sec">Possibile senza glutine</h2><p class="intro">Basta scegliere la versione senza glutine di alcuni ingredienti confezionati, senza cambiare la ricetta. In ogni ricetta trovi quali.</p>
      <div class="list">${psg.map(cardRicetta).join("")}</div>`;
  }

  function vistaVegano() {
    setTab("ricette"); header("Vegano e vegetariano", true);
    const grp = (t, intro, list) => list.length ? `<h2 class="sec">${t}</h2><p class="intro">${intro}</p><div class="list">${list.map(cardRicetta).join("")}</div>` : "";
    app.innerHTML =
      grp("Vegane", "Senza ingredienti di origine animale.", R.filter((r) => r.dieta === "vegano")) +
      grp("Possibile vegane", "I latticini, le uova o il pesce non sono strutturali: si tolgono o si sostituiscono senza cambiare la ricetta. In ogni ricetta trovi come.", R.filter((r) => r.possibileVegano)) +
      grp("Vegetariane", "Con latticini o uova che fanno parte della struttura del piatto.", R.filter((r) => r.dieta === "vegetariano" && !r.possibileVegano)) +
      `<p class="intro">Nota: parmigiano, pecorino e molti formaggi stagionati si fanno con caglio animale; per i vegetariani stretti esistono formaggi con caglio vegetale o microbico.</p>`;
  }

  function vistaNonTrovato() {
    header("Non trovato", true);
    app.innerHTML = `<p class="empty">Pagina non trovata. <a href="#/">Torna alle ricette</a>.</p>`;
  }

  // ---------- router ----------
  function render(fromSearch) {
    const h = location.hash.replace(/^#\/?/, "");
    const [route, ...rest] = h.split("/");
    const arg = decodeURIComponent(rest.join("/"));
    if (!fromSearch) window.scrollTo(0, 0);
    switch (route) {
      case "": return vistaHome(fromSearch);
      case "categoria": return vistaCategoria(arg);
      case "senza-glutine": return vistaSenzaGlutine();
      case "vegano": return vistaVegano();
      case "ricetta": return vistaRicetta(arg);
      case "ingredienti": return vistaIngredienti();
      case "ingrediente": return vistaIngrediente(arg);
      case "tecniche": return vistaTecniche();
      case "tecnica": return vistaTecnica(arg);
      case "cerca": return arg ? vistaCerca(arg) : vistaHome(fromSearch);
      default: return vistaNonTrovato();
    }
  }
  window.addEventListener("hashchange", () => render(false));
  backBtn.addEventListener("click", () => {
    if (history.length > 1) history.back(); else location.hash = "#/";
  });
  render(false);

  // ---------- offline ----------
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
