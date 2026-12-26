const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TAG={off:'<span class="tag">Information officielle</span>',arg:'<span class="tag arg">Argument commercial</span>',tbc:'<span class="tag tbc">Information à confirmer</span>','':''};
const head=(t,s)=>`<h1 style="font-size:clamp(36px,9vw,72px)">${t}</h1>${s?`<p class="lead">${s}</p>`:''}`;
const tile=m=>`<a class="tile" data-k="${m.k}" href="#modele/${m.id}"><div class="wall"><figure>${m.img?`<img src="${m.img}" alt="${m.name}" loading="lazy"${m.small?' class="sm"':''}>`:'<div class="noimg">Pas de photo sur la page officielle</div>'}</figure></div><strong>${m.name}</strong><span class="c">Col. ${m.col}</span></a>`;
const speeches=()=>`<section class="card">${TAG.arg}<h3>En 20 secondes</h3><p>${esc(S20)}</p></section><section class="card">${TAG.arg}<h3>En 1 minute</h3>${S60.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`;
function home(){
 const it=[['modeles','Les modèles',''],['recherche','Rechercher une monture','Nom, référence, coloris, matière'],['arguments','Les arguments de vente','20 secondes ou 1 minute'],['reponses','Réponses aux clients','Objections courantes'],['marque','Histoire et storytelling','Raconter Karavan'],['formation','Se former à Karavan','Fiches courtes et quiz']];
 return `<div class="hero"><div class="txt"><h1>Karavan</h1><p>L’Assistant Commercial</p><p class="lead">Des lunettes françaises au caractère affirmé.</p></div><div class="vent"></div><img src="img/campagne.jpg" alt="Visuel de campagne Karavan"></div><h2>Que voulez-vous faire ?</h2><div class="menu">${it.map(i=>`<a href="#${i[0]}">${i[1]}<span>${i[2]}</span></a>`).join('')}</div><p class="muted" style="margin-top:22px"><a href="#assistant">Poser une question à l’assistant →</a></p><section class="card" style="margin-top:22px">${TAG.off}<p>Karavan fait partie de Design Eyewear Group depuis l’acquisition, annoncée le 11 octobre 2025, de six marques de la société française KNCO.</p></section>`;
}
function brand(){return head('Raconter Karavan')+`<section class="card">${TAG.off}${BRAND.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`}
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
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-.,;:?!«»]/g,' ').replace(/\b0(\d)\b/g,'$1');
const block=(t,tag,x)=>`<section class="card">${TAG[tag]}<h3>${t}</h3><p>${x}</p></section>`;
function search(){return head('Rechercher une monture')+`<div class="fld"><input id="q" type="search" placeholder="Ex. : BASALTE 09, BB, acier inoxydable" aria-label="Rechercher une monture" autocomplete="off"></div><p id="n" class="muted" aria-live="polite"></p><div class="grid" id="r"></div>`}
function runSearch(){const w=norm($('#q').value).split(/\s+/).filter(Boolean);
 const r=MODELS.filter(m=>{const h=norm([m.name,m.col,'col '+m.col,...(m.tech?TECH:[])].join(' '));return w.every(x=>h.includes(x))});
 $('#n').textContent=r.length+' modèle(s)';$('#r').innerHTML=r.length?r.map(tile).join(''):'<p>Aucun modèle trouvé sur la page officielle.</p>'}
function assistant(){return head('Assistant vendeur')+`<p class="lead">Il répond à partir des informations de la page officielle Karavan, sans IA : citez un modèle ou posez une question.</p><div class="fld"><input id="a" placeholder="Ex. : présenter BASALTE 09 en 30 secondes" aria-label="Votre question" autocomplete="off"><button id="go">Répondre</button></div><div>${['Présenter BASALTE 09 en 30 secondes','Que dire sur les tenons coudés ?','Un client trouve la monture trop voyante','Détails techniques de BASALTE 11','Quel est le prix ?'].map(x=>`<button class="ex">${esc(x)}</button>`).join('')}</div><div id="out" class="ans" aria-live="polite"></div>`}
function answer(text){const q=norm(text),has=r=>r.test(q);
 const ARG='Le style est assumé : couleurs expressives, contrastes marqués. C’est voulu, chaque modèle doit se démarquer. Le mieux est de l’essayer pour voir l’effet sur le visage.';
 const out=(k,a,tg)=>block('1. Connaissance produit',tg||'off',k)+block('2. Argument commercial','arg',a)+block('3. Discours vendeur','arg','« '+esc(S20)+' »');
 if(has(/woow|prodesign|nifties|catimini|kaliboo|francois pinton|kids/))return block('Hors périmètre','tbc','Cet assistant ne répond que sur Karavan.');
 if(has(/prix|tarif|cout|\bcher\b/))return block('Donnée manquante','tbc','Aucun prix public confirmé. Ne pas l’annoncer au client ; vérifier auprès de Design Eyewear Group.');
 if(has(/poids|pese|gramme|fabri|origine|made in|garanti|stock|disponib|livraison/))return block('Donnée manquante','tbc','Information non communiquée sur la page officielle. Ne pas l’annoncer au client ; vérifier auprès de Design Eyewear Group.');
 const m=MODELS.find(x=>q.includes(norm(x.name)));
 if(m)return m.tech?out(esc(m.name)+', Col. '+esc(m.col)+'<ul>'+TECH.map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>',ARG):out(esc(m.name)+', Col. '+esc(m.col)+'<br>Aucune caractéristique technique détaillée sur la page officielle.',ARG,'tbc');
 if(has(/tenon|ajust|coude/))return out('Sur BASALTE 09 et BASALTE 11, les tenons coudés sont indiqués comme facilitant l’ajustage.',ARG);
 if(has(/voyant|couleur|hesit|trop/))return out(esc(BRAND[2]),ARG);
 if(has(/marque|histoire|lance|1993|lempereur/))return out(esc(BRAND[0]),ARG);
 if(has(/technique|detail|sourcil|acier|embout|grav/))return out('BASALTE 09 et BASALTE 11 :<ul>'+TECH.map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>',ARG);
 return block('Information à confirmer','tbc','Je n’ai pas de réponse fiable à cette question dans la base. Précisez un modèle (BASALTE 08, BASALTE 09, BASALTE 10, BASALTE 11, MALACHITE 03).')}
let good=0;
function render(){
 const [p,id]=location.hash.slice(1).split('/');
 const v={marque:brand,modeles:models,modele:()=>model(id),recherche:search,assistant,arguments:args,reponses:replies,formation:training,sources};
 good=0;$('#app').innerHTML=(v[p]||home)();
 document.querySelectorAll('[data-tab]').forEach(x=>x.toggleAttribute('aria-current',x.dataset.tab===(['recherche','assistant','sources'].includes(p)?p:'accueil')));
 if(p==='recherche'){$('#q').oninput=runSearch;runSearch()}
 if(p==='assistant'){const run=()=>$('#out').innerHTML=answer($('#a').value);$('#go').onclick=run;$('#a').onkeydown=e=>{if(e.key==='Enter')run()};document.querySelectorAll('.ex').forEach(b=>b.onclick=()=>{$('#a').value=b.textContent;run()})}
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const box=b.closest('.quiz');if(box.dataset.done)return;box.dataset.done=1;const q=QUIZ[box.dataset.q];
 box.querySelectorAll('button').forEach((x,j)=>{if(j===q[2])x.classList.add('ok')});
 if(+b.dataset.a===q[2])good++;else b.classList.add('ko');$('#score').textContent=good+' / '+QUIZ.length;
});
window.addEventListener('hashchange',render);render();
