
{
/*ENGINE*/
const FAM_SHORT={avt:"Avant",arr:"Arrière",bal:"Balayages",ctr:"Contres",nw:"Ne-waza (sol)",aut:"Autres"};
const FAM={san:"Sanctions",nw:"Ne-waza",ctr:"Contres",avt:"Techniques avant",arr:"Techniques arrière",bal:"Balayages",aut:"Autres"};
const BASE_TECH=[["moul","Moulinette","san"],["refus","Refus de saisie","san"],["fa","Fausse attaque","san"],["post","Posture","san"],["jambe","Saisie de jambe","san"],["doigts","Saisie doigts","san"],["tete","Passage de tête","san"],["crois","Garde croisée","san"],["rupture","Rupture","san"],["chouchou","Chouchou","san"],["temps","Perte de temps","san"],["sortie","Sortie de tapis","san"],["ceint","Ceinture","san"],["sank","Kata sankaku","san"],["diving","Diving (hansokumake)","san"],["fauch","Fauchage jambe d'appui (hansokumake)","san"],["liane","Liane (hansokumake)","san"],["sautre","Autres / divers","san"],
["etr","Étranglement","nw"],["clef","Clé de bras (juji)","nw"],["immo","Immobilisation","nw"],
["seoi","Ippon (seoi nage)","avt"],["morote","Morote","avt"],["eri","Eri seoi","avt"],["tai","Tai otoshi","avt"],["eriot","Eri otoshi","avt"],["kata","Kata guruma","avt"],["uchi","Uchi mata","avt"],["ashig","Ashi guruma","avt"],["sasae","Sasae tsuri komi ashi","avt"],["ogoshi","O goshi","avt"],["ukig","Uki goshi","avt"],["harai","Harai goshi","avt"],["haraimk","Harai makikomi","avt"],["koshig","Koshi guruma","avt"],["kubi","Kubi nage","avt"],["sode","Sode","avt"],["tomoe","Tomoe nage","avt"],["yokot","Yoko tomoe nage","avt"],["sumiot","Sumi otoshi","avt"],["sumi","Sumi gaeshi","avt"],["utsuri","Utsuri goshi","avt"],["yokogk","Yoko gake","avt"],
["ouchi","O uchi","arr"],["kouchi","Ko uchi","arr"],["ipponko","Ippon – Ko uchi","arr"],["ipponou","Ippon – O uchi","arr"],["osoto","O soto","arr"],["kosotogk","Ko soto gake","arr"],["tani","Tani otoshi","arr"],["osotomk","O soto makikomi","arr"],
["ura","Ura nage","ctr"],["jj","Jette – jette","ctr"],["gaeshi","Gaeshi","ctr"],["taniC","Tani otoshi (contre)","ctr"],["cac","Contre en corps à corps","ctr"],["ctrdiv","Divers contres","ctr"],["sukashi","Sukashi","ctr"],["yokogc","Yoko guruma","ctr"],["tsub","Tsubame gaeshi","ctr"],["sutemi","Ko uchi dans sutemi","ctr"],["ousutemi","O uchi dans sutemi","ctr"],
["okuri","Okuri ashi barai","bal"],["deashi","De ashi barai","bal"],["kosotog","Ko soto gari","bal"],["haraitk","Harai tsuri komi ashi","bal"],["bal","Balayage (divers)","bal"],
["autre","Divers (technique non notée)","aut"],["bless","Blessure de l'adversaire (0 point)","aut"]];
let TECH=BASE_TECH.slice();const TK={};
function setTechs(custom){TECH=BASE_TECH.concat((custom||[]).filter(t=>t&&t.id&&t.l).map(t=>[t.id,t.l,FAM[t.f]?t.f:"aut",1]));for(const k in TK)delete TK[k];TECH.forEach(t=>TK[t[0]]={l:t[1],f:t[2],c:t[3]});TK.nw={l:"Ne-waza (immo · étranglement · clé)",f:"nw",g:1}}
// En statistiques, tout le ne-waza compte comme une seule « technique » générique ; les sanctions n'en sont jamais une.
const techKey=k=>TK[k]&&TK[k].f==="nw"?"nw":k;
setTechs([]);
const TYPES={I:"Ippon",W:"Waza-ari",Y:"Yuko",S:"Shido",H:"Hansoku direct"};
const PLACE_ORDER=["OR","AR","BR","4","5","7","9","R8","NC1","NC0",""];
const PLACES={OR:"Or",AR:"Argent",BR:"Bronze","4":"4e","5":"5e","7":"7e","9":"9e",R8:"1/8 de finale",NC1:"NC (1 victoire min.)",NC0:"NC (0 victoire)","":"—"};
const LAT={D:"Droitier",G:"Gaucher",A:"Ambidextre"};
const ZONES=[["PYF","Polynésie (PYF)",["PYF"]],["PAC","Pacifique",["VAN","FIJ","SAM","ASA","TGA","PNG","SOL","WLF","COK","KIR","NRU","PLW","FSM","MHL","TUV","GUM","NIU"]],["OCE","AUS · NZL · NCL",["AUS","NZL","NCL"]],["INT","FRA · CAN · USA · Europe · Asie",["FRA","CAN","USA","GBR","GER","ITA","ESP","POR","NED","BEL","SUI","AUT","POL","CZE","HUN","ROU","BUL","SRB","CRO","SLO","GRE","TUR","UKR","RUS","GEO","AZE","ARM","ISR","SWE","NOR","FIN","DEN","IRL","LUX","MON","JPN","KOR","CHN","HKG","TPE","MGL","KAZ","UZB","KGZ","TJK","IND","THA","VIE","PHI","INA","MAS","SGP","IRI","UAE","MDA","LTU","LAT","EST","BLR","SVK","BIH","MKD","MNE","ALB","CYP","MLT","ISL","AND","SMR","LIE","MEX"]],["AUT","Autres",[]]];
function zoneOf(c){c=(c||"").toUpperCase();for(const z of ZONES)if(z[2].includes(c))return z[0];return "AUT"}
const evKey=(e,D)=>e.tm==null?1e6:(e.gs?D+e.tm:D-e.tm);
function seqOf(ev,D){return ev.map((e,i)=>Object.assign({},e,{i})).sort((a,b)=>evKey(a,D)-evKey(b,D)||a.i-b.i)}
const blank=()=>({I:0,W:0,Y:0,S:0,H:0,B:0});
const decided=s=>s.I>0||s.W>=2||s.S>=3||s.H>0||s.B>0;
const isBless=e=>e.k==="bless";
function analyse(f){
  const D=(+f.dur||4)*60,seq=seqOf(f.ev||[],D),sc={M:blank(),P:blank()};
  let first=null,firstSh=null,firstEnds=false,everLead=false,everTrail=false,nScM=0,lead2sh=false,endT=null;
  // qui mène au score (shidos exclus) : waza-ari d'abord, puis yuko
  const lead=()=>{const a=sc.M,b=sc.P;return a.W!==b.W?(a.W>b.W?"M":"P"):a.Y!==b.Y?(a.Y>b.Y?"M":"P"):""};
  for(const e of seq){
    e.b=e.gs?4:e.tm==null?null:Math.min(3,Math.max(0,Math.floor((D-e.tm)/60)));
    const o=sc[e.s];
    if(isBless(e)){o.B++;e.pts=0;continue}                       // Ippon sur blessure : victoire, 0 point, pas une technique
    if(e.t==="S"){o.S++;e.ord=o.S;e.pts=o.S>=3?10:0;if(e.s==="P"&&o.S===2&&!decided(sc.M)&&lead()==="M")lead2sh=true;
      // shidos simultanés (même temps, chacun le sien) : personne n'a « le 1er shido »
      if(!firstSh&&!first)firstSh=e.tm!=null&&seq.some(x=>x!==e&&x.t==="S"&&x.s!==e.s&&x.tm===e.tm&&!!x.gs===!!e.gs)?"=":e.s}
    else{o[e.t]++;
      // 2e waza-ari = Ippon (waza-ari awasete ippon) : il complète le score à 10 points, comme un Ippon
      e.pts=e.t==="W"&&o.W===2?3:({I:10,W:7,Y:5,H:10}[e.t]||0);if(e.t==="W"&&o.W===2)e.awa=true;if(!first){first=e.s;firstEnds=decided(o)}if(e.s==="M")nScM++;
      if(!decided(sc.M)&&!decided(sc.P)){const l=lead();if(l==="M")everLead=true;else if(l==="P")everTrail=true}}
  }
  // état à l'entrée de la dernière minute
  const st={M:blank(),P:blank()};let ended=false;
  for(const e of seq){if(e.gs||e.tm==null||e.tm<=60)break;if(isBless(e)){ended=true;continue}st[e.s][e.t==="S"?"S":e.t]++;if(decided(st[e.s]))ended=true}
  let lm=null;
  if(!ended){const a=st.M,b=st.P;lm=a.W>b.W||(a.W===b.W&&a.Y>b.Y)?"lead":(b.W>a.W||(a.W===b.W&&b.Y>a.Y))?"trail":"tie"}
  const gs=seq.some(e=>e.gs);
  // durée effective : jusqu'au score décisif, sinon temps réglementaire + golden score
  {const sM=blank(),sP=blank();for(const e of seq){const o=e.s==="M"?sM:sP;if(isBless(e))o.B++;else o[e.t==="S"?"S":e.t]++;if(decided(sM)||decided(sP)){endT=e.tm==null?null:(e.gs?D+e.tm:D-e.tm);break}}
   if(endT==null)endT=D+Math.max(0,...seq.filter(e=>e.gs&&e.tm!=null).map(e=>e.tm))}
  return{seq,sc,first,firstSh,lm,gs,firstEnds,everLead,everTrail,again:first==="M"&&nScM>=2,lead2sh,endT};
}
function suggest(f){const a=analyse(f).sc,m=a.M,p=a.P;if(decided(m)&&!decided(p))return"V";if(decided(p)&&!decided(m))return"D";if(m.W!==p.W)return m.W>p.W?"V":"D";if(m.Y!==p.Y)return m.Y>p.Y?"V":"D";return""}
function stats(fights){
  const N=fights.length,V=fights.filter(f=>f.res==="V").length;
  const A=fights.map(f=>({f,a:analyse(f)}));
  const tri=(lbl,p,b)=>{const s=A.filter(x=>p(x.a,x.f));const v=s.filter(x=>x.f.res==="V").length;return{lbl,tot:s.length,v,d:s.length-v,base:b?A.filter(x=>b(x.a,x.f)).length:N}};
  const tact=[tri("Marque en 1er (hors shido)",a=>a.first==="M"),tri("Prend en 1er (hors shido)",a=>a.first==="P"),tri("Mène à l'entrée de la dernière minute",a=>a.lm==="lead"),tri("Mené à l'entrée de la dernière minute",a=>a.lm==="trail"),tri("Égalité à l'entrée de la dernière minute",a=>a.lm==="tie"),tri("Adversaire à 2 shidos ou +",a=>a.sc.M.S>=2),tri("A pris 2 shidos ou +",a=>a.sc.P.S>=2),tri("Obtient le 1er shido à 0-0",a=>a.firstSh==="M"),tri("Prend le 1er shido à 0-0",a=>a.firstSh==="P"),tri("Golden score",a=>a.gs),tri("A mené au score à un moment",a=>a.everLead),tri("A été mené au score à un moment",a=>a.everTrail),tri("Marque à nouveau après avoir ouvert le score",a=>a.again,a=>a.first==="M"&&!a.firstEnds),tri("Mène au score au moment de son 2e shido",a=>a.lead2sh),tri("2 shidos pris ou + dans un combat de plus de 3 min",a=>a.sc.P.S>=2&&a.endT>180),tri("Gagne par 3 shidos (hansoku-make aux shidos)",(a,f)=>f.res==="V"&&a.sc.M.S>=3)];
  const rh={M:[0,0,0,0,0],P:[0,0,0,0,0]},cnt={M:{},P:{}},fam={M:{},P:{}},tech={M:{},P:{}};
  for(const k in FAM){fam.M[k]=0;fam.P[k]=0}
  for(const {a} of A)for(const e of a.seq){
    if(isBless(e))continue;
    const b=e.b;
    const typ=e.t==="S"?(e.ord>=3?"SH3":"SH"+e.ord):e.t;
    if(b!=null){rh[e.s][b]+=e.pts;const c=cnt[e.s][typ]=cnt[e.s][typ]||[0,0,0,0,0];c[b]++}
    const fk=e.t==="S"||e.t==="H"?"san":(TK[e.k]?TK[e.k].f:"aut");fam[e.s][fk]+=e.pts;
    if(e.t!=="S"&&e.t!=="H"&&fk!=="san"){const tk=techKey(e.k);const t=tech[e.s][tk]=tech[e.s][tk]||{n:0,pts:0,I:0,W:0,Y:0};t.n++;t.pts+=e.pts;t[e.t]++}
  }
  const grp=(key)=>{const m={};for(const x of A){const k=key(x.f);m[k]=m[k]||{tot:0,v:0};m[k].tot++;if(x.f.res==="V")m[k].v++}return m};
  const ptsM=A.reduce((s,x)=>s+x.a.seq.filter(e=>e.s==="M").reduce((t,e)=>t+e.pts,0),0);
  const ptsP=A.reduce((s,x)=>s+x.a.seq.filter(e=>e.s==="P").reduce((t,e)=>t+e.pts,0),0);
  const shM=A.reduce((s,x)=>s+x.a.sc.M.S,0),shP=A.reduce((s,x)=>s+x.a.sc.P.S,0);
  return{N,V,D:N-V,tact,rh,cnt,fam,tech,lat:grp(f=>f.lat||"?"),zone:grp(f=>zoneOf(f.country)),ptsM,ptsP,shM,shP,div:Object.keys(tech.M).filter(k=>k!=="nw"&&k!=="autre").length};
}
/*END*/

const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(x,d=1)=>Number.isFinite(x)?x.toFixed(d).replace(".",","):"–";
const pct=(a,b)=>b?Math.round(a*100/b):null;
const fmtT=e=>e.tm==null?"–":(e.gs?"GS ":"")+Math.floor(e.tm/60)+":"+String(e.tm%60).padStart(2,"0");
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let S={comps:[],fights:[],athletes:[],events:[],techs:[],imports:[]},db=null,mode="wait",view="stats";
let F={ath:"",cat:"",comp:""};
try{const f=JSON.parse(localStorage.getItem("jstat-filters")||"{}");Object.assign(F,f)}catch(e){}
let draft,B={s:"M",t:"",k:"",fam:"avt",gs:false};
function newDraft(compId){draft={id:null,compId:compId||(draft&&draft.compId)||"",n:"",round:"",opp:"",country:"",lat:"D",res:"",ev:[],note:"",dur:null}}
newDraft("");

function toast(m){const t=$("toast");t.textContent=m;t.classList.remove("hide");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.add("hide"),2200)}
const comps=()=>S.comps.slice().sort((a,b)=>(a.ord||0)-(b.ord||0));
const athletes=()=>[...new Set([...(S.athletes||[]).map(a=>a.name),...S.comps.map(c=>c.athlete)].filter(Boolean))].sort((a,b)=>a.localeCompare(b));
const compOf=id=>S.comps.find(c=>c.id===id);
const evtOf=id=>(S.events||[]).find(e=>e.id===id);
const cEvt=c=>c.evtId&&evtOf(c.evtId)?c.evtId:c.id;            // compétition (commune à l'équipe)
const cName=c=>{const e=c.evtId&&evtOf(c.evtId);return e?e.name:c.name};
const cDate=c=>{const e=c.evtId&&evtOf(c.evtId);return e&&e.date||c.date||""};
const evtName=id=>{const e=evtOf(id);if(e)return e.name;const c=compOf(id);return c?c.name:""};
const events=()=>(S.events||[]).slice().sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||(b.ord||0)-(a.ord||0));
const compDur=id=>+((compOf(id)||{}).dur)||4;
const durOf=f=>+f.dur||compDur(f.compId);
function scoped(f2){const cs=comps().filter(c=>(!f2.ath||c.athlete===f2.ath)&&(!f2.grp||f2.grp.includes(c.athlete))&&(!f2.cat||c.cat===f2.cat)&&(!f2.comp||cEvt(c)===f2.comp));const ids=new Set(cs.map(c=>c.id));return{cs,fights:S.fights.filter(f=>ids.has(f.compId)).map(f=>Object.assign({},f,{dur:durOf(f)})).sort((a,b)=>(a.ord||0)-(b.ord||0))}}
const DURS={3:"3 min",4:"4 min"};

// menu « Toute l'équipe / groupes / athlètes » de l'espace entraîneur
let GRP_OPTS={};
function grpMenu(ath){
  GRP_OPTS={};const A=ath.map(n=>S.athletes.find(a=>a.name===n)||{name:n});const opt=(key,label,names)=>{GRP_OPTS[key]={label,names};return`<option value="${esc(key)}" ${F.grpKey===key?"selected":""}>${esc(label)} (${names.length})</option>`};
  const wk=w=>{const m=String(w||"").replace(/\s/g,"").match(/^([+-])(\d+)/);if(!m)return[3,9999,""];const v=m[1]+m[2],num=+m[2]+(m[1]==="+"?1000:0);
    const Fm=["-40","-44","-48","-52","-57","-63","-70","-78","+70","+78"],Mm=["-46","-50","-55","-60","-66","-73","-81","-90","-100","+90","+100"];return[Fm.includes(v)&&!Mm.includes(v)?1:2,num,v]};
  const W=new Map();for(const a of A){const k=wk(a.weight),key=k[0]*100000+k[1],lab=k[0]===3?"Sans catégorie de poids":`${k[0]===1?"Féminines":"Masculins"} · ${k[2]} kg`;if(!W.has(key))W.set(key,{lab,L:[]});W.get(key).L.push(a.name)}
  const Wl=[...W.entries()].sort((x,y)=>x[0]-y[0]);
  const grps=(S.groups||[]).filter(g=>g.members.some(m=>ath.includes(m)));
  const clubs=[...new Set(A.map(a=>a.club).filter(Boolean))].sort((x,y)=>x.localeCompare(y,"fr"));
  const none=!F.ath&&!F.grpKey?"selected":"";
  return`<optgroup label="Groupes"><option value="" ${none}>Toute l'équipe</option>${grps.map(g=>opt("g:grp:"+g.id,g.name,g.members.filter(m=>ath.includes(m)))).join("")}</optgroup>
   ${clubs.length?`<optgroup label="Groupes · Clubs">${clubs.map(c=>opt("g:club:"+c,"Club "+c,A.filter(a=>a.club===c).map(a=>a.name))).join("")}</optgroup>`:""}
   <optgroup label="Groupes · Catégories de poids">${Wl.map(([k,g])=>opt("g:w:"+k,g.lab,g.L)).join("")}</optgroup>
   <optgroup label="Athlètes">${Wl.flatMap(([,g])=>g.L.slice().sort((x,y)=>x.localeCompare(y,"fr"))).map(n=>`<option value="${esc(n)}" ${n===F.ath?"selected":""}>${esc(n)}</option>`).join("")}</optgroup>`;
}
function renderFilters(){
  const ath=athletes();if(!S.comps.length&&mode==="wait")return;if(F.ath&&!ath.includes(F.ath))F.ath="";
  if(!F.ath&&ath.length===1)F.ath=ath[0];
  if(GH_MODE==="admin"&&ath.length>1){$("fAth").innerHTML=grpMenu(ath);if(F.grpKey){const g=GRP_OPTS[F.grpKey];if(g){F.grp=g.names;F.grpLbl=g.label}else{delete F.grp;delete F.grpLbl;delete F.grpKey}}}
  else $("fAth").innerHTML=(ath.length>1||!ath.length?`<option value="">${ath.length?"Toute l'équipe":"Aucun athlète"}</option>`:"")+ath.map(a=>`<option ${a===F.ath?"selected":""}>${esc(a)}</option>`).join("");
  const cats=[...new Set(S.comps.filter(c=>(!F.ath||c.athlete===F.ath)&&(!F.grp||F.grp.includes(c.athlete))).map(c=>c.cat))];
  if(F.cat&&!cats.includes(F.cat))F.cat="";
  $("fCat").innerHTML=`<option value="">Toutes catégories</option>`+cats.map(c=>`<option ${c===F.cat?"selected":""}>${esc(c)}</option>`).join("");
  const cs=comps().filter(c=>(!F.ath||c.athlete===F.ath)&&(!F.grp||F.grp.includes(c.athlete))&&(!F.cat||c.cat===F.cat));
  const ev=[];const seen=new Set();for(const c of cs){const k=cEvt(c);if(!seen.has(k)){seen.add(k);ev.push([k,cName(c)])}}
  if(F.comp&&!seen.has(F.comp))F.comp="";
  $("fComp").innerHTML=`<option value="">Toutes compétitions</option>`+ev.map(([k,n])=>`<option value="${esc(k)}" ${k===F.comp?"selected":""}>${esc(n)}</option>`).join("");
  $("athList").innerHTML=ath.map(a=>`<option value="${esc(a)}">`).join("");
}
function renderKpis(){
  if(ATHV()&&S.athletes&&S.athletes.length){athleteKpis();return}
  const {cs,fights}=scoped(F),st=stats(fights);
  const med=cs.filter(c=>["OR","AR","BR"].includes(c.place)).length;
  const k=[[st.N,"combats"],[st.N?pct(st.V,st.N)+" %":"–","de victoires"],[fmt(st.N?st.ptsM/st.N:NaN),"pts marqués / combat"],[fmt(st.N?st.ptsP/st.N:NaN),"pts pris / combat"],[st.div,"techniques debout différentes"],[med+" / "+cs.length,"médailles / compét."]];
  $("kpis").innerHTML=k.map(x=>`<div class="kpi"><b>${esc(x[0])}</b><span>${x[1]}</span></div>`).join("");
}
const bar=(v,max,red,lbl,t)=>`<div class="pbar ${red?"r":""}"><span class="trk"><i style="width:${max?Math.max(2,Math.min(100,v/max*100)):0}%"></i>${t!=null&&max?`<s style="left:${Math.min(100,t/max*100)}%" title="Moyenne équipe"></s>`:""}</span><em>${lbl}</em></div>`;
const PC=(a,b)=>b?a/b*100:null;
const fp=x=>x==null?"–":Math.round(x)+" %";
// ---------- comparaison équipe ----------
let REF=null;
let cmpMode="auto";try{cmpMode=localStorage.getItem("jstat-cmp")||"auto"}catch(e){}
function indicators(fights){
  const st=stats(fights),N=st.N,d=x=>N?x/N:null,n4=fights.filter(f=>+f.dur!==3).length;
  const fam={};for(const k in FAM)fam[k]={m:d(st.fam.M[k]),p:d(st.fam.P[k])};
  const tm=side=>{const o={};for(const [k,t] of Object.entries(st.tech[side]))o[k]=d(t.pts);return o};
  const g=m=>{const o={};for(const [k,x] of Object.entries(m))o[k]=PC(x.v,x.tot);return o};
  return{N,win:PC(st.V,N),ptsM:d(st.ptsM),ptsP:d(st.ptsP),shM:d(st.shM),shP:d(st.shP),div:st.div,fam,tech:tm("M"),techP:tm("P"),
    tact:st.tact.map(r=>({freq:r.base?PC(r.tot,r.base):null,win:PC(r.v,r.tot)})),
    rhythm:[0,1,2,3,4].map(i=>{const den=i===3?n4:N;return{m:den?st.rh.M[i]/den:null,p:den?st.rh.P[i]/den:null}}),lat:g(st.lat),zone:g(st.zone)};
}
function meanOf(list){
  const first=list.find(x=>x!=null);if(first==null)return null;
  if(typeof first==="number"){const v=list.filter(x=>typeof x==="number"&&Number.isFinite(x));return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
  if(Array.isArray(first))return first.map((_,i)=>meanOf(list.map(x=>x&&x[i])));
  if(typeof first==="object"){const ks=new Set();list.forEach(x=>x&&Object.keys(x).forEach(k=>ks.add(k)));const o={};ks.forEach(k=>o[k]=meanOf(list.map(x=>x&&x[k])));return o}
  return null;
}
function teamIndicators(){
  if(typeof TEAM_PRE!=="undefined"&&TEAM_PRE){const m=TEAM_PRE[F.cat||""];return m?Object.assign({},m):null}
  const aths=athletes();if(aths.length<2)return null;
  const list=aths.map(a=>indicators(scoped({ath:a,cat:F.cat,comp:""}).fights)).filter(x=>x.N);
  if(list.length<2)return null;
  for(const side of ["tech","techP"]){const ks=new Set();list.forEach(x=>Object.keys(x[side]).forEach(k=>ks.add(k)));list.forEach(x=>ks.forEach(k=>{if(x[side][k]==null)x[side][k]=0}))}
  const m=meanOf(list);m.label=`Moyenne équipe (${list.length} athlètes)`;m.short="Équipe";return m;
}
const REF_KEYS=[["combats","Combats par athlète"],["win","% victoires"],["ptsM","Pts marqués / combat"],["ptsP","Pts pris / combat"],["avt","Techniques avant (pts / c.)"],["arr","Techniques arrière (pts / c.)"],["bal","Balayages (pts / c.)"],["ctr","Contres (pts / c.)"],["nwM","Attaque au sol (pts / c.)"],["nwP","Défense au sol (pts pris / c.)"],["shM","Shidos obtenus / combat"],["shP","Shidos pris / combat"],["div","Diversité technique (debout)"]];
function refIndicators(){
  if(!REF||!REF.vals)return null;const v=REF.vals,n=k=>typeof v[k]==="number"?v[k]:null;
  return{label:REF.label||"Référence équipe",short:"Réf.",N:n("combats"),win:n("win"),ptsM:n("ptsM"),ptsP:n("ptsP"),shM:n("shM"),shP:n("shP"),div:n("div"),
    fam:{avt:{m:n("avt")},arr:{m:n("arr")},bal:{m:n("bal")},ctr:{m:n("ctr")},nw:{m:n("nwM"),p:n("nwP")}},tech:REF.tech||{},techP:{}};
}
function cmpChoices(){const o=[];const t=teamIndicators();if(t)o.push(["team",t]);const r=refIndicators();if(r)o.push(["ref",r]);return o}
function cmpSource(){if(cmpMode==="none")return null;const c=cmpChoices();const hit=c.find(x=>x[0]===cmpMode)||c[0];return hit?hit[1]:null}
const CMP_KEYS=[["Combats",x=>x.N,0,"n"],["% victoires",x=>x.win,1,"%"],["Pts marqués / combat",x=>x.ptsM,1],["Pts pris / combat",x=>x.ptsP,-1],["Techniques avant (pts / c.)",x=>x.fam?.avt?.m,1],["Techniques arrière (pts / c.)",x=>x.fam?.arr?.m,1],["Balayages (pts / c.)",x=>x.fam?.bal?.m,1],["Contres (pts / c.)",x=>x.fam?.ctr?.m,1],["Attaque au sol (pts / c.)",x=>x.fam?.nw?.m,1],["Défense au sol (pts pris / c.)",x=>x.fam?.nw?.p,-1],["Shidos obtenus / combat",x=>x.shM,1],["Shidos pris / combat",x=>x.shP,-1],["Diversité technique (debout)",x=>x.div,1,"n"]];
const fv=(v,kind)=>v==null||!Number.isFinite(v)?"–":kind==="%"?fp(v):kind==="n"?fmt(v,Number.isInteger(v)?0:1):fmt(v,2);
function cmpRows(me,eq){return CMP_KEYS.map(([lbl,f,dir,kind])=>{const a=me?f(me):null,b=eq?f(eq):null;let d=null,tone="";
  if(a!=null&&b!=null){d=a-b;const tol=kind==="%"?5:Math.abs(b)*0.1+0.01;if(dir)tone=d*dir>tol?"g":d*dir<-tol?"b":""}
  return{lbl,me:a,eq:b,d,tone,kind,txtMe:fv(a,kind),txtEq:fv(b,kind),txtD:d==null?"":(d>0?"+":d<0?"−":"")+(kind==="%"?Math.round(Math.abs(d))+" pts":fv(Math.abs(d),kind))}})}
const RADAR_FAM=[["arr","Arrière"],["ctr","Contres"],["avt","Avant"],["bal","Balayages"]]; // tachi waza seulement : arrière en haut, contres à droite, avant en bas, balayages à gauche
function report(){
  const {cs,fights}=scoped(F),st=stats(fights),N=st.N,gv=PC(st.V,N);
  const n4=fights.filter(f=>+f.dur!==3).length||1;
  const tact=st.tact.map(r=>({lbl:r.lbl,tot:r.tot,base:r.base,freq:PC(r.tot,r.base),v:r.v,win:PC(r.v,r.tot)}));
  const ML=["Min 1","Min 2","Min 3","Min 4","Golden score"];
  const rhythm=ML.map((l,i)=>({lbl:l,m:st.rh.M[i]/(i===3?n4:N||1),p:st.rh.P[i]/(i===3?n4:N||1),ms:PC(st.rh.M[i],st.ptsM),ps:PC(st.rh.P[i],st.ptsP)}));
  const fam=Object.keys(FAM).map(k=>({k,lbl:FAM[k],m:N?st.fam.M[k]/N:0,p:N?st.fam.P[k]/N:0}));
  const tech=side=>{const arr=Object.entries(st.tech[side]),tot=arr.reduce((s,[,t])=>s+t.n,0);return arr.map(([k,t])=>({k,lbl:TK[k]?TK[k].l:k,I:t.I,W:t.W,Y:t.Y,n:t.n,share:PC(t.n,tot),pts:t.pts,ppc:N?t.pts/N:0})).sort((a,b)=>b.pts-a.pts||b.n-a.n)};
  const zl={};ZONES.forEach(z=>zl[z[0]]=z[1]);
  const prof=(m,labels)=>Object.entries(m).sort((a,b)=>b[1].tot-a[1].tot).map(([k,x])=>({k,lbl:labels[k]||k,tot:x.tot,freq:PC(x.tot,N),v:x.v,win:PC(x.v,x.tot)}));
  const compRows=cs.map(c=>{const fs=fights.filter(f=>f.compId===c.id),v=fs.filter(f=>f.res==="V").length;const e=evtOf(c.evtId)||{};return{name:cName(c),date:cDate(c),lieu:e.lieu||"",cat:c.cat,ath:c.athlete,dur:compDur(c.id),place:PLACES[c.place]||"—",n:fs.length,v,win:PC(v,fs.length)}});
  const med=cs.filter(c=>["OR","AR","BR"].includes(c.place)).length;
  const kpis=[["Combats",String(N)],["Victoires",fp(gv)],["Pts marqués / combat",fmt(N?st.ptsM/N:NaN)],["Pts pris / combat",fmt(N?st.ptsP/N:NaN)],["Techniques debout différentes",String(st.div)],["Médailles",med+" / "+cs.length]];
  const me=indicators(fights),cmp=cmpSource(),cmpT=cmpRows(me,cmp);
  // à retenir
  const ins=[];
  if(N){
    const t=k=>tact[k];
    if(t(0).tot)ins.push({big:fp(t(0).win),txt:`de victoires quand il marque en premier. Ça arrive dans ${fp(t(0).freq)} des combats (${t(0).tot}/${N}).`,tone:t(0).win>=gv?"g":"b"});
    if(t(1).tot)ins.push({big:fp(t(1).win),txt:`de victoires quand l'adversaire marque en premier. Ça arrive dans ${fp(t(1).freq)} des combats (${t(1).tot}/${N}).`,tone:t(1).win>=gv?"g":"b"});
    if(t(6).tot)ins.push({big:fp(t(6).freq),txt:`des combats avec 2 shidos pris ou plus, pour ${fp(t(6).win)} de victoires.`,tone:t(6).win>=gv?"g":"b"});
    const tm=tech("M")[0];if(tm)ins.push({big:fp(tm.share),txt:`des scores marqués viennent de ${tm.lbl} (${tm.n} sur ${tech("M").reduce((s,x)=>s+x.n,0)}).`,tone:"g"});
    const fbest=fam.filter(x=>x.k!=="san").sort((a,b)=>b.m-a.m)[0];if(fbest&&fbest.m)ins.push({big:fmt(fbest.m),txt:`pts par combat marqués en ${fbest.lbl.toLowerCase()} : sa première arme.`,tone:"g"});
    const fworst=fam.filter(x=>x.k!=="san").sort((a,b)=>b.p-a.p)[0];if(fworst&&fworst.p)ins.push({big:fmt(fworst.p),txt:`pts par combat encaissés en ${fworst.lbl.toLowerCase()} : la principale faille.`,tone:"b"});
    if(t(9).tot)ins.push({big:fp(t(9).win),txt:`de victoires au golden score (${t(9).tot} combats, ${fp(t(9).freq)} des combats).`,tone:t(9).win>=gv?"g":"b"});
  }
  const scope=[F.ath||(F.grp?F.grpLbl:"")||"Toute l'équipe",F.cat||"Toutes catégories",F.comp?evtName(F.comp):"Toutes compétitions"].join(" · ");
  return{cs,fights,st,N,gv,tact,rhythm,fam,techM:tech("M"),techP:tech("P"),lat:prof(st.lat,LAT),zone:prof(st.zone,zl),comps:compRows,kpis,me,cmp,cmpT,ins,scope};
}
let radarMode="sys";
const RADAR_SYS=[["tw","Tachi waza",["avt","arr","bal","ctr"]],["nw","Ne-waza",["nw"]],["san","Sanctions",["san"]]];
const FAM_ANG={arr:0,ctr:90,avt:180,bal:270};
// range les techniques autour du radar : arrière en haut, contres à droite, avant en bas, balayages à gauche
function techOrder(ax){const n=ax.length;if(n<3)return ax;const by={};ax.forEach(a=>{const f=FAM_ANG[a.f]!=null?a.f:"ctr";(by[f]=by[f]||[]).push(a)});
  const tg=[];for(const f of ["arr","ctr","avt","bal"]){const L=by[f]||[];L.forEach((a,i)=>tg.push({a,t:FAM_ANG[f]+(i-(L.length-1)/2)*(360/n)}))}
  tg.sort((x,y)=>((x.t%360)+360)%360-((y.t%360)+360)%360);let best=0,bs=1e9;
  for(let r=0;r<n;r++){let sc=0;tg.forEach((x,i)=>{const pos=((i+r)%n)*360/n;let d=Math.abs(((x.t-pos)%360+540)%360-180);sc+=d*d});if(sc<bs){bs=sc;best=r}}
  const out=new Array(n);tg.forEach((x,i)=>out[(i+best)%n]=x.a);return out}
function radarData(R){
  if(radarMode==="sys")return{axes:RADAR_SYS.map(([k,l,ks])=>{const fs=R.fam.filter(x=>ks.includes(x.k));return{lbl:l,m:fs.reduce((a,x)=>a+x.m,0),p:fs.reduce((a,x)=>a+x.p,0)}}),unit:"pts / combat"};
  if(radarMode==="fam")return{axes:RADAR_FAM.map(([k,l])=>{const f=R.fam.find(x=>x.k===k);return{lbl:l,m:f.m,p:f.p}}),unit:"pts / combat"};
  const all={};for(const s of ["M","P"])for(const t of (s==="M"?R.techM:R.techP)){if(t.k==="nw"||(TK[t.k]&&(TK[t.k].f==="nw"||TK[t.k].f==="san")))continue;all[t.k]=all[t.k]||{lbl:t.lbl,f:TK[t.k]?TK[t.k].f:"",m:0,p:0};all[t.k][s==="M"?"m":"p"]=t.n}
  return{axes:techOrder(Object.values(all).sort((a,b)=>(b.m+b.p)-(a.m+a.p)).slice(0,8)),unit:"nombre de scores"};
}
let radarA="sys",radarD="sys",techListG=()=>"";
// axes d'un radar offensif (side "m") ou défensif (side "p") : {lbl, v (athlète), eq (équipe)}
function sysAxes(R,C,side,mode){
  const cf=(k)=>C&&C.fam&&C.fam[k]&&C.fam[k][side]!=null?C.fam[k][side]:null,sum=a=>a.some(x=>x==null)?null:a.reduce((x,y)=>x+y,0);
  if(mode==="sys")return RADAR_SYS.map(([,l,ks])=>({lbl:l,v:R.fam.filter(x=>ks.includes(x.k)).reduce((a,x)=>a+x[side],0),eq:C?sum(ks.map(cf)):null}));
  if(mode==="fam")return RADAR_FAM.map(([k,l])=>({lbl:l,v:R.fam.find(x=>x.k===k)[side],eq:cf(k)}));
  const L=(side==="m"?R.techM:R.techP).filter(t=>t.k!=="nw"&&TK[t.k]&&!["nw","san","aut"].includes(TK[t.k].f)),tq=C?(side==="m"?C.tech:C.techP)||{}:{};
  return techOrder(L.slice().sort((a,b)=>b.ppc-a.ppc).slice(0,8).map(t=>({lbl:t.lbl,f:TK[t.k].f,v:t.ppc,eq:tq[t.k]!=null?tq[t.k]:(C?0:null)})));
}
function radarOne(axes,col){
  if(axes.length<3)return'<p class="note">Il faut au moins 3 techniques pour tracer le radar.</p>';
  const cx=200,cy=175,Rr=105,n=axes.length,hasEq=axes.every(a=>a.eq!=null),max=Math.max(...axes.map(a=>Math.max(a.v||0,hasEq?a.eq:0)),0.01);
  const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(a)*Rr*v,cy+Math.sin(a)*Rr*v]};
  let g="";for(const r of [.25,.5,.75,1])g+=`<polygon points="${axes.map((a,i)=>pt(i,r).join(",")).join(" ")}" fill="none" stroke="var(--line)"/>`;
  axes.forEach((a,i)=>{const [x,y]=pt(i,1);g+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
    const [lx,ly]=pt(i,1.2),anc=Math.abs(lx-cx)<8?"middle":lx>cx?"start":"end",up=ly<cy-20?-14:0;
    g+=`<text x="${lx.toFixed(1)}" y="${(ly+up).toFixed(1)}" text-anchor="${anc}" font-size="15" font-weight="600" fill="var(--ink)">${esc(a.lbl.length>18?a.lbl.slice(0,17)+"…":a.lbl)}</text><text x="${lx.toFixed(1)}" y="${(ly+up+17).toFixed(1)}" text-anchor="${anc}" font-size="14" fill="var(--mut)"><tspan font-weight="700" fill="${col}">${fmt(a.v||0,2)}</tspan>${hasEq?` · éq. ${fmt(a.eq,2)}`:""}</text>`});
  const poly=f=>axes.map((a,i)=>pt(i,f(a)/max).map(x=>x.toFixed(1)).join(",")).join(" ");
  return`<svg viewBox="-100 -12 600 375" class="radar" role="img" aria-label="Radar">${g}
  ${hasEq?`<polygon points="${poly(a=>a.eq)}" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="5 4"/>`:""}
  <polygon points="${poly(a=>a.v||0)}" fill="${col}" fill-opacity=".2" stroke="${col}" stroke-width="2.5"/>
  ${axes.map((a,i)=>{const [x,y]=pt(i,(a.v||0)/max);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${col}"/>`}).join("")}</svg>`;
}
function sysCard(R,C,side){
  const mode=side==="m"?radarA:radarD,att=side==="m",col=att?"var(--blue)":"var(--red)";
  const subs={sys:att?"Points marqués par combat en tachi waza, en ne-waza et sur sanctions adverses.":"Points encaissés par combat en tachi waza, en ne-waza et sur ses propres sanctions. Plus petit = mieux.",
    fam:(att?"Points marqués":"Points encaissés")+" par combat, par famille de tachi waza : arrière en haut, contres à droite, avant en bas, balayages à gauche."+(att?"":" Plus petit = mieux."),
    tech:(att?"Les 8 techniques debout qui marquent le plus":"Les 8 techniques debout sur lesquelles l'athlète encaisse le plus")+", en points par combat, rangées comme les familles."};
  const ax=sysAxes(R,C,side,mode);
  return`<div class="card"><h2>${att?"Système d'attaque":"Système de défense"}</h2><p class="sub">${subs[mode]}</p>
   <div class="chips" style="margin-bottom:6px">${[["sys","Système d'attaque"],["fam","Familles tachi waza"],["tech","Techniques tachi waza"]].map(([k,l])=>`<button class="chip ${mode===k?"on":""}" data-${att?"ra":"rd"}="${k}">${att&&k==="sys"?l:!att&&k==="sys"?"Système de défense":l}</button>`).join("")}</div>
   <div class="legend"><span class="${att?"":"r"}">${att?"Points marqués":"Points encaissés"}</span>${ax.every(a=>a.eq!=null)?`<span class="t">${esc(C.short)}</span>`:""}</div>${radarOne(ax,col)}
   <details style="margin-top:8px"><summary class="note">${att?"Toutes les techniques qui marquent":"Toutes les techniques subies"} (tableau)</summary><p class="note">% scores : part de chaque technique dans les scores ${att?"marqués":"encaissés"} ; le ne-waza forme une seule ligne, les sanctions sont exclues.</p>${techListG(att?R.techM:R.techP,att?"M":"P")}</details></div>`;
}
function radarSVG(axes,team){
  if(axes.length<3)return'<p class="note">Il faut au moins 3 techniques pour tracer le radar.</p>';
  const cx=200,cy=170,Rr=112,n=axes.length,max=Math.max(...axes.map(a=>Math.max(a.m,a.p)),...(team||[]).filter(v=>v!=null),0.01);
  const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(a)*Rr*v,cy+Math.sin(a)*Rr*v]};
  const poly=key=>axes.map((a,i)=>pt(i,a[key]/max).map(x=>x.toFixed(1)).join(",")).join(" ");
  let g="";for(const r of [.25,.5,.75,1])g+=`<polygon points="${axes.map((a,i)=>pt(i,r).join(",")).join(" ")}" fill="none" stroke="var(--line)"/>`;
  axes.forEach((a,i)=>{const [x,y]=pt(i,1);g+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
    const [lx,ly]=pt(i,1.17),anc=Math.abs(lx-cx)<8?"middle":lx>cx?"start":"end";
    g+=`<text x="${lx.toFixed(1)}" y="${(ly+4).toFixed(1)}" text-anchor="${anc}" font-size="14" fill="var(--ink)">${esc(a.lbl.length>16?a.lbl.slice(0,15)+"…":a.lbl)}</text>`});
  return`<svg viewBox="-75 0 550 340" class="radar" role="img" aria-label="Radar des techniques">${g}
  <polygon points="${poly("p")}" fill="var(--red)" fill-opacity=".18" stroke="var(--red)" stroke-width="2"/>
  ${team&&team.every(v=>v!=null)?`<polygon points="${team.map((v,i)=>pt(i,v/max).map(x=>x.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/>`:""}
  <polygon points="${poly("m")}" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="2.5"/>
  ${axes.map((a,i)=>{const [x,y]=pt(i,a.m/max);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="var(--blue)"/>`}).join("")}
  <text x="${cx+4}" y="${cy-Rr-4}" font-size="10" fill="var(--mut)">${fmt(max,max<10?1:0)}</text></svg>`;
}
// ---------- Analyse tactique en compétences (anneaux) ----------
// [titre, [[index tact, "f"=fréquence | "w"=% victoires, libellé, sens (1 = plus haut mieux, -1 = plus bas mieux)], …]]
const TACT_COMP=[
  ["Compétences liées à l'ouverture du score",[[0,"f","Marquer en premier",1],[0,"w","Gagner après avoir marqué en premier",1],[1,"f","L'adversaire marque en premier",-1,"plus bas = mieux"],[1,"w","Renverser après le 1er score adverse",1]]],
  ["Compétences liées à la gestion du score",[[0,"w","Conserver le score",1,"quand je marque en premier"],[13,"w","Conserver l'avantage avec 2 shidos",1,"je mène quand je prends mon 2e shido"],[2,"w","Conserver l'avantage dans la dernière minute",1,"je mène à 1 min de la fin"],[12,"f","Creuser l'écart",1,"marque à nouveau après avoir ouvert le score"],[10,"w","Gagner après avoir mené",1,"a mené au score à un moment"],[11,"w","Gagner après avoir été mené",1,"a été mené au score à un moment"]]],
  ["Compétences liées à la gestion de la fin de combat",[[2,"w","Conserver l'avantage",1,"je mène à 1 min de la fin"],[3,"w","Revenir au score et s'imposer",1,"je suis mené à 1 min de la fin"],[4,"w","Faire la différence",1,"égalité à 1 min de la fin"],[14,"w","Gagner avec 2 shidos pris",1,"combats de plus de 3 min"],[9,"w","Gagner au golden score",1]]],
  ["Compétences liées à la gestion des shidos",[[7,"f","Obtenir le 1er shido",1,"à 0-0"],[7,"w","Gagner après le 1er shido obtenu",1],[8,"w","Gagner après le 1er shido pris",1],[5,"w","Exploiter 2 shidos adverses",1],[6,"w","Gagner avec 2 shidos pris",1],[15,"f","Gagner par 3 shidos",1,"% des combats gagnés aux shidos"]]]
];
const TACT_GAP=10,TACT_MIN=5; // seuil d'écart (points) et nombre minimum de combats pour juger
function tactLevel(v,eq,dir,n){if(v==null)return"na";if(n<TACT_MIN)return"few";if(eq==null)return"na";const g=Math.round(v-eq)*dir;return g>=TACT_GAP?"g":g<=-TACT_GAP?"b":"m"}
const TACT_COL={g:"#1f8a4c",m:"#e8890c",b:"#ce1126",few:"#b9b3bd",na:"var(--blue)"};
function tactRing(v,eq,lv){
  // anneau extérieur coloré = athlète ; anneau intérieur fin et gris = équipe
  const R1=33,R2=22,c1=2*Math.PI*R1,c2=2*Math.PI*R2,cl=x=>Math.max(0,Math.min(100,x)),col=TACT_COL[lv];
  const arc=(r,c,x,stroke,w)=>x?`<circle cx="40" cy="40" r="${r}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(cl(x)/100*c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 40 40)"/>`:"";
  return`<svg viewBox="0 0 80 80" class="tring"><circle cx="40" cy="40" r="${R1}" fill="none" stroke="${lv==="few"?"#d9d4dc":"var(--line)"}" stroke-width="8"${lv==="few"?' stroke-dasharray="5 4"':""}/>${lv==="few"?"":arc(R1,c1,v,col,8)}${eq!=null?`<circle cx="40" cy="40" r="${R2}" fill="none" stroke="var(--line)" stroke-width="4"/>${arc(R2,c2,eq,"#9a949f",4)}`:""}<text x="40" y="44.5" text-anchor="middle" font-size="13" font-weight="700" fill="${lv==="b"&&!v?"#ce1126":lv==="few"?"var(--mut)":"var(--ink)"}">${v==null?"–":Math.round(v)+"%"}</text></svg>`;
}
function tactVisual(R,C){
  const N=R.N,CT=C&&C.tact;
  const legend=`<div class="tleg"><span><i style="border-color:${TACT_COL.g}"></i>Point fort <small>(${TACT_GAP} pts ou plus au-dessus de l'équipe)</small></span><span><i style="border-color:${TACT_COL.m}"></i>Standard <small>(moins de ${TACT_GAP} pts d'écart avec l'équipe)</small></span><span><i style="border-color:${TACT_COL.b}"></i>Point d'amélioration <small>(${TACT_GAP} pts ou plus en dessous de l'équipe)</small></span><span><i class="few"></i>Moins de ${TACT_MIN} combats : pas assez pour juger</span>${CT?`<span><i class="eq"></i>Anneau intérieur : ${esc(C.label)}</span>`:""}</div>`;
  return legend+`<div class="tcomp">${TACT_COMP.map(([t,items])=>`<section class="tblock"><h3>${t}</h3><div class="tgrid">${items.map(([i,k,lbl,dir,hint])=>{
    const r=R.tact[i];if(!r)return"";const e=CT?CT[i]:null,n=k==="f"?(r.base??N):r.tot,v=k==="f"?(n?r.freq:null):(r.tot?r.win:null),ev=e?(k==="f"?e.freq:e.win):null;
    const base=k==="f"?`${r.tot} / ${n} combats`:(r.tot?`${r.v} V / ${r.tot} combat${r.tot>1?"s":""}`:"jamais rencontré");
    const lv=tactLevel(v,ev,dir,n),d=v!=null&&ev!=null?v-ev:null,g=lv==="g"?"g":lv==="b"?"b":lv==="m"?"m":"";
    return`<div class="titem lv-${lv}">${tactRing(v,ev,lv)}<b>${lbl}</b>${hint?`<small class="thint">${hint}</small>`:""}<span class="note">${base}</span>${ev!=null?`<span class="teq"><span class="tdot"></span>${esc(C.short)} ${fp(ev)}${d!=null&&lv!=="few"?` · <i class="${g}">${d>0?"+":""}${Math.round(d)} pts</i>`:""}</span>`:""}</div>`}).join("")}</div></section>`).join("")}</div>`;
}
const pill=(w,gv)=>w==null?'<span class="pill">–</span>':`<span class="pill ${w>=gv+10?"g":w<=gv-10?"b":""}">${fp(w)}</span>`;
const freqCell=(f,t,N,eq)=>bar(f||0,100,false,`${fp(f)} <span class="note">${t}/${N}</span>`,eq).replace('class="pbar ','class="pbar f ');
const eqTxt=v=>v==null?"":`<div class="eq">éq. ${fp(v)}</div>`;
const BIL_WRAP=()=>`<div id="bilWrap" class="card" hidden style="margin-bottom:16px"><div class="noprint compH"><div><h2>Bilan statistique</h2><p class="sub">${ATHV()?"Toutes tes compétences":"Toutes les compétences de l'athlète choisi"}, comparées à la moyenne de l'équipe, avec le code couleur. Le bilan suit les filtres de la page (${ATHV()?"":"athlète, "}compétition, catégorie).</p></div><span style="display:flex;gap:8px"><button class="primary" id="bilPdf">Télécharger en PDF</button><button id="bilClose">Fermer</button></span></div><div id="bilOut"></div></div>`;
let bilShown=false;
function renderStats(){
  const R=report(),N=R.N;
  if(!N){$("v-stats").innerHTML=`<div class="card empty">${mode==="wait"?"Chargement des combats…":(ATHV()?"Aucun combat enregistré pour l'instant. Tes statistiques apparaîtront dès que ton entraîneur aura ajouté tes combats.":"Aucun combat pour ce filtre. Ouvre « Saisir un combat » pour commencer.")}</div>`;return}
  const gv=R.gv,C=R.cmp,who=esc(F.ath||"Sélection");
  const eqLeg=C?`<span class="t">${esc(C.short)} : ${esc(C.label)}</span>`:"";
  const tRows=R.tact.map((r,i)=>{const e=C&&C.tact?C.tact[i]:null;return`<tr><td>${r.lbl}</td><td>${freqCell(r.freq,r.tot,N,e?e.freq:null)}</td><td class="n">${r.tot?pill(r.win,gv):"–"}${e?eqTxt(e.win):""}</td></tr>`}).join("");
  const rmax=Math.max(...R.rhythm.map(x=>Math.max(x.m,x.p)),...(C&&C.rhythm?C.rhythm.map(x=>Math.max(x.m||0,x.p||0)):[]),0.1);
  const cols=R.rhythm.map((x,i)=>{const e=C&&C.rhythm?C.rhythm[i]:null;return`<div class="col">${e&&e.m!=null?`<s style="bottom:${e.m/rmax*80}%"></s>`:""}<div style="height:${x.m/rmax*80}%"><b>${fmt(x.m)}</b></div><div class="r" style="height:${x.p/rmax*80}%"><b>${fmt(x.p)}</b></div></div>`}).join("");
  const shares=R.rhythm.map(x=>`<span><b style="color:var(--blue)">${fp(x.ms)}</b> · <b style="color:var(--red)">${fp(x.ps)}</b></span>`).join("");
  const eqRh=C&&C.rhythm?`<p class="step">${esc(C.short)} (pts / combat, marqués · pris)</p><div class="xl">${C.rhythm.map(x=>`<span>${fmt(x.m)} · ${fmt(x.p)}</span>`).join("")}</div>`:"";
  const typs=[["I","Ippon"],["W","Waza-ari"],["Y","Yuko"],["SH1","Shido 1"],["SH2","Shido 2"],["SH3","Shido 3 / H"]];
  const cRows=side=>typs.map(t=>{const c=R.st.cnt[side][t[0]]||[0,0,0,0,0];return c.some(Boolean)?`<tr><td>${t[1]}</td>${c.map(x=>`<td class="n">${x||""}</td>`).join("")}<td class="n"><b>${c.reduce((a,b)=>a+b,0)}</b></td></tr>`:""}).join("");
  const eqF=(k,s)=>C&&C.fam&&C.fam[k]?C.fam[k][s]:null;
  const fmax=Math.max(...R.fam.map(x=>Math.max(x.m,x.p,eqF(x.k,"m")||0,eqF(x.k,"p")||0)),0.1);
  const famRows=R.fam.map(x=>`<div class="famrow"><span>${x.lbl}</span><div class="bars">${bar(x.m,fmax,false,fmt(x.m,2)+(eqF(x.k,"m")!=null?` <span class="note">/ ${fmt(eqF(x.k,"m"),2)}</span>`:""),eqF(x.k,"m"))}${bar(x.p,fmax,true,fmt(x.p,2)+(eqF(x.k,"p")!=null?` <span class="note">/ ${fmt(eqF(x.k,"p"),2)}</span>`:""),eqF(x.k,"p"))}</div></div>`).join("");
  const techList=(arr,side)=>{const tq=C?(side==="M"?C.tech:C.techP)||{}:{};const hasEq=Object.keys(tq).length>0;
    const mx=Math.max(...arr.map(t=>Math.max(t.ppc,tq[t.k]||0)),0.01);
    return arr.length?`<div class="tw"><table class="techT"><thead><tr><th>Technique</th><th class="n">I/W/Y</th><th class="n">% scores</th><th>Pts / combat</th>${hasEq?`<th class="n">${esc(C.short)}</th>`:""}</tr></thead><tbody>${arr.map(t=>`<tr><td>${esc(t.lbl)}</td><td class="n">${t.I||0}/${t.W||0}/${t.Y||0}</td><td class="n"><b>${fp(t.share)}</b></td><td>${bar(t.ppc,mx,side==="P",fmt(t.ppc,2),tq[t.k])}</td>${hasEq?`<td class="n">${tq[t.k]!=null?fmt(tq[t.k],2):"–"}</td>`:""}</tr>`).join("")}</tbody></table></div>`:'<p class="note">Rien pour l\'instant.</p>'};
  techListG=techList;
  const prof=(rows,src)=>rows.map(x=>`<tr><td>${esc(x.lbl)}</td><td>${freqCell(x.freq,x.tot,N)}</td><td class="n">${pill(x.win,gv)}${C&&C[src]&&C[src][x.k]!=null?eqTxt(C[src][x.k]):""}</td></tr>`).join("");
  const compRows=R.comps.map(c=>`<tr><td>${esc(c.name)}<br><span class="note">${esc(c.cat)} · ${c.dur} min${F.ath?"":" · "+esc(c.ath)}</span></td><td>${esc(c.place)}</td><td class="n">${c.v}/${c.n}</td><td class="n">${c.n?pill(c.win,gv):"–"}</td></tr>`).join("");
  const cmpTable=C?`<table><thead><tr><th>Indicateur</th><th class="n">${who}</th><th class="n">${esc(C.short)}</th><th class="n">Écart</th></tr></thead><tbody>${R.cmpT.map(r=>`<tr><td>${r.lbl}</td><td class="n"><b>${r.txtMe}</b></td><td class="n">${r.txtEq}</td><td class="n"><span class="dlt ${r.tone}">${r.txtD}</span></td></tr>`).join("")}</tbody></table>`
    :`<table><tbody>${R.cmpT.map(r=>`<tr><td>${r.lbl}</td><td class="n"><b>${r.txtMe}</b></td></tr>`).join("")}</tbody></table>`;
  const rd=radarData(R),teamAx=radarMode==="fam"&&C&&C.fam?RADAR_FAM.map(([k])=>eqF(k,"m")):radarMode==="sys"&&C&&C.fam?RADAR_SYS.map(([,,ks])=>{const v=ks.map(k=>eqF(k,"m"));return v.some(x=>x==null)?null:v.reduce((a,x)=>a+x,0)}):null;
  const choices=cmpChoices();
  const sel=`<select id="cmpSel" aria-label="Comparer à" style="width:auto"><option value="auto" ${cmpMode==="auto"?"selected":""}>Comparer : automatique</option>${choices.map(([k,v])=>`<option value="${k}" ${cmpMode===k?"selected":""}>Comparer : ${esc(v.label)}</option>`).join("")}<option value="none" ${cmpMode==="none"?"selected":""}>Sans comparaison</option></select>`;
  $("v-stats").innerHTML=`<div class="exp"><span class="note">${esc(R.scope)}</span><span style="display:flex;gap:8px;flex-wrap:wrap">${sel}${ATHV()?`<span class="xmenu"><button id="xMenu" aria-haspopup="true" aria-expanded="false">Exporter ▾</button><span class="xmenuP" id="xMenuP" hidden><button id="xSyn">Exporter la synthèse statistique</button><button id="xInd">Exporter les données individualisées</button></span></span>`:`${TEAMV?"":`<button id="xBil" class="primary">Bilan statistique</button>`}<button id="xXlsx">Exporter Excel</button><button id="xPdf">Exporter PDF</button>`}</span></div>${ATHV()?"":BIL_WRAP()}
  ${ATHV()?`<div id="ixWrap" class="card" hidden style="margin-bottom:16px"><div class="noprint"><div class="compH"><div><h2>Exporter mes données individualisées</h2><p class="sub">Choisis les rubriques et les critères. Chaque chiffre est comparé à la moyenne de toute l'équipe.</p></div><button id="ixClose">Fermer</button></div>
    <div class="row"><div><label for="ixEv">Compétition</label><select id="ixEv"></select></div><div><label for="ixCat">Catégorie</label><select id="ixCat"></select></div></div>
    <label>Critères</label><div id="ixMenu"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="primary" id="ixGo">Afficher l'analyse</button><button id="ixPdf" disabled>Télécharger en PDF</button></div></div>
    <div id="ixOut" style="margin-top:14px"></div></div>${BIL_WRAP()}<div id="profil" style="margin-bottom:16px"></div>`:""}
  <div class="grid">
  <div class="card wide"><h2>À retenir</h2><p class="sub">Lecture rapide. Le taux de victoire global sert de référence : <b>${fp(gv)}</b>${C&&C.win!=null?` (${esc(C.short)} : ${fp(C.win)})`:""}.</p>
   <div class="ins">${R.ins.map(i=>`<div class="in ${i.tone}"><b>${esc(i.big)}</b><span>${esc(i.txt)}</span></div>`).join("")}</div></div>
  ${axeCard()}
  <div class="wide sysPair">${sysCard(R,C,"m")}${sysCard(R,C,"p")}</div>
  <div class="card full"><h2>Analyse tactique · compétences</h2><p class="sub">Chaque anneau = une compétence, en %. L'anneau extérieur montre l'athlète, l'anneau intérieur gris l'équipe.</p>
   ${tactVisual(R,C)}
   <details style="margin-top:12px"><summary class="note">Tableau détaillé des situations</summary><p class="note">Fréquence : part des combats où la situation se produit. Pastille : % de victoires (bleue si 10 points au-dessus de la moyenne, rouge si 10 points en dessous).</p>
   <div class="tw"><table><thead><tr><th>Situation</th><th>Fréquence</th><th class="n">% V</th></tr></thead><tbody>${tRows}</tbody></table></div></details></div>
  <div class="card full">${rythmeMain()}
   <details style="margin-top:12px"><summary class="note">Détail par type de score</summary>
   <p class="step">Marqués</p><table><thead><tr><th></th><th class="n">M1</th><th class="n">M2</th><th class="n">M3</th><th class="n">M4</th><th class="n">GS</th><th class="n">Tot</th></tr></thead><tbody>${cRows("M")}</tbody></table>
   <p class="step">Pris</p><table><thead><tr><th></th><th class="n">M1</th><th class="n">M2</th><th class="n">M3</th><th class="n">M4</th><th class="n">GS</th><th class="n">Tot</th></tr></thead><tbody>${cRows("P")}</tbody></table></details></div>
  <div class="card"><h2>Profil des adversaires</h2><p class="sub">Fréquence de chaque profil et % de victoires contre lui.</p>
   <table><thead><tr><th>Garde</th><th>Fréquence</th><th class="n">% V</th></tr></thead><tbody>${prof(R.lat,"lat")}</tbody></table>
   <table style="margin-top:12px"><thead><tr><th>Origine</th><th>Fréquence</th><th class="n">% V</th></tr></thead><tbody>${prof(R.zone,"zone")}</tbody></table></div>
  <div class="card"><h2>Compétitions</h2><p class="sub">${R.cs.length} compétition${R.cs.length>1?"s":""}.</p>
   <table><thead><tr><th>Compétition</th><th>Class.</th><th class="n">V/C</th><th class="n">% V</th></tr></thead><tbody>${compRows}</tbody></table></div>
  <details class="card wide" id="refCard"><summary><h2 style="display:inline">Référence équipe</h2> <span class="note">valeurs collectives saisies à la main (ex. synthèse équipe PYF)</span></summary>
   <div class="row" style="margin-top:12px"><div><label for="rfLabel">Nom de la référence</label><input id="rfLabel" value="${esc(REF&&REF.label||"")}" placeholder="Moyenne équipe PYF"></div></div>
   <div class="row">${REF_KEYS.map(([k,l])=>`<div><label for="rf-${k}">${l}</label><input id="rf-${k}" data-rk="${k}" inputmode="decimal" value="${REF&&REF.vals&&REF.vals[k]!=null?String(REF.vals[k]).replace(".",","):""}"></div>`).join("")}</div>
   <p class="step">Techniques marquées (pts / combat)</p>
   <div class="row">${Object.entries(REF&&REF.tech||{}).map(([k,v])=>`<div><label>${esc(TK[k]?TK[k].l:k)}</label><input data-rt="${esc(k)}" inputmode="decimal" value="${String(v).replace(".",",")}"></div>`).join("")}
    <div><label for="rfNewK">Ajouter une technique</label><select id="rfNewK"><option value="">—</option>${[["nw",TK.nw.l,"nw"]].concat(TECH.filter(t=>t[2]!=="san"&&t[2]!=="nw")).filter(t=>!(REF&&REF.tech&&(t[0] in REF.tech))).map(t=>`<option value="${t[0]}">${t[1]}</option>`).join("")}</select></div><div><label for="rfNewV">Valeur</label><input id="rfNewV" inputmode="decimal"></div></div>
   <button class="primary" id="rfSave">Enregistrer la référence</button> <span class="note">Laisse vide ce que tu ne connais pas.</span></details>
  </div>`;
  if(ATHV())athleteExtras();
  if(bilShown)openBilan(true);
}
// ---------- exports ----------
const libs={};
function loadLib(src){return libs[src]=libs[src]||new Promise((ok,ko)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>{delete libs[src];ko(new Error("lib"))};document.head.appendChild(s)})}
const LIB_XLSX="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
const LIB_PDF="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
const LIB_AT="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js";
const fname=ext=>("stats-"+(F.ath||"equipe")+"-"+new Date().toISOString().slice(0,10)).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w.-]+/g,"-")+"."+ext;
async function saveFile(name,data){
  let dl=null;try{dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null}catch(e){}
  if(!dl){try{const u=URL.createObjectURL(new Blob([data]));const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast("Fichier prêt : "+name)}catch(e){toast("Téléchargement indisponible ici")}return}
  try{await dl.save({filename:name,data});toast("Fichier prêt : "+name)}catch(e){const c=e&&e.code;toast(c==="declined"?"Téléchargement annulé":c==="host_unavailable"?"Ouvre la page dans un navigateur pour télécharger":"Téléchargement impossible ("+(c||"erreur")+")")}
}
const r1=x=>x==null||!Number.isFinite(x)?"":Math.round(x*10)/10;
const r2=x=>x==null||!Number.isFinite(x)?"":Math.round(x*100)/100;
async function exportXlsx(btn){
  btn.disabled=true;btn.textContent="Préparation…";
  try{await loadLib(LIB_XLSX)}catch(e){toast("Impossible de charger le module Excel");btn.disabled=false;btn.textContent="Exporter Excel";return}
  const R=report(),X=window.XLSX,wb=X.utils.book_new();
  const add=(name,rows,w)=>{const ws=X.utils.aoa_to_sheet(rows);ws["!cols"]=(w||[]).map(x=>({wch:x}));X.utils.book_append_sheet(wb,ws,name)};
  add("Synthèse",[["Statistiques de combat"],[R.scope],[],["Indicateur","Valeur"],...R.kpis,[],["À retenir"],...R.ins.map(i=>[i.big+" "+i.txt]),[],["Comparaison avec le collectif",F.ath||"Sélection",...(R.cmp?[R.cmp.label,"Écart"]:[])],...R.cmpT.map(r=>[r.lbl,r.txtMe,...(R.cmp?[r.txtEq,r.txtD]:[])])],[42,18,30,12]);
  const CT=R.cmp&&R.cmp.tact,CS=R.cmp?R.cmp.short:"";
  add("Analyse tactique",[["Situation","Combats","Fréquence (% des combats)","Victoires","% victoires",...(CT?[CS+" fréquence (%)",CS+" % victoires"]:[])],...R.tact.map((r,i)=>[r.lbl,r.tot,r1(r.freq),r.v,r1(r.win),...(CT?[r1(CT[i].freq),r1(CT[i].win)]:[])])],[44,10,24,10,12,18,18]);
  add("Rythme",[["Période","Pts marqués / combat","Pts pris / combat","% des pts marqués","% des pts pris"],...R.rhythm.map(x=>[x.lbl,r2(x.m),r2(x.p),r1(x.ms),r1(x.ps)])],[14,20,18,18,16]);
  const CF=k=>R.cmp&&R.cmp.fam&&R.cmp.fam[k]||{};
  add("Familles",[["Famille","Pts marqués / combat","Pts pris / combat",...(R.cmp?[CS+" marqués",CS+" pris"]:[])],...R.fam.map(x=>[x.lbl,r2(x.m),r2(x.p),...(R.cmp?[r2(CF(x.k).m),r2(CF(x.k).p)]:[])])],[22,20,18,16,16]);
  const tr=(arr,tq)=>arr.map(t=>[t.lbl,t.I||0,t.W||0,t.Y||0,t.n,r1(t.share),t.pts,r2(t.ppc),...(R.cmp?[r2((tq||{})[t.k])]:[])]);
  const th=["Technique","Ippon","Waza","Yuko","Scores","% des scores","Points","Pts / combat",...(R.cmp?[CS+" pts / combat"]:[])];
  add("Techniques",[["Techniques qui marquent"],th,...tr(R.techM,R.cmp&&R.cmp.tech),[],["Techniques subies"],th,...tr(R.techP,R.cmp&&R.cmp.techP)],[30,8,8,8,8,12,8,12,18]);
  add("Adversaires",[["Garde","Combats","Fréquence (%)","Victoires","% victoires"],...R.lat.map(x=>[x.lbl,x.tot,r1(x.freq),x.v,r1(x.win)]),[],["Origine","Combats","Fréquence (%)","Victoires","% victoires"],...R.zone.map(x=>[x.lbl,x.tot,r1(x.freq),x.v,r1(x.win)])],[32,10,14,10,12]);
  add("Compétitions",[["Compétition","Date","Lieu","Athlète","Catégorie","Durée (min)","Classement","Combats","Victoires","% victoires"],...R.comps.map(c=>[c.name,c.date,c.lieu,c.ath,c.cat,c.dur,c.place,c.n,c.v,r1(c.win)])],[34,12,14,18,14,10,18,9,9,11]);
  const fr=[["Athlète","Compétition","Catégorie","N°","Tour","Adversaire","Pays","Garde","Durée (min)","Résultat","Score athlète","Score adversaire","Shidos obtenus","Shidos pris","Golden score","Note"]],ar=[["Athlète","Compétition","Catégorie","N°","Adversaire","Côté","Score","Famille","Technique","Temps","Minute","Golden score","Points"]];
  for(const f of R.fights){const c=compOf(f.compId)||{},a=analyse(f),sc=s=>["I","W","Y"].map(k=>s[k]?s[k]+k:"").filter(Boolean).join(" ")||"0";
    fr.push([c.athlete,cName(c),c.cat,f.n,f.round,f.opp,f.country,LAT[f.lat]||"",f.dur,f.res==="V"?"Victoire":"Défaite",sc(a.sc.M),sc(a.sc.P),a.sc.M.S,a.sc.P.S,a.gs?"oui":"",f.note||""]);
    for(const e of a.seq)ar.push([c.athlete,cName(c),c.cat,f.n,f.opp,e.s==="M"?"Marqué":"Pris",TYPES[e.t]+(e.t==="S"?" "+e.ord:""),e.t==="S"||e.t==="H"?"Sanctions":FAM[(TK[e.k]||{}).f]||"",TK[e.k]?TK[e.k].l:"",e.tm==null?"":fmtT(e).replace("GS ",""),e.b==null?"":["1","2","3","4","GS"][e.b],e.gs?"oui":"",e.pts])}
  add("Combats",fr,[16,30,14,6,10,16,6,11,10,10,12,14,12,10,10,30]);
  add("Actions",ar,[16,30,14,6,16,8,14,16,26,8,8,10,8]);
  const out=X.write(wb,{bookType:"xlsx",type:"array"});
  await saveFile(fname("xlsx"),new Uint8Array(out));
  btn.disabled=false;btn.textContent="Exporter Excel";
}
async function exportPdf(btn){
  btn.disabled=true;btn.textContent="Préparation…";
  try{await loadLib(LIB_PDF);await loadLib(LIB_AT)}catch(e){toast("Impossible de charger le module PDF");btn.disabled=false;btn.textContent="Exporter PDF";return}
  const R=report(),{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,M=14;
  const BLUE=[10,92,143],RED=[206,17,38],INK=[27,26,31],MUT=[102,97,108];
  const txt=s=>String(s).replace(/[−–]/g,"-").replace(/…/g,"...").replace(/[«»]/g,'"');
  doc.setFillColor(...BLUE);doc.rect(0,0,W,30,"F");doc.setTextColor(255);doc.setFont("helvetica","bold");doc.setFontSize(20);doc.text("Statistiques de combat",M,14);
  doc.setFont("helvetica","normal");doc.setFontSize(10);doc.text(txt(R.scope)+"  ·  "+new Date().toLocaleDateString("fr-FR"),M,22);
  // KPIs
  let y=38;const kw=(W-2*M)/R.kpis.length;
  R.kpis.forEach((k,i)=>{const x=M+i*kw;doc.setTextColor(...BLUE);doc.setFont("helvetica","bold");doc.setFontSize(16);doc.text(txt(k[1]),x,y);doc.setTextColor(...MUT);doc.setFont("helvetica","normal");doc.setFontSize(7.5);doc.text(doc.splitTextToSize(txt(k[0]),kw-3),x,y+5)});
  y+=16;
  const h2=(t)=>{if(y>262){doc.addPage();y=18}doc.setTextColor(...INK);doc.setFont("helvetica","bold");doc.setFontSize(13);doc.text(txt(t),M,y);y+=5};
  h2("À retenir");doc.setFontSize(9.5);
  for(const i of R.ins){doc.setFont("helvetica","bold");doc.setTextColor(...(i.tone==="b"?RED:BLUE));doc.text(txt(i.big),M,y+3.5);doc.setFont("helvetica","normal");doc.setTextColor(...INK);const l=doc.splitTextToSize(txt(i.txt),W-2*M-22);doc.text(l,M+22,y+3.5);y+=Math.max(6,l.length*4.4+1.5)}
  y+=3;
  // radar familles + techniques
  const radar=(axes,cx,cy,Rr,title,team)=>{
    doc.setTextColor(...INK);doc.setFont("helvetica","bold");doc.setFontSize(10);doc.text(txt(title),cx,cy-Rr-8,{align:"center"});
    if(axes.length<3)return;const n=axes.length,max=Math.max(...axes.map(a=>Math.max(a.m,a.p)),...(team||[]),0.01);
    const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+Math.cos(a)*Rr*v,cy+Math.sin(a)*Rr*v]};
    doc.setDrawColor(215,220,232);doc.setLineWidth(.2);
    for(const r of [.25,.5,.75,1]){const p=axes.map((a,i)=>pt(i,r));p.forEach((q,i)=>{const z=p[(i+1)%n];doc.line(q[0],q[1],z[0],z[1])})}
    axes.forEach((a,i)=>{const [x,yy]=pt(i,1);doc.line(cx,cy,x,yy);const [lx,ly]=pt(i,1.2);doc.setFont("helvetica","normal");doc.setFontSize(7);doc.setTextColor(...INK);doc.text(txt(a.lbl.length>16?a.lbl.slice(0,15)+"...":a.lbl),lx,ly+1,{align:Math.abs(lx-cx)<2?"center":lx>cx?"left":"right"})});
    const shape=(key,col)=>{const p=axes.map((a,i)=>pt(i,a[key]/max));doc.setDrawColor(...col);doc.setFillColor(...col);doc.setLineWidth(.6);
      doc.setGState(new doc.GState({opacity:.2}));doc.lines(p.slice(1).map((q,i)=>[q[0]-p[i][0],q[1]-p[i][1]]),p[0][0],p[0][1],[1,1],"F",true);
      doc.setGState(new doc.GState({opacity:1}));p.forEach((q,i)=>{const z=p[(i+1)%n];doc.line(q[0],q[1],z[0],z[1])})};
    shape("p",RED);shape("m",BLUE);
    if(team){const p=team.map((v,i)=>pt(i,v/max));doc.setDrawColor(...INK);doc.setLineWidth(.4);doc.setLineDashPattern([1.2,1],0);p.forEach((q,i)=>{const z=p[(i+1)%n];doc.line(q[0],q[1],z[0],z[1])});doc.setLineDashPattern([],0)}
  };
  if(y>200){doc.addPage();y=18}
  h2("Radar technique");
  const keep=radarMode;radarMode="fam";const ra=radarData(R).axes;radarMode="tech";const rb=radarData(R).axes;radarMode=keep;
  const tAx=R.cmp&&R.cmp.fam?RADAR_FAM.map(([k])=>(R.cmp.fam[k]||{}).m):null;radar(ra,M+42,y+44,28,"Tachi waza · familles (pts / c.)",tAx&&tAx.every(v=>v!=null)?tAx:null);radar(rb,W-M-48,y+44,28,"Tachi waza · 8 techniques (nb de scores)");
  doc.setFontSize(8);doc.setFillColor(...BLUE);doc.rect(M,y+84,3,3,"F");doc.setTextColor(...INK);doc.text("Marqués",M+5,y+86.5);doc.setFillColor(...RED);doc.rect(M+24,y+84,3,3,"F");doc.text("Pris",M+29,y+86.5);if(R.cmp){doc.setDrawColor(...INK);doc.setLineDashPattern([1.2,1],0);doc.line(M+42,y+85.5,M+50,y+85.5);doc.setLineDashPattern([],0);doc.text(txt(R.cmp.label+" (marqués)"),M+52,y+86.5)}
  y+=94;
  const table=(title,head,body,opts={})=>{h2(title);doc.autoTable(Object.assign({startY:y,head:[head.map(txt)],body:body.map(r=>r.map(c=>txt(c==null?"":c))),margin:{left:M,right:M},styles:{font:"helvetica",fontSize:8.5,cellPadding:1.6,textColor:INK},headStyles:{fillColor:BLUE,textColor:255},alternateRowStyles:{fillColor:[244,246,251]}},opts));y=doc.lastAutoTable.finalY+8};
  const winCol=(i)=>({didParseCell:d=>{if(d.section==="body"&&d.column.index===i){const v=parseFloat(d.cell.raw);if(!isNaN(v)){if(v>=R.gv+10)d.cell.styles.textColor=BLUE;else if(v<=R.gv-10)d.cell.styles.textColor=RED;d.cell.styles.fontStyle="bold"}}}});
  const C=R.cmp,CT=C&&C.tact,CS=C?C.short:"";
  table("Comparaison avec le collectif"+(C?" ("+C.label+")":""),["Indicateur",F.ath||"Sélection",...(C?[CS,"Écart"]:[])],R.cmpT.map(r=>[r.lbl,r.txtMe,...(C?[r.txtEq,r.txtD]:[])]),C?{didParseCell:d=>{if(d.section==="body"&&d.column.index===3){const t=R.cmpT[d.row.index].tone;if(t)d.cell.styles.textColor=t==="g"?BLUE:RED;d.cell.styles.fontStyle="bold"}}}:{});
  table("Analyse tactique",["Situation","Combats","Fréquence","% victoires",...(CT?[CS+" fréq.",CS+" % V"]:[])],R.tact.map((r,i)=>[r.lbl,r.tot+" / "+R.N,fp(r.freq),r.tot?fp(r.win):"-",...(CT?[fp(CT[i].freq),fp(CT[i].win)]:[])]),winCol(3));
  table("Rythme du combat",["Période","Pts marqués / combat","Pts pris / combat","% pts marqués","% pts pris"],R.rhythm.map(x=>[x.lbl,fmt(x.m,2),fmt(x.p,2),fp(x.ms),fp(x.ps)]));
  const CF=k=>C&&C.fam&&C.fam[k]||{};
  table("Système d'attaque (pts / combat)",["Famille","Marqués","Pris",...(C?[CS+" marqués",CS+" pris"]:[])],R.fam.map(x=>[x.lbl,fmt(x.m,2),fmt(x.p,2),...(C?[CF(x.k).m==null?"-":fmt(CF(x.k).m,2),CF(x.k).p==null?"-":fmt(CF(x.k).p,2)]:[])]));
  const tb=(arr,tq)=>arr.map(t=>[t.lbl,`${t.I||0}/${t.W||0}/${t.Y||0}`,fp(t.share),fmt(t.ppc,2),...(C?[(tq||{})[t.k]==null?"-":fmt(tq[t.k],2)]:[])]);
  const tH=["Technique","I/W/Y","% des scores","Pts / combat",...(C?[CS+" pts / c."]:[])];
  table("Techniques qui marquent",tH,tb(R.techM,C&&C.tech));
  table("Techniques subies",tH,tb(R.techP,C&&C.techP),{headStyles:{fillColor:RED,textColor:255}});
  table("Adversaires : garde",["Garde","Combats","Fréquence","% victoires"],R.lat.map(x=>[x.lbl,x.tot,fp(x.freq),fp(x.win)]),winCol(3));
  table("Adversaires : origine",["Origine","Combats","Fréquence","% victoires"],R.zone.map(x=>[x.lbl,x.tot,fp(x.freq),fp(x.win)]),winCol(3));
  table("Compétitions",["Compétition","Catégorie","Durée","Classement","V / C","% victoires"],R.comps.map(c=>[c.name,c.cat,c.dur+" min",c.place,c.v+" / "+c.n,c.n?fp(c.win):"-"]),winCol(5));
  const pages=doc.getNumberOfPages();for(let i=1;i<=pages;i++){doc.setPage(i);doc.setFontSize(7.5);doc.setTextColor(...MUT);doc.text(`Page ${i} / ${pages}`,W-M,290,{align:"right"})}
  await saveFile(fname("pdf"),doc.output("arraybuffer"));
  btn.disabled=false;btn.textContent="Exporter PDF";
}
const numIn=v=>{v=String(v||"").trim().replace(",",".");if(!v)return null;const n=parseFloat(v);return Number.isFinite(n)?n:null};
async function saveRef(obj){
  if(db){try{await db.doc("settings/teamref").set(obj);toast("Référence enregistrée")}catch(e){toast("Enregistrement refusé ("+(e&&e.code||"erreur")+")")}}
  else{REF=obj;if(GH_MODE)saveLocal();else try{localStorage.setItem("jstat-ref",JSON.stringify(obj))}catch(e){}toast("Référence enregistrée");renderAll()}
}
$("v-stats").addEventListener("change",e=>{if(e.target.id==="cmpSel"){cmpMode=e.target.value;try{localStorage.setItem("jstat-cmp",cmpMode)}catch(x){}renderStats()}});
$("v-stats").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.id==="rfSave"){const vals={};document.querySelectorAll("[data-rk]").forEach(i=>{const n=numIn(i.value);if(n!=null)vals[i.dataset.rk]=n});
    const tech={};document.querySelectorAll("[data-rt]").forEach(i=>{const n=numIn(i.value);if(n!=null)tech[i.dataset.rt]=n});
    const nk=$("rfNewK").value,nv=numIn($("rfNewV").value);if(nk&&nv!=null)tech[nk]=nv;
    saveRef({label:$("rfLabel").value.trim()||"Référence équipe",vals,tech});return}
  if(b.dataset.rm){radarMode=b.dataset.rm;renderStats();return}
  if(b.dataset.ra){radarA=b.dataset.ra;renderStats();return}
  if(b.dataset.rd){radarD=b.dataset.rd;renderStats();return}
  if(b.id==="xXlsx")exportXlsx(b);if(b.id==="xPdf")exportPdf(b);if(b.id==="xBil")openBilan()});

// ---------- Saisie ----------
let ncOpen=false,ncEvtTouched=false;
function renderCompSelect(){
  const cs=comps().filter(c=>!F.ath||c.athlete===F.ath);
  if(draft.compId&&!compOf(draft.compId))draft.compId="";
  if(!draft.compId&&cs.length)draft.compId=cs[cs.length-1].id;
  $("sComp").innerHTML=cs.map(c=>`<option value="${esc(c.id)}" ${c.id===draft.compId?"selected":""}>${esc(cName(c))}${F.ath?"":" — "+esc(c.athlete)}</option>`).join("")+`<option value="__new">+ Inscrire à une compétition…</option>`;
  if(ncOpen||!cs.length)$("sComp").value="__new";
  $("newComp").classList.toggle("hide",!(ncOpen||!cs.length));
  const pv=$("ncPlace").value||"";
  $("ncPlace").innerHTML=PLACE_ORDER.map(k=>`<option value="${k}" ${k===pv?"selected":""}>${PLACES[k]}</option>`).join("");
  const ev=events(),cur=$("ncEvt").value;
  $("ncEvt").innerHTML=`<option value="__new">+ Nouvelle compétition</option>`+ev.map(e=>`<option value="${esc(e.id)}">${esc(e.name)}${e.date?" · "+esc(e.date):""}</option>`).join("");
  $("ncEvt").value=ncEvtTouched&&cur&&(cur==="__new"||evtOf(cur))?cur:(ev.length?ev[0].id:"__new");
  $("ncNew").classList.toggle("hide",$("ncEvt").value!=="__new");
  if(!$("ncAth").value)$("ncAth").value=F.ath||"";
}
function renderBuilder(){
  document.querySelectorAll(".side [data-s]").forEach(b=>b.classList.toggle("on",b.dataset.s===B.s));
  $("bType").innerHTML=Object.entries(TYPES).map(([k,v])=>`<button class="chip ${B.t===k?"on":""}" data-t="${k}">${v}</button>`).join("");
  const isSan=B.t==="S"||B.t==="H";
  $("techLbl").textContent=isSan?"Motif de la sanction":"Technique";
  $("bFams").classList.toggle("hide",isSan);
  $("bFams").innerHTML=["avt","arr","bal","ctr","nw","aut"].map(k=>`<button class="chip ${B.fam===k?"on":""}" data-f="${k}">${FAM_SHORT[k]}</button>`).join("");
  const div=isSan?"sautre":"autre";
  const list=TECH.filter(t=>t[0]!==div&&(isSan?t[2]==="san":t[2]===B.fam));
  const dv=TK[div];
  $("bTech").innerHTML=list.map(t=>`<button class="chip ${B.k===t[0]?"on":""}" data-k="${esc(t[0])}">${esc(t[1])}</button>`).join("")
    +`<button class="chip div ${B.k===div?"on":""}" data-k="${div}" title="${esc(dv.l)}">Diverses</button><button class="chip add" id="bOther">+ Autre…</button>`;
  $("bGs").classList.toggle("on",B.gs);
}
function parseT(v){const d=String(v).replace(/\D/g,"");if(!d)return null;const s=d.length<=2?+d:+d.slice(0,-2)*60+ +d.slice(-2);return d.length>2&&+d.slice(-2)>59?NaN:s}
function renderDraft(){
  $("dN").value=draft.n;$("dRound").value=draft.round;$("dOpp").value=draft.opp;$("dCty").value=draft.country;$("dNote").value=draft.note;
  $("dLat").innerHTML=Object.entries(LAT).map(([k,v])=>`<button class="chip ${draft.lat===k?"on":""}" data-l="${k}">${v}</button>`).join("");
  const ed=effDur();
  $("dDur").innerHTML=Object.entries(DURS).map(([k,v])=>`<button class="chip ${+k===ed?"on":""}" data-d="${k}">${v}</button>`).join("");
  renderTimeline();
}
const effDur=()=>+draft.dur||compDur(draft.compId);
function renderTimeline(){
  const a=analyse(Object.assign({},draft,{dur:effDur()}));
  const lbl=s=>["I","W","Y"].map(k=>s[k]?(s[k]+k):"").filter(Boolean).join(" ")+(s.S?` · ${s.S} sh`:"")||"0";
  $("scM").textContent=lbl(a.sc.M);$("scP").textContent=lbl(a.sc.P);
  $("tl").innerHTML=a.seq.length?a.seq.map(e=>`<div class="ev ${e.s}"><time>${fmtT(e)}</time><span><b>${e.s==="M"?"Marqué":"Pris"}</b> · ${TYPES[e.t]}${e.t==="S"?" "+e.ord:""} · ${esc(TK[e.k]?TK[e.k].l:"")}${e.t!=="S"&&e.t!=="H"&&TK[e.k]&&FAM_SHORT[TK[e.k].f]?` <span class="note">— ${FAM[TK[e.k].f]}</span>`:""}</span><button data-del="${e.i}" aria-label="Supprimer">✕</button></div>`).join(""):'<p class="note">Aucune action. Un combat sans score se termine aussi sur victoire ou défaite.</p>';
  if(!draft.res){const s=suggest(draft);document.querySelectorAll("#dRes button").forEach(b=>{b.classList.remove("on");b.style.borderStyle=b.dataset.r===s?"dashed":""})}
  else document.querySelectorAll("#dRes button").forEach(b=>{b.style.borderStyle="";b.classList.toggle("on",b.dataset.r===draft.res)});
  $("dSave").textContent=draft.id?"Mettre à jour le combat":"Enregistrer le combat";
}
// ---------- Combats ----------
function renderCombats(){
  const {cs,fights}=scoped(F);
  if(!cs.length){$("v-combats").innerHTML=`<div class="card empty">Aucune compétition.</div>`;return}
  $("v-combats").innerHTML=`<div style="display:flex;gap:8px;justify-content:flex-end;margin-bottom:12px"><button id="csv">Copier en CSV (tableur)</button></div><div class="grid">`+cs.slice().reverse().map(c=>{
    const fs=fights.filter(f=>f.compId===c.id).sort((a,b)=>(+a.n||0)-(+b.n||0));
    return `<div class="card"><div class="compH"><div><h2>${esc(cName(c))}</h2><p class="sub">${esc(c.athlete)} · ${esc(c.cat)}${cDate(c)?" · "+esc(cDate(c)):""}</p></div>
     <div style="display:flex;gap:6px"><select data-cdur="${esc(c.id)}" aria-label="Durée des combats">${Object.entries(DURS).map(([k,v])=>`<option value="${k}" ${+k===compDur(c.id)?"selected":""}>${v}</option>`).join("")}</select>
     <select data-place="${esc(c.id)}" aria-label="Classement">${PLACE_ORDER.map(k=>`<option value="${k}" ${k===(c.place||"")?"selected":""}>${PLACES[k]}</option>`).join("")}</select></div></div>
     ${fs.map(f=>{const a=analyse(f);return `<div class="fight"><div><span class="tag ${f.res}">${f.res||"?"}</span> <b>${esc(f.opp||"Adversaire")}</b> <span class="note">${esc(f.country)} · ${esc(LAT[f.lat]||"")}${f.round?" · "+esc(f.round):""}${f.n?" · n°"+esc(f.n):""}${+f.dur&&+f.dur!==compDur(c.id)?" · "+esc(f.dur)+" min":""}</span>
      <div class="note">${a.seq.filter(e=>e.t!=="S").map(e=>`${e.s==="M"?"+":"−"}${TYPES[e.t]} ${esc(TK[e.k]?TK[e.k].l:"")} ${fmtT(e)}`).join(" · ")||"Pas de score"}${a.sc.M.S||a.sc.P.S?` · shidos ${a.sc.M.S}/${a.sc.P.S}`:""}${f.note?" · "+esc(f.note):""}</div></div>
      <div class="acts"><button data-edit="${esc(f.id)}">Modifier</button><button class="danger" data-delf="${esc(f.id)}">Suppr.</button></div></div>`}).join("")||'<p class="note">Aucun combat.</p>'}
     <div class="acts" style="display:flex;gap:6px;margin-top:10px"><button data-addto="${esc(c.id)}">+ Combat</button>${fs.length?"":`<button class="danger" data-delc="${esc(c.id)}">Supprimer la compétition</button>`}</div></div>`}).join("")+`</div>`;
}
function csv(){
  const {fights}=scoped(F),rows=[["Athlète","Compétition","Catégorie","Classement","N°","Tour","Adversaire","Pays","Garde","Durée (min)","Résultat","Côté","Score","Technique","Temps","GS"]];
  for(const f of fights){const c=compOf(f.compId)||{};const a=analyse(f);const base=[c.athlete,cName(c),c.cat,PLACES[c.place]||"",f.n,f.round,f.opp,f.country,LAT[f.lat]||"",f.dur,f.res];
    if(!a.seq.length)rows.push(base.concat(["","","","",""]));
    for(const e of a.seq)rows.push(base.concat([e.s==="M"?"Marqué":"Pris",TYPES[e.t]+(e.t==="S"?" "+e.ord:""),TK[e.k]?TK[e.k].l:"",e.tm==null?"":fmtT(e).replace("GS ",""),e.gs?"oui":""]))}
  return rows.map(r=>r.map(x=>{x=String(x==null?"":x);return /[;"\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}).join(";")).join("\n");
}
// ---------- athlètes ----------
function athRecs(){const m=new Map();(S.athletes||[]).forEach(a=>a&&a.name&&m.set(a.name,a));S.comps.forEach(c=>{if(c.athlete&&!m.has(c.athlete))m.set(c.athlete,{id:null,name:c.athlete})});return[...m.values()].sort((a,b)=>a.name.localeCompare(b.name))}
function openPanel(id){["athPanel","impPanel","histPanel","codesPanel"].filter(x=>$(x)).forEach(x=>$(x).classList.toggle("hide",x!==id));if(id)$(id).scrollIntoView({behavior:"smooth",block:"start"})}
function renderAthPanel(){
  const rows=athRecs().map((a,i)=>{const n=S.comps.filter(c=>c.athlete===a.name).length;
    return`<div class="athrow" data-i="${i}"><input data-af="name" value="${esc(a.name)}" aria-label="Nom"><input data-af="weight" value="${esc(a.weight||"")}" placeholder="Poids (ex. -73 kg)" aria-label="Catégorie de poids"><span class="licbox"><input data-af="lic" value="${esc(a.ref||"")}" placeholder="N° licence" maxlength="16" spellcheck="false" style="text-transform:uppercase" aria-label="Numéro de licence" ${a.ref?'readonly class="lockd" title="Clique sur ✎ pour modifier"':""}>${a.ref?`<button type="button" class="licEd" data-licedit aria-label="Modifier le numéro de licence" title="Modifier le numéro de licence">✎</button>`:""}</span>
    <select data-af="lat" aria-label="Garde">${Object.entries({"":"Garde ?",...LAT}).map(([k,v])=>`<option value="${k}" ${k===(a.lat||"")?"selected":""}>${v}</option>`).join("")}</select>
    <span class="note">${n} compét.</span><span class="acts"><button data-asave="${i}">Enregistrer</button>${n?"":`<button class="danger" data-adel="${i}">Suppr.</button>`}</span></div>`}).join("");
  $("athList2").innerHTML=rows||'<p class="note">Aucun athlète pour l\'instant.</p>';
}
async function saveAth(rec,old){
  const name=rec.name.trim();if(!name){toast("Le nom est obligatoire");return}
  if(old&&old.name!==name&&athRecs().some(a=>a.name===name)){toast("Ce nom existe déjà");return}
  // le n° de licence EST l'ID (ex. M13032009GUILL01)
  const ref=rec.lic===undefined?undefined:String(rec.lic||"").toUpperCase().replace(/\s+/g,"");
  if(ref&&!/^[MF][0-9]{8}[A-Z*]{5}[0-9]{2}$/.test(ref)){toast("N° de licence invalide : M ou F + date JJMMAAAA + 5 lettres + 2 chiffres (ex. M13032009GUILL01)");return}
  if(ref){const d=+ref.slice(1,3),m=+ref.slice(3,5);if(d<1||d>31||m<1||m>12){toast("N° de licence invalide : la date de naissance (JJMMAAAA) n'existe pas");return}}
  const dup=(k,v)=>v&&(S.athletes||[]).find(a=>a[k]&&String(a[k]).toUpperCase()===v.toUpperCase()&&(!old||a.id!==old.id));
  if(dup("ref",ref)){toast("Ce n° de licence est déjà utilisé par "+dup("ref",ref).name);return}
  const base=old&&old.id?Object.assign({},(S.athletes||[]).find(a=>a.id===old.id)||old):{};
  const doc=Object.assign(base,{id:old&&old.id||uid("a"),name,weight:rec.weight||"",lat:rec.lat||""});delete doc.lic;if(ref!==undefined)doc.ref=ref;
  if(ref)doc.sex=ref[0];
  await put("athletes",doc,true);
  if(old&&old.name!==name){for(const c of S.comps.filter(c=>c.athlete===old.name))await put("comps",Object.assign({},c,{athlete:name}),true);if(F.ath===old.name)F.ath=name}
  saveLocal();renderAll();renderAthPanel();toast("Athlète enregistré");
}
// ---------- import Excel ----------
const norm=s=>String(s==null?"":s).replace(/\u00a0/g," ").replace(/[–—]/g,"-").replace(/[’‘]/g,"'").replace(/\s+/g," ").trim();
const TECH_RX=[["bless","bless"],["tsubame","tsub"],["jett","jj"],["ura ?nage|\\buran\\b|\\bira ?nage","ura"],["o ?uchi (dans|sur) sut?emi","ousutemi"],["dans sumi|sur sutemi|dans sutemi","sutemi"],["divers ?contres?","ctrdiv"],["tani ?otoshi ?\\(? ?contre|tani otoshi en contre","taniC"],["sukashi|sukasho","sukashi"],["yoko ?guru","yokogc"],["o ?soto ?\\(? ?contre|o ?soto ?gaeshi","gaeshi"],["sumi ?gaeshi","sumi"],["sumi ?otoshi","sumiot"],["gaeshi","gaeshi"],["ctre|contre|corps ?[aà] ?corps|votre de","cac"],["harai ?(makikomi|mkk)","haraimk"],["o ?soto ?(makikomi|mkk)","osotomk"],["harai ?tsuri","haraitk"],["sasae","sasae"],["uki ?goshi","ukig"],["kubi","kubi"],["uc?hi ?m(at|\\b)|\\bu ?m\\b","uchi"],["ashi ?guruma","ashig"],["\\bo ?gos?hi","ogoshi"],["koshi ?guruma","koshig"],["harai","harai"],["utsuri","utsuri"],["sode","sode"],["morote","morote"],["eri ?seoi","eri"],["eri ?otoshi","eriot"],["tai ?otoshi|taiotoshi|t'ai ?otoshi|\\btaiot","tai"],["\\beri\\b","eri"],["ippon ?-? ?ko ?uchi|ippon ?ko\\b","ipponko"],["ippon ?-? ?o ?uchi","ipponou"],["seoi|\\bippon\\b|\\bipp\\b","seoi"],["kata ?guruma|kataguruma|\\bkata\\b","kata"],["sumi","sumi"],["yoko ?tom","yokot"],["tomoe|tomorrow","tomoe"],["yoko ?gake","yokogk"],["\\bo ?uchi","ouchi"],["\\bko ?uchi|\\bko ?ichi","kouchi"],["ko ?sos?to ?gake","kosotogk"],["ko ?sos?to|kosos?to","kosotog"],["\\bo ?soto|\\bos ?oto\\b","osoto"],["tani","tani"],["okuri","okuri"],["de ?ashi","deashi"],["balayage","bal"],["juji|clef|cl[ée]\\b|kansetsu|bras|\\bkan\\b","clef"],["[ée]trangl|shime|\\b[ée]tr\\b|sankaku|\\bs?a?kku\\b","etr"],["immo|osae|kesa|\\bimm\\b|ne ?waza","immo"]].map(([r,k])=>[new RegExp(r,"i"),k]);
const SAN_RX=[["moul","moul"],["refus","refus"],["\\bfa\\b|fausse","fa"],["post|d[ée]fensi","post"],["jambe|\\bjbe\\b","jambe"],["doigt","doigts"],["t[êe]te","tete"],["crois","crois"],["ruptur","rupture"],["chouchou","chouchou"],["temps|passiv","temps"],["sortie","sortie"],["ceinture","ceint"],["sankaku","sank"],["diving|plongeon","diving"],["fauch","fauch"],["liane","liane"]].map(([r,k])=>[new RegExp(r,"i"),k]);
function parseEvent(side,body){
  // abréviations de saisie rapide : I/IPP, W/WZ, Y/YU, S/SH, H
  body=String(body).replace(/[’‘`]/g,"'").replace(/(\d)\s*\+\s*(\d{2})(?!\d)/g,"$1-$2").replace(/\bmkkmi?\b/gi,"makikomi").replace(/\bwaa\b/gi,"waza");
  body=body.replace(/^\s*(ipp|i)\b\.?/i,"ippon ").replace(/^\s*(wz|wa|w)\b\.?/i,"waza ").replace(/^\s*(yu|y)\b\.?/i,"yuko ").replace(/^\s*(sh|s)\b\.?/i,"shido ").replace(/^\s*(hsk|h)\b\.?/i,"hansoku ");
  const low=body.toLowerCase();const found=[["ippon","I"],["waza","W"],["yuko","Y"],["shido","S"],["hansoku","H"]].map(([w,t])=>[low.indexOf(w),t,w]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0])[0];
  if(!found)return null;
  const t=found[1],rest=(body.slice(0,found[0])+" "+body.slice(found[0]+found[2].length)).replace(/-?ari/i,"");
  let tm=null,m=[...rest.matchAll(/(\d{1,2})\s*[-:']\s*(\d{2})(?!\d)/g)].pop();
  if(m)tm=+m[1]*60+ +m[2];else{const s=rest.match(/\b(\d{1,3})\s*(?:s\b|gs\b|sec)/i);if(s)tm=+s[1];else{const c=rest.match(/(?:^|[\s+])([0-9])([0-5]\d)(?=\s|$)/);if(c)tm=+c[1]*60+ +c[2]}}
  const gs=/\bgs\b|golden|\+\s*\d/i.test(rest);
  const techTxt=rest.replace(/(\d{1,2})\s*[-:']\s*(\d{2})/g," ").replace(/(?:^|[\s+])\d{3}(?=\s|$)/g," ").replace(/golden score|au gs|\bgs\b/gi," ");
  const san=t==="S"||t==="H",nt=" "+normName(techTxt)+" ";
  const byLabel=custom=>TECH.filter(x=>!!x[3]===custom&&x[0]!=="autre"&&x[0]!=="sautre"&&(san?x[2]==="san":x[2]!=="san")&&nt.includes(" "+normName(x[1])+" ")).sort((a,b)=>b[1].length-a[1].length)[0];
  let k=null;const ct=byLabel(true);if(ct)k=ct[0];
  if(!k)for(const [rx,key] of (san?SAN_RX:TECH_RX))if(rx.test(techTxt)){k=key;break}
  if(!k){const bt=byLabel(false);if(bt)k=bt[0]}
  if(!k&&/\bdivers/i.test(techTxt))k=san?"sautre":"autre";
  const known=!!k;if(!k)k=t==="S"||t==="H"?"sautre":"autre";
  let n=1;if(t==="S"){const c=body.match(/(\d)\s*shido/i);if(c&&+c[1]>1&&+c[1]<=3){n=+c[1];tm=null}}
  return{evs:Array.from({length:n},()=>({s:side,t,k,tm,gs})),known};
}
function parseFight(line,firstName){
  const m=line.match(/^(\d+)/);if(!m)return null;
  const toks=line.split(/[\s\-]+/);const r=toks.slice(1).find(x=>x==="V"||x==="D");if(!r)return null;
  const cm=[...line.matchAll(/\(([A-Za-z]{3})\)/g)].pop();const country=cm?cm[1].toUpperCase():"";
  const before=cm?line.slice(0,cm.index):line,after=cm?line.slice(cm.index+cm[0].length):"";
  const seg=before.split("-").pop();
  const drop=new Set(["v","d","rep","fin","pl",...(firstName||"").toLowerCase().split(/\s+/)]);
  const opp=seg.split(/\s+/).filter(w=>w&&!/^\d+$/.test(w)&&!/^\d\/\d+$/.test(w)&&!drop.has(w.toLowerCase())).join(" ").trim();
  let round="";const rr=line.match(/\b1\/(\d+)/);if(rr)round="1/"+rr[1];else if(/\bfin/i.test(line))round="Finale";else if(/\bpl\.?\s*3/i.test(line))round="Place 3";else if(/\brep/i.test(line))round="Repêchage";
  const a=after.toLowerCase();const lat=/ambi/.test(a)?"A":/gauch|\bga\b|\bg\b/.test(a)?"G":/dr|\bd\b/.test(a)?"D":"D";
  return{n:+m[1],res:r,opp,country,lat,round,ev:[],note:"",latGuess:!/ambi|gauch|\bga\b|\bg\b|dr|\bd\b/.test(a)};
}
const catOf=s=>/senior/i.test(s)?"Seniors":/junior|u21/i.test(s)?"Juniors":/cadet|u18|minime|u15/i.test(s)?"Cadets / U18":/v[ée]t[ée]ran/i.test(s)?"Vétérans":"Autre";
// En-tête de compétition = cellule fusionnée de la colonne A, fond saumon (thème « Accent 2 » éclairci ou teinte saumon/rose)
function isSalmon(c){
  const f=c&&c.s&&c.s.fgColor;if(!f)return false;
  if(f.theme===5&&(f.tint||0)>0)return true;
  const h=String(f.rgb||"").slice(-6);if(!/^[0-9a-f]{6}$/i.test(h))return false;
  const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
  return r>=0xE6&&r>g&&g>=b&&g>=0x99&&r-b>=0x18;
}
function parseCoachSheet(name,ws,X){
  if(!ws||!ws["!ref"])return null;
  const R=X.utils.decode_range(ws["!ref"]);
  const cellA=r=>ws[X.utils.encode_cell({r,c:0})];
  const txt=r=>{const c=cellA(r);return c?norm(c.w!=null?c.w:c.v):""};
  let start=-1;for(let r=R.s.r;r<=R.e.r;r++)if(/d[ée]tail des combats/i.test(txt(r))){start=r;break}
  if(start<0)return null;
  const mergedA=new Set((ws["!merges"]||[]).filter(m=>m.s.c===0&&m.e.c>0).map(m=>m.s.r));
  const heads=new Set();
  for(let r=start+1;r<=R.e.r;r++)if(mergedA.has(r)&&txt(r)&&isSalmon(cellA(r)))heads.add(r);
  // Repli si les couleurs ne sont pas lisibles : cellules fusionnées de la colonne A qui ne sont ni un combat ni une action
  if(!heads.size)for(let r=start+1;r<=R.e.r;r++){const t=txt(r);if(mergedA.has(r)&&t&&!/^\d/.test(t)&&!/^[MP](?:\s*-\s*|\s+)/.test(t))heads.add(r)}
  const first=name.trim().split(/\s+/)[0];
  const out={sheet:name,athlete:name.trim().charAt(0).toUpperCase()+name.trim().slice(1).toLowerCase(),comps:[],bad:[]};
  let comp=null,fight=null;
  for(let r=start+1;r<=R.e.r;r++){
    const line=txt(r);if(!line||!/[a-z0-9]/i.test(line))continue;
    if(heads.has(r)){comp={name:line.replace(/\s+-\s*$/,""),cat:catOf(line),fights:[]};out.comps.push(comp);fight=null;continue}
    if(!comp){out.bad.push(line);continue}
    if(line.startsWith("(")){if(fight)fight.note=(fight.note?fight.note+" · ":"")+line.replace(/^\(|\)$/g,"");continue}
    const em=line.match(/^([MP])(?:\s*-\s*|\s+)(.*)$/);
    if(em&&!/^\d/.test(line)){if(!fight){out.bad.push(line);continue}const p=parseEvent(em[1].toUpperCase(),em[2]);if(!p){out.bad.push(line);continue}fight.ev.push(...p.evs);if(!p.known)fight.unk=(fight.unk||0)+1;continue}
    const f=parseFight(line,first);
    if(f){fight=f;comp.fights.push(f);continue}
    out.bad.push(line);
  }
  out.comps=out.comps.filter(c=>c.fights.length);
  return out.comps.length?out:null;
}
function sheetObjs(X,wb,names){
  const n=wb.SheetNames.find(x=>names.some(y=>normName(y)===normName(x)));if(!n)return[];
  const rows=X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:""});const h=(rows[0]||[]).map(normName);
  return rows.slice(1).filter(r=>r.some(c=>norm(c)!=="")).map(r=>{const o={};h.forEach((k,i)=>{if(k&&!(k in o))o[k]=norm(r[i])});return o});
}
const pick=(o,...ks)=>{for(const k of ks){const v=o[normName(k)];if(v)return v}for(const k of ks){const nk=normName(k)+" ";const hit=Object.keys(o).find(x=>x.startsWith(nk));if(hit&&o[hit])return o[hit]}return""};
function placeOf(v){if(!v)return"";if(v in PLACES)return v;const n=normName(v);for(const [k,l] of Object.entries(PLACES))if(k&&normName(l)===n)return k;
  if(/^or\b|^1(er)?\b|^gold/.test(n))return"OR";if(/argent|^2/.test(n))return"AR";if(/bronze|^3/.test(n))return"BR";if(/^5/.test(n))return"5";if(/^7/.test(n))return"7";if(/nc.*1|1 v/.test(n))return"NC1";if(/^nc|non class/.test(n))return"NC0";return""}
function latOf(v){const n=normName(v);return /^a/.test(n)?"A":/^g/.test(n)?"G":"D"}
function famOf(v){const n=normName(v);if(!n)return"";for(const [k,l] of Object.entries(FAM))if(normName(l)===n||normName(l).replace("techniques ","")===n)return k;
  return /sanction/.test(n)?"san":/ne ?waza|sol/.test(n)?"nw":/contre/.test(n)?"ctr":/arriere/.test(n)?"arr":/balay/.test(n)?"bal":/avant/.test(n)?"avt":"aut"}
function typeOf(v){const n=normName(v);return /^ippon/.test(n)?"I":/^waza/.test(n)?"W":/^yuko/.test(n)?"Y":/^shido/.test(n)?"S":/^hansoku/.test(n)?"H":""}
function timeOf(v){v=String(v||"").trim();if(!v)return null;const m=v.match(/^(\d{1,2})\D+(\d{1,2})/);if(m)return +m[1]*60+ +m[2];const t=parseT(v);return Number.isNaN(t)?null:t}
// Feuilles de combats : l'onglet « Combats », ou tout onglet avec les colonnes Adversaire + Actions (un onglet par athlète).
function combatRows(X,wb){
  const out=[];
  for(const n of wb.SheetNames){const nn=normName(n);if(/^(codes|listes|mode d|aide|synthese|actions|competitions)/.test(nn))continue;
    const rows=X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:""});const h=(rows[0]||[]).map(normName);
    const hasA=h.some(k=>k==="actions"||k.startsWith("actions "));if(nn!=="combats"&&!(hasA&&h.includes("adversaire")))continue;
    let last={comp:"",cat:""};
    for(const r of rows.slice(1)){if(!r.some(c=>norm(c)!==""))continue;const o={};h.forEach((k,i)=>{if(k&&!(k in o))o[k]=norm(r[i])});
      if(!pick(o,"Athlète","Athlete")&&nn!=="combats")o["athlete"]=String(n).trim();
      const cn=pick(o,"Compétition","Competition");if(cn){if(cn!==last.comp)last={comp:cn,cat:""};}else if(last.comp)o["competition"]=last.comp;
      const ct=pick(o,"Catégorie","Categorie");if(ct)last.cat=ct;else if(last.cat)o["categorie"]=last.cat;
      out.push(o)}}
  return out;
}
function parseAppBook(X,wb){
  const fRows=combatRows(X,wb);if(!fRows.length)return null;
  const cRows=sheetObjs(X,wb,["Compétitions","Competitions"]),aRows=sheetObjs(X,wb,["Actions"]);
  const by={};const getA=a=>by[a]=by[a]||{sheet:"Modèle Excel (Compétitions · Combats · Actions)",athlete:a,comps:[],bad:[],map:{},newTechs:{}};
  const SIMPLE=/^(seniors?|juniors?|u21|cadet(te)?s?|u18|cadets u18|veterans?|minimes?|u15)$/;
  const catNorm=v=>{v=String(v||"").trim();return !v?"":SIMPLE.test(normName(v))?catOf(v):v};
  const catKey=v=>normName(catNorm(v));
  const getC=(A,name,cat)=>{const k=normName(name)+"|"+catKey(cat);if(A.map[k])return A.map[k];
    if(!cat){const any=A.comps.find(c=>normName(c.name)===normName(name));if(any)return any}
    const c=A.map[k]={name,date:"",lieu:"",cat:cat?catNorm(cat):catOf(name),dur:4,place:"",fights:[]};A.comps.push(c);return c};
  for(const r of cRows){const name=pick(r,"Compétition","Competition"),ath=pick(r,"Athlète","Athlete");if(!name||!ath)continue;const c=getC(getA(ath),name,pick(r,"Catégorie","Categorie"));
    c.date=pick(r,"Date")||c.date;c.lieu=pick(r,"Lieu")||c.lieu;c.dur=+pick(r,"Durée (min)","Durée")||c.dur;c.place=placeOf(pick(r,"Classement"))||c.place}
  const fk={};
  for(const r of fRows){const ath=pick(r,"Athlète","Athlete"),cn=pick(r,"Compétition","Competition");if(!ath||!cn)continue;const A=getA(ath),C=getC(A,cn,pick(r,"Catégorie","Categorie")),ck=catKey(C.cat);
    const n=pick(r,"N°","N","Numéro"),opp=pick(r,"Adversaire"),dur=+pick(r,"Durée (min)","Durée");
    const f={n:+n||n,round:pick(r,"Tour"),opp,country:pick(r,"Pays").toUpperCase(),lat:latOf(pick(r,"Garde")),res:/^v/i.test(pick(r,"Résultat","Resultat"))?"V":"D",ev:[],note:pick(r,"Note"),dur:dur&&dur!==C.dur?dur:null};
    const pl=placeOf(pick(r,"Classement"));if(pl)C.place=pl;const dt=pick(r,"Date");if(dt&&!C.date)C.date=dt;const li=pick(r,"Lieu");if(li&&!C.lieu)C.lieu=li;
    const txt=pick(r,"Actions","Actions du combat","Déroulé");
    if(txt){for(const part of txt.split(/[;\n|]+/).map(x=>norm(x)).filter(Boolean)){
      const em=part.match(/^([MP])(?:\s*-\s*|\s+)(.*)$/i);const p2=em&&parseEvent(em[1].toUpperCase(),em[2]);
      if(!p2){A.bad.push(`n°${n||"?"} ${opp} : « ${part} » non compris (commence par M ou P, puis I/W/Y/S/H)`);continue}
      f.ev.push(...p2.evs);if(!p2.known)f.unk=(f.unk||0)+1}}
    C.fights.push(f);for(const c2 of [ck,""]){fk[[normName(ath),normName(cn),c2,normName(n||opp)].join("|")]=fk[[normName(ath),normName(cn),c2,normName(n||opp)].join("|")]||f;if(opp)fk[[normName(ath),normName(cn),c2,"opp "+normName(opp)].join("|")]=fk[[normName(ath),normName(cn),c2,"opp "+normName(opp)].join("|")]||f}}
  for(const r of aRows){const ath=pick(r,"Athlète","Athlete"),cn=pick(r,"Compétition","Competition"),n=pick(r,"N°","N","Numéro"),opp=pick(r,"Adversaire"),ck=catKey(pick(r,"Catégorie","Categorie"));
    const f=fk[[normName(ath),normName(cn),ck,normName(n||opp)].join("|")]||(opp&&fk[[normName(ath),normName(cn),ck,"opp "+normName(opp)].join("|")]);
    const A=getA(ath);if(!f){A.bad.push(`Action sans combat correspondant : ${ath} · ${cn} · n°${n||"?"}`);continue}
    const t=typeOf(pick(r,"Score"));if(!t){A.bad.push(`Score non reconnu « ${pick(r,"Score")} » (${ath} · n°${n})`);continue}
    const san=t==="S"||t==="H",lab=pick(r,"Technique","Motif");let k=san?"sautre":"autre";
    if(lab){const hit=TECH.find(x=>normName(x[1])===normName(lab)&&(san?x[2]==="san":x[2]!=="san"))||TECH.find(x=>normName(x[1])===normName(lab));
      if(hit)k=hit[0];else if(/^divers/i.test(normName(lab)))k=san?"sautre":"autre";else{k="new:"+lab;A.newTechs[lab]=san?"san":(famOf(pick(r,"Famille"))||"aut")}}
    f.ev.push({s:/^m/i.test(pick(r,"Côté","Cote"))?"M":"P",t,k,tm:timeOf(pick(r,"Temps")),gs:/^(oui|o|x|1|vrai|true|gs)$/i.test(pick(r,"Golden score","GS"))})}
  return Object.values(by).filter(a=>a.comps.length).map(a=>{a.comps=a.comps.filter(c=>c.fights.length);return a}).filter(a=>a.comps.length);
}
let IMP=null;
async function readImport(file){
  try{await loadLib(LIB_XLSX)}catch(e){toast("Impossible de charger le module Excel");return}
  const X=window.XLSX;let wb;try{wb=X.read(await file.arrayBuffer(),{type:"array",cellStyles:true})}catch(e){toast("Fichier illisible");return}
  let res=parseAppBook(X,wb);
  if(!res){res=[];for(const n of wb.SheetNames){const p=parseCoachSheet(n,wb.Sheets[n],X);if(p)res.push(p)}}
  if(!res.length){toast("Aucun combat reconnu dans ce fichier");return}
  const known=athRecs().map(a=>a.name);
  res.forEach(a=>{const hit=known.find(k=>k.toLowerCase()===a.athlete.toLowerCase()||k.toLowerCase().startsWith(a.athlete.toLowerCase()+" "));if(hit)a.athlete=hit;a.on=true;a.replace=known.includes(a.athlete)});
  IMP=res;renderImport();openPanel("impPanel");
}
function renderImport(){
  if(!IMP){$("impBody").innerHTML="";return}
  $("impBody").innerHTML=IMP.map((a,i)=>{const nf=a.comps.reduce((s,c)=>s+c.fights.length,0),ne=a.comps.reduce((s,c)=>s+c.fights.reduce((t,f)=>t+f.ev.length,0),0),unk=a.comps.reduce((s,c)=>s+c.fights.reduce((t,f)=>t+(f.unk||0),0),0);
    const exists=athRecs().some(r=>r.name===a.athlete);
    return`<div class="impa"><label class="ck"><input type="checkbox" data-ion="${i}" ${a.on?"checked":""}> Importer l'onglet « ${esc(a.sheet)} »</label>
    <div class="row"><div><label>Athlète</label><input data-iname="${i}" value="${esc(a.athlete)}" list="athList"></div></div>
    <p class="note"><b>${a.comps.length}</b> compétitions · <b>${nf}</b> combats · <b>${ne}</b> actions${a.newTechs&&Object.keys(a.newTechs).length?` · <b>${Object.keys(a.newTechs).length}</b> nouvelle(s) technique(s) ajoutée(s) à la base : ${esc(Object.keys(a.newTechs).join(", "))}`:""}${unk?` · <span class="danger">${unk} technique${unk>1?"s":""} non reconnue${unk>1?"s":""} (classée${unk>1?"s":""} en « Autre »)</span>`:""}</p>
    ${exists?`<label class="ck"><input type="checkbox" data-irep="${i}" ${a.replace?"checked":""}> Remplacer les combats déjà enregistrés pour ${esc(a.athlete)} (évite les doublons)</label>`:""}
    <details><summary class="note">Voir le détail</summary>${a.comps.map(c=>`<p class="step">${esc(c.name)} · ${esc(c.cat)}${c.place?" · "+esc(PLACES[c.place]):""}</p>${c.fights.map(f=>`<div class="note">${f.res} · ${esc(f.opp||"?")} (${esc(f.country||"?")}) · ${esc(LAT[f.lat])} · ${f.ev.filter(e=>e.t!=="S").map(e=>`${e.s==="M"?"+":"−"}${TYPES[e.t]} ${esc(String(e.k).startsWith("new:")?e.k.slice(4):TK[e.k]?TK[e.k].l:"")} ${fmtT(e)}`).join(", ")||"sans score"}${f.ev.some(e=>e.t==="S")?` · ${f.ev.filter(e=>e.t==="S").length} shido(s)`:""}</div>`).join("")}`).join("")}
    ${a.bad.length?`<p class="step danger">Lignes ignorées (${a.bad.length})</p>${a.bad.map(l=>`<div class="note">${esc(l)}</div>`).join("")}`:""}</details></div>`}).join("");
}
async function doImport(btn){
  const sel=IMP.filter(a=>a.on&&a.athlete.trim());if(!sel.length){toast("Rien de sélectionné");return}
  btn.disabled=true;
  try{
    const tmap={};for(const a of sel)for(const [lab,fam] of Object.entries(a.newTechs||{}))if(!(lab in tmap))tmap[lab]=await addTech(lab,fam);
    for(const a of sel)for(const c of a.comps)for(const f of c.fights)for(const e of f.ev)if(String(e.k).startsWith("new:"))e.k=tmap[e.k.slice(4)]||(e.t==="S"||e.t==="H"?"sautre":"autre");
    const batch=uid("b"),docs={athletes:[],events:[],comps:[],fights:[]},deleted={};const evMade={};let o=Date.now();
    const evFor=c=>{const k=normName(c.name);let e=evMade[k]||(S.events||[]).find(x=>normName(x.name)===k);
      if(!e){e={id:uid("e"),name:c.name,date:c.date||"",lieu:c.lieu||"",ord:o++};docs.events.push(e)}evMade[k]=e;return e};
    for(const a of sel){const name=a.athlete.trim();
      if(!(S.athletes||[]).some(x=>x.name===name)&&!docs.athletes.some(x=>x.name===name))docs.athletes.push({id:uid("a"),name,weight:"",lat:""});
      if(a.replace){const old=S.comps.filter(c=>c.athlete===name),ids=new Set(old.map(c=>c.id));
        (deleted.fights=deleted.fights||[]).push(...S.fights.filter(f=>ids.has(f.compId)));(deleted.comps=deleted.comps||[]).push(...old)}
      for(const c of a.comps){const cid=uid("c"),ev=evFor(c);docs.comps.push({id:cid,athlete:name,evtId:ev.id,name:ev.name,date:ev.date||"",cat:c.cat,dur:c.dur||4,place:c.place||"",ord:o++});
        for(const f of c.fights){const {unk,latGuess,...rest}=f;docs.fights.push(Object.assign(rest,{id:uid("f"),compId:cid,ord:o++}))}}
    }
    await runImport({batch,label:"Import Excel · "+sel.map(a=>a.athlete.trim()).join(", "),docs,deleted,progress:(n,t)=>{btn.textContent=`Import… ${Math.round(n/t*100)} %`}});
    IMP=null;openPanel(null);F.ath=sel.length===1?sel[0].athlete.trim():"";F.cat="";F.comp="";renderAll();toast("Import terminé · annulable dans « Imports »");
  }catch(e){toast("Import interrompu : "+(e&&e.code||"erreur")+" · « Imports » permet de revenir en arrière")}
  btn.disabled=false;btn.textContent="Importer";
}
// ---------- imports réversibles ----------
const COLS=["athletes","events","techs","comps","fights"];
const importRecs=()=>(S.imports||[]).slice().sort((a,b)=>String(b.at||"").localeCompare(String(a.at||"")));
async function runImport({batch,label,docs,deleted,progress}){
  const counts={};for(const c of COLS)counts[c]=(docs[c]||[]).length;
  const rec={id:batch,label,at:new Date().toISOString(),counts,deleted:deleted||{},undone:false};
  await put("imports",rec,true);                       // la sauvegarde est écrite AVANT toute modification
  const dels=Object.entries(deleted||{}).flatMap(([c,arr])=>arr.map(d=>[c,d.id]));
  const total=dels.length+COLS.reduce((t,c)=>t+counts[c],0);let n=0;const tick=()=>progress&&progress(++n,total);
  for(const [c,id] of dels){await del(c,id,true);tick()}
  for(const c of COLS)for(const d of (docs[c]||[])){await put(c,Object.assign({},d,{batch}),true);tick()}
  if(!db){setTechs(S.techs);saveLocal()}
}
async function undoImport(rec,progress){
  const mine=COLS.flatMap(c=>(S[c]||[]).filter(d=>d.batch===rec.id).map(d=>[c,d.id]));
  const back=Object.entries(rec.deleted||{}).flatMap(([c,arr])=>arr.map(d=>[c,d]));
  const total=mine.length+back.length;let n=0;const tick=()=>progress&&progress(++n,total);
  for(const [c,id] of mine){await del(c,id,true);tick()}
  for(const [c,d] of back){await put(c,d,true);tick()}
  const r=Object.assign({},rec,{undone:true,undoneAt:new Date().toISOString()});await put("imports",r,true);
  if(!db){setTechs(S.techs);saveLocal()}
}
const fdt=x=>{try{return new Date(x).toLocaleString("fr-FR",{dateStyle:"short",timeStyle:"short"})}catch(e){return x||""}};
function renderHist(){
  const recs=importRecs();
  $("histList").innerHTML=recs.length?recs.map(r=>{const c=r.counts||{},d=r.deleted||{},nd=Object.values(d).reduce((t,a)=>t+a.length,0);
    return`<div class="imprec ${r.undone?"off":""}"><div><b>${esc(r.label||r.id)}</b><div class="note">${esc(fdt(r.at))} · ${c.fights||0} combats, ${c.comps||0} participations, ${c.athletes||0} athlètes ajoutés${nd?` · ${nd} éléments remplacés (sauvegardés)`:""}${r.undone?` · <b>annulé</b> le ${esc(fdt(r.undoneAt))}`:""}</div></div>
    <div>${r.undone?"":`<button class="danger" data-undo="${esc(r.id)}">Annuler cet import</button>`}</div></div>`}).join(""):'<p class="note">Aucun import pour l\'instant.</p>';
}
$("hHist").addEventListener("click",()=>{renderHist();openPanel("histPanel")});
$("histList").addEventListener("click",async e=>{const b=e.target.closest("[data-undo]");if(!b)return;const rec=importRecs().find(r=>r.id===b.dataset.undo);if(!rec)return;
  if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Confirmer l'annulation ?";setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent="Annuler cet import"}},4000);return}
  b.disabled=true;try{await undoImport(rec,(n,t)=>{b.textContent=`Annulation… ${Math.round(n/t*100)} %`});F.ath="";F.cat="";F.comp="";renderAll();renderHist();toast("Import annulé : la base est revenue à l'état d'avant")}
  catch(x){toast("Annulation interrompue ("+(x&&x.code||"erreur")+") : relance-la, elle reprendra où elle s'est arrêtée");b.disabled=false;b.textContent="Annuler cet import"}});
// ---------- import préparé (Word « Détail des combats ») ----------
const PREP_URL="imports/word-20261211.json";let PREP=null;
async function loadPrep(){if(GH_MODE)return;try{const r=await fetch(PREP_URL);if(r.ok){PREP=await r.json();renderPrep()}}catch(e){}}
function renderPrep(){
  const box=$("prepCard");if(!PREP){box.classList.add("hide");return}
  const rec=(S.imports||[]).find(r=>r.id===PREP.batch);if(rec&&!rec.undone){box.classList.add("hide");return}
  const cur=COLS.reduce((t,c)=>t+(S[c]||[]).filter(d=>d.batch!==PREP.batch).length,0),s=PREP.summary||{};
  const ready=mode==="local"||(S._loaded===true);
  box.classList.remove("hide");
  box.innerHTML=`<h2>Import prêt : ${esc(PREP.label)}</h2>
   <p class="sub">${s.events} compétitions · ${s.athletes} athlètes · ${s.comps} participations · ${s.fights} combats, lus dans ton document Word. ${cur?`Les ${cur} éléments actuellement en base seront mis de côté (sauvegarde) et restaurables avec « Annuler cet import ».`:"La base est vide."}</p>
   <details><summary class="note">Points à vérifier après import (${(PREP.review||[]).length+(PREP.placeLog||[]).length})</summary>
    ${(PREP.review||[]).map(r=>`<div class="note">• ${esc(r.kind)}${r.ev?` — <i>${esc(r.ev)}</i>`:""} : ${esc(r.line)}</div>`).join("")}
    ${(PREP.placeLog||[]).map(l=>`<div class="note">• ${esc(l)}</div>`).join("")}</details>
   <div class="prepgo"><button class="primary" id="prepGo" ${ready?"":"disabled"}>${ready?(rec?"Réimporter":"Importer maintenant"):"Chargement de la base…"}</button></div>`;
}
$("prepCard").addEventListener("click",async e=>{const b=e.target.closest("#prepGo");if(!b||!PREP)return;b.disabled=true;
  const deleted={};for(const c of COLS){const arr=(S[c]||[]).filter(d=>d.batch!==PREP.batch);if(arr.length)deleted[c]=JSON.parse(JSON.stringify(arr))}
  try{await runImport({batch:PREP.batch,label:PREP.label,docs:PREP.docs,deleted,progress:(n,t)=>{b.textContent=`Import… ${Math.round(n/t*100)} %`}});
    F={ath:"",cat:"",comp:""};renderAll();toast("Import terminé · annulable dans « Imports »")}
  catch(x){toast("Import interrompu ("+(x&&x.code||"erreur")+") : « Imports » → Annuler remet la base à l'état d'avant");b.disabled=false;b.textContent="Reprendre l'import"}});

// ---------- persistence ----------
function saveLocal(){if(GH_MODE==="admin"){adminSaveDraft();return}if(GH_MODE)return;if(mode!=="local")return;try{localStorage.setItem("jstat-data",JSON.stringify(S))}catch(e){}}
async function put(col,obj,silent){const o=JSON.parse(JSON.stringify(obj));delete o.id;
  if(db){try{await db.collection(col).doc(obj.id).set(o)}catch(e){toast(e&&e.code==="quota_exceeded"?"Base pleine : supprime d'anciens combats.":"Enregistrement refusé ("+(e&&e.code||"erreur")+")");throw e}}
  else{const arr=S[col]=S[col]||[];const i=arr.findIndex(x=>x.id===obj.id);if(i>=0)arr[i]=obj;else arr.push(obj);if(!silent){saveLocal();renderAll()}}}
async function del(col,id,silent){if(db){await db.collection(col).doc(id).delete()}else{S[col]=(S[col]||[]).filter(x=>x.id!==id);if(!silent){saveLocal();renderAll()}}}
function renderAll(){renderPrep();if(!$("histPanel").classList.contains("hide"))renderHist();renderFilters();renderKpis();if(view==="stats")renderStats();if(view==="combats")renderCombats();renderCompSelect()}
function show(v){const VIEWS=GH_MODE==="athlete"?["stats","saisie","combats","h2h"]:["stats","saisie","combats"];view=VIEWS.includes(v)?v:"stats";["stats","saisie","combats","h2h"].forEach(x=>{if(!$("v-"+x))return;$("v-"+x).classList.toggle("hide",x!==view);$("t-"+x).classList.toggle("on",x===view)});if(view==="h2h"){renderH2H();return}
  if(view==="h2h")renderH2H();if(view==="stats")renderStats();if(view==="combats")renderCombats();if(view==="saisie"){renderCompSelect();renderBuilder();renderDraft()}}
// ---------- events ----------
["fAth","fCat","fComp"].forEach(id=>$(id).addEventListener("change",e=>{const k={fAth:"ath",fCat:"cat",fComp:"comp"}[id];F[k]=e.target.value;
  if(k==="ath"){delete F.grp;delete F.grpLbl;if(F.ath.startsWith("g:")){const g=GRP_OPTS[F.ath];F.ath="";if(g){F.grp=g.names;F.grpLbl=g.label;F.grpKey=e.target.value}}else delete F.grpKey}if(k==="ath"){F.cat="";F.comp="";draft.compId=""}if(k==="cat")F.comp="";try{localStorage.setItem("jstat-filters",JSON.stringify(F))}catch(x){}renderAll()}));
window.addEventListener("hashchange",()=>show(location.hash.slice(1)));
$("sComp").addEventListener("change",e=>{const v=e.target.value;ncOpen=v==="__new";$("newComp").classList.toggle("hide",!ncOpen);if(!ncOpen){draft.compId=v;renderDraft()}});
$("ncEvt").addEventListener("change",e=>{ncEvtTouched=true;$("ncNew").classList.toggle("hide",e.target.value!=="__new")});
$("ncSave").addEventListener("click",async()=>{const ath=$("ncAth").value.trim();if(!ath){toast("Renseigne l'athlète");return}
  let ev=$("ncEvt").value==="__new"?null:evtOf($("ncEvt").value);
  try{
    if(!ev){const name=$("ncName").value.trim();if(!name){toast("Donne un nom à la compétition");return}
      ev=(S.events||[]).find(x=>normName(x.name)===normName(name))||null;
      if(!ev){ev={id:uid("e"),name,date:$("ncDate").value,lieu:$("ncLieu").value.trim(),ord:Date.now()};await put("events",ev,true)}}
    const dup=S.comps.find(c=>c.athlete===ath&&c.evtId===ev.id&&c.cat===$("ncCat").value);
    if(dup){draft.compId=dup.id;ncOpen=false;ncEvtTouched=false;$("newComp").classList.add("hide");F.ath=ath;renderAll();renderDraft();toast("Déjà inscrit : compétition sélectionnée");return}
    if(!athletes().includes(ath))await put("athletes",{id:uid("a"),name:ath,weight:"",lat:""},true);
    const c={id:uid("c"),athlete:ath,evtId:ev.id,name:ev.name,date:ev.date||"",cat:$("ncCat").value,dur:+$("ncDur").value,place:$("ncPlace").value,ord:Date.now()};
    draft.compId=c.id;F.ath=ath;["ncName","ncDate","ncLieu"].forEach(i=>$(i).value="");ncOpen=false;ncEvtTouched=false;$("newComp").classList.add("hide");await put("comps",c,true);saveLocal();renderAll();renderDraft();toast("Athlète inscrit à "+ev.name)
  }catch(x){}});
document.querySelectorAll(".side [data-s]").forEach(b=>b.addEventListener("click",()=>{B.s=b.dataset.s;renderBuilder()}));
$("bType").addEventListener("click",e=>{const t=e.target.closest("[data-t]");if(!t)return;const was=B.t==="S"||B.t==="H";B.t=t.dataset.t;const is=B.t==="S"||B.t==="H";if(was!==is)B.k="";renderBuilder()});
$("bFams").addEventListener("click",e=>{const t=e.target.closest("[data-f]");if(t){B.fam=t.dataset.f;$("newTech").classList.add("hide");renderBuilder()}});
$("bTech").addEventListener("click",e=>{
  if(e.target.closest("#bOther")){const isSan=B.t==="S"||B.t==="H";
    $("ntFam").innerHTML=Object.entries(FAM).filter(([k])=>isSan?k==="san":k!=="san").map(([k,v])=>`<option value="${k}" ${k===(isSan?"san":B.fam)?"selected":""}>${v}</option>`).join("");
    $("newTech").classList.remove("hide");$("ntName").value="";$("ntName").focus();return}
  const t=e.target.closest("[data-k]");if(t){B.k=t.dataset.k;renderBuilder();$("bTime").focus()}});
const normName=x=>String(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
async function addTech(label,fam){
  label=String(label||"").replace(/\s+/g," ").trim();if(!label)return null;
  const hit=TECH.find(t=>normName(t[1])===normName(label));if(hit)return hit[0];
  const id="x"+uid("t");await put("techs",{id,l:label,f:FAM[fam]?fam:"aut",ord:Date.now()},true);
  if(!db){setTechs(S.techs);saveLocal()}else{S.techs=(S.techs||[]).concat([{id,l:label,f:fam}]);setTechs(S.techs)}
  return id}
$("ntAdd").addEventListener("click",async()=>{const name=$("ntName").value.trim();if(!name){toast("Donne un nom à la technique");return}
  const b=$("ntAdd");b.disabled=true;
  try{const k=await addTech(name,$("ntFam").value);if(k){const f=TK[k].f;if(f!=="san")B.fam=f;B.k=k;$("newTech").classList.add("hide");renderBuilder();toast("Technique ajoutée : "+TK[k].l);$("bTime").focus()}}catch(x){}
  b.disabled=false});
$("ntName").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("ntAdd").click()}});
$("ntCancel").addEventListener("click",()=>$("newTech").classList.add("hide"));
$("bGs").addEventListener("click",()=>{B.gs=!B.gs;renderBuilder()});
$("bTime").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("bAdd").click()}});
$("bAdd").addEventListener("click",()=>{
  if(!B.t){toast("Choisis le type de score");return}
  const tm=parseT($("bTime").value);if(Number.isNaN(tm)){toast("Temps invalide (ex. 346 pour 3:46)");return}
  const D=effDur();if(tm!=null&&!B.gs&&tm>D*60){toast(`Plus de ${D}:00 sur un combat de ${D} min : active Golden score`);return}
  draft.ev.push({s:B.s,t:B.t,k:B.k||(B.t==="S"||B.t==="H"?"sautre":"autre"),tm,gs:B.gs});
  B.t="";B.k="";$("bTime").value="";renderBuilder();renderTimeline()});
$("tl").addEventListener("click",e=>{const t=e.target.closest("[data-del]");if(t){draft.ev.splice(+t.dataset.del,1);renderTimeline()}});
$("dLat").addEventListener("click",e=>{const t=e.target.closest("[data-l]");if(t){draft.lat=t.dataset.l;renderDraft()}});
$("dDur").addEventListener("click",e=>{const t=e.target.closest("[data-d]");if(t){draft.dur=+t.dataset.d===compDur(draft.compId)?null:+t.dataset.d;renderDraft()}});
document.querySelectorAll("#dRes button").forEach(b=>b.addEventListener("click",()=>{draft.res=draft.res===b.dataset.r?"":b.dataset.r;renderTimeline()}));
[["dN","n"],["dRound","round"],["dOpp","opp"],["dCty","country"],["dNote","note"]].forEach(([id,k])=>$(id).addEventListener("input",e=>{draft[k]=k==="country"?e.target.value.toUpperCase():e.target.value}));
$("dReset").addEventListener("click",()=>{newDraft();B={s:"M",t:"",k:"",fam:"avt",gs:false};renderBuilder();renderDraft()});
$("dSave").addEventListener("click",async()=>{
  if(!draft.compId||!compOf(draft.compId)){toast("Choisis ou crée la compétition");return}
  const res=draft.res||suggest(draft);if(!res){toast("Indique victoire ou défaite");return}
  const old=draft.id&&S.fights.find(f=>f.id===draft.id);
  const f=Object.assign({},draft,{id:draft.id||uid("f"),res,ord:old?old.ord:Date.now()});
  const btn=$("dSave");btn.disabled=true;
  try{await put("fights",f);toast(draft.id?"Combat mis à jour":"Combat enregistré");const c=draft.compId;const nn=+draft.n;newDraft(c);if(nn&&!old)draft.n="";renderDraft();renderKpis()}catch(e){}
  btn.disabled=false});
$("v-combats").addEventListener("click",async e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.id==="csv"){try{await navigator.clipboard.writeText(csv());toast("CSV copié : colle-le dans Excel")}catch(x){toast("Copie refusée par le navigateur")}return}
  if(b.dataset.edit){const f=S.fights.find(x=>x.id===b.dataset.edit);if(f){draft=JSON.parse(JSON.stringify(f));draft.ev=draft.ev||[];location.hash="saisie"}return}
  if(b.dataset.addto){newDraft(b.dataset.addto);location.hash="saisie";return}
  const id=b.dataset.delf||b.dataset.delc;if(!id)return;
  if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Confirmer ?";setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent=b.dataset.delf?"Suppr.":"Supprimer la compétition"}},3000);return}
  try{await del(b.dataset.delf?"fights":"comps",id);toast("Supprimé")}catch(x){toast("Suppression refusée")}});
$("v-combats").addEventListener("change",async e=>{const d=e.target.dataset,id=d.place||d.cdur;if(!id)return;const c=compOf(id);if(!c)return;
  const ch=d.place?{place:e.target.value}:{dur:+e.target.value};
  try{await put("comps",Object.assign({},c,ch));toast(d.place?"Classement enregistré":"Durée enregistrée")}catch(x){}});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>{IMP=null;openPanel(null)}));
$("hAth").addEventListener("click",()=>{renderAthPanel();openPanel("athPanel");$("naName").focus()});
$("hImp").addEventListener("click",()=>$("impFile").click());
$("impFile").addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";if(f)readImport(f)});
$("naAdd").addEventListener("click",async()=>{const name=$("naName").value.trim();if(!name){toast("Le nom est obligatoire");return}if(athletes().includes(name)){toast("Ce nom existe déjà");return}
  const okN=(S.athletes||[]).length;await saveAth({name,weight:$("naWeight").value.trim(),lat:$("naLat").value,lic:$("naLic").value},null);if((S.athletes||[]).length===okN)return;$("naLic").value="";F.ath=name;F.cat="";F.comp="";draft.compId="";$("naName").value="";$("naWeight").value="";renderAll();renderAthPanel()});
$("athList2").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.licedit!=null){const inp=b.parentNode.querySelector("input");inp.readOnly=false;inp.classList.remove("lockd");b.remove();inp.focus();inp.select();return}const i=+(b.dataset.asave??b.dataset.adel);const rec=athRecs()[i];if(!rec)return;
  if(b.dataset.asave!=null){const row=b.closest(".athrow");const v=k=>row.querySelector(`[data-af="${k}"]`).value;await saveAth({name:v("name"),weight:v("weight"),lat:v("lat"),lic:v("lic")},rec)}
  else if(rec.id){if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Confirmer ?";return}await del("athletes",rec.id);renderAthPanel();toast("Athlète supprimé")}});
$("impBody").addEventListener("change",e=>{const d=e.target.dataset;if(d.ion!=null)IMP[+d.ion].on=e.target.checked;if(d.irep!=null)IMP[+d.irep].replace=e.target.checked;
  if(d.iname!=null){IMP[+d.iname].athlete=e.target.value;IMP[+d.iname].replace=athRecs().some(r=>r.name===e.target.value.trim());renderImport()}});
$("impGo").addEventListener("click",e=>doImport(e.currentTarget));
// ================== Version GitHub : espace athlète (code) et espace administrateur (mot de passe) ==================
// Tout ce qui est publié dans le dépôt est chiffré (AES-GCM, clé dérivée par PBKDF2) : sans le code d'un athlète,
// son fichier est illisible ; sans le mot de passe administrateur, la base complète l'est aussi.
const GH_MODE=document.body.dataset.mode||"";
let TEAMV=false;const ATHV=()=>GH_MODE==="athlete"&&!TEAMV; // TEAMV : code entraîneur, vue « Toute l'équipe » dans l'espace athlète            // "athlete" | "admin" | "" (page d'origine)
const GH_REPO={owner:"teamtahitijudo",repo:"statistic",branch:"main"};
const GH_SALT="teamtahitijudo/statistic · v1";            // sel public commun aux codes athlètes
const GH_ITER_CODE=310000,GH_ITER_ADMIN=600000;
const CODE_ABC="ABCDEFGHJKMNPQRSTUVWXYZ23456789";       // sans 0/O, 1/I/L
const te=new TextEncoder(),td=new TextDecoder();
const b64=u8=>{let s="";for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hex=u8=>[...u8].map(x=>x.toString(16).padStart(2,"0")).join("");
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const normCode=s=>String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/O/g,"0").replace(/[IL]/g,"1");
function newCode(){const r=rnd(8);let s="";for(const x of r)s+=CODE_ABC[x%CODE_ABC.length];return s.slice(0,4)+"-"+s.slice(4)}
async function pbkdf2(secret,salt,iter,bits){const k=await crypto.subtle.importKey("raw",te.encode(secret),"PBKDF2",false,["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:typeof salt==="string"?te.encode(salt):salt,iterations:iter},k,bits))}
const aesKey=raw=>crypto.subtle.importKey("raw",raw,"AES-GCM",false,["encrypt","decrypt"]);
async function seal(key,obj){const iv=rnd(12);const ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,te.encode(JSON.stringify(obj))));return{iv:b64(iv),ct:b64(ct)}}
async function unseal(key,box){const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(box.iv)},key,unb64(box.ct));return JSON.parse(td.decode(pt))}
// code athlète -> {clé, nom de fichier}
const CODE_CACHE=new Map();
async function codeKeys(code){const n=normCode(code);if(CODE_CACHE.has(n))return CODE_CACHE.get(n);const r=await codeKeys0(n);CODE_CACHE.set(n,r);return r}
async function codeKeys0(code){const bits=await pbkdf2(normCode(code),GH_SALT,GH_ITER_CODE,384);return{key:await aesKey(bits.slice(0,32)),file:"data/a/"+hex(bits.slice(32,48))+".json"}}
async function adminKey(pass,salt,iter){return aesKey(await pbkdf2(pass,salt,iter||GH_ITER_ADMIN,256))}
const fetchJSON=async u=>{const r=await fetch(u+"?t="+Date.now(),{cache:"no-store"});if(!r.ok)throw Object.assign(new Error("http "+r.status),{status:r.status});return r.json()};

// ---------- écran de connexion commun ----------
function ghLogin({title,sub,label,type,btn,onSubmit,extra}){
  const box=document.createElement("div");box.id="ghLogin";box.className="ghlogin";
  box.innerHTML=`<form class="card" autocomplete="off"><img class="logo" src="logo.png" alt="Fédération Polynésienne de Judo"><div class="siteName">Fenua Judo Stats</div><h1>${esc(title)}</h1><p class="sub">${sub}</p>
    <label for="ghIn">${esc(label)}</label><div class="pwRow"><input id="ghIn" type="${type}" ${type==="text"?'autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH"':'autocomplete="current-password"'} required>${type==="password"?`<button type="button" class="pwEye" onclick="const i=document.getElementById('ghIn'),s=i.type==='password';i.type=s?'text':'password';this.textContent=s?'Masquer':'Afficher';this.setAttribute('aria-pressed',s)" aria-pressed="false">Afficher</button>`:""}</div>
    <p class="ghErr" id="ghErr" role="alert"></p><button class="primary" id="ghGo" type="submit">${esc(btn)}</button>${extra||""}</form>`;
  document.body.appendChild(box);document.body.classList.add("locked");setTimeout(()=>$("ghIn").focus(),50);
  box.querySelector("form").addEventListener("submit",async e=>{e.preventDefault();const b=$("ghGo"),v=$("ghIn").value;if(!v.trim())return;
    b.disabled=true;const t=b.textContent;b.textContent="Ouverture…";$("ghErr").textContent="";
    try{await onSubmit(v);box.remove();document.body.classList.remove("locked")}catch(x){$("ghErr").textContent=x&&x.message||"Erreur";b.disabled=false;b.textContent=t;$("ghIn").select()}});
}

// ================== ESPACE ATHLÈTE ==================
let TEAM_PRE=null,SEL_TEAM=null;
async function athleteBoot(){
  document.body.classList.add("ro");mode="local";
  const open=async code=>{
    if(normCode(code).length<8)throw new Error("Le code fait 8 caractères (ex. ABCD-EFGH).");TEAMV=false;
    const {key,file}=await codeKeys(code);let box;
    try{box=await fetchJSON(file)}catch(x){throw new Error(x.status===404?"Code inconnu. Vérifie-le ou demande-le à ton entraîneur.":"Connexion impossible, réessaie dans un instant.")}
    let B;try{B=await unseal(key,box)}catch(x){throw new Error("Code inconnu. Vérifie-le ou demande-le à ton entraîneur.")}
    if(B.staff){try{sessionStorage.setItem("jstat-staff",code)}catch(e){}return staffPick(B,open)}
    if(B.teamAll){S={athletes:B.athletes,events:B.events||[],techs:B.techs||[],comps:B.comps||[],fights:B.fights||[],imports:[]};setTechs(S.techs);
      REF=B.ref||null;TEAM_PRE=null;SEL_TEAM=null;TEAMV=true;F={ath:"",cat:"",comp:""};try{sessionStorage.setItem("jstat-code",code)}catch(e){}
      if(B.teamPre)TEAM_PRE=B.teamPre;
      let G=null;try{G=JSON.parse(sessionStorage.getItem("jstat-grp")||"null")}catch(e){}
      if(G&&G.names&&G.names.length){
        // moyennes de toute l'équipe gardées comme référence, puis on ne garde que les athlètes du groupe
        if(!B.teamPre){const pre={};for(const c of ["",...new Set(S.comps.map(x=>x.cat))]){F={ath:"",cat:c,comp:""};const t=teamIndicators();if(t)pre[c]=t}F={ath:"",cat:"",comp:""};TEAM_PRE=pre}
        const keep=new Set(G.names),cids=new Set(S.comps.filter(c=>keep.has(c.athlete)).map(c=>c.id));
        S.athletes=S.athletes.filter(a=>keep.has(a.name));S.comps=S.comps.filter(c=>cids.has(c.id));S.fights=S.fights.filter(f=>cids.has(f.compId));
        const ev=new Set(S.comps.map(c=>c.evtId));S.events=S.events.filter(e=>ev.has(e.id))}
      $("ghWho").innerHTML=`<b>${G&&G.names&&G.names.length?esc(G.label)+` (${S.athletes.length} athlète${S.athletes.length>1?"s":""})`:B.club?"Tout le club "+esc(B.club):"Toute l'équipe"}</b> · données du ${esc(fdt(B.updated))} <button class="hb" id="ghSw">Changer d'athlète</button><button class="hb" id="ghOut">Se déconnecter</button>`;
      $("ghOut").onclick=()=>{try{sessionStorage.removeItem("jstat-code");sessionStorage.removeItem("jstat-staff");sessionStorage.removeItem("jstat-grp")}catch(e){}location.reload()};
      $("ghSw").onclick=()=>{try{sessionStorage.removeItem("jstat-code");sessionStorage.removeItem("jstat-grp")}catch(e){}location.reload()};
      show("stats");renderAll();return}
    S={athletes:[B.ath],events:B.events||[],techs:B.techs||[],comps:B.comps||[],fights:B.fights||[],imports:[]};setTechs(S.techs);
    REF=B.ref||null;TEAM_PRE=B.team||null;SEL_TEAM=B.selTeam||null;F={ath:B.ath.name,cat:"",comp:""};
    try{sessionStorage.setItem("jstat-code",code)}catch(e){}
    let staff=null;try{staff=sessionStorage.getItem("jstat-staff")}catch(e){}
    $("ghWho").innerHTML=`<b>${esc(B.ath.name)}</b> · données du ${esc(fdt(B.updated))} ${staff?`<button class="hb" id="ghSw">Changer d'athlète</button>`:""}<button class="hb" id="ghOut">Se déconnecter</button>`;
    $("ghOut").onclick=()=>{try{sessionStorage.removeItem("jstat-code");sessionStorage.removeItem("jstat-staff");sessionStorage.removeItem("jstat-grp")}catch(e){}location.reload()};
    if(staff)$("ghSw").onclick=()=>{try{sessionStorage.removeItem("jstat-code");sessionStorage.removeItem("jstat-grp")}catch(e){}location.reload()};
    show("stats");renderAll();
  };
  let saved=null,staff=null;try{saved=sessionStorage.getItem("jstat-code");staff=sessionStorage.getItem("jstat-staff")}catch(e){}
  if(saved){try{await open(saved);return}catch(e){}}
  if(staff){try{await open(staff);return}catch(e){}}
  ghLogin({title:"Mes statistiques de combat",sub:"Entre le code personnel donné par ton entraîneur. Tu verras uniquement tes combats, comparés à la moyenne de l'équipe.",label:"Code athlète",type:"text",btn:"Voir mes stats",onSubmit:open,
    extra:`<p class="note" style="margin-top:14px">Équipe de Polynésie de judo · <a href="admin.html">Espace entraîneur</a></p>`});
}

// code entraîneur : choisir l'athlète à afficher (regroupés par catégorie de poids)
function staffPick(B,open){
  return new Promise(()=>{
    const wk=w=>{const m=String(w||"").replace(/\s/g,"").match(/^([+-])(\d+)/);if(!m)return[3,9999,""];const v=m[1]+m[2],num=+m[2]+(m[1]==="+"?1000:0);
      const F=["-40","-44","-48","-52","-57","-63","-70","-78","+70","+78"],M=["-46","-50","-55","-60","-66","-73","-81","-90","-100","+90","+100"];return[F.includes(v)&&!M.includes(v)?1:2,num,v]};
    const G=new Map();for(const a of B.athletes){const k=wk(a.weight),key=k[0]*100000+k[1],lab=k[0]===3?"Sans catégorie de poids":`${k[0]===1?"Féminines":"Masculins"} · ${k[2]} kg`;if(!G.has(key))G.set(key,{lab,L:[]});G.get(key).L.push(a)}
    const GRPS=[];const grpSec=(t,L,solo)=>L.length?`<fieldset class="stSet"><legend>${t}</legend>${L.map(([nm,names])=>{GRPS.push([nm,names]);return`<label><input type="checkbox" data-g="${GRPS.length-1}"> ${esc(nm)}${solo?"":` <span class="note">(${names.length})</span>`}</label>`}).join("")}</fieldset>`:"";
    const box=document.createElement("div");box.id="ghLogin";box.className="ghlogin";
    box.innerHTML=`<form class="card" autocomplete="off"><img class="logo" src="logo.png" alt="Fédération Polynésienne de Judo"><div class="siteName">Fenua Judo Stats</div><h1>Accès entraîneur${B.club?` · ${esc(B.club)}`:""}</h1><p class="sub">Choisis l'athlète dont tu veux voir les statistiques.</p>
      <label for="stSel">Athlète</label><select id="stSel"><option value="${esc(normCode(sessionStorage.getItem("jstat-staff")||"")+"EQUIPE")}">${B.club?"Tout le club "+esc(B.club):"Toute l'équipe"}</option>${B.allTeam?`<option value="${esc(B.allTeam)}">Toute l'équipe</option>`:""}${[...G.entries()].sort((x,y)=>x[0]-y[0]).map(([,g])=>`<optgroup label="${esc(g.lab)}">${g.L.sort((x,y)=>x.name.localeCompare(y.name,"fr")).map(a=>`<option value="${esc(a.code)}">${esc(a.name)}</option>`).join("")}</optgroup>`).join("")}</select>
      <p class="ghErr" id="stErr" role="alert"></p><button class="primary" type="submit">Voir ses statistiques</button>
      <div class="stGrp"><h2>Une partie de l'équipe</h2><p class="note">Coche un ou plusieurs groupes, clubs, catégories ou athlètes : les statistiques portent sur tous leurs athlètes réunis, comparés à la moyenne de toute l'équipe de Polynésie.</p>
       ${grpSec("Groupes",(B.groups||[]).filter(g=>g.members.length).map(g=>[g.name,g.members]))}
       ${B.club?"":grpSec("Clubs",[...new Set(B.athletes.map(a=>a.club).filter(Boolean))].sort((x,y)=>x.localeCompare(y,"fr")).map(c=>[c,B.athletes.filter(a=>a.club===c).map(a=>a.name)]))}
       ${grpSec("Catégories de poids",[...G.entries()].sort((x,y)=>x[0]-y[0]).map(([,g])=>[g.lab,g.L.map(a=>a.name)]))}
       <details class="stAth"><summary>Athlètes (à ajouter un par un)</summary>${grpSec("Athlètes",[...G.entries()].sort((x,y)=>x[0]-y[0]).flatMap(([,g])=>g.L.slice().sort((x,y)=>x.name.localeCompare(y.name,"fr")).map(a=>[a.name,[a.name]])),true)}</details>
       <button type="button" class="primary" id="stGo">Voir ce groupe</button></div>
      <p class="note" style="margin-top:14px"><a href="#" id="stOut">Se déconnecter</a></p></form>`;
    document.querySelectorAll("#ghLogin").forEach(x=>x.remove());document.body.appendChild(box);document.body.classList.add("locked");
    $("stOut").onclick=e=>{e.preventDefault();try{sessionStorage.removeItem("jstat-staff");sessionStorage.removeItem("jstat-code")}catch(x){}location.reload()};
    $("stGo").onclick=async()=>{const sel=[...box.querySelectorAll("input[data-g]:checked")].map(i=>GRPS[+i.dataset.g]);if(!sel.length){$("stErr").textContent="Coche au moins un groupe.";return}
      const names=[...new Set(sel.flatMap(x=>x[1]))];try{sessionStorage.setItem("jstat-grp",JSON.stringify({label:sel.map(x=>x[0]).join(" + "),names}))}catch(x){}
      try{await open(normCode(sessionStorage.getItem("jstat-staff")||"")+"EQUIPE");box.remove();document.body.classList.remove("locked")}catch(x){$("stErr").textContent=x&&x.message||"Erreur"}};
    box.querySelector("form").addEventListener("submit",async e=>{e.preventDefault();try{sessionStorage.removeItem("jstat-grp")}catch(x){}try{await open($("stSel").value);box.remove();document.body.classList.remove("locked")}catch(x){$("stErr").textContent=x&&x.message||"Erreur"}});
  });
}

// ---------- rythme du combat (page Statistiques) : présentation du modèle, + combats courts / longs ----------
function rythmeMain(){
  try{
    const d=selData();SELC.setData(d);const F2={ev:F.comp?evtName(F.comp):"",cat:F.cat||""};
    let me,T=null;
    if(ATHV()){const a=d.ath[0];if(!a)return"";me=Object.assign({nm:a.name},SELC.one(a,F2));const key=F2.ev?"e:"+F2.ev:F2.cat?"c:"+F2.cat:"";T=SEL_TEAM&&SEL_TEAM[key]||null}
    else if(F.ath){const a=d.ath.find(x=>x.name===F.ath);if(!a)return"";me=Object.assign({nm:a.name},SELC.one(a,F2));T=SELC.team(F2)}
    else if(F.grp){T=SELC.team(F2);SELC.setData(Object.assign({},d,{ath:d.ath.filter(a=>F.grp.includes(a.name))}));const t=SELC.team(F2);SELC.setData(d);if(!t)return"";me=Object.assign({nm:F.grpLbl},t)}
    else{const t=SELC.team(F2);if(!t)return"";me=Object.assign({nm:"Équipe"},t)}
    return SELC.rythmeCard(me,T);
  }catch(e){console.error(e);return`<p class="note">Rythme indisponible.</p>`}
}

// ---------- profil graphique et export individualisé (espace athlète) ----------
// chiffres clés de l'athlète = rubrique « Chiffres clés » de l'Outil de sélection (même liste, mêmes calculs)
const PROFIL_CRIT=SELC.CRIT.filter(c=>c[1]==="key"||c[1]==="axe").map(c=>c[0]);
function athleteKpis(){
  const F2={ev:F.comp?evtName(F.comp):"",cat:F.cat||""},d=athData(),a=d.ath[0];
  if(!a){$("kpis").innerHTML="";return}
  const me=SELC.one(a,F2),key=F2.ev?"e:"+F2.ev:F2.cat?"c:"+F2.cat:"",T=SEL_TEAM&&SEL_TEAM[key];
  $("kpis").innerHTML=SELC.CRIT.filter(c=>(c[1]==="key"||c[1]==="axe")&&c[4]).map(c=>{
    const v=me.v[c[0]],t=T?T.v[c[0]]:null,lab=me.t&&me.t[c[0]],lv=SELC.level(me,T,c);let dl="";
    if(v!=null&&t!=null){const dd=v-t,txt=c[4](Math.abs(dd)).replace(" %"," pts"),eq=c[4](Math.abs(dd))===c[4](0);
      dl=`<em class="kt">Équipe : ${esc(c[4](t))}</em>`+(eq?`<em class="kd">= équipe</em>`:`<em class="kd ${c[5]?((dd>0)===(c[5]>0)?"up":"down"):""}">${dd>0?"+":"−"}${txt} vs équipe</em>`)}
    return`${c[0]===SELC.CRIT.find(x=>x[1]==="axe")[0]?`<div class="kpiH">Axes de travail spécifiques à l'identité de jeu</div>`:""}<div class="kpi${c[1]==="axe"?" axe":""}${lv?" lv-"+lv:""}"><b>${esc(c[4](v))}</b><span>${esc(c[2])}${lab?` · <i>${esc(lab)}</i>`:""}</span>${dl}</div>`}).join("")+(T?`<div class="kpiLeg"><span><i style="background:#5fe0a0"></i>Point fort</span><span><i style="background:#ffb35c"></i>Standard</span><span><i style="background:#ff7d8a"></i>Point d'amélioration</span><span><i style="background:#c9c3cd"></i>Moins de 5 combats</span><span>· comparaison avec la moyenne de l'équipe (pourcentages : 10 points d'écart ; autres chiffres : 20 %)</span></div>`:"");
}
let ixChosen=new Set(PROFIL_CRIT),ixMenuCtl=null,ixShown=false;
function athData(){const d=selData();SELC.setData(d);return d}
function athCompare(scope,F2){ // l'athlète et la moyenne de l'équipe sur le même périmètre
  const d=athData(),a=d.ath[0];if(!a)return null;
  const key=F2.ev?"e:"+F2.ev:F2.cat?"c:"+F2.cat:"",T=SEL_TEAM&&(SEL_TEAM[key]||null);
  const A=[];if(T)A.push(Object.assign({nm:"Moyenne de l'équipe",team:true,athIdx:-1},T));
  A.push(Object.assign({nm:a.name,team:false,athIdx:0},SELC.one(a,F2)));return{A,hasTeam:!!T}}
function athleteExtras(){
  // profil : chiffres clés en graphiques, face à la moyenne de l'équipe (filtres de la page)
  const F2={ev:F.comp?evtName(F.comp):"",cat:F.cat||""},R=athCompare("",F2);
  if(R)$("profil").innerHTML=SELC.render(R.A,new Set(PROFIL_CRIT),{vsTeam:true,noTable:true,head:`<h2 class="sx-title">Mon profil · chiffres clés</h2>`});
  // menu Exporter
  const mb=$("xMenu"),mp=$("xMenuP");
  mb.onclick=e=>{e.stopPropagation();mp.hidden=!mp.hidden;mb.setAttribute("aria-expanded",String(!mp.hidden))};
  document.addEventListener("click",()=>{mp.hidden=true;mb.setAttribute("aria-expanded","false")},{once:true});
  $("xSyn").onclick=()=>{mp.hidden=true;openBilan()};
  $("xInd").onclick=()=>{mp.hidden=true;openIx()};
  if(ixShown)openIx();
}
function openIx(){
  ixShown=true;const w=$("ixWrap");w.hidden=false;
  const d=athData(),a=d.ath[0]||{comps:[]};
  const evs=[...new Set(a.comps.map(c=>c.ev))],cats=[...new Set(a.comps.map(c=>c.cat))];
  $("ixEv").innerHTML='<option value="">Toutes les compétitions</option>'+evs.map(e=>`<option>${esc(e)}</option>`).join("");
  $("ixCat").innerHTML='<option value="">Toutes les catégories</option>'+cats.map(e=>`<option>${esc(e)}</option>`).join("");
  ixMenuCtl=SELC.menu($("ixMenu"),ixChosen);
  $("ixClose").onclick=()=>{ixShown=false;w.hidden=true;$("ixOut").innerHTML=""};
  $("ixGo").onclick=()=>{ixMenuCtl.close();showIx()};
  $("ixPdf").onclick=()=>{document.body.classList.add("print-ix");setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove("print-ix"),500)},50)};
  w.scrollIntoView({behavior:"smooth",block:"start"});
}
function showIx(){
  const F2={ev:$("ixEv").value,cat:$("ixCat").value},R=athCompare("",F2);if(!R)return;
  const per=[F2.ev,F2.cat].filter(Boolean).join(" · ")||"toutes les compétitions";
  $("ixOut").innerHTML=SELC.render(R.A,ixChosen,{vsTeam:true,head:`<div class="sx-card sx-print-head"><img src="logo.png" alt="" width="48" height="48"><div><b>${esc(R.A[R.A.length-1].nm)}</b> · ${esc(per)}<br><span class="sx-note">Comparaison avec la moyenne de l'équipe${F2.ev?" sur cette compétition":F2.cat?" dans cette catégorie":""} · ${new Date().toLocaleDateString("fr-FR")}</span></div></div>`});
  $("ixPdf").disabled=false;$("ixOut").scrollIntoView({behavior:"smooth",block:"start"});
}


// ---------- Bilan statistique (espace athlète) : toutes les compétences, code couleur ----------
const BIL_DEN={aBackL:"Trail",aKeepL:"Lead",tTieGS:"TG",vsE:"nE",vsL:"nL",ekD:"nD",ekG:"nG",ekA:"nA",wIppV:"V",tKeep:"F1",tKeepL:"Lead",tBack:"F2",tBackL:"Trail",tTieL:"Tie",tGS:"GS",tSh1MV:"sh1M",tSh1PV:"sh1P",tSh2PV:"sh2P",tSh2MV:"sh2M",cs1:"c60",cs2:"c120",cs3:"c180",cl3:"l180",cl4:"l240"};
const BIL_REL=20; // écart relatif (%) pour les chiffres qui ne sont pas des pourcentages
const BIL_SKIP=new Set(["N","dur","natio","rythme"]);
const BIL_TAC_EXTRA=[["Compétences liées à la durée des combats",["cs1","cs2","cs3","cl3","cl4"]],["Pousser à la faute et éviter les sanctions",["tFaultN","tFaultP","tAvoid"]]];
function bilLevel(it){
  if(it.v==null)return"na";if(it.n!=null&&it.n<TACT_MIN)return"few";if(it.eq==null)return"na";
  if(it.pct){const g=Math.round(it.v-it.eq)*it.dir;return g>=TACT_GAP?"g":g<=-TACT_GAP?"b":"m"}
  if(!it.eq)return it.v?(it.dir>0?"g":"b"):"m";
  const r=(it.v-it.eq)/Math.abs(it.eq)*100*it.dir;return r>=BIL_REL?"g":r<=-BIL_REL?"b":"m";
}
function bilScore(it){if(it.v==null||it.eq==null)return 0;return it.pct?(it.v-it.eq)*it.dir:(it.eq?(it.v-it.eq)/Math.abs(it.eq)*100*it.dir/4:0)}
function bilGap(it){if(it.v==null||it.eq==null)return"";if(it.pct){const d=Math.round(it.v-it.eq);return`${d>0?"+":""}${d} pts`}if(!it.eq)return"";const r=Math.round((it.v-it.eq)/Math.abs(it.eq)*100);return`${r>0?"+":""}${r} %`}
function bilTile(it){
  const lv=it.lv,fv=it.pct?(it.v==null?"–":Math.round(it.v)+"%"):(it.v==null?"–":it.int?String(Math.round(it.v)):fmt(it.v,it.v<1?2:1));
  const fe=it.eq==null?"":it.pct?fp(it.eq):it.int?String(Math.round(it.eq)):fmt(it.eq,it.eq<1?2:1);
  let vis;
  if(it.pct)vis=tactRing(it.v,it.eq,lv);
  else{const mx=Math.max(it.v||0,it.eq||0)*1.15||1;vis=`<div class="bbars"><div><span style="width:${(it.v||0)/mx*100}%;background:${TACT_COL[lv]}"></span></div>${it.eq!=null?`<div class="e"><span style="width:${it.eq/mx*100}%"></span></div>`:""}<b style="color:${lv==="few"||lv==="na"?"var(--ink)":TACT_COL[lv]}">${fv}</b></div>`}
  return`<div class="titem lv-${lv}">${vis}<b>${it.lbl}</b>${it.hint?`<small class="thint">${it.hint}</small>`:""}${it.base?`<span class="note">${it.base}</span>`:""}${it.eq!=null?`<span class="teq"><span class="tdot"></span>Équipe ${fe}${lv!=="few"&&lv!=="na"?` · <i class="${lv}">${bilGap(it)}</i>`:""}</span>`:""}</div>`;
}
// athlète affiché (me) et équipe (T) au format de l'outil de sélection, pour les filtres de la page
function bilCtx(){
  const F2={ev:F.comp?evtName(F.comp):"",cat:F.cat||""};let me=null,T=null;
  if(ATHV()){const AC=athCompare("",F2);if(!AC)return null;me=AC.A[AC.A.length-1];T=AC.hasTeam?AC.A[0]:null}
  else{const d=selData();SELC.setData(d);const a=F.ath?d.ath.find(x=>x.name===F.ath):null;T=SELC.team(F2);if(a)me=Object.assign({nm:a.name},SELC.one(a,F2));
    else if(F.grp){SELC.setData(Object.assign({},d,{ath:d.ath.filter(x=>F.grp.includes(x.name))}));const t=SELC.team(F2);SELC.setData(d);if(t)me=Object.assign({nm:F.grpLbl},t);else{me=T;T=null}}
    else{me=T;T=null}}
  return me?{me,T,F2}:null;
}
function bilCrit(me,T,c){const [id,,lbl,,f,dir]=c,pct=f===SELC.CRIT.find(x=>x[0]==="win")[4];let v=me.v[id],eq=T&&T.v?T.v[id]:null;
  if(pct){v=v==null?null:v*100;eq=eq==null?null:eq*100}
  const dk=BIL_DEN[id],n=dk&&me.s?me.s[dk]:null,extra=me.t&&me.t[id]?me.t[id]:"";
  const it={id,lbl,hint:extra&&/^(sp[0-2])$/.test(id)?extra:"",v,eq,dir:dir||1,pct,int:id==="div",n,base:dk&&n!=null?(n?`${n} combat${n>1?"s":""}`:"jamais rencontré"):""};it.lv=bilLevel(it);return it}
function axeCard(){
  let X=null;try{X=bilCtx()}catch(e){}
  if(!X)return"";const items=SELC.CRIT.filter(c=>c[1]==="axe").map(c=>bilCrit(X.me,X.T,c));
  return`<div class="card wide"><h2>Axes de travail spécifiques à l'identité de jeu</h2><p class="sub">${X.T?"Chaque chiffre est comparé à la moyenne de l'équipe (anneau ou barre grise).":(TEAMV?"Moyenne de l'équipe.":"Moyenne de l'équipe. Choisis un athlète pour voir son code couleur.")}</p>
   ${X.T?`<div class="tleg"><span><i style="border-color:${TACT_COL.g}"></i>Point fort</span><span><i style="border-color:${TACT_COL.m}"></i>Standard</span><span><i style="border-color:${TACT_COL.b}"></i>Point d'amélioration</span><span><i class="few"></i>Moins de ${TACT_MIN} combats</span></div>`:""}
   <div class="tgrid axeG">${items.map(bilTile).join("")}</div></div>`;
}
function bilItems(){
  if(!ATHV()&&!F.ath)return null;const X=bilCtx(),R=report();if(!X||!R.N)return null;
  const {me,T,F2}=X,C=R.cmp,CT=C&&C.tact,fromCrit=c=>bilCrit(me,T,c);
  const crit=id=>fromCrit(SELC.CRIT.find(c=>c[0]===id));
  const sec=[];
  for(const [cat,title] of [["key","Chiffres clés"],["axe","Axes de travail spécifiques à l'identité de jeu"],["eff","Efficacité du système d'attaque"]])
    sec.push({title,groups:[{title:"",items:SELC.CRIT.filter(c=>c[1]===cat&&!BIL_SKIP.has(c[0])&&c[4]).map(fromCrit)}]});
  const tg=TACT_COMP.map(([t,items])=>({title:t,items:items.map(([i,k,lbl,dir,hint])=>{const r=R.tact[i];if(!r)return null;const e=CT?CT[i]:null,n=k==="f"?(r.base??R.N):r.tot;
    const it={lbl,hint,v:k==="f"?(n?r.freq:null):(r.tot?r.win:null),eq:e?(k==="f"?e.freq:e.win):null,dir,pct:true,n,base:k==="f"?`${r.tot} / ${n} combats`:(r.tot?`${r.v} V / ${r.tot} combat${r.tot>1?"s":""}`:"jamais rencontré")};it.lv=bilLevel(it);return it}).filter(Boolean)}));
  for(const [t,ids] of BIL_TAC_EXTRA)tg.push({title:t,items:ids.map(crit)});
  sec.push({title:"Compétences tactiques",groups:tg});
  return{R,me,T,sec,F2};
}
function bilanHTML(){
  if(!ATHV()&&!F.ath)return'<p class="note">Choisis d\'abord un athlète dans le menu « Athlète » en haut de la page.</p>';
  const B=bilItems();if(!B)return'<p class="note">Pas encore de combats pour ce périmètre.</p>';
  const {R,sec,F2}=B,all=sec.flatMap(s=>s.groups.flatMap(g=>g.items));
  const cnt=k=>all.filter(i=>i.lv===k).length,ev=all.filter(i=>["g","m","b"].includes(i.lv)).length;
  const strong=all.filter(i=>i.lv==="g").sort((a,b)=>bilScore(b)-bilScore(a)).slice(0,5),weak=all.filter(i=>i.lv==="b").sort((a,b)=>bilScore(a)-bilScore(b)).slice(0,5);
  const kp=R.kpis.filter(k=>k[0]!=="Techniques debout différentes");
  const bar=["g","m","b"].map(k=>cnt(k)?`<span style="flex:${cnt(k)};background:${TACT_COL[k]}">${cnt(k)}</span>`:"").join("");
  const per=[F2.ev,F2.cat].filter(Boolean).join(" · ")||"Toutes les compétitions";
  const li=(i)=>`<li><b>${i.lbl.replace(/<[^>]+>/g,"")}</b> <span class="note">${bilGap(i)}</span></li>`;
  return`<div class="bil">
  <div class="bilHead"><img src="logo.png" alt="" width="64" height="64"><div><small>Fédération Polynésienne de Judo · Bilan statistique</small><h2>${esc(B.me.nm||F.ath)}</h2><span class="note">${esc(per)} · comparaison avec la moyenne de l'équipe · édité le ${new Date().toLocaleDateString("fr-FR")}</span></div></div>
  <div class="bilTop">
   <div class="bilBox"><h3>Vue d'ensemble</h3><div class="bilK">${kp.map(k=>`<div><b>${esc(k[1])}</b><span>${esc(k[0])}</span></div>`).join("")}</div>
    <p class="bilT"><b>${ev}</b> compétences évaluées sur ${all.length}</p><div class="bilBar">${bar}</div>
    <div class="tleg sm"><span><i style="border-color:${TACT_COL.g}"></i>${cnt("g")} point${cnt("g")>1?"s":""} fort${cnt("g")>1?"s":""}</span><span><i style="border-color:${TACT_COL.m}"></i>${cnt("m")} standard</span><span><i style="border-color:${TACT_COL.b}"></i>${cnt("b")} point${cnt("b")>1?"s":""} d'amélioration</span><span><i class="few"></i>${cnt("few")+cnt("na")} non évaluée${cnt("few")+cnt("na")>1?"s":""}</span></div></div>
   <div class="bilBox g"><h3>Mes points forts</h3>${strong.length?`<ul>${strong.map(li).join("")}</ul>`:'<p class="note">Aucun pour l\'instant.</p>'}</div>
   <div class="bilBox b"><h3>Mes points d'amélioration</h3>${weak.length?`<ul>${weak.map(li).join("")}</ul>`:'<p class="note">Aucun pour l\'instant.</p>'}</div>
  </div>
  <div class="bilBox"><h3>À retenir</h3><div class="ins">${R.ins.map(i=>`<div class="in ${i.tone}"><b>${esc(i.big)}</b><span>${esc(i.txt)}</span></div>`).join("")}</div></div>
  <div class="tleg"><span><i style="border-color:${TACT_COL.g}"></i>Point fort</span><span><i style="border-color:${TACT_COL.m}"></i>Standard</span><span><i style="border-color:${TACT_COL.b}"></i>Point d'amélioration</span><span><i class="few"></i>Moins de ${TACT_MIN} combats : pas assez pour juger</span><span><i class="eq"></i>Gris : moyenne de l'équipe</span>
   <small style="flex-basis:100%">Pourcentages : point fort à ${TACT_GAP} points ou plus au-dessus de l'équipe, point d'amélioration à ${TACT_GAP} points ou plus en dessous. Autres chiffres (points par combat, sanctions…) : écart de ${BIL_REL} % ou plus avec l'équipe.</small></div>
  ${sec.map(s=>`<section class="bilSec"><h2>${s.title}</h2>${s.groups.map(g=>`<div class="tblock">${g.title?`<h3>${g.title}</h3>`:""}<div class="tgrid">${g.items.map(bilTile).join("")}</div></div>`).join("")}</section>`).join("")}
  </div>`;
}
function openBilan(quiet){
  const w=$("bilWrap");if(!w)return;w.hidden=false;bilShown=true;$("bilOut").innerHTML=bilanHTML();
  $("bilClose").onclick=()=>{w.hidden=true;bilShown=false;$("bilOut").innerHTML=""};
  $("bilPdf").onclick=()=>{const t=document.title;document.title="Bilan statistique - "+(F.ath||"");document.body.classList.add("print-bil");setTimeout(()=>{window.print();setTimeout(()=>{document.body.classList.remove("print-bil");document.title=t},500)},60)};
  if(!quiet)w.scrollIntoView({behavior:"smooth",block:"start"});
}


// ---------- affrontements directs (espace athlète : ses propres combats) ----------
const H2A={q:"",opp:""};
const strA=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function oppOf(f){const o=String(f.opp||"").replace(/\s+/g," ").trim(),c=String(f.country||"").toUpperCase();
  const caps=strA(o).replace(/-/g," ").split(" ").filter(t=>t&&t===t.toUpperCase()&&/[A-Z]/.test(t)&&t.length>1).join(" ");
  return{key:(caps||strA(o).toUpperCase()).replace(/[^A-Z]/g,"")+"|"+c,label:o||"?",c}}
function fightEnd(f){
  const sh={M:0,P:0},wz={M:0,P:0},cnt={M:{W:0,Y:0},P:{W:0,Y:0}},dur=durOf(f)||4;
  const seq=[...(f.ev||[])].sort((x,y)=>(x.gs?1:0)-(y.gs?1:0)||(x.gs?(x.tm||0)-(y.tm||0):(y.tm||0)-(x.tm||0)));
  for(const e of seq){if(isBless(e))return"blessure de l'adversaire";let p=0;if(e.t==="S"){sh[e.s]++;if(sh[e.s]>=3)p=1}if(e.t==="W")wz[e.s]++;if(e.t==="W"||e.t==="Y")cnt[e.s][e.t]++;
    if(e.t==="I"||e.t==="H"||(e.t==="S"&&p)||(e.t==="W"&&wz[e.s]>=2)){const what={I:"Ippon",H:"Hansoku-make",S:"3e shido",W:"2 waza-ari"}[e.t],lab=TK[e.k]&&e.t!=="S"&&e.t!=="H"?TK[e.k].l:"";
      const when=e.tm==null?"":e.gs?"GS "+fmtTa(e.tm):fmtTa(dur*60-e.tm);return(e.s==="M"?"":"adversaire : ")+what+(lab?" · "+lab:"")+(when?" · "+when:"")}}
  const sc=c=>[c.W?c.W+" waza-ari":"",c.Y?c.Y+" yuko":""].filter(Boolean).join(", ")||"0";
  return"au tableau : "+sc(cnt.M)+" contre "+sc(cnt.P)+((f.ev||[]).some(e=>e.gs)?" (golden score)":"")}
const fmtTa=s=>Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
function h2aRadar(M,P){ // actions marquées (vert) / prises (rouge), par combat
  const AX=[["I","Ippon"],["W","Waza-ari"],["Y","Yuko"],["S","Shidos"],["deb","Techniques debout"],["sol","Ne-waza"]];
  const W=520,H=330,cx=W/2,cy=H/2+4,R=110,k=AX.length,pt=(i,r)=>[cx+r*Math.sin(2*Math.PI*i/k),cy-r*Math.cos(2*Math.PI*i/k)];
  let g="";for(const f of[.25,.5,.75,1])g+=`<polygon points="${AX.map((_,i)=>pt(i,R*f).join(",")).join(" ")}" fill="none" stroke="#e7e3e0"/>`;
  AX.forEach(([key,l],i)=>{const[x,y]=pt(i,R),[lx,ly]=pt(i,R+18);g+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e7e3e0"/><text x="${lx}" y="${ly}" font-size="12" text-anchor="${Math.abs(lx-cx)<8?"middle":lx>cx?"start":"end"}" dominant-baseline="middle" fill="#66616c">${l}</text>`});
  const poly=(V,col)=>`<polygon points="${AX.map(([key],i)=>{const mx=Math.max(M[key],P[key])||1;return pt(i,R*Math.max(.03,V[key]/mx)).join(",")}).join(" ")}" fill="${col}33" stroke="${col}" stroke-width="2.5"/>`;
  return`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:520px;display:block;margin:auto" role="img" aria-label="Actions marquées et prises">${g}${poly(P,"#ce1126")}${poly(M,"#13834a")}</svg>
   <table class="h2aT"><thead><tr><th></th>${AX.map(a=>`<th>${a[1]}</th>`).join("")}</tr></thead><tbody><tr><td><i style="background:#13834a"></i>Marquées / combat</td>${AX.map(a=>`<td>${fmt(M[a[0]])}</td>`).join("")}</tr><tr><td><i style="background:#ce1126"></i>Prises / combat</td>${AX.map(a=>`<td>${fmt(P[a[0]])}</td>`).join("")}</tr></tbody></table>`}
function renderH2H(){
  const box=$("v-h2h");if(!box)return;
  const comps=S.comps||[],cm=Object.fromEntries(comps.map(c=>[c.id,c]));
  const all=(S.fights||[]).filter(f=>cm[f.compId]).map(f=>{const c=cm[f.compId],o=oppOf(f);return{f,c,o,ev:evtName(cEvt(c))||c.name,date:c.date||""}})
    .sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(a.f.ord||0)-(b.f.ord||0));
  if(!all.length){box.innerHTML=`<div class="card empty">Aucun combat enregistré pour l'instant.</div>`;return}
  // adversaires (un même adversaire écrit sans pays est rattaché à celui qui a un pays)
  const opps={};for(const x of all){const k=x.o.key;(opps[k]=opps[k]||{label:x.o.label,c:x.o.c,L:[]}).L.push(x)}
  for(const k of Object.keys(opps))if(k.endsWith("|")){const base=k.slice(0,-1),w=Object.keys(opps).filter(j=>j!==k&&j.startsWith(base+"|"));if(w.length===1){opps[w[0]].L.push(...opps[k].L);delete opps[k]}}
  for(const o of Object.values(opps))for(const x of o.L)x.ok=o;
  const list=Object.entries(opps).sort((a,b)=>b[1].L.length-a[1].L.length||a[1].label.localeCompare(b[1].label,"fr"));
  const q=strA(H2A.q).toLowerCase().trim();
  const sel=all.filter(x=>(!H2A.opp||x.ok===opps[H2A.opp])&&(!q||strA([x.ok.label,x.ok.c,x.ev,x.c.cat,x.c.name].join(" ")).toLowerCase().includes(q)));
  const N=sel.length,V=sel.filter(x=>x.f.res==="V").length,nOpp=new Set(sel.map(x=>x.ok)).size;
  const M={I:0,W:0,Y:0,S:0,deb:0,sol:0},P={I:0,W:0,Y:0,S:0,deb:0,sol:0};
  for(const x of sel)for(const e of x.f.ev||[]){if(isBless(e))continue;const T=e.s==="M"?M:P;if(e.t in T)T[e.t]++;if(["I","W","Y"].includes(e.t)){if(TK[e.k]&&TK[e.k].f==="nw")T.sol++;else T.deb++}}
  for(const T of[M,P])for(const k in T)T[k]=N?T[k]/N:0;
  const tag=x=>`<span class="res ${x.f.res}">${x.f.res}</span>`;
  const optHtml=list.map(([k,o])=>{const v=o.L.filter(x=>x.f.res==="V").length;return`<option value="${esc(k)}" ${H2A.opp===k?"selected":""}>${esc(o.label)}${o.c?" ("+esc(o.c)+")":""} · ${o.L.length} combat${o.L.length>1?"s":""} · ${v} V – ${o.L.length-v} D</option>`}).join("");
  // tableau des adversaires correspondant à la recherche
  const byOpp=[...new Set(sel.map(x=>x.ok))];
  const oppTab=!H2A.opp&&byOpp.length>1?`<div class="card"><h2>Adversaires trouvés (${byOpp.length})</h2><table><thead><tr><th>Adversaire</th><th>Pays</th><th class="n">Combats</th><th class="n">Bilan</th><th class="n">% victoires</th></tr></thead><tbody>${byOpp.map(o=>{const L=sel.filter(x=>x.ok===o),v=L.filter(x=>x.f.res==="V").length,k=Object.keys(opps).find(j=>opps[j]===o);return`<tr class="h2aRow" data-ok="${esc(k)}"><td><b>${esc(o.label)}</b></td><td>${esc(o.c||"—")}</td><td class="n">${L.length}</td><td class="n">${L.map(tag).join(" ")}</td><td class="n"><b>${Math.round(100*v/L.length)} %</b></td></tr>`}).join("")}</tbody></table><p class="note">Clique sur un adversaire pour voir le détail de vos combats.</p></div>`:"";
  const one=H2A.opp?opps[H2A.opp]:null;
  box.innerHTML=`<div class="card"><h2>Affrontements directs</h2><p class="sub">Retrouve tous les adversaires que tu as rencontrés : choisis-en un dans la liste, ou tape un nom, un pays ou une compétition.</p>
   <div class="row" style="align-items:end"><div><label for="h2aQ">Rechercher (adversaire, pays, compétition)</label><input id="h2aQ" type="search" placeholder="ex. HANNARONG, NZL, Edmonton…" value="${esc(H2A.q)}" autocomplete="off"></div>
   <div><label for="h2aSel">Mes adversaires (${list.length})</label><select id="h2aSel"><option value="">Tous les adversaires</option>${optHtml}</select></div>
   <div style="flex:0 0 auto"><button id="h2aClr">Effacer</button></div></div></div>
   ${N?`<div class="card"><h2>${one?esc(one.label)+(one.c?" ("+esc(one.c)+")":""):q?"Résultats pour « "+esc(H2A.q)+" »":"Tous mes combats"}</h2>
    <div class="h2aK"><div><b>${N}</b><span>combat${N>1?"s":""}</span></div><div><b>${Math.round(100*V/N)} %</b><span>de victoires</span></div><div><b>${V} – ${N-V}</b><span>victoires – défaites</span></div>${one?"":`<div><b>${nOpp}</b><span>adversaire${nOpp>1?"s":""}</span></div>`}</div>
    <div class="h2aBar"><i style="width:${100*V/N}%"></i></div>
    <h3 style="margin:16px 0 4px">Actions marquées et prises</h3><p class="note">Par combat. Vert : ce que tu as marqué ; rouge : ce que l'adversaire a marqué. Shidos marqués = shidos pris par l'adversaire.</p>${h2aRadar(M,P)}</div>
   ${oppTab}
   <div class="card"><h2>Détail des combats</h2><table><thead><tr><th>Compétition</th><th>Tour</th><th>Adversaire</th><th class="n">Résultat</th><th>Comment</th></tr></thead><tbody>${sel.map(x=>`<tr><td>${esc(x.ev)}<br><span class="note">${esc([x.c.cat,x.date?x.date.split("-").reverse().join("/"):""].filter(Boolean).join(" · "))}</span></td><td>${esc(x.f.round||"—")}</td><td>${esc(x.ok.label)}${x.ok.c?` <span class="note">(${esc(x.ok.c)})</span>`:""}</td><td class="n">${tag(x)}</td><td class="note">${esc(fightEnd(x.f))}</td></tr>`).join("")}</tbody></table></div>`
   :`<div class="card empty">Aucun combat ne correspond à « ${esc(H2A.q)} ».</div>`}`;
  const q1=$("h2aQ");q1.oninput=()=>{H2A.q=q1.value;const pos=q1.selectionStart;renderH2H();const q2=$("h2aQ");q2.focus();try{q2.setSelectionRange(pos,pos)}catch(e){}};
  $("h2aSel").onchange=e=>{H2A.opp=e.target.value;H2A.q="";renderH2H()};
  $("h2aClr").onclick=()=>{H2A.q="";H2A.opp="";renderH2H()};
  box.querySelectorAll(".h2aRow").forEach(r=>r.onclick=()=>{H2A.opp=r.dataset.ok;H2A.q="";renderH2H();box.scrollIntoView({behavior:"smooth"})});
}

// ================== ESPACE ADMINISTRATEUR ==================
const AD={key:null,salt:null,iter:GH_ITER_ADMIN,serverUpdated:"",dirty:false,pass:null,mustChange:false};
const DRAFT_KEY="jstat-admin-draft",TOKEN_KEY="jstat-admin-token";
function adminState(){return{v:1,updated:new Date().toISOString(),data:{athletes:S.athletes,events:S.events,techs:S.techs,comps:S.comps,fights:S.fights,imports:S.imports,groups:S.groups||null},ref:REF||null,mustChange:!!AD.mustChange,pubHash:AD.pubHash||{},staffCode:AD.staffCode||"",clubCodes:AD.clubCodes||{},teamSecret:AD.teamSecret||""}}
async function adminSaveDraft(){if(!AD.key)return;AD.dirty=true;ghBadge();
  try{const st=adminState();st.basedOn=AD.serverUpdated;const box=await seal(AD.key,st);localStorage.setItem(DRAFT_KEY,JSON.stringify({salt:b64(AD.salt),iter:AD.iter,...box}))}catch(e){toast("Brouillon non enregistré sur cet appareil")}}
function ghBadge(){const b=$("ghPub");if(b){b.classList.toggle("primary",AD.dirty);b.textContent=AD.dirty?"Publier les modifications":"Publier"}}
function loadState(st){const d=st.data||{};S={athletes:d.athletes||[],events:d.events||[],techs:d.techs||[],comps:d.comps||[],fights:d.fights||[],imports:d.imports||[],groups:d.groups||null};setTechs(S.techs);REF=st.ref||null;AD.pubHash=st.pubHash||{};AD.staffCode=st.staffCode||"";AD.clubCodes=st.clubCodes||{};AD.teamSecret=st.teamSecret||""}
const JP27_TIT=["Lukas CHENE","Kerian VASAPOLLI","Toanui LUCAS","Evan JOLIF","Cyril GAUDEMER","Ra'imaru HOLOZET","Ambre POPOFF","Poeiti GOLHEN","Jade POPOFF","Teraimatuatini BOPP","Haukea VITIELLI","Carla NZOSSI ELECKA","Teipoteani TEVENINO","Rauhiti VERNAUDON"];
const DEFAULT_GROUPS=[["Titulaires JP 2027",JP27_TIT],["Remplaçants JP 2027",[]],["CPP 2026-2027",["Lukas Chene","Kearii Chene","Rahiti Reia","Anapa Anania","Imihere Teriiatetoofa","Jade Popoff","Natimoana Guilloux","Raimana Villard","Tuaraki Noguera","Livie Rahmoun","Hanalei Perolini"]],["Anciens du CPP",["Haukea Vitielli","Ambre Popoff","Jefferson Yersin"]]];
const normNm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’'`]/g,"").toUpperCase().replace(/[^A-Z]/g,"");
// clubs donnés par l'entraîneur (déc. 2026) : appliqués une seule fois, aux athlètes dont le club n'a jamais été renseigné
const DEFAULT_CLUBS={"TEFANA JJ":["Carla Nzossi Elecka","Poeiti Golhen","Teraimatuatini Bopp","Corentin LeGoff","Tamatoa Luciani","Tamatoa Lemaire","Toanui Lucas","Manatoa Luciani","Gaston Lafon","Jérémy Picard","Ra'iroa Holozet","Ra'imaru Holozet","Tamaterai Herve","Hivatea Bac"],
  "EJJP":["Ambre Popoff","Livie Rahmoun","Jade Popoff","Hanalei Perolini","Haukea Vitielli","Rahiti Reia","Kerian Vasapolli","Noa Gustin","Cyril Gaudemer"],
  "AS Venus":["Jefferson Yersin","Teipoteani Tevenino","Evan Jolif","Gaston Descamps"],"Punaauia JJ":["Rauhiti Vernaudon"],"Dojo Tahitien":["Imihere Teriiatetoofa","Anapa Anania","Natimoana Guilloux"],
  "EJ Shiseikan":["Lukas Chene","Kearii Chene"],"AS Manu Ura":["Raimana Villard","Tuaraki Noguera"]};
function ensureCodes(){const names=athletes();let n=0;
  for(const name of names){let a=(S.athletes||[]).find(x=>x.name===name);if(!a){a={id:uid("a"),name};S.athletes.push(a)}if(!a.code){a.code=newCode();n++}}
  const used=new Set();for(const a of S.athletes){while(used.has(normCode(a.code)))a.code=newCode();used.add(normCode(a.code))}
  for(const [club,L] of Object.entries(DEFAULT_CLUBS))for(const x of L){const a=S.athletes.find(y=>normNm(y.name)===normNm(x));if(a&&a.club===undefined){a.club=club;n++}}
  if(S.groups&&!S.groups.some(g=>/JP 2027/.test(g.name))){S.groups.push({id:uid("g"),name:"Titulaires JP 2027",members:[]},{id:uid("g"),name:"Remplaçants JP 2027",members:[]});n++}
  {const g=(S.groups||[]).find(x=>x.name==="Titulaires JP 2027");if(g&&!g.members.length&&!g.seeded){g.members=JP27_TIT.map(x=>{const a=S.athletes.find(y=>normNm(y.name)===normNm(x));return a?a.name:null}).filter(Boolean);g.seeded=true;n++}}
  if(!S.groups){S.groups=DEFAULT_GROUPS.map(([nm,L])=>({id:uid("g"),name:nm,members:L.map(x=>{const k=normNm(x);const a=S.athletes.find(y=>normNm(y.name)===k);return a?a.name:null}).filter(Boolean)}));n++}
  // code entraîneur : ouvre l'espace athlète avec accès à tous les athlètes
  if(!AD.staffCode){AD.staffCode=newCode();n++}while(used.has(normCode(AD.staffCode)))AD.staffCode=newCode();used.add(normCode(AD.staffCode));
  if(!AD.teamSecret){AD.teamSecret=newCode()+newCode();n++} // clé de la vue « Toute l'équipe » partagée avec les codes de club
  AD.clubCodes=AD.clubCodes||{};for(const c of new Set(S.athletes.map(a=>a.club).filter(Boolean))){if(!AD.clubCodes[c]){AD.clubCodes[c]=newCode();n++}while(used.has(normCode(AD.clubCodes[c])))AD.clubCodes[c]=newCode();used.add(normCode(AD.clubCodes[c]))}
  return n}
async function adminBoot(){
  mode="local";
  const open=async pass=>{
    let box=null;try{box=await fetchJSON("data/admin.enc")}catch(x){if(x.status!==404)throw new Error("Lecture de data/admin.enc impossible ("+(x.message||"réseau")+")")}
    if(!box)throw new Error("Aucune base publiée (data/admin.enc manquant).");
    const salt=unb64(box.salt),iter=box.iter||GH_ITER_ADMIN,key=await adminKey(pass,salt,iter);let st;
    try{st=await unseal(key,box)}catch(x){throw new Error("Mot de passe incorrect.")}
    Object.assign(AD,{key,salt,iter,serverUpdated:st.updated||"",pass,mustChange:!!st.mustChange});loadState(st);
    // brouillon local plus récent que la version publiée ?
    try{const dr=JSON.parse(localStorage.getItem(DRAFT_KEY)||"null");
      if(dr){const k2=await adminKey(pass,unb64(dr.salt),dr.iter);const d=await unseal(k2,dr);
        if(d.basedOn===AD.serverUpdated&&d.updated>AD.serverUpdated){loadState(d);AD.dirty=true}
        else if(d.updated>AD.serverUpdated){loadState(d);AD.dirty=true;toast("Attention : la version publiée a changé depuis ton brouillon. Ton brouillon est affiché.")}
        else localStorage.removeItem(DRAFT_KEY)}}catch(e){}
    if(st.mustChange){$("banner").innerHTML="Mot de passe provisoire : change-le dans <b>Codes & réglages</b> (en bas du panneau), puis clique sur « Publier ».";$("banner").classList.remove("hide")}
    if(ensureCodes())await adminSaveDraft();
    F={ath:"",cat:"",comp:""};ghBadge();show("stats");renderAll();
  };
  ghLogin({title:"Espace entraîneur",sub:"Mot de passe administrateur. La base est déchiffrée dans ce navigateur uniquement.",label:"Mot de passe",type:"password",btn:"Ouvrir",onSubmit:open,
    extra:`<p class="note" style="margin-top:14px"><a href="./">Espace athlète</a></p>`});
}

// ---------- génération des fichiers publiés ----------
const sha256hex=async t=>hex(new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode(t))));
// Ne chiffre que les fichiers athlètes dont le contenu a changé depuis la dernière publication (all=true : tout)
async function buildFiles(progress,all){
  ensureCodes();
  const savedF=F,files={},names=athletes(),hashes={},live=new Set();
  const cats=["",...new Set(S.comps.map(c=>c.cat))];
  const team={};for(const c of cats){F={ath:"",cat:c,comp:""};const t=teamIndicators();if(t)team[c]=t}
  F=savedF;
  const selD=selData();SELC.setData(selD);const selT={"":SELC.team({})};
  for(const c of new Set(selD.ath.flatMap(a=>a.comps.map(x=>x.cat))))selT["c:"+c]=SELC.team({cat:c});
  for(const e of new Set(selD.ath.flatMap(a=>a.comps.map(x=>x.ev))))selT["e:"+e]=SELC.team({ev:e});
  const updated=new Date().toISOString(),prev=all?{}:(AD.pubHash||{});let i=0,changed=0;
  for(const name of names){const a=S.athletes.find(x=>x.name===name);
    const comps=S.comps.filter(c=>c.athlete===name),ids=new Set(comps.map(c=>c.id)),evIds=new Set(comps.map(c=>c.evtId));
    const B={v:1,ath:{name:a.name,weight:a.weight||"",lat:a.lat||"",sex:a.sex||""},
      events:(S.events||[]).filter(e=>evIds.has(e.id)).map(({batch,...e})=>e),techs:S.techs||[],
      comps:comps.map(({batch,...c})=>c),fights:S.fights.filter(f=>ids.has(f.compId)).map(({batch,...f})=>f),
      team:Object.fromEntries(Object.entries(team).filter(([c])=>!c||comps.some(x=>x.cat===c))),ref:REF||null,
      selTeam:Object.fromEntries(Object.entries(selT).filter(([k,v])=>v&&(!k||comps.some(x=>k==="c:"+x.cat||k==="e:"+x.name))))};
    const {key,file}=await codeKeys(a.code);live.add(file);
    const h=await sha256hex(JSON.stringify(B));hashes[file]=h;
    if(prev[file]!==h){B.updated=updated;files[file]=JSON.stringify(await seal(key,B));changed++}
    progress&&progress(++i,names.length)}
  // accès entraîneur : un code pour tous les athlètes, et un code par club (athlètes du club uniquement)
  const putStaff=async(code,list,club)=>{
    const SB={v:1,staff:true,club:club||"",allTeam:club?AD.teamSecret:"",athletes:list.map(a=>({name:a.name,weight:a.weight||"",club:a.club||"",code:a.code})),groups:club?[]:(S.groups||[]).map(g=>({name:g.name,members:g.members}))};
    const {key,file}=await codeKeys(code);live.add(file);const h=await sha256hex(JSON.stringify(SB));hashes[file]=h;if(prev[file]!==h){files[file]=JSON.stringify(await seal(key,SB));changed++}
    // « Toute l'équipe » / « Tout le club » : données des athlètes concernés (sans licence ni codes) + moyennes de toute l'équipe comme référence
    const keep=new Set(list.map(a=>a.name)),cids=new Set(S.comps.filter(c=>keep.has(c.athlete)).map(c=>c.id)),evs=new Set(S.comps.filter(c=>cids.has(c.id)).map(c=>c.evtId));
    const TB={v:1,teamAll:true,club:club||"",athletes:list.map(a=>({name:a.name,weight:a.weight||"",lat:a.lat||"",sex:a.sex||"",club:a.club||""})),events:(S.events||[]).filter(e=>evs.has(e.id)).map(({batch,...e})=>e),techs:S.techs||[],
      comps:S.comps.filter(c=>cids.has(c.id)).map(({batch,...c})=>c),fights:S.fights.filter(f=>cids.has(f.compId)).map(({batch,...f})=>f),ref:REF||null,teamPre:club?team:null};
    const TK2=await codeKeys(normCode(code)+"EQUIPE");live.add(TK2.file);const h2=await sha256hex(JSON.stringify(TB));hashes[TK2.file]=h2;if(prev[TK2.file]!==h2){TB.updated=updated;files[TK2.file]=JSON.stringify(await seal(TK2.key,TB));changed++}};
  const allA=names.map(n=>S.athletes.find(x=>x.name===n));
  await putStaff(AD.staffCode,allA,"");
  // « Toute l'équipe » pour les entraîneurs de club : statistiques collectives (fichier commun, ouvert par la clé donnée dans leur accès)
  {const TB={v:1,teamAll:true,club:"",athletes:allA.map(a=>({name:a.name,weight:a.weight||"",lat:a.lat||"",sex:a.sex||"",club:a.club||""})),events:(S.events||[]).map(({batch,...e})=>e),techs:S.techs||[],
     comps:S.comps.map(({batch,...c})=>c),fights:S.fights.map(({batch,...f})=>f),ref:REF||null};
   const T3=await codeKeys(AD.teamSecret);live.add(T3.file);const h3=await sha256hex(JSON.stringify(TB));hashes[T3.file]=h3;if(prev[T3.file]!==h3){TB.updated=updated;files[T3.file]=JSON.stringify(await seal(T3.key,TB));changed++}}
  for(const [club,code] of Object.entries(AD.clubCodes||{})){const L=allA.filter(a=>a.club===club);if(L.length)await putStaff(code,L,club)}
  const st=adminState();st.updated=updated;st.pubHash=hashes;
  files["data/admin.enc"]=JSON.stringify({salt:b64(AD.salt),iter:AD.iter,...await seal(AD.key,st)});
  return{files,updated,hashes,live,changed,total:names.length};
}

// ---------- publication par l'API GitHub (un seul commit) ----------
async function gh(path,opt={}){const tok=await getToken();if(!tok)throw new Error("Jeton GitHub manquant");
  const r=await fetch("https://api.github.com/repos/"+GH_REPO.owner+"/"+GH_REPO.repo+path,{...opt,headers:{Authorization:"Bearer "+tok,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(opt.body?{"Content-Type":"application/json"}:{})}});
  if(!r.ok){let m="";try{m=(await r.json()).message}catch(e){}throw new Error("GitHub "+r.status+(m?" : "+m:"")+(r.status===401?" (jeton invalide ou expiré)":r.status===403||r.status===404?" (le jeton doit avoir l'accès « Contents : Read and write » sur teamtahitijudo/statistic)":""))}
  return r.status===204?null:r.json()}
async function getToken(){try{const t=JSON.parse(localStorage.getItem(TOKEN_KEY)||"null");if(!t||!AD.key)return null;return await unseal(AD.key,t)}catch(e){return null}}
async function setToken(tok){if(!tok){localStorage.removeItem(TOKEN_KEY);return}localStorage.setItem(TOKEN_KEY,JSON.stringify(await seal(AD.key,tok.trim())))}
async function publish(btn){
  if(!await getToken()){openCodes();toast("Ajoute d'abord ton jeton GitHub (panneau « Codes & réglages »)");$("tkIn")&&$("tkIn").focus();return}
  btn.disabled=true;const say=t=>btn.textContent=t;
  try{
    say("Préparation…");const B=await buildFiles((n,t)=>say(`Préparation ${n}/${t}…`));const {files,updated}=B;
    say("Envoi…");const ref=await gh(`/git/ref/heads/${GH_REPO.branch}`);const base=await gh(`/git/commits/${ref.object.sha}`);
    const tree=await gh(`/git/trees/${base.tree.sha}?recursive=1`);
    const entries=[],list=Object.entries(files);let n=0;
    for(let k=0;k<list.length;k+=6)await Promise.all(list.slice(k,k+6).map(async([path,content])=>{
      const blob=await gh("/git/blobs",{method:"POST",body:JSON.stringify({content:b64(te.encode(content)),encoding:"base64"})});
      entries.push({path,mode:"100644",type:"blob",sha:blob.sha});say(`Envoi ${++n}/${list.length}…`)}));
    const gone=(tree.tree||[]).filter(t=>t.type==="blob"&&/^data\/a\/.+\.json$/.test(t.path)&&!B.live.has(t.path));
    for(const t of gone)entries.push({path:t.path,mode:"100644",type:"blob",sha:null}); // anciens codes
    const nt=await gh("/git/trees",{method:"POST",body:JSON.stringify({base_tree:base.tree.sha,tree:entries})});
    const cm=await gh("/git/commits",{method:"POST",body:JSON.stringify({message:"Mise à jour des statistiques ("+new Date().toLocaleDateString("fr-FR")+")",tree:nt.sha,parents:[ref.object.sha]})});
    await gh(`/git/refs/heads/${GH_REPO.branch}`,{method:"PATCH",body:JSON.stringify({sha:cm.sha})});
    AD.serverUpdated=updated;AD.pubHash=B.hashes;AD.dirty=false;localStorage.removeItem(DRAFT_KEY);ghBadge();
    toast(`Publié : ${B.changed} fiche${B.changed>1?"s":""} athlète mise${B.changed>1?"s":""} à jour sur ${B.total}${gone.length?`, ${gone.length} ancien${gone.length>1?"s":""} code${gone.length>1?"s":""} supprimé${gone.length>1?"s":""}`:""}. Visible d'ici 1 à 2 minutes.`);
  }catch(x){toast("Publication impossible : "+(x.message||x));ghBadge()}
  btn.disabled=false;ghBadge();
}

// ---------- panneau Codes & réglages ----------
function selData(){
  const fam={};for(const [k,t] of Object.entries(TK))fam[k]=[t.f,t.l];
  const ath=athletes().map(name=>{const a=(S.athletes||[]).find(x=>x.name===name)||{};const comps=S.comps.filter(c=>c.athlete===name),ids=new Set(comps.map(c=>c.id)),cd=Object.fromEntries(comps.map(c=>[c.id,c]));
    return{name,lat:a.lat||"",weight:a.weight||"",comps:comps.map(c=>({id:c.id,ev:c.name,cat:c.cat,place:c.place,dur:c.dur})),fights:S.fights.filter(f=>ids.has(f.compId)).map(f=>({c:f.compId,res:f.res,lat:f.lat,ev:f.ev||[],dur:f.dur||cd[f.compId].dur,opp:f.opp||"",country:f.country||"",round:f.round||"",n:f.n}))}}).filter(a=>a.fights.length);
  return{fam,ath,roster:(S.athletes||[]).map(a=>a.name)}}
function openCodes(){renderCodes();openPanel("codesPanel")}
function renderCodes(){
  /* code nouveau (ex. code entraîneur) : gardé tout de suite, même avant publication */ if(ensureCodes())adminSaveDraft();const all=athletes().map(n=>S.athletes.find(a=>a.name===n));
  const nb=n=>S.fights.filter(f=>{const c=S.comps.find(x=>x.id===f.compId);return c&&c.athlete===n}).length;
  $("codesList").innerHTML=(AD.dirty?`<p class="banner" style="background:var(--redS)"><b>Modifications non publiées.</b> Un code nouveau ou changé ne fonctionne qu'après un clic sur « Publier ».</p>`:"")+`<table><thead><tr><th>Athlète</th><th>N° licence</th><th>Club</th><th>Code</th><th class="n">Combats</th><th></th></tr></thead><tbody><tr class="staffRow"><td><b>Code entraîneur</b><br><span class="note">ouvre l'espace athlète avec accès à tous les athlètes</span></td><td><span class="note">—</span></td><td></td><td><code class="code">${esc(AD.staffCode)}</code></td><td class="n">tous</td><td><button class="hb" data-scopy="1">Copier</button> <button class="hb" data-snew="1">Nouveau code</button></td></tr>${Object.entries(AD.clubCodes||{}).filter(([c])=>S.athletes.some(a=>a.club===c)).sort((x,y)=>x[0].localeCompare(y[0],"fr")).map(([c,code])=>`<tr class="staffRow club"><td><b>Entraîneur ${esc(c)}</b><br><span class="note">athlètes de ce club uniquement</span></td><td></td><td>${esc(c)}</td><td><code class="code">${esc(code)}</code></td><td class="n">${S.athletes.filter(a=>a.club===c).length} ath.</td><td><button class="hb" data-kcopy="${esc(c)}">Copier</button> <button class="hb" data-knew="${esc(c)}">Nouveau code</button></td></tr>`).join("")}${all.map(a=>`<tr><td>${esc(a.name)}</td><td>${a.ref?`<code>${esc(a.ref)}</code>`:'<span class="note">—</span>'}</td><td><input class="clubIn" data-club="${esc(a.id)}" value="${esc(a.club||"")}" placeholder="Club" list="clubList" style="min-width:120px"></td><td><code class="code">${esc(a.code)}</code></td><td class="n">${nb(a.name)}</td><td style="white-space:nowrap;text-align:right"><button data-ccopy="${esc(a.id)}">Copier</button> <button data-cnew="${esc(a.id)}">Nouveau code</button></td></tr>`).join("")}</tbody></table><datalist id="clubList">${[...new Set(S.athletes.map(a=>a.club).filter(Boolean))].sort().map(c=>`<option value="${esc(c)}">`).join("")}</datalist>
  <h3 style="margin-top:18px">Groupes d'athlètes</h3><p class="note">Ils apparaissent dans l'accès entraîneur de l'espace athlète (avec les clubs et les catégories de poids). Pris en compte après « Publier ».</p>
  <div id="grpList">${(S.groups||[]).map(g=>`<details class="grpBox" data-gid="${esc(g.id)}"><summary><b>${esc(g.name)}</b> · ${g.members.length} athlète${g.members.length>1?"s":""}</summary>
    <div style="display:flex;gap:8px;margin:8px 0"><input class="grpName" value="${esc(g.name)}" aria-label="Nom du groupe"><button data-gdel="${esc(g.id)}">Supprimer</button></div>
    <div class="grpMem">${all.map(a=>`<label><input type="checkbox" data-gmem="${esc(a.name)}" ${g.members.includes(a.name)?"checked":""}> ${esc(a.name)}</label>`).join("")}</div></details>`).join("")}</div>
  <button id="grpAdd" style="margin-top:8px">Ajouter un groupe</button>`;
  getToken().then(t=>{$("tkState").textContent=t?"Jeton enregistré sur cet appareil (chiffré).":"Aucun jeton sur cet appareil."});
}
async function copyTxt(t){try{await navigator.clipboard.writeText(t);toast("Copié")}catch(e){prompt("Copie ce texte :",t)}}
function codesUI(){
  const head=$("hHist").parentNode;
  head.insertAdjacentHTML("beforeend",`<button class="hb" id="hWord">Importer Word</button><input type="file" id="wordFile" accept=".docx" class="hide"><button class="hb" id="hCodes">Codes & réglages</button><button class="hb" id="hSel">Outil de sélection</button><button class="hb" id="ghPub">Publier</button>`);
  $("ghWho").innerHTML=`<b>Administrateur</b> · <a href="./" target="_blank">voir l'espace athlète</a> <button class="hb" id="ghOut">Se déconnecter</button>`;
  $("ghOut").onclick=()=>location.reload();
  $("hCodes").onclick=openCodes;
  // Outil de sélection : nouvelle page, alimentée par la base déchiffrée de cet onglet (jamais par le réseau)
  $("hSel").onclick=()=>{const w=window.open("selection.html?t="+Date.now(),"jstatSel");if(!w)toast("Autorise l'ouverture des fenêtres pour ce site")};
  window.addEventListener("message",e=>{if(e.origin!==location.origin||!e.data||e.data.type!=="jstat-sel-ready"||!AD.key)return;e.source.postMessage({type:"jstat-sel-data",data:selData(),dirty:AD.dirty},location.origin)});$("ghPub").onclick=e=>publish(e.currentTarget);
  $("hWord").onclick=()=>$("wordFile").click();
  $("wordFile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;toast("Lecture du document Word…");
    try{const r=await wordImportDocx(f);PREP={batch:uid("w"),label:"Word · "+f.name.replace(/\.docx$/i,""),summary:r.summary,docs:r.docs,review:r.review,placeLog:r.placeLog};renderPrep();$("prepCard").scrollIntoView({behavior:"smooth"})}
    catch(x){toast("Lecture impossible : "+(x.message||x))}};
  $("codesList").addEventListener("change",async e=>{const t=e.target;
    if(t.dataset.club){const a=S.athletes.find(x=>x.id===t.dataset.club);if(a){a.club=t.value.trim();await adminSaveDraft()}return}
    const box=t.closest(".grpBox");if(!box)return;const g=(S.groups||[]).find(x=>x.id===box.dataset.gid);if(!g)return;
    if(t.classList.contains("grpName")){g.name=t.value.trim()||g.name;box.querySelector("summary b").textContent=g.name}
    if(t.dataset.gmem){g.members=[...box.querySelectorAll("input[data-gmem]:checked")].map(i=>i.dataset.gmem)}
    box.querySelector("summary").lastChild.textContent=` · ${g.members.length} athlète${g.members.length>1?"s":""}`;await adminSaveDraft()});
  $("codesList").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
    if(b.id==="grpAdd"){S.groups=S.groups||[];S.groups.push({id:uid("g"),name:"Nouveau groupe",members:[]});await adminSaveDraft();renderCodes();const L=document.querySelectorAll(".grpBox");L[L.length-1].open=true;return}
    if(b.dataset.gdel){if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Confirmer ?";return}S.groups=(S.groups||[]).filter(g=>g.id!==b.dataset.gdel);await adminSaveDraft();renderCodes();return}
    if(b.dataset.scopy)return copyTxt("Code entraîneur (espace athlète) : "+AD.staffCode);
    if(b.dataset.kcopy)return copyTxt("Code entraîneur "+b.dataset.kcopy+" (espace athlète) : "+AD.clubCodes[b.dataset.kcopy]);
    if(b.dataset.knew){if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Confirmer ?";return}AD.clubCodes[b.dataset.knew]=newCode();ensureCodes();await adminSaveDraft();renderCodes();toast("Nouveau code club : l'ancien ne marchera plus après publication");return}
    if(b.dataset.snew){if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Confirmer ?";return}AD.staffCode=newCode();ensureCodes();await adminSaveDraft();renderCodes();toast("Nouveau code entraîneur : l'ancien ne marchera plus après publication");return}
    const a=S.athletes.find(x=>x.id===(b.dataset.ccopy||b.dataset.cnew));if(!a)return;
    if(b.dataset.ccopy)return copyTxt(a.name+" : "+a.code);
    if(!b.dataset.arm){b.dataset.arm=1;b.textContent="Confirmer ?";return}
    a.code=newCode();await adminSaveDraft();renderCodes();toast("Nouveau code : l'ancien ne marchera plus après publication")});
  $("cAll").onclick=()=>copyTxt(athletes().map(n=>{const a=S.athletes.find(x=>x.name===n);return a.name+"\t"+(a.ref||"")+"\t"+a.code}).join("\n"));
  $("cXls").onclick=async()=>{await loadLib(LIB_XLSX);const rows=[["Athlète","N° licence","Code","Adresse"]].concat(athletes().map(n=>{const a=S.athletes.find(x=>x.name===n);return[a.name,a.ref||"",a.code,location.href.replace(/admin\.html.*$/,"")]}));
    const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(rows),"Codes");saveFile("codes_athletes.xlsx",XLSX.write(wb,{bookType:"xlsx",type:"array"}))};
  $("tkSave").onclick=async()=>{const v=$("tkIn").value.trim();if(!v){toast("Colle le jeton d'abord");return}await setToken(v);$("tkIn").value="";renderCodes();toast("Jeton enregistré (chiffré) sur cet appareil")};
  $("tkDel").onclick=async()=>{await setToken(null);renderCodes();toast("Jeton effacé de cet appareil")};
  $("pwSave").onclick=async()=>{const a=$("pw1").value,b=$("pw2").value;if(a.length<10){toast("10 caractères minimum");return}if(a!==b){toast("Les deux mots de passe diffèrent");return}
    const tok=await getToken();AD.salt=rnd(16);AD.iter=GH_ITER_ADMIN;AD.key=await adminKey(a,AD.salt,AD.iter);AD.pass=a;AD.mustChange=false;$("banner").classList.add("hide");if(tok)await setToken(tok);
    $("pw1").value=$("pw2").value="";await adminSaveDraft();toast("Mot de passe changé : clique « Publier » pour l'appliquer en ligne")};
}

/* Lecture du document Word « Détail des combats » (format décrit dans sa légende, pages 1 à 6).
   Fonctionne dans le navigateur de l'administrateur : rien n'est envoyé ailleurs.
   Utilise les fonctions de app.js : parseEvent, suggest, normName, loadLib. */
const LIB_ZIP = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
const W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

// ---------- 1. docx -> lignes (paragraphes, couleur, gras) + tableaux ----------
async function docxLines(file) {
  await loadLib(LIB_ZIP);
  const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
  const xml = await zip.file("word/document.xml").async("string");
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const body = doc.getElementsByTagNameNS(W_NS, "body")[0];
  const lines = [], tables = [];
  let p = -1;
  const att = (el, n) => el && (el.getAttributeNS(W_NS, n) || el.getAttribute("w:" + n));
  const kid = (el, n) => el && [...el.children].find(c => c.localName === n);
  function paraText(el) {
    let t = "";
    const walk = n => { for (const c of n.children) { const ln = c.localName;
      if (ln === "t") t += c.textContent; else if (ln === "tab") t += "\t"; else if (ln === "br" || ln === "cr") t += "\n";
      else if (ln === "delText" || ln === "instrText" || ln === "pPr" || ln === "rPr") continue; else walk(c); } };
    walk(el); return t;
  }
  function paraFmt(el) {
    let color = "", bold = false;
    for (const r of el.getElementsByTagNameNS(W_NS, "r")) {
      const txt = [...r.getElementsByTagNameNS(W_NS, "t")].map(x => x.textContent).join("");
      if (!txt.trim()) continue;
      const rpr = kid(r, "rPr");
      if (!color) { const c = kid(rpr, "color"); if (c) color = (att(c, "val") || "").toUpperCase(); if (!color) color = "-"; }
      const b = kid(rpr, "b"); if (b && !/^(0|false)$/i.test(att(b, "val") || "")) bold = true;
    }
    return { color: color === "-" ? "" : color, bold };
  }
  const visit = el => { for (const c of el.children) {
    if (c.localName === "p") { p++; const { color, bold } = paraFmt(c); const tag = (/^(EE0000|FF0000|C00000)$/.test(color) ? "R" : color === "0070C0" ? "B" : "") + (bold ? "*" : "");
      for (const t of paraText(c).split("\n")) if (t.trim()) lines.push({ p, tag, t: t.trim() }); }
    else if (c.localName === "tbl") { const rows = [...c.children].filter(x => x.localName === "tr").map(tr => [...tr.children].filter(x => x.localName === "tc").map(tc => [...tc.children].filter(x => x.localName === "p").map(paraText).join("\n")));
      tables.push({ after_para: p, head: rows[0] || [], body: rows[1] || [] }); }
    else if (c.localName === "sdt") { const sc = kid(c, "sdtContent"); if (sc) visit(sc); } } };
  visit(body);
  return { lines, tables };
}

// ---------- 2. lecture des combats ----------
const W_EVDEF = [[/^POULES DE SELECTION/, "Poules de sélection JP 2027"], [/^OCEANIA OPEN TAHITI 2026/, "Oceania Open Tahiti 2026"],
  [/SENIOR 2EME DIVISION 2026/, "Championnat de France seniors 2D 2026"], [/SENIOR 3EME DIVISION 2026/, "Championnat de France seniors 3D 2026"],
  [/CADETS 2EME & 3EME DIVISION 2026/, "Championnat de France cadets 2D-3D 2026"], [/^CHAMPIONNAT D'OCEANIE CADETS JUNIORS SENIORS 2026/, "Championnat d'Océanie 2026"],
  [/^TOURNOI EDMONTON$/, "Tournoi d'Edmonton 2026"], [/^TOURNOI VANCOUVER$/, "Tournoi de Vancouver 2026"]];
const MONTHS = { janvier: 1, fevrier: 2, mars: 3, avril: 4, mai: 5, juin: 6, juillet: 7, aout: 8, septembre: 9, octobre: 10, novembre: 11, decembre: 12 };
function wordToData(lines, tables) {
  const clean = s => String(s).replace(/ /g, " ").replace(/[’‘`´]/g, "'").replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
  const nn = s => normName(s);
  const title = s => s.toLowerCase().replace(/(^|[\s'(-])([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase()).replace(/\b(De|Du|Des|La|Le|Les|Et|D'|À)\b/g, m => m.toLowerCase());
  const out = { fights: [], review: [], forfeits: [], skipped: [], places: [] };
  // athlètes (liste avec ID, avant la 1re compétition)
  const ATH = [];
  for (const r of lines) { const t = clean(r.t);
    const m = t.match(/^ID\s*:\s*([MF][0-9]{8}[A-Z*]{5}[0-9]{2})\s*,\s*(.+?)\s*\(([-+]\d+)\s*kg\)\s*-\s*(.+)$/i); if (!m) continue;
    const g = nn(m[4]); ATH.push({ ref: m[1], name: m[2].trim().replace(/'/g, "’"), weight: m[3] + " kg", lat: /ambi/.test(g) ? "A" : /gauch/.test(g) ? "G" : "D", sex: m[1][0] }); }
  for (const a of ATH) { const w = a.name.split(" "); a.first = nn(w[0]); a.sur = nn(w.slice(1).join(" ")); }
  const VAR = { "rai'roa": "ra'iroa", keraii: "kearii", eva: "evan" };
  function findAth(txt) { let t = " " + nn(txt) + " "; for (const [a, b] of Object.entries(VAR)) t = t.replace(" " + nn(a) + " ", " " + nn(b) + " ");
    let best = null;
    for (const a of ATH) for (const [key, sc] of [[a.first + " " + a.sur, 3], [a.sur + " " + a.first, 3], [a.first, 1]]) { const i = t.indexOf(" " + key + " "); if (i < 0) continue;
      if (sc === 1 && ATH.filter(x => x.first === a.first).length > 1) continue;
      if (!best || i < best.i || (i === best.i && key.length > best.len)) best = { i, a, len: key.length }; }
    return best; }
  const isTitle = r => r.tag.startsWith("R") && clean(r.t).length < 100 && !/^le titre/i.test(clean(r.t)) && clean(r.t) === clean(r.t).toUpperCase();
  function evName(raw) { const t = clean(raw); const d = W_EVDEF.find(x => x[0].test(t)); return d ? d[1] : title(t); }
  function parseDate(raw, yr) { const t = nn(raw); const m = t.match(/(\d{1,2})(?:\s+\d{1,2})?\s+(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)(?:\s+(\d{4}))?/);
    if (!m) return ""; const y = m[3] || yr; return y ? `${y}-${String(MONTHS[m[2]]).padStart(2, "0")}-${m[1].padStart(2, "0")}` : ""; }
  function catOf2(ev, title_, sec, sx) { const s = nn(sec), T = nn(title_);
    if (/poules de selection/.test(T)) return "Sélection";
    if (/cadets 2eme 3eme division/.test(T)) { if (/2eme division/.test(s)) return "Cadets 2D"; if (/3eme division feminines|3d filles/.test(s)) return "Cadets 3D"; if (/espoirs masculins/.test(s)) return "Espoirs"; if (/espoirs feminin/.test(s)) return sx === "F" ? "Espoirs" : "Cadets 3D"; }
    if (/equipes mixtes|^equipe pyf/.test(s)) return "Équipes mixtes";
    if (/\belite\b/.test(s)) return "Élite";
    for (const x of [s, T]) { if (/equipes|demi ?finale contre|place de 3eme contre/.test(x)) return "Équipes seniors"; if (/u16/.test(x)) return "U16"; if (/minime|u15/.test(x)) return "Minimes / U15"; if (/cadet|u18/.test(x)) return "Cadets / U18"; if (/junior|u21/.test(x)) return "Juniors"; if (/senior/.test(x)) return "Seniors"; }
    return "Seniors"; }
  const isSection = t => /^(jour [12]\b.*|individuel seniors.*|equipes.*|demi ?finale contre.*|place de 3eme contre.*|2d sen masc|3d feminines|3d masculins|2eme division masculin.*|3eme division feminines.*|espoirs masculins.*|espoirs feminin et 3d masculin.*|u15|u16|u18|u21|seniors|juniors|cadets|minimes|categorie .*|challenge par equipes.*|equipe pyf.*)$/.test(nn(t));
  const TEAM_PL = { 1: "OR", 2: "AR", 3: "BR", 4: "4", 5: "5", 7: "7" }; let teamRes = null;
  const ROUND_RX = [[/\bfinale? de rep[eê]chage\b|\bfin rep\b/i, "Repêchage"], [/½\s*fin|\bdemi\b|\b1\/2\b/i, "1/2"], [/¼|\b1\/4\b/i, "1/4"], [/\b1\/8\b/i, "1/8"], [/\b1\/1[68]\b/i, "1/16"], [/\b1\/32\b/i, "1/32"],
    [/\bplace (de )?3\b|\bpl\.? ?3\b/i, "Place 3"], [/\brep\b/i, "Repêchage"], [/\bfinale?\b|\bfin\b/i, "Finale"], [/\bP[12]\b/, "Poule"]];
  const latOf = g => { const t = nn(g); if (/\/|d g|dr ga|ga dr|ambi/.test(t) || /dr ?\/? ?ga/.test(g.toLowerCase())) return "A"; if (/^g/.test(t)) return "G"; if (/^d/.test(t)) return "D"; return null; };
  const EVS = []; let ev = null, evDur = 4, sec = "", secDur = null, fight = null, lastYear = "", pendingDate = false;
  function parseFight(t) {
    const num = +t.match(/^(\d+)/)[1]; const body = t.replace(/^\d+\s*/, "");
    let parts = (() => { let d = 0; for (let i = 0; i < body.length; i++) { const c = body[i]; if (c === "(") d++; else if (c === ")") d = Math.max(0, d - 1); else if (c === "/" && d === 0 && !/\d/.test(body[i - 1] || "") && !/\d/.test(body[i + 1] || "")) return [body.slice(0, i), body.slice(i + 1)]; } return [body]; })();
    if (parts.length < 2) parts = body.split(/\s+-\s+(?=[A-ZÀ-Ý'][^()]*\()/).reduce((acc, x, i, arr) => i === arr.length - 1 && arr.length > 1 ? [arr.slice(0, -1).join(" - "), x] : acc, [body]);
    const left = parts[0], right = parts.slice(1).join(" / ");
    const idm = left.match(/([MF][0-9]{8}[A-Z*]{5}[0-9]{2})/); let a = idm ? ATH.find(x => x.ref === idm[1]) : null;
    if (idm && !a) out.review.push({ kind: "ID inconnu (absent de la liste)", line: t });
    if (!idm) { const f = findAth(left); if (f) { a = f.a; out.review.push({ kind: "Pas d'ID : athlète reconnu par son nom (" + a.name + ")", line: t }); } }
    const rm = left.match(/(?:^|[\s-])(V|D)(?=[\s-]|$)/); const res = rm ? rm[1] : "";
    let round = ""; for (const [rx, r] of ROUND_RX) if (rx.test(left)) { round = r; break; }
    const cm = right.match(/\(([A-Z]{2,4}|\?)\)/); let country = cm ? cm[1].replace("?", "") : "";
    if (!country) { const c2 = right.match(/-([A-Z]{3})\)/); if (c2) country = c2[1]; }
    if (country === "FR") country = "FRA"; if (country === "GUAM") country = "GUM";
    const gm = [...right.matchAll(/\(([^)]*)\)/g)].map(m => m[1]).filter(x => !/^[A-Z]{2,4}$|^\?$/.test(x)); const lat = gm.length ? latOf(gm[gm.length - 1]) : null;
    const opp = right.replace(/\([^)]*\)/g, " ").replace(/-?\b[A-Z]{3}\)/g, " ").replace(/\bGS\b/g, " ").replace(/[\/\-]+\s*$/, "").replace(/\s+/g, " ").trim();
    return { num, ath: a ? a.name : null, sex: a ? a.sex : "", res, round, opp, country, lat: lat || "D", latGuess: !lat, raw: t, hasSlash: parts.length > 1 };
  }
  function parseAction(t) {
    t = t.replace(/\(GS\)/i, " gs ").replace(/(^|\s)'(\d{2})/, "$10'$2");
    const both = t.match(/^M\s*&\s*P\s*-?\s*(.*)$/i);
    if (both) { const a = parseEvent("M", both[1]), b = parseEvent("P", both[1]); if (a && b) return { evs: [...a.evs, ...b.evs], known: true }; }
    const m = t.match(/^([MP])\s*(?:-\s*|\s+)(.*)$/); if (!m) return null;
    return parseEvent(m[1], m[2]);
  }
  function close() { if (!fight) return; if (fight.skip) { fight = null; return; }
    if (fight.forfeit) out.forfeits.push(fight.raw);
    else if (!fight.res) { const s = suggest({ ev: fight.ev, dur: fight.dur }); out.review.push({ kind: "V/D absent" + (s ? ", déduit du score : " + s : " et score nul : combat ignoré"), line: fight.raw }); if (s) { fight.res = s; out.fights.push(fight); } }
    else out.fights.push(fight);
    fight = null; }
  const evAt = [];
  for (const r of lines) {
    const t = clean(r.t);
    if (isTitle(r) && !/^\d/.test(t)) { close(); const name = evName(t); const y = (t.match(/\b(20\d\d)\b/) || [])[1]; if (y) lastYear = y;
      ev = { name, raw: t, date: "", lieu: "" }; if (!EVS.find(e => e.name === name)) EVS.push(ev); else ev = EVS.find(e => e.name === name);
      sec = ""; secDur = null; evDur = 4; pendingDate = true; teamRes = null; evAt[r.p] = [ev.name, ""]; continue; }
    if (!ev) continue;
    if (/^\(.*\)$/.test(t) && !fight) { if (pendingDate) { const inner = t.slice(1, -1); const parts = inner.split(/\s+-\s+/); ev.date = parseDate(parts[0], lastYear); if (ev.date) lastYear = ev.date.slice(0, 4); ev.lieu = parts.length > 1 ? title(parts[parts.length - 1]).replace(/ & .*/, "") : ""; pendingDate = false; } continue; }
    pendingDate = false;
    const dm = t.match(/^Dur[ée]e des combats\s*:\s*(\d)\s*min/i); if (dm) { if (sec) secDur = +dm[1]; else evDur = +dm[1]; continue; }
    { const tr = nn(t).match(/^equipe .*?\b(\d)\s*(?:er|ere|eme)$/); if (tr) { close(); teamRes = TEAM_PL[+tr[1]] || null; if (!teamRes) out.review.push({ kind: "Résultat d'équipe non lu", line: t }); continue; } }
    if (/^(finales?|demi ?finales?|repechages?|resultats?)$/.test(nn(t))) { close(); continue; }
    { const im = t.match(/^([MF][0-9]{8}[A-Z*]{5}[0-9]{2})\s*,/); if (im && !fight) { const a = ATH.find(x => x.ref === im[1]);
      if (teamRes && a) out.places.push({ ev: ev.name, sec, ath: a.name, sex: a.sex, place: teamRes, line: t }); else if (!a) out.review.push({ kind: "ID inconnu (absent de la liste)", line: t }); continue; } }
    if (isSection(t)) { close(); teamRes = null; sec = t; if (!/^(demi|place|equipe pyf)/i.test(nn(t))) secDur = null; evAt[r.p] = [ev.name, sec]; continue; }
    evAt[r.p] = evAt[r.p] || [ev.name, sec];
    if (/^\d{1,3}\s*(-|\s)/.test(t) && /[A-Za-z]{3,}/.test(t) && !/^\d{1,2}\s*['-]\s*\d{2}/.test(t)) {
      close(); const f = parseFight(t);
      if (!f.ath) { out.skipped.push({ ev: ev.name, line: t }); fight = { skip: true }; continue; }
      const cat = catOf2(ev.name, ev.raw, sec, f.sex);
      fight = { ...f, ev: [], note: "", evName: ev.name, cat, dur: secDur || evDur };
      if (!f.hasSlash) out.review.push({ kind: "Pas de « / » entre le judoka et l'adversaire", line: t });
      if (f.latGuess) out.review.push({ kind: "Garde de l'adversaire absente → droitier par défaut", line: t });
      if (!f.country) out.review.push({ kind: "Pays de l'adversaire absent", line: t });
      continue; }
    if (!fight) { if (!/^(v|d|p|m)?\s*-?\s*d[ée]cision$/i.test(t)) out.review.push({ kind: "Ligne hors combat ignorée", line: t }); continue; }
    if (fight.skip) continue;
    if (/^forfait/i.test(t)) { fight.forfeit = true; continue; }
    if (/d[ée]cision/i.test(t) && t.length < 20) { fight.note = (fight.note ? fight.note + " · " : "") + "Décision"; continue; }
    const a = parseAction(t);
    if (a && a.evs) { fight.ev.push(...a.evs);
      const sc = a.evs.every(x => x.t === "S" || x.t === "H");
      if (!a.known && !sc && !/divers/i.test(t)) out.review.push({ kind: "Technique non reconnue → Divers", line: t });
      if (a.evs.some(x => x.tm == null) && !/divers|shido\s*$/i.test(t)) out.review.push({ kind: "Temps non lu", line: t });
      continue; }
    out.review.push({ kind: "Ligne d'action non comprise", line: t });
  }
  close();
  // résultats (tableaux)
  const lastCtx = i => { for (let k = i; k >= 0; k--) if (evAt[k]) return evAt[k]; return [null, ""]; };
  for (const tb of tables) { const [evn, s] = lastCtx(tb.after_para); if (!evn) continue;
    for (const col of tb.body) for (const line of String(col).split("\n").map(clean).filter(Boolean)) {
      if (/^[-+]?\d+\s*kg|^mixte|kg\b.*:|^[-+]\d+kg \/|^\+90kg/i.test(line)) continue;
      const a = findAth(line); if (!a) { out.review.push({ kind: "Résultat : athlète non reconnu", line: evn + " · " + line }); continue; }
      const pm = nn(line).match(/\b(\d)\s*(?:er|ere|eme)\b/); const nc = /\bnc\b/i.test(line);
      let place = /1\/8/.test(line) ? "R8" : pm ? ({ 1: "OR", 2: "AR", 3: "BR", 4: "4", 5: "5", 7: "7", 9: "9" })[+pm[1]] : nc ? (/\b[1-9]\s*(combat|victoire)/i.test(line) ? "NC1" : "NC0") : null;
      if (!place) { if (/\(0 combat/i.test(line)) place = "NC0"; else { out.review.push({ kind: "Résultat : classement non lu", line: evn + " · " + line }); continue; } }
      out.places.push({ ev: evn, sec: s, ath: a.a.name, sex: a.a.sex, place, line }); } }
  // documents
  const parts = new Map(), pk = (e, c, a) => e + "|" + c + "|" + a;
  for (const f of out.fights) { const k = pk(f.evName, f.cat, f.ath); if (!parts.has(k)) parts.set(k, { ev: f.evName, cat: f.cat, ath: f.ath, dur: f.dur, place: "", fights: [] }); parts.get(k).fights.push(f); }
  const placeLog = [];
  for (const p of out.places) { const e = EVS.find(x => x.name === p.ev); const cat = catOf2(p.ev, e ? e.raw : "", p.sec, p.sex); const part = parts.get(pk(p.ev, cat, p.ath));
    if (!part) { placeLog.push("Résultat sans combat : " + p.ev + " · " + cat + " · " + p.line); continue; }
    part.place = p.place; }
  for (const p of parts.values()) if (!p.place && !/^Poules/.test(p.ev)) placeLog.push("Sans résultat dans les tableaux : " + p.ath + " · " + p.ev + " · " + p.cat);
  return { ATH, EVS: EVS.filter(e => out.fights.some(f => f.evName === e.name)), parts: [...parts.values()], out, placeLog };
}

// ---------- 3. vers les documents de la base, en gardant les athlètes existants (ID interne et code) ----------
async function wordImportDocx(file) {
  const { lines, tables } = await docxLines(file);
  const R = wordToData(lines, tables);
  if (!R.ATH.length) throw new Error("Liste des athlètes (lignes « ID : … ») introuvable");
  if (!R.out.fights.length) throw new Error("Aucun combat lu dans ce document");
  let ord = Date.now();
  const byRef = new Map(), byName = new Map(); for (const a of S.athletes || []) { if (a.ref) byRef.set(a.ref, a); byName.set(normName(a.name), a); }
  const athletesDocs = [], kept = [], nameMap = {};
  for (const a of R.ATH) { const old = byRef.get(a.ref) || byName.get(normName(a.name));
    const doc = { id: old ? old.id : uid("a"), name: old ? old.name : a.name, ref: a.ref, sex: a.sex, weight: a.weight, lat: a.lat, code: old && old.code ? old.code : "" };
    if (old) kept.push(old); athletesDocs.push(doc); nameMap[a.name] = doc.name; }
  const evDocs = R.EVS.map(e => { const old = (S.events || []).find(x => normName(x.name) === normName(e.name)); return { id: old ? old.id : uid("e"), name: e.name, date: e.date || (old && old.date) || "", lieu: e.lieu || (old && old.lieu) || "", ord: ord++ }; });
  const evId = Object.fromEntries(evDocs.map(e => [e.name, e.id]));
  const comps = [], fights = [];
  for (const p of R.parts) { const cid = uid("c"), e = evDocs.find(x => x.name === p.ev);
    comps.push({ id: cid, athlete: nameMap[p.ath] || p.ath, evtId: evId[p.ev], name: p.ev, date: e.date, cat: p.cat, dur: p.dur, place: p.place || "", ord: ord++ });
    for (const f of p.fights) fights.push({ id: uid("f"), compId: cid, n: f.num, round: f.round, opp: f.opp, country: f.country, lat: f.lat, res: f.res, ev: f.ev, note: f.note || "", ord: ord++ }); }
  const reusedEv = new Set(evDocs.map(e => e.id));
  const deleted = { comps: (S.comps || []).slice(), fights: (S.fights || []).slice(), events: (S.events || []).filter(e => reusedEv.has(e.id) || true), athletes: kept };
  return { docs: { athletes: athletesDocs, events: evDocs, comps, fights }, deleted: JSON.parse(JSON.stringify(deleted)),
    summary: { athletes: R.ATH.length, events: evDocs.length, comps: comps.length, fights: fights.length, newAthletes: athletesDocs.length - kept.length, ignored: R.out.skipped.length, forfeits: R.out.forfeits.length },
    review: R.out.review.concat(R.out.skipped.map(s => ({ kind: "Combat ignoré : athlète inconnu", line: s.line }))), placeLog: R.placeLog };
}

// ---------- démarrage ----------
show(location.hash.slice(1)||"stats");renderAll();
if(GH_MODE==="athlete")athleteBoot();
else if(GH_MODE==="admin"){codesUI();adminBoot();window.__jstatBuild=a=>buildFiles(null,a)}
else (async()=>{
  let api=null;try{api=window.claude&&window.claude.use?await window.claude.use("db"):null}catch(e){api=null}
  if(!api){mode="local";try{const d=JSON.parse(localStorage.getItem("jstat-data")||"null");if(d&&d.comps){S=d;["athletes","events","techs","imports"].forEach(k=>S[k]=S[k]||[]);setTechs(S.techs)}REF=JSON.parse(localStorage.getItem("jstat-ref")||"null")}catch(e){}
    $("banner").textContent="Mode autonome : les données sont enregistrées dans ce navigateur, sur cet appareil uniquement. Exporte régulièrement en Excel pour sauvegarder ; le bouton « Importer Excel » restaure une sauvegarde.";$("banner").classList.remove("hide");renderAll();show(view);loadPrep();return}
  db=api;mode="db";let got={comps:false,fights:false};
  const timer=setTimeout(()=>{$("banner").textContent="La base ne répond pas encore : les chiffres affichés peuvent être incomplets.";$("banner").classList.remove("hide")},10000);
  const sub=col=>db.collection(col).onSnapshot(snap=>{S[col]=snap.docs.map(d=>Object.assign({},d.data(),{id:d.id}));if(col==="techs")setTechs(S.techs);if(!snap.metadata.fromCache){got[col]=true;if(COLS.concat("imports").every(c=>got[c]))S._loaded=true;if(got.comps&&got.fights){clearTimeout(timer);$("banner").classList.add("hide")}}renderAll()},err=>{clearTimeout(timer);$("banner").textContent="Base indisponible ("+(err&&err.code||"erreur")+").";$("banner").classList.remove("hide")});
  sub("comps");sub("fights");sub("athletes");sub("events");sub("techs");sub("imports");loadPrep();
  db.doc("settings/teamref").onSnapshot(s=>{REF=s.exists?s.data():null;renderAll()},()=>{});
})();
}
