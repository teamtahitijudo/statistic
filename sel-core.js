/* Moteur commun « critères de comparaison » :
   - espace entraîneur : Outil de sélection (selection.html), 2 à 4 athlètes + équipe ;
   - espace athlète : export des données individualisées, l'athlète comparé à la moyenne de l'équipe.
   Données : {fam:{clé technique:[famille, libellé]}, ath:[{name, comps:[{id,ev,cat,place,dur}], fights:[{c,res,lat,ev,dur}]}]} */
window.SELC = (function () {
  "use strict";
  let D = { fam: {}, ath: [] };
  const COL = ["#0a5c8f", "#ce1126", "#d99a00", "#2a9d8f"], TEAMC = "#0b2a45", TEAM2C = "#5f7d95";
  const CATS = [["key", "Chiffres clés", "#0b2a45"], ["axe", "Chiffres clés · axes de travail spécifiques à l'identité de jeu", "#1f6f8b"], ["eff", "Efficacité du système d'attaque", "#ce1126"], ["tac", "Compétences tactiques", "#d99a00"]];
  const TEAM = "Toute l'équipe (moyenne des athlètes)", TEAM2 = "Toute l'équipe (cumul des combats)";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mmss = v => v == null ? "—" : Math.floor(v / 60) + ":" + String(Math.round(v % 60)).padStart(2, "0");
  const pct = v => v == null ? "—" : Math.round(v * 100) + " %";
  const dec = v => v == null ? "—" : v.toFixed(1).replace(".", ",");
  const int = v => v == null ? "—" : String(Math.round(v));
  const techName = k => k === "nw" ? "Ne-waza" : (D.fam[k] || [0, k])[1];
  const topT = (s, i) => s.top && s.top[i] ? s.top[i] : null;
  const nb = (n, w) => n ? n + " " + w + (n > 1 ? "s" : "") : "";
  // critère : [id, rubrique, libellé, aide, format, sens (1 : plus haut = mieux, -1 : plus bas = mieux, 0 : indicatif), calcul, texte dans la barre]
  const CRIT = [
    ["N", "key", "Expérience", "nombre total de combats", int, 1, s => s.N],
    ["dur", "key", "Durée moyenne des combats", "min:s, golden score compris · indicatif", mmss, 0, s => s.N ? s.durT / s.N : null],
    ["win", "key", "Efficacité générale", "% de victoires", pct, 1, s => s.N ? s.V / s.N : null],
    ["vsE", "key", "Efficacité sur les adversaires étrangers", "% de victoires contre les adversaires non polynésiens", pct, 1, s => s.nE ? s.vE / s.nE : null, s => nb(s.nE, "combat")],
    ["vsL", "key", "Efficacité sur les adversaires locaux", "% de victoires contre les adversaires polynésiens (PYF)", pct, 1, s => s.nL ? s.vL / s.nL : null, s => nb(s.nL, "combat")],
    ["natio", "key", "Efficacité selon la nationalité des adversaires", "% de victoires pays par pays (tableau)", null, 0, s => null],
    ["div", "key", "Diversité technique", "techniques debout différentes ayant marqué", int, 1, s => s.div],
    ["sp0", "key", "Spécial (Tokui waza)", "technique debout la plus efficace · pts / combat", dec, 1, s => topT(s, 0) ? topT(s, 0)[1] / s.N : null, s => topT(s, 0) ? techName(topT(s, 0)[0]) : ""],
    ["sp1", "key", "1re technique complémentaire", "pts / combat", dec, 1, s => topT(s, 1) ? topT(s, 1)[1] / s.N : null, s => topT(s, 1) ? techName(topT(s, 1)[0]) : ""],
    ["sp2", "key", "2e technique complémentaire", "pts / combat", dec, 1, s => topT(s, 2) ? topT(s, 2)[1] / s.N : null, s => topT(s, 2) ? techName(topT(s, 2)[0]) : ""],
    ["defNw", "key", "Défense au sol", "points pris en ne-waza / combat · plus bas = meilleur", dec, -1, s => s.N ? s.nwP / s.N : null],
    ["shM", "key", "Sanctions marquées / combat", "nombre moyen de shidos pris par l'adversaire par combat (nombre de shidos, pas de points)", dec, 1, s => s.N ? s.shM / s.N : null],
    ["shP", "key", "Sanctions prises / combat", "nombre moyen de shidos reçus par combat (nombre de shidos, pas de points) · plus bas = meilleur", dec, -1, s => s.N ? s.shP / s.N : null],
    ["aJJ", "axe", "Contres jette-jette", "points marqués par combat sur jette-jette (contres sur les attaques à genoux)", dec, 1, s => s.N ? (s.tech.jj || 0) / s.N : null],
    ["aDefSol", "axe", "Capacité à défendre au sol", "points pris en ne-waza / combat · plus bas = meilleur", dec, -1, s => s.N ? s.nwP / s.N : null],
    ["aW3S", "axe", "Capacité à gagner par 3 shidos", "% de combats gagnés parce que l'adversaire a pris 3 shidos", pct, 1, s => s.N ? s.w3S / s.N : null],
    ["aBackL", "axe", "Renverser le score dans la dernière minute", "% de combats gagnés quand il est mené à 1 min de la fin", pct, 1, s => s.Trail ? s.TrailV / s.Trail : null, s => nb(s.Trail, "combat")],
    ["aKeepL", "axe", "Conserver le score dans la dernière minute", "% de combats gagnés quand il mène à 1 min de la fin", pct, 1, s => s.Lead ? s.LeadV / s.Lead : null, s => nb(s.Lead, "combat")],
    ["ekD", "eff", "Kumikata : contre droitiers", "% de victoires selon le kumikata adverse", pct, 1, s => s.nD ? s.vD / s.nD : null, s => nb(s.nD, "combat")],
    ["ekG", "eff", "Kumikata : contre gauchers", "% de victoires selon le kumikata adverse", pct, 1, s => s.nG ? s.vG / s.nG : null, s => nb(s.nG, "combat")],
    ["ekA", "eff", "Kumikata : contre ambidextres", "% de victoires selon le kumikata adverse", pct, 1, s => s.nA ? s.vA / s.nA : null, s => nb(s.nA, "combat")],
    ["offDeb", "eff", "Efficacité offensive debout", "points marqués debout / combat", dec, 1, s => s.N ? s.debM / s.N : null],
    ["defDeb", "eff", "Efficacité défensive debout", "points pris debout / combat · plus bas = meilleur", dec, -1, s => s.N ? s.debP / s.N : null],
    ["offSol", "eff", "Efficacité offensive au sol", "points marqués au sol / combat", dec, 1, s => s.N ? s.fam.nw / s.N : null],
    ["defSol", "eff", "Efficacité défensive au sol", "points pris au sol / combat · plus bas = meilleur", dec, -1, s => s.N ? s.nwP / s.N : null],
    ["offSan", "eff", "Efficacité offensive sur sanction", "points obtenus grâce aux sanctions adverses par combat (3e shido ou hansoku-make = 10 pts)", dec, 1, s => s.N ? s.sanM / s.N : null],
    ["defSan", "eff", "Efficacité défensive sur sanction", "points concédés par ses propres sanctions par combat (3e shido ou hansoku-make = 10 pts) · plus bas = meilleur", dec, -1, s => s.N ? s.sanP / s.N : null],
    ["wIpp", "eff", "S'imposer par Ippon", "% de combats gagnés par Ippon (2 waza-ari compris)", pct, 1, s => s.N ? s.wI / s.N : null],
    ["wIppV", "eff", "Part des victoires par Ippon", "% des victoires obtenues par Ippon (2 waza-ari compris)", pct, 1, s => s.V ? s.wI / s.V : null, s => nb(s.V, "victoire")],
    ["wIppD", "eff", "S'imposer par Ippon debout", "% de combats gagnés par Ippon debout (2 waza-ari compris)", pct, 1, s => s.N ? s.wID / s.N : null],
    ["wIppS", "eff", "S'imposer par Ippon au sol", "% de combats gagnés par Ippon au sol (2 waza-ari compris)", pct, 1, s => s.N ? s.wIS / s.N : null],
    ["w2W", "eff", "· dont par deux waza-ari", "% de combats gagnés par 2 waza-ari (waza-ari awasete ippon)", pct, 1, s => s.N ? s.w2W / s.N : null],
    ["wHan", "eff", "S'imposer grâce aux sanctions", "% de combats gagnés par hansoku-make (direct ou 3e shido)", pct, 1, s => s.N ? s.wH / s.N : null],
    ["wFast1", "eff", "S'imposer rapidement : moins d'1 min", "% de combats gagnés en moins d'1 min : Ippon, 2 waza-ari, 3 shidos ou hansoku-make", pct, 1, s => s.N ? s.w60 / s.N : null],
    ["wFast2", "eff", "S'imposer rapidement : moins de 2 min", "% de combats gagnés en moins de 2 min : Ippon, 2 waza-ari, 3 shidos ou hansoku-make", pct, 1, s => s.N ? s.w120 / s.N : null],
    ["tOpen", "tac", "Capacité à ouvrir le score", "% de combats où il marque en premier", pct, 1, s => s.N ? s.F1 / s.N : null],
    ["tKeep", "tac", "Capacité à conserver le score", "% de combats gagnés quand il marque en premier", pct, 1, s => s.F1 ? s.F1V / s.F1 : null, s => nb(s.F1, "combat")],
    ["tKeepL", "tac", "Conserver le score dans la dernière minute", "% de combats gagnés quand il mène à 1 min de la fin", pct, 1, s => s.Lead ? s.LeadV / s.Lead : null, s => nb(s.Lead, "combat")],
    ["tBack", "tac", "Capacité à revenir au score", "% de combats gagnés quand l'adversaire marque en premier", pct, 1, s => s.F2 ? s.F2V / s.F2 : null, s => nb(s.F2, "combat")],
    ["tBackL", "tac", "Revenir au score dans la dernière minute", "% de combats gagnés quand il est mené à 1 min de la fin", pct, 1, s => s.Trail ? s.TrailV / s.Trail : null, s => nb(s.Trail, "combat")],
    ["tTieL", "tac", "Faire la différence dans la dernière minute", "% de combats gagnés quand le score est à égalité à 1 min de la fin", pct, 1, s => s.Tie ? s.TieV / s.Tie : null, s => nb(s.Tie, "combat")],
    ["tTieGS", "tac", "Faire la différence dans la dernière minute ou au golden score", "% de combats gagnés quand le score est à égalité à 1 min de la fin ou que le combat va au golden score", pct, 1, s => s.TG ? s.TGV / s.TG : null, s => nb(s.TG, "combat")],
    ["tGS", "tac", "Capacité à gagner les golden score", "% de golden score gagnés", pct, 1, s => s.GS ? s.GSV / s.GS : null, s => nb(s.GS, "combat")],
    ["tSh1M", "tac", "Marquer le premier shido à 0-0", "% de combats où l'adversaire prend le 1er shido, à 0-0", pct, 1, s => s.N ? s.sh1M / s.N : null],
    ["tSh1MV", "tac", "Gagner après avoir marqué le premier shido à 0-0", "% de combats gagnés quand l'adversaire prend le 1er shido à 0-0", pct, 1, s => s.sh1M ? s.sh1MV / s.sh1M : null, s => nb(s.sh1M, "combat")],
    ["tSh1P", "tac", "Prendre le premier shido à 0-0", "% de combats où il prend le 1er shido, à 0-0 · plus bas = meilleur", pct, -1, s => s.N ? s.sh1P / s.N : null],
    ["tSh1PV", "tac", "Gagner après avoir pris le premier shido à 0-0", "% de combats gagnés quand il prend le 1er shido à 0-0", pct, 1, s => s.sh1P ? s.sh1PV / s.sh1P : null, s => nb(s.sh1P, "combat")],
    ["tSh2P", "tac", "Prendre 2 shidos", "% de combats où il prend au moins 2 shidos · plus bas = meilleur", pct, -1, s => s.N ? s.sh2P / s.N : null],
    ["tSh2PV", "tac", "Gagner malgré 2 shidos pris", "% de combats gagnés quand il prend au moins 2 shidos", pct, 1, s => s.sh2P ? s.sh2PV / s.sh2P : null, s => nb(s.sh2P, "combat")],
    ["tSh2M", "tac", "Marquer 2 shidos", "% de combats où l'adversaire prend au moins 2 shidos", pct, 1, s => s.N ? s.sh2M / s.N : null],
    ["tSh2MV", "tac", "Gagner après avoir marqué 2 shidos", "% de combats gagnés quand l'adversaire prend au moins 2 shidos", pct, 1, s => s.sh2M ? s.sh2MV / s.sh2M : null, s => nb(s.sh2M, "combat")],
    ["tFaultN", "tac", "Pousser l'adversaire à la faute : sanctions", "nombre moyen de shidos pris par l'adversaire par combat (nombre, pas de points)", dec, 1, s => s.N ? s.shM / s.N : null],
    ["tFaultP", "tac", "Pousser l'adversaire à la faute : points", "points obtenus grâce aux sanctions adverses par combat (3e shido ou hansoku-make = 10 pts)", dec, 1, s => s.N ? s.sanM / s.N : null],
    ["tAvoid", "tac", "Capacité à éviter les sanctions", "nombre moyen de shidos reçus par combat (nombre, pas de points) · plus bas = meilleur", dec, -1, s => s.N ? s.shP / s.N : null],
    ["cs1", "tac", "Gagner les combats courts : moins d'1 min", "% de combats gagnés parmi ceux de moins d'1 min", pct, 1, s => s.c60 ? s.v60 / s.c60 : null, s => s.N ? Math.round(100 * s.c60 / s.N) + " % des combats" : ""],
    ["cs2", "tac", "Gagner les combats courts : moins de 2 min", "% de combats gagnés parmi ceux de moins de 2 min", pct, 1, s => s.c120 ? s.v120 / s.c120 : null, s => s.N ? Math.round(100 * s.c120 / s.N) + " % des combats" : ""],
    ["cs3", "tac", "Gagner les combats courts : moins de 3 min", "% de combats gagnés parmi ceux de moins de 3 min", pct, 1, s => s.c180 ? s.v180 / s.c180 : null, s => s.N ? Math.round(100 * s.c180 / s.N) + " % des combats" : ""],
    ["cl3", "tac", "Gagner les combats longs : 3 min ou plus", "% de combats gagnés parmi ceux de 3 min ou plus (jusqu'au golden score)", pct, 1, s => s.l180 ? s.vl180 / s.l180 : null, s => s.N ? Math.round(100 * s.l180 / s.N) + " % des combats" : ""],
    ["cl4", "tac", "Gagner les combats longs : 4 min ou plus", "% de combats gagnés parmi ceux de 4 min ou plus (4 min pleines + tous les golden score)", pct, 1, s => s.l240 ? s.vl240 / s.l240 : null, s => s.N ? Math.round(100 * s.l240 / s.N) + " % des combats" : ""],
    ["rythme", "tac", "Rythme du combat", "points marqués et pris par minute de combat (graphiques)", null, 0, s => null],
  ];
  const curve = (s, side) => { const m = side === "M" ? s.minM : s.minP, g = side === "M" ? s.gsM : s.gsP; if (!s.N) return null; return [0, m[0] / s.N, m[1] / s.N, m[2] / s.N, m[3] / s.N, g / s.N] };

  // ---------- calcul ----------
  function stats(a, F) {
    F = F || {};
    const comps = a.comps.filter(c => (!F.ev || c.ev === F.ev) && (!F.cat || c.cat === F.cat)), ids = new Set(comps.map(c => c.id));
    const s = { N: 0, V: 0, med: comps.filter(c => ["OR", "AR", "BR"].includes(c.place)).length, ptsM: 0, ptsP: 0, scM: 0, GS: 0, GSV: 0, F1: 0, F1V: 0, F2: 0, F2V: 0, fam: { avt: 0, arr: 0, bal: 0, ctr: 0, nw: 0 }, div: 0, shP: 0, shM: 0,
      nG: 0, vG: 0, nD: 0, vD: 0, nA: 0, vA: 0, nwP: 0, tech: {}, debM: 0, debP: 0, sanM: 0, sanP: 0, minM: [0, 0, 0, 0], minP: [0, 0, 0, 0], gsM: 0, gsP: 0,
      durT: 0, wI: 0, wID: 0, wIS: 0, w2W: 0, wH: 0, w3S: 0, w60: 0, w120: 0, Lead: 0, LeadV: 0, Trail: 0, TrailV: 0, Tie: 0, TieV: 0, TG: 0, TGV: 0, sh1M: 0, sh1MV: 0, sh1P: 0, sh1PV: 0, sh2P: 0, sh2PV: 0, sh2M: 0, sh2MV: 0, nE: 0, vE: 0, nL: 0, vL: 0, byC: {}, c60: 0, v60: 0, c120: 0, v120: 0, c180: 0, v180: 0, l180: 0, vl180: 0, l240: 0, vl240: 0 };
    const kinds = new Set();
    for (const f of a.fights) {
      if (!ids.has(f.c)) continue; s.N++; const win = f.res === "V"; if (win) s.V++;
      const dur = f.dur || 4, D0 = dur * 60, sh = { M: 0, P: 0 }, at = { M: { W: 0, Y: 0 }, P: { W: 0, Y: 0 } }, wz = { M: 0, P: 0 };
      let dcs = null, endE = null, gsMax = 0, first = null, gs = false, ended = false, sh1 = null, pts0 = true;
      const seq = [...(f.ev || [])].sort((x, y) => (x.gs ? 1 : 0) - (y.gs ? 1 : 0) || (x.gs ? (x.tm || 0) - (y.tm || 0) : (y.tm || 0) - (x.tm || 0)));
      for (const e of seq) {
        let p = 0; if (e.gs) gs = true;
        if (e.t === "S") {
          if (!sh1 && pts0) sh1 = e.tm != null && seq.some(x => x !== e && x.t === "S" && x.s !== e.s && x.tm === e.tm && !!x.gs === !!e.gs) ? "=" : e.s;
          sh[e.s]++; if (e.s === "P") s.shP++; else s.shM++; if (sh[e.s] >= 3) p = 10 }
        else if (e.k !== "bless") {
          if (e.t === "W") wz[e.s]++;
          // 2e waza-ari = Ippon (waza-ari awasete ippon) : il complète le score à 10 points et met fin au combat
          p = e.t === "W" && wz[e.s] === 2 ? 3 : ({ I: 10, W: 7, Y: 5, H: 10 }[e.t] || 0);
          if (e.t !== "H") {
            if (!first && p) first = e.s;
            const fm = (D.fam[e.k] || ["aut"])[0];
            if (e.s === "M") { s.scM++; if (fm in s.fam) s.fam[fm] += p; if (["avt", "arr", "bal", "ctr"].includes(fm)) { kinds.add(e.k); s.tech[e.k] = (s.tech[e.k] || 0) + p } }
            else if (fm === "nw") s.nwP += p;
          }
        }
        if (p) pts0 = false;
        if (p) { if (e.gs) { if (e.s === "M") s.gsM += p; else s.gsP += p } else if (e.tm != null) { const mi = Math.min(dur - 1, 3, Math.max(0, Math.floor((D0 - e.tm) / 60))); (e.s === "M" ? s.minM : s.minP)[mi] += p } }
        const fin = e.t === "I" || e.t === "H" || (e.t === "S" && p > 0) || (e.t === "W" && wz[e.s] >= 2);
        if (!dcs && e.s === "M" && fin) dcs = e;
        if (!endE && (fin || e.k === "bless")) endE = e;
        if (e.gs && e.tm != null) gsMax = Math.max(gsMax, e.tm);
        if (!e.gs && e.tm != null && e.tm > 60 && (e.t === "W" || e.t === "Y") && e.k !== "bless") at[e.s][e.t]++;
        if (fin && !e.gs && e.tm != null && e.tm > 60) ended = true;
        const san = e.t === "S" || e.t === "H", sol = !san && (D.fam[e.k] || [])[0] === "nw", deb = !san && !sol && e.k !== "bless";
        if (e.s === "M") { s.ptsM += p; if (san) s.sanM += p; if (deb) s.debM += p } else { s.ptsP += p; if (deb) s.debP += p; if (san) s.sanP += p }
      }
      const fd = endE && endE.tm != null ? (endE.gs ? D0 + endE.tm : D0 - endE.tm) : D0 + (gs ? gsMax : 0);
      s.durT += fd;
      if (fd < 60) { s.c60++; if (win) s.v60++ } if (fd < 120) { s.c120++; if (win) s.v120++ } if (fd < 180) { s.c180++; if (win) s.v180++ }
      // combats longs : 3 min ou plus (jusqu'au golden score) ; 4 min ou plus (4 min pleines + tout combat allé au golden score)
      if (fd >= 180 || gs) { s.l180++; if (win) s.vl180++ } if (fd >= 240 || gs) { s.l240++; if (win) s.vl240++ }
      if (win && dcs) {
        if (dcs.t === "I" || dcs.t === "W") { s.wI++; if ((D.fam[dcs.k] || [])[0] === "nw") s.wIS++; else s.wID++; if (dcs.t === "W") s.w2W++ } else { s.wH++; if (dcs.t === "S") s.w3S++ }
        if (!dcs.gs && dcs.tm != null) { const el = D0 - dcs.tm; if (el < 60) s.w60++; if (el < 120) s.w120++ }
      }
      if (gs) { s.GS++; if (win) s.GSV++ }
      if (sh1 === "M") { s.sh1M++; if (win) s.sh1MV++ } else if (sh1 === "P") { s.sh1P++; if (win) s.sh1PV++ }
      if (sh.P >= 2) { s.sh2P++; if (win) s.sh2PV++ }
      if (sh.M >= 2) { s.sh2M++; if (win) s.sh2MV++ }
      if (first === "M") { s.F1++; if (win) s.F1V++ } else if (first === "P") { s.F2++; if (win) s.F2V++ }
      const lead = at.M.W !== at.P.W ? at.M.W - at.P.W : at.M.Y - at.P.Y;
      if (!ended) { if (lead > 0) { s.Lead++; if (win) s.LeadV++ } else if (lead < 0) { s.Trail++; if (win) s.TrailV++ } else { s.Tie++; if (win) s.TieV++ } }
      if ((!ended && lead === 0) || gs) { s.TG++; if (win) s.TGV++ }
      { const co = String(f.country || "").toUpperCase(); if (co) { const b = s.byC[co] = s.byC[co] || { n: 0, v: 0 }; b.n++; if (win) b.v++; if (co === "PYF") { s.nL++; if (win) s.vL++ } else { s.nE++; if (win) s.vE++ } } }
      if (f.lat === "G") { s.nG++; if (win) s.vG++ } else if (f.lat === "A") { s.nA++; if (win) s.vA++ } else { s.nD++; if (win) s.vD++ }
    }
    s.div = kinds.size; s.top = Object.entries(s.tech).sort((x, y) => y[1] - x[1]);
    return s;
  }
  const FQ = s => s.N ? { cs1: s.c60 / s.N, cs2: s.c120 / s.N, cs3: s.c180 / s.N, cl3: s.l180 / s.N, cl4: s.l240 / s.N } : null;
  function one(a, F) { const s = stats(a, F); return { s, fq: FQ(s), byC: s.byC, cM: curve(s, "M"), cP: curve(s, "P"), v: Object.fromEntries(CRIT.map(c => [c[0], c[6](s)])), t: Object.fromEntries(CRIT.filter(c => c[7]).map(c => [c[0], c[7](s)])) } }
  // moyenne des athlètes (chacun compte pour un) ; spécial de l'équipe = techniques cumulées
  function team(F) {
    const L = D.ath.map(a => one(a, F)).filter(x => x.s.N > 0); if (!L.length) return null;
    const v = {}, t = {};
    for (const c of CRIT) { if (/^sp/.test(c[0]) || !c[4]) continue; const xs = L.map(x => x.v[c[0]]).filter(x => x != null); v[c[0]] = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null }
    // spécial, 1re et 2e techniques complémentaires : moyenne, sur les athlètes, des points par combat de LEUR meilleure technique
    // (puis de leur 2e, de leur 3e). Un athlète qui n'a pas de 2e ou 3e technique qui marque compte pour 0.
    let N = 0; for (const x of L) N += x.s.N;
    [0, 1, 2].forEach(i => { v["sp" + i] = L.reduce((a, x) => a + (x.v["sp" + i] || 0), 0) / L.length; t["sp" + i] = "moyenne des athlètes" });
    const avgC = k => [0, 1, 2, 3, 4, 5].map(i => L.reduce((a, x) => a + (x[k] ? x[k][i] : 0), 0) / L.length);
    const byC = {}; for (const x of L) for (const [co, b] of Object.entries(x.s.byC)) { const o = byC[co] = byC[co] || { n: 0, v: 0, r: 0, k: 0 }; o.n += b.n; o.v += b.v; o.r += b.v / b.n; o.k++ }
    for (const o of Object.values(byC)) { o.rate = o.r / o.k; delete o.r }
    const fq = {}; for (const k of ["cs1", "cs2", "cs3", "cl3", "cl4"]) fq[k] = L.reduce((a, x) => a + (x.fq ? x.fq[k] : 0), 0) / L.length;
    return { s: { N: Math.round(N / L.length), nAth: L.length }, v, t, cM: avgC("cM"), cP: avgC("cP"), byC, fq };
  }
  // cumul de tous les combats de l'équipe
  function pooled(F) {
    const L = D.ath.filter(a => stats(a, F).N > 0); if (!L.length) return null;
    const P = one({ name: TEAM2, comps: L.flatMap(a => a.comps), fights: L.flatMap(a => a.fights) }, F);
    P.v.N = P.s.N / L.length;
    // spéciaux : points de la meilleure technique (2e, 3e) de chaque athlète, cumulés, rapportés à tous les combats
    const O = L.map(a => one(a, F)), NT = O.reduce((x, o) => x + o.s.N, 0);
    [0, 1, 2].forEach(i => { P.v["sp" + i] = NT ? O.reduce((x, o) => x + (topT(o.s, i) ? topT(o.s, i)[1] : 0), 0) / NT : null; if (P.t) P.t["sp" + i] = "meilleures techniques de chaque athlète" });
    P.s = { ...P.s, nAth: L.length, pooled: 1 }; P.byC = P.s.byC; return P;
  }

  // ---------- menu des critères (rubriques + critères à cocher) ----------
  function menu(host, chosen, onChange) {
    host.classList.add("selx");
    host.innerHTML = `<div class="sx-dd"><button type="button" class="sx-ddBtn" aria-expanded="false"><span class="sx-ddLbl"></span><span aria-hidden="true">▾</span></button><div class="sx-ddPanel" hidden></div></div><div class="sx-chips"></div>`;
    const btn = host.querySelector(".sx-ddBtn"), panel = host.querySelector(".sx-ddPanel");
    const draw = () => {
      panel.innerHTML = CATS.map(([c, l, gc]) => {
        const items = CRIT.filter(x => x[1] === c), all = items.every(x => chosen.has(x[0]));
        return `<div class="sx-grp" style="--gc:${gc}"><label class="sx-grpH"><input type="checkbox" data-cat="${c}" ${all ? "checked" : ""}><span class="sx-dot"></span>${l}</label>${items.map(x => `<label class="sx-opt"><input type="checkbox" data-c="${x[0]}" ${chosen.has(x[0]) ? "checked" : ""}><span>${x[2]}${x[3] ? `<small>${x[3]}</small>` : ""}</span></label>`).join("")}</div>`
      }).join("") + `<div class="sx-okRow"><button type="button" class="sx-ok">Valider la sélection</button></div>`;
      host.querySelector(".sx-ddLbl").textContent = chosen.size ? `${chosen.size} critère${chosen.size > 1 ? "s" : ""} choisi${chosen.size > 1 ? "s" : ""}` : "Choisir les critères";
      host.querySelector(".sx-chips").innerHTML = CRIT.filter(x => chosen.has(x[0])).map(x => `<span class="sx-chip" style="--gc:${CATS.find(c => c[0] === x[1])[2]}">${x[2]}</span>`).join("");
    };
    btn.onclick = () => { panel.hidden = !panel.hidden; btn.setAttribute("aria-expanded", String(!panel.hidden)) };
    document.addEventListener("click", e => { if (!host.contains(e.target)) { panel.hidden = true; btn.setAttribute("aria-expanded", "false") } });
    panel.onclick = e => { if (e.target.closest(".sx-ok")) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); onChange && onChange("ok") } };
    panel.onchange = e => {
      const t = e.target;
      if (t.dataset.cat) CRIT.filter(x => x[1] === t.dataset.cat).forEach(x => t.checked ? chosen.add(x[0]) : chosen.delete(x[0]));
      else if (t.dataset.c) t.checked ? chosen.add(t.dataset.c) : chosen.delete(t.dataset.c);
      draw(); onChange && onChange();
    };
    draw();
    return { close: () => { panel.hidden = true }, redraw: draw };
  }

  // ---------- graphiques ----------
  const colOf = a => a.col || (a.team ? (a.pooledTeam ? TEAM2C : TEAMC) : COL[a.athIdx % COL.length]);
  const shortLbl = c => c[2].replace(/ \(pts \/ c\.\)/, "").replace(" / combat", "/c.").replace(/^Capacité à /, "").replace(" dans la dernière minute", " (dern. min)")
    .replace("Pousser l'adversaire à la faute", "Faute adverse").replace("Faire la différence", "Différence").replace("gagner les golden score", "Golden score").replace("le premier shido à 0-0", "1er shido 0-0").replace("Gagner après avoir ", "Gagne/").replace("Gagner malgré ", "Gagne malgré ").replace(/^· /, "").replace("Efficacité sur les adversaires ", "Adversaires ").replace("Efficacité selon le kumikata", "Kumikata").replace(/^./, m => m.toUpperCase());
  function radar(A, C) {
    const W = 700, H = 380, cx = W / 2, cy = H / 2 + 6, R = 130, k = C.length; if (k < 3) return "";
    const pt = (i, r) => [cx + r * Math.sin(2 * Math.PI * i / k), cy - r * Math.cos(2 * Math.PI * i / k)];
    let g = ""; for (const f of [.25, .5, .75, 1]) g += `<polygon points="${C.map((_, i) => pt(i, R * f).join(",")).join(" ")}" fill="none" stroke="#e7e3e0"/>`;
    C.forEach((c, i) => { const [x, y] = pt(i, R), [lx, ly] = pt(i, R + 20); g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e7e3e0"/><text x="${lx}" y="${ly}" font-size="11" text-anchor="${Math.abs(lx - cx) < 8 ? "middle" : lx > cx ? "start" : "end"}" dominant-baseline="middle" fill="#66616c">${esc(shortLbl(c))}</text>` });
    A.forEach(a => {
      const ps = C.map((c, i) => { const vs = A.map(b => b.v[c[0]]).filter(v => v != null); let r = 0; const v = a.v[c[0]];
        if (v != null && vs.length) { const mx = Math.max(...vs), mn = Math.min(...vs); r = c[5] >= 0 ? (mx ? v / mx : 0) : (v === 0 ? 1 : (mn / v)) } return pt(i, R * Math.max(.04, r)).join(",") }).join(" ");
      g += `<polygon points="${ps}" fill="${a.team ? "none" : colOf(a) + "22"}" stroke="${colOf(a)}" stroke-width="2.5" ${a.team ? 'stroke-dasharray="6 4"' : ""}/>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:640px;display:block;margin:auto" role="img" aria-label="Radar comparatif">${g}</svg><p class="sx-note" style="text-align:center">Chaque axe : 100 % = la meilleure valeur parmi les profils comparés.</p>`;
  }
  const XL = ["Min 0", "Min 1", "Min 2", "Min 3", "Min 4", "GS"];
  function areaChart(series, title, base, ymax) {
    const W = 560, H = 280, L = 46, R = 14, T = 34, B = 34, iw = W - L - R, ih = H - T - B, x = i => L + iw * i / 5, y = v => T + ih * (1 - v / ymax);
    const step = ymax <= 1 ? .25 : ymax <= 3 ? .5 : 1;
    let g = `<text x="${L}" y="20" font-size="15" font-weight="700" fill="${base}" font-family="Barlow Condensed,sans-serif">${esc(title)}</text>`;
    for (let v = 0; v <= ymax + 1e-9; v += step) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#ece8e4"/><text x="${L - 6}" y="${y(v) + 4}" font-size="10" text-anchor="end" fill="#66616c">${String(+v.toFixed(2)).replace(".", ",")}</text>`;
    XL.forEach((l, i) => g += `<text x="${x(i)}" y="${H - 12}" font-size="11" font-weight="600" text-anchor="middle" fill="#1b1a1f">${l}</text>`);
    g += `<text transform="translate(12 ${T + ih / 2}) rotate(-90)" font-size="10" text-anchor="middle" fill="#66616c">points / combat</text>`;
    series.forEach(sr => {
      if (!sr.vals) return; const pts = sr.vals.map((v, i) => `${x(i)},${y(v)}`).join(" "), id = "gr" + Math.random().toString(36).slice(2);
      if (sr.fill) g += `<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${sr.fill}" stop-opacity=".18"/><stop offset="1" stop-color="${sr.fill}" stop-opacity=".9"/></linearGradient></defs><polygon points="${x(0)},${y(0)} ${pts} ${x(5)},${y(0)}" fill="url(#${id})" stroke="#1b1a1f" stroke-width="1"/>`;
      else g += `<polyline points="${pts}" fill="none" stroke="${sr.c}" stroke-width="${sr.team ? 2.2 : 2.6}" ${sr.team ? 'stroke-dasharray="6 4"' : ""}/>` + sr.vals.map((v, i) => i ? `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${sr.c}"/>` : "").join("");
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(title)}">${g}</svg>`;
  }
  function legend(A) {
    return `<div class="sx-leg">${A.map(a => `<span><i style="${a.team ? `background:repeating-linear-gradient(90deg,${colOf(a)} 0 5px,transparent 5px 8px)` : `background:${colOf(a)}`}"></i><b>${esc(a.nm)}</b> <em>(${a.team ? (a.s.pooled ? `${a.s.N} combats de ${a.s.nAth} athlètes` : `${a.s.nAth} athlètes, chacun compte pour un`) : nb(a.s.N, "combat")})</em></span>`).join("")}</div>`;
  }
  function rythme(A) {
    const mx = k => { const m = Math.max(...A.flatMap(a => a[k] || [0])); return m <= 1 ? 1 : m <= 2.5 ? 2.5 : Math.ceil(m) };
    const yM = mx("cM"), yP = mx("cP"), TT = A.filter(a => a.team), solo = A.filter(a => !a.team).length === 1;
    const all = k => A.map(a => ({ c: colOf(a), vals: a[k], team: a.team }));
    const fiche = a => `<div class="sx-fiche">${solo ? "" : `<h3>${esc(a.nm)}</h3>`}${rythmeCard(a, TT[0] || null, { title: false })}</div>`;
    return `<section class="sx-card"><h2>Rythme du combat</h2><p class="sx-sub">Points marqués et pris par combat, minute par minute du temps réglementaire, puis au golden score (valeurs divisées par le nombre total de combats).${TT.length ? " Pointillés : moyenne de l'équipe." : ""}</p>
      ${solo ? "" : legend(A) + `<div class="sx-grid2">${areaChart(all("cM"), "Comparaison · points marqués", "#13834a", yM)}${areaChart(all("cP"), "Comparaison · points pris", "#ce1126", yP)}</div><h3 class="sx-h3">Fiche par athlète</h3>`}
      ${A.filter(a => !a.team).map(fiche).join("")}</section>`;
  }

  function natio(A) {
    const tot = {}; for (const a of A) if (!a.team || A.every(x => x.team)) for (const [co, b] of Object.entries(a.byC || {})) tot[co] = (tot[co] || 0) + b.n;
    let cos = Object.keys(tot).sort((x, y) => tot[y] - tot[x] || x.localeCompare(y)); if (!cos.length) cos = [...new Set(A.flatMap(a => Object.keys(a.byC || {})))];
    const rate = (b) => b ? (b.rate != null ? b.rate : b.v / b.n) : null;
    const cell = (a, co) => { const b = (a.byC || {})[co]; if (!b) return `<td class="sx-nc">—</td>`; const r = rate(b), h = Math.round(r * 120);
      return `<td style="background:hsl(${h} 60% ${a.team ? 93 : 88}%)"><b>${Math.round(r * 100)} %</b><small>${a.team && b.rate != null ? `${b.k} athlète${b.k > 1 ? "s" : ""}` : `${b.v} V – ${b.n - b.v} D`}</small></td>` };
    return `<section class="sx-card"><h2>Efficacité selon la nationalité des adversaires</h2><p class="sx-sub">% de victoires contre chaque pays (du vert = beaucoup de victoires au rouge = beaucoup de défaites).${A.some(a => a.team && !a.pooledTeam) ? " Moyenne de l'équipe : moyenne des athlètes ayant rencontré ce pays." : ""}</p>
      <div style="overflow-x:auto"><table class="sx-nat"><thead><tr><th>Pays</th>${A.map(a => `<th style="color:${colOf(a)}">${esc(a.nm)}</th>`).join("")}</tr></thead><tbody>${cos.map(co => `<tr><th>${esc(co)}${co === "PYF" ? ' <span class="sx-note">(locaux)</span>' : ""}</th>${A.map(a => cell(a, co)).join("")}</tr>`).join("")}</tbody></table></div></section>`;
  }

  // me : profil (cM, cP, v, fq, nm) ; T : moyenne de l'équipe ou null
  function rythmeCard(me, T, opts) {
    opts = opts || {};
    const mx = k => { const m = Math.max(...[me, T].filter(Boolean).flatMap(a => a[k] || [0])); return m <= 1 ? 1 : m <= 2.5 ? 2.5 : Math.ceil(m * 2) / 2 };
    const leg = (fill) => `<div class="sx-rleg">${T ? `<span><i class="dash"></i>Équipe</span>` : ""}<span><i style="background:${fill}"></i>${esc(me.nm)}</span></div>`;
    const chart = (k, title, fill) => `<div class="sx-rchart">${leg(fill)}${areaChart([{ fill, vals: me[k] }, ...(T ? [{ c: "#0a5c8f", vals: T[k], team: 1 }] : [])], title, "#ce1126", mx(k))}</div>`;
    const rows = [["cs1", "Moins d'1 min"], ["cs2", "Moins de 2 min"], ["cs3", "Moins de 3 min"], ["cl3", "3 min ou plus <small>(jusqu'au golden score)</small>"], ["cl4", "4 min ou plus <small>(4 min + golden score)</small>"]];
    const pc = v => v == null ? "—" : Math.round(v * 100) + " %";
    const barr = (v, col, dash) => `<span class="sx-mini"><i style="width:${v == null ? 0 : Math.max(2, v * 100)}%;background:${dash ? `repeating-linear-gradient(45deg,${col} 0 5px,#33506b88 5px 10px)` : col}"></i></span>`;
    const tab = `<table class="sx-dur"><thead><tr><th>Durée du combat</th><th>Fréquence<br><small>% des combats</small></th><th>Capacité à gagner<br><small>% de victoires</small></th></tr></thead><tbody>${rows.map(([k, l], i) => {
      const f = me.fq ? me.fq[k] : null, w = me.v[k], tf = T && T.fq ? T.fq[k] : null, tw = T ? T.v[k] : null;
      return `${i === 3 ? `<tr class="sx-sep"><td colspan="3">Combats longs</td></tr>` : i === 0 ? `<tr class="sx-sep"><td colspan="3">Combats courts</td></tr>` : ""}<tr><td>${l}</td>
        <td><div class="sx-dv">${barr(f, "#0a5c8f")}<b>${pc(f)}</b></div>${T ? `<div class="sx-dv t">${barr(tf, "#0b2a45", 1)}<span>${pc(tf)} équipe</span></div>` : ""}</td>
        <td><div class="sx-dv">${barr(w, "#13834a")}<b>${pc(w)}</b>${me.t && me.t[k] && w != null ? "" : ""}</div>${T ? `<div class="sx-dv t">${barr(tw, "#0b2a45", 1)}<span>${pc(tw)} équipe</span></div>` : ""}</td></tr>` }).join("")}</tbody></table>`;
    return `<div class="selx sx-rythme">${opts.title === false ? "" : `<h2>Rythme du combat</h2>`}<p class="sx-sub">Points par combat, minute par minute du temps réglementaire, puis au golden score (GS). Valeurs divisées par le nombre total de combats.${T ? " Pointillés : moyenne de l'équipe." : ""}</p>
      <div class="sx-grid2">${chart("cP", "Analyse du rythme des combats - Points pris", "#ce1126")}${chart("cM", "Analyse du rythme des combats - Points marqués", "#2fa84f")}</div>
      <h3 class="sx-h3">Combats courts et combats longs</h3><p class="sx-sub">Durée réelle du combat (golden score compris). Fréquence : part des combats de cette durée ; capacité à gagner : % de victoires parmi ces combats.</p>${tab}</div>`;
  }

  // ---------- code couleur face à l'équipe : point fort / standard / point d'amélioration ----------
  const LV_GAP = 10, LV_REL = 20, LV_MIN = 5, LV_COL = { g: "#1f8a4c", m: "#e8890c", b: "#ce1126", few: "#b9b3bd" };
  const LV_DEN = { vsE: "nE", vsL: "nL", ekD: "nD", ekG: "nG", ekA: "nA", wIppV: "V", tKeep: "F1", tKeepL: "Lead", aKeepL: "Lead", tBack: "F2", tBackL: "Trail", aBackL: "Trail", tTieL: "Tie", tTieGS: "TG", tGS: "GS", tSh1MV: "sh1M", tSh1PV: "sh1P", tSh2PV: "sh2P", tSh2MV: "sh2M", cs1: "c60", cs2: "c120", cs3: "c180", cl3: "l180", cl4: "l240" };
  // a : profil d'athlète, T : profil équipe, c : critère → "g" | "m" | "b" | "few" | null (pas de jugement)
  function level(a, T, c) {
    if (!T || !c[5] || a.team) return null; const v = a.v[c[0]], t = T.v[c[0]]; if (v == null || t == null) return null;
    const dk = LV_DEN[c[0]]; if (dk && a.s && a.s[dk] != null && a.s[dk] < LV_MIN) return "few";
    if (c[4] === pct) { const g = Math.round((v - t) * 100) * c[5]; return g >= LV_GAP ? "g" : g <= -LV_GAP ? "b" : "m" }
    if (!t) return v ? (c[5] > 0 ? "g" : "b") : "m";
    const r = (v - t) / Math.abs(t) * 100 * c[5]; return r >= LV_REL ? "g" : r <= -LV_REL ? "b" : "m";
  }
  const LV_TXT = { g: "point fort", m: "standard", b: "point d'amélioration", few: "moins de 5 combats" };

  // ---------- rendu de l'analyse ----------
  // A : profils [{nm, team, pooledTeam, athIdx, s, v, t, cM, cP}] ; chosen : Set d'identifiants de critères ; opts.vsTeam : un athlète face à l'équipe
  function render(A, chosen, opts) {
    opts = opts || {};
    const T = A.find(a => a.team);
    const delta = (a, c) => {
      if (!T || a.team) return ""; const v = a.v[c[0]], t = T.v[c[0]]; if (v == null || t == null) return ""; const d = v - t; if (Math.abs(d) < 1e-9) return ` <span class="sx-dlt">=</span>`;
      if (c[4] === mmss) { const m = Math.round(Math.abs(d)); return m ? ` <span class="sx-dlt">${d > 0 ? "+" : "−"}${mmss(m)}</span>` : ` <span class="sx-dlt">=</span>` }
      const good = c[5] ? (d > 0) === (c[5] > 0) : null, mag = c[4] === pct ? Math.round(Math.abs(d) * 100) : c[4] === int ? Math.round(Math.abs(d)) : Math.round(Math.abs(d) * 10) / 10;
      if (!mag) return ` <span class="sx-dlt">=</span>`;
      const txt = (d > 0 ? "+" : "−") + (c[4] === pct ? mag + " pts" : c[4] === int ? mag : mag.toFixed(1).replace(".", ","));
      return ` <span class="sx-dlt ${good == null ? "" : good ? "up" : "down"}">${txt}</span>`;
    };
    const wantR = chosen.has("rythme") || chosen.has("natio"), C = CRIT.filter(c => chosen.has(c[0]) && c[4]);
    if (!C.length && !wantR) return `<div class="selx"><section class="sx-card"><p>Choisis au moins un critère.</p></section></div>`;
    const best = c => { if (!c[5] || opts.vsTeam || A.filter(a => !a.team).length < 2) return null; const vs = A.filter(a => !a.team).map(a => a.v[c[0]]).filter(v => v != null); if (!vs.length) return null; return c[5] > 0 ? Math.max(...vs) : Math.min(...vs) };
    // au-dessus / en dessous de l'équipe
    const cmpT = (a, c) => { if (!T || !c[5]) return 0; const v = a.v[c[0]], t = T.v[c[0]]; if (v == null || t == null) return 0; const d = (v - t) * c[5], eps = c[4] === pct ? .005 : c[4] === int ? .5 : .05; return d > eps ? 1 : d < -eps ? -1 : 0 };
    const solo = A.filter(a => !a.team).length === 1 && !!T; // un seul athlète face à l'équipe : barres au code couleur
    const bars = CATS.map(([c, l, gc]) => {
      const cc = C.filter(x => x[1] === c); if (!cc.length) return "";
      return `<div class="sx-cat" style="--gc:${gc}"><h3><span class="sx-dot"></span>${l}</h3>` + cc.map(x => {
        const b = best(x), mx = Math.max(...A.map(a => a.v[x[0]] || 0)) || 1;
        return `<div class="sx-crit"><div class="sx-nm">${x[2]}${x[3] ? `<small>${x[3]}</small>` : ""}</div><div class="sx-bars">${A.map(a => {
          const v = a.v[x[0]], w = v == null ? 0 : Math.max(2, 100 * (x[4] === pct ? Math.min(1, v) : v / mx)), lab = a.t && a.t[x[0]];
          const lv = level(a, T, x), bc = solo && lv ? LV_COL[lv] : colOf(a), dot = lv ? `<i class="sx-lv" style="background:${LV_COL[lv]}" title="${LV_TXT[lv]}"></i>` : "";
          return `<div class="sx-bar ${a.team ? "team" : ""} ${!a.team && v != null && v === b ? "best" : ""}" style="--c:${bc}"><div class="sx-tr"><div class="sx-fl" style="width:${w}%"></div>${lab ? `<span class="sx-tn ${w < 30 ? "out" : ""}" style="left:${w < 30 ? `calc(${w}% + 6px)` : "8px"}">${esc(lab)}</span>` : ""}</div><div class="sx-v">${solo ? "" : dot}${x[4](v)}${delta(a, x)}</div></div>`
        }).join("")}</div></div>`
      }).join("") + `</div>`;
    }).join("");
    const lvLeg = T && C.some(x => x[5]) ? `<div class="sx-lvleg"><span><i class="sx-hatch"></i>Moyenne de l'équipe (hachures)</span>${["g", "m", "b", "few"].map(k => `<span><i class="sx-lv" style="background:${LV_COL[k]}"></i>${k === "few" ? "Moins de 5 combats" : LV_TXT[k][0].toUpperCase() + LV_TXT[k].slice(1)}</span>`).join("")}<small>${solo ? "Couleur de la barre de l'athlète" : "Pastille devant la valeur de chaque athlète"} : comparaison avec l'équipe. Pourcentages : écart de ${LV_GAP} points ; autres chiffres : écart de ${LV_REL} %.</small></div>` : "";
    const radars = C.length <= 10 ? (radar(A, C) || `<p class="sx-note">Le radar apparaît à partir de 3 critères.</p>`) : (CATS.map(([c, l]) => { const cc = C.filter(x => x[1] === c); return cc.length >= 3 ? `<h3 class="sx-h3" style="text-align:center">${l}</h3>` + radar(A, cc) : "" }).join("") || `<p class="sx-note">Choisis au moins 3 critères d'une même rubrique pour le radar.</p>`);
    let side;
    if (opts.vsTeam && !T) side = `<p class="sx-note">La moyenne de l'équipe n'est pas encore disponible : elle apparaîtra après la prochaine publication de l'entraîneur.</p>`;
    else if (opts.vsTeam) {
      const a = A.find(x => !x.team), up = C.filter(c => cmpT(a, c) > 0), down = C.filter(c => cmpT(a, c) < 0), eq = C.filter(c => c[5] && cmpT(a, c) === 0 && a.v[c[0]] != null);
      const li = (L, cls) => L.length ? `<ul>${L.map(c => `<li>${c[2]} <span class="sx-dlt ${cls}">${delta(a, c).replace(/<[^>]+>/g, "").trim()}</span></li>`).join("")}</ul>` : `<p class="sx-note">Aucun critère.</p>`;
      side = `<div class="sx-vs"><div class="sx-score"><div style="--p:${C.filter(c => c[5]).length ? Math.round(100 * up.length / C.filter(c => c[5]).length) : 0}"><b>${up.length}</b><span>sur ${C.filter(c => c[5]).length} critères<br>au-dessus de l'équipe</span></div></div>
        <div class="sx-strong"><div style="--c:#13834a"><b>Points forts</b><span class="sx-note">au-dessus de la moyenne de l'équipe</span>${li(up, "up")}</div><div style="--c:#ce1126"><b>Axes de progression</b><span class="sx-note">en dessous de la moyenne de l'équipe</span>${li(down, "down")}</div>${eq.length ? `<div style="--c:#8a8590"><b>Dans la moyenne</b>${li(eq, "")}</div>` : ""}</div></div>`;
    } else {
      side = `<h3 class="sx-h3">Points forts</h3><div class="sx-strong">${A.filter(a => !a.team).map(a => { const w = C.filter(x => { const b = best(x); return b != null && a.v[x[0]] === b }).map(x => x[2]); return `<div style="--c:${colOf(a)}"><b>${esc(a.nm)}</b>${w.length ? `<span class="sx-note">Meilleur sur ${w.length} critère${w.length > 1 ? "s" : ""} sur ${C.length}</span><ul>${w.map(t => `<li>${t}</li>`).join("")}</ul>` : `<span class="sx-note">Pas en tête sur les critères choisis.</span>`}</div>` }).join("")}</div>`;
    }
    const tab = `<table class="sx-tab"><thead><tr><th>Critère</th>${A.map(a => `<th style="color:${colOf(a)}">${esc(a.nm)}</th>`).join("")}</tr></thead><tbody>${C.map(x => { const b = best(x); return `<tr><td>${x[2]}</td>${A.map(a => { const v = a.v[x[0]]; return `<td class="${v != null && v === b ? "best" : ""}">${a.t && a.t[x[0]] ? `<span class="sx-note">${esc(a.t[x[0]])}</span> ` : ""}${x[4](v)}${delta(a, x)}</td>` }).join("")}</tr>` }).join("")}</tbody></table>`;
    const ry = (chosen.has("rythme") ? rythme(A) : "") + (chosen.has("natio") ? natio(A) : "");
    if (!C.length) return `<div class="selx">${opts.head || ""}<section class="sx-card">${legend(A)}</section>${ry}</div>`;
    return `<div class="selx">${opts.head || ""}<section class="sx-card"><h2>${opts.vsTeam ? "Comparaison avec la moyenne de l'équipe" : "Analyse comparative"}</h2>${legend(A)}<div class="sx-grid2" style="margin-top:10px"><div>${radars}</div><div>${side}</div></div></section>
      ${opts.noBars ? "" : `<section class="sx-card"><h2>Critère par critère</h2><p class="sx-sub">${opts.vsTeam || A.filter(a => !a.team).length < 2 ? "" : "★ = meilleure valeur parmi les athlètes comparés · "}${T ? `chiffre à droite : écart avec « ${esc(T.nm)} »` : ""}.</p>${lvLeg}${bars}</section>`}
      ${ry}${opts.noTable ? "" : `<section class="sx-card sx-recap"><h2>Récapitulatif chiffré</h2>${tab}</section>`}</div>`;
  }

  // ---------- styles (tout est préfixé .selx / sx- pour ne pas toucher au reste du site) ----------
  const css = `
.selx{--sx-ink:#1b1a1f;--sx-mut:#66616c;--sx-line:#e7e3e0;color:var(--sx-ink);font-family:Inter,system-ui,sans-serif}
.selx h2,.selx h3{font-family:"Barlow Condensed",sans-serif;letter-spacing:.3px;margin:0}.selx h2{font-size:24px}.selx h3,.selx .sx-h3{font-size:19px;margin:14px 0 6px}
.sx-card{background:#fff;border:1px solid var(--sx-line);border-radius:14px;padding:18px;margin-bottom:16px;break-inside:avoid}
.sx-sub,.sx-note{color:var(--sx-mut);font-size:13px}.sx-sub{margin:4px 0 12px}
.sx-grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:900px){.sx-grid2{grid-template-columns:1fr}}
.sx-leg{display:flex;gap:16px;flex-wrap:wrap;margin:8px 0 4px}.sx-leg span{display:flex;align-items:center;gap:6px;font-size:14px}.sx-leg i{width:14px;height:14px;border-radius:4px;display:inline-block}.sx-leg em{font-style:normal;color:var(--sx-mut);font-size:12px}
.sx-cat h3{display:flex;align-items:center;gap:8px}.sx-dot{width:12px;height:12px;border-radius:3px;background:var(--gc);display:inline-block}
.sx-crit{display:grid;grid-template-columns:230px 1fr;gap:12px;align-items:center;padding:8px 0;border-top:1px dashed var(--sx-line);break-inside:avoid}
@media(max-width:700px){.sx-crit{grid-template-columns:1fr}}
.sx-nm{font-weight:600;font-size:14px}.sx-nm small{display:block;color:var(--sx-mut);font-weight:400;font-size:12px}
.sx-bars{display:grid;gap:4px}.sx-bar{display:grid;grid-template-columns:1fr 120px;align-items:center;gap:8px}
.sx-tr{height:20px;background:#f1efec;border-radius:6px;overflow:hidden;position:relative}.sx-fl{height:100%;background:var(--c);border-radius:6px;min-width:2px}
.sx-bar.team .sx-fl{background:repeating-linear-gradient(45deg,var(--c) 0 6px,#33506b88 6px 12px)}
.sx-tn{position:absolute;top:50%;transform:translateY(-50%);color:#fff;font:600 11px Inter,sans-serif;white-space:nowrap;text-shadow:0 0 3px #0006}.sx-tn.out{color:var(--sx-ink);text-shadow:none}
.sx-v{font:600 13px Inter,sans-serif;text-align:right}.sx-lv{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:0}.sx-lvleg{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;border:1px solid var(--sx-line);border-radius:10px;padding:8px 12px;margin:0 0 10px;font-size:13px}.sx-lvleg span{display:flex;align-items:center;gap:6px}.sx-lvleg .sx-lv{margin:0}.sx-lvleg small{flex-basis:100%;color:var(--sx-mut);font-size:12px}.sx-hatch{display:inline-block;width:22px;height:10px;border-radius:5px;background:repeating-linear-gradient(135deg,#0b2a45 0 4px,#9aa7b4 4px 7px)}.sx-bar.best .sx-v::after{content:" ★";color:#f2b705}
.sx-dlt{font:600 11px Inter,sans-serif;margin-left:4px}.sx-dlt.up{color:#13834a}.sx-dlt.down{color:#ce1126}
.sx-strong{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.sx-strong>div{border:1px solid var(--sx-line);border-top:4px solid var(--c);border-radius:10px;padding:10px}
.sx-strong b{display:block;margin-bottom:2px}.sx-strong ul{margin:6px 0 0;padding-left:18px;font-size:13px}.sx-strong li{margin:2px 0}
.sx-vs{display:grid;gap:12px}.sx-score>div{display:flex;align-items:center;gap:14px;padding:12px;border-radius:12px;background:#f3f8f4}
.sx-score b{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font:700 26px "Barlow Condensed",sans-serif;background:conic-gradient(#13834a calc(var(--p)*1%),#e7e3e0 0);position:relative}
.sx-score b::before{content:"";position:absolute;inset:7px;border-radius:50%;background:#fff}.sx-score b{isolation:isolate}.sx-score b::before{z-index:-1}
.sx-score span{font-size:13px;color:var(--sx-mut)}
.sx-tab{width:100%;border-collapse:collapse;font-size:14px}.sx-tab th,.sx-tab td{padding:8px;border-bottom:1px solid var(--sx-line);text-align:right}.sx-tab th:first-child,.sx-tab td:first-child{text-align:left}
.sx-tab td.best{background:#fff6d6;font-weight:700}.sx-tab thead th{border-bottom:2px solid #0b2a45}
.sx-nat{border-collapse:separate;border-spacing:4px;font-size:13px;width:100%}.sx-nat th{text-align:left;padding:4px 8px;font-weight:600;white-space:nowrap}.sx-nat thead th{text-align:center}
.sx-nat td{text-align:center;border-radius:8px;padding:6px 8px;min-width:110px}.sx-nat td b{display:block;font-size:14px}.sx-nat td small{color:#4a4650;font-size:11px}.sx-nat td.sx-nc{color:#c9c3bd;background:#f6f4f1}
.sx-rleg{display:flex;gap:14px;justify-content:flex-end;font-size:12px;color:#1b1a1f;margin:0 6px 2px}.sx-rleg span{display:flex;align-items:center;gap:5px}.sx-rleg i{width:12px;height:12px;border-radius:3px;display:inline-block}.sx-rleg i.dash{border:2px dashed #0a5c8f;width:12px;height:12px;background:#fff;border-radius:2px}
.sx-rchart{border:1px solid var(--sx-line);border-radius:10px;padding:8px}
.sx-dur{width:100%;border-collapse:collapse;font-size:14px}.sx-dur th{text-align:left;font-size:13px;padding:6px;border-bottom:2px solid #0b2a45}.sx-dur th small{font-weight:400;color:var(--sx-mut)}
.sx-dur td small{display:block;color:var(--sx-mut);font-size:11px}.sx-dur td{padding:6px;border-bottom:1px solid var(--sx-line);vertical-align:middle}.sx-dur tr.sx-sep td{font:700 12px Inter,sans-serif;text-transform:uppercase;letter-spacing:.6px;color:#0b2a45;background:#f6f4f1}
.sx-dv{display:flex;align-items:center;gap:8px}.sx-dv b{min-width:42px;font-size:14px}.sx-dv.t span{font-size:12px;color:var(--sx-mut)}.sx-mini{flex:1;max-width:160px;height:10px;background:#f1efec;border-radius:5px;overflow:hidden}.sx-mini i{display:block;height:100%;border-radius:5px}
@media(max-width:600px){.sx-mini{display:none}.sx-dur{display:table!important;font-size:13px}.sx-dur td,.sx-dur th{padding:5px 3px;white-space:normal!important}.sx-dv{gap:4px}.sx-dv b{min-width:0}.sx-dv.t span{font-size:11px}}
.sx-fiche{border-top:1px dashed var(--sx-line);padding-top:10px;margin-top:10px}
.sx-dd{position:relative}.sx-ddBtn{width:100%;text-align:left;padding:11px 12px;border:1px solid var(--sx-line);border-radius:10px;background:#fff;color:var(--sx-ink);font:15px Inter,sans-serif;cursor:pointer;display:flex;justify-content:space-between;align-items:center}
.sx-ddPanel{position:absolute;z-index:20;left:0;right:0;top:calc(100% + 6px);background:#fff;border:1px solid var(--sx-line);border-radius:12px;box-shadow:0 12px 40px #0002;padding:8px;max-height:430px;overflow:auto}
.sx-grp{border-bottom:1px solid var(--sx-line);padding:6px 4px 8px}.sx-grp:last-child{border:0}
.sx-grpH{display:flex;align-items:center;gap:8px;font:700 13px Inter,sans-serif;text-transform:uppercase;letter-spacing:.8px;color:#0b2a45;padding:4px 0;margin:0}
.sx-opt{display:flex;align-items:flex-start;gap:8px;padding:5px 6px 5px 22px;border-radius:8px;cursor:pointer;font-size:14px;margin:0;color:var(--sx-ink)}.sx-opt:hover{background:#f3f1ee}
.sx-opt small{display:block;color:var(--sx-mut);font-size:12px}.sx-opt input,.sx-grpH input{width:auto;min-height:0;margin-top:3px}
.sx-okRow{position:sticky;bottom:-8px;background:#fff;padding:8px 4px 4px;border-top:1px solid var(--sx-line)}.sx-ok{width:100%;background:#0a5c8f;color:#fff;border:0;border-radius:10px;padding:10px;font:600 14px Inter,sans-serif;cursor:pointer}
.sx-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.sx-chip{border:1px solid var(--sx-line);border-left:4px solid var(--gc);border-radius:8px;padding:4px 8px;font-size:13px;background:#fff;color:var(--sx-ink)}
.sx-title{font-family:"Barlow Condensed",sans-serif;font-size:26px;margin:0 0 10px}
.sx-print-head{display:flex;gap:12px;align-items:center}.sx-print-head img{border-radius:50%}
@media print{.sx-nat td{min-width:0!important;padding:4px!important}.sx-nat{font-size:11px}.sx-card{border-color:#ddd;box-shadow:none;break-inside:auto}.sx-ddPanel{display:none}.sx-crit,.sx-strong>div,.sx-score,.selx svg,.sx-fiche,.sx-print-head{break-inside:avoid}.sx-grid2{grid-template-columns:1fr 1fr}.sx-card h2{break-after:avoid}}
`;
  if (!document.getElementById("selx-css")) { const st = document.createElement("style"); st.id = "selx-css"; st.textContent = css; document.head.appendChild(st) }

  return { level, LV_COL, LV_TXT, setData: d => { D = d || { fam: {}, ath: [] } }, getData: () => D, rythmeCard, CATS, CRIT, TEAM, TEAM2, COL, TEAMC, TEAM2C, one, team, pooled, menu, render, esc };
})();
