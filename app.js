const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TAG={off:'<span class="tag">Information officielle</span>',arg:'<span class="tag arg">Argument commercial</span>',tbc:'<span class="tag tbc">Information à confirmer</span>','':''};
const head=(t,s)=>`<h1 style="font-size:clamp(36px,9vw,72px)">${t}</h1>${s?`<p class="lead">${s}</p>`:''}`;
const tile=m=>`<a class="tile" data-k="${m.k}" href="#modele/${m.id}"><div class="wall"><figure>${m.img?`<img src="${m.img}" alt="${m.name}" loading="lazy"${m.small?' class="sm"':''}>`:'<div class="noimg">Pas de photo sur la page officielle</div>'}</figure></div><strong>${m.name}</strong><span class="c">Col. ${m.col}</span></a>`;
const speeches=()=>`<section class="card">${TAG.arg}<h3>En 20 secondes</h3><p>${esc(S20)}</p></section><section class="card">${TAG.arg}<h3>En 1 minute</h3>${S60.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`;
function home(){
 const it=[['marque','La marque',''],['modeles','Les modèles',''],['arguments','Arguments de vente','20 secondes ou 1 minute'],['reponses','Réponses aux clients',''],['formation','Se former','Quiz'],['sources','Sources','']];
 return `<div class="hero"><div class="txt"><h1>Karavan</h1><p>L’Assistant Commercial</p><p class="lead">Des lunettes françaises au caractère affirmé.</p></div><div class="vent"></div><img src="img/campagne.jpg" alt="Visuel de campagne Karavan"></div><div class="menu">${it.map(i=>`<a href="#${i[0]}">${i[1]}<span>${i[2]}</span></a>`).join('')}</div><section class="card" style="margin-top:22px">${TAG.off}<p>Karavan fait partie de Design Eyewear Group depuis l’acquisition, annoncée le 11 octobre 2025, de six marques de la société française KNCO.</p></section>`;
}
function brand(){return head('La marque')+`<section class="card">${TAG.off}${BRAND.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`}
function models(){return head('Les modèles')+`<div class="grid">${MODELS.map(tile).join('')}</div>`}
function model(id){
 const m=MODELS.find(x=>x.id===id);if(!m)return models();
 const body=m.tech?`<section class="card">${TAG.off}<ul>${TECH.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>`
  :m.id==='malachite-03'?`<section class="card">${TAG.tbc}<p>Citée sur la page officielle, sans détail. Photo fournie par un revendeur, non officielle.</p></section>`
  :`<section class="card">${TAG.tbc}<p>Aucune caractéristique technique détaillée sur la page officielle.</p></section>`;
 return head(m.name,'Col. '+m.col)+(m.img?`<div class="stage" data-k="${m.k}"><figure><img src="${m.img}" alt="${m.name}"${m.small?' class="sm"':''}></figure></div>`:'')+body+`<a class="back" href="#modeles">← Tous les modèles</a> · <a class="back" href="#arguments">Arguments de vente</a>`;
}
function args(){return head('Arguments de vente')+speeches()}
function replies(){return head('Réponses aux clients')+'<div style="margin-top:22px">'+FAQ.map(f=>`<details><summary>${esc(f.q)}</summary><div class="in">${TAG[f.t]}<p>${esc(f.a)}</p></div></details>`).join('')+'</div>'}
function training(){return head('Se former')+`<p id="score" class="muted" aria-live="polite">0 / ${QUIZ.length}</p>`+QUIZ.map((q,i)=>`<section class="card quiz" data-q="${i}"><h3>${i+1}. ${esc(q[0])}</h3><div class="chips">${q[1].map((a,j)=>`<button class="opt" data-a="${j}">${esc(a)}</button>`).join('')}</div></section>`).join('')}
function sources(){return head('Sources')+`<section class="card"><p>Page officielle Karavan, Design Eyewear Group (<a href="https://designeyeweargroup.com/fr/marques/karavan" target="_blank" rel="noopener">designeyeweargroup.com/fr/marques/karavan</a>), consultée le 20/12/2026.</p><p>Photos de modèles : visuels officiels de la page.</p><p>Photo de MALACHITE 03 Col. OB : image d’un revendeur (Eleganza Eyewear), non officielle.</p><p>Communiqué de presse Design Eyewear Group du 11 octobre 2025 (acquisition de six marques de KNCO).</p><p>Visuel de campagne : selon la page officielle, la campagne utilise des images générées par IA.</p><p>Les mentions Information officielle, Argument commercial et Information à confirmer sont expliquées ici :</p><ul><li>${TAG.off} Information tirée de la page officielle.</li><li>${TAG.arg} Formulation proposée pour la vente, fondée sur les informations officielles.</li><li>${TAG.tbc} Information que la page officielle ne confirme pas.</li></ul></section>`}
let good=0;
function render(){
 const [p,id]=location.hash.slice(1).split('/');
 const v={marque:brand,modeles:models,modele:()=>model(id),arguments:args,reponses:replies,formation:training,sources};
 good=0;$('#app').innerHTML=(v[p]||home)();
 document.querySelectorAll('[data-tab]').forEach(x=>x.toggleAttribute('aria-current',x.dataset.tab===(p==='modele'?'modeles':p||'accueil')));
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const box=b.closest('.quiz');if(box.dataset.done)return;box.dataset.done=1;const q=QUIZ[box.dataset.q];
 box.querySelectorAll('button').forEach((x,j)=>{if(j===q[2])x.classList.add('ok')});
 if(+b.dataset.a===q[2])good++;else b.classList.add('ko');$('#score').textContent=good+' / '+QUIZ.length;
});
window.addEventListener('hashchange',render);render();
