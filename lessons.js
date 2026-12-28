const lessons={
2:['La classe, un modèle commun',
['Définir','Une classe décrit ce que ses objets auront en commun.','class Voiture {\n    // Le modèle\n}'],
['Décrire','Les propriétés stockent les données de chaque voiture.','public string $modele;\npublic string $couleur;\npublic int $vitesse = 0;'],
['Agir','Une méthode définit une action. Ici, elle augmente la vitesse.','public function accelerer(\n    int $kmh\n): void {\n    $this->vitesse += $kmh;\n}']],
3:['Lire une classe PHP',
['public','Ce mot autorise la lecture et la modification depuis l’extérieur de la classe.','public int $vitesse = 0;\n\n// Depuis l’extérieur\necho $auto->vitesse;'],
['$this','Dans une méthode, $this désigne l’objet qui reçoit l’appel.','// Dans accelerer()\n$this->vitesse += $kmh;\n\n// 0 + 30 → 30 km/h'],
['void','La méthode modifie l’objet sans renvoyer de valeur. On lit ensuite la propriété.','$auto->accelerer(30);\necho $auto->vitesse;\n\n// 30']],
4:['Le constructeur',
['Recevoir','PHP appelle __construct() à la création de l’objet. On lui fournit deux valeurs.','public function __construct(\n    string $modele,\n    string $couleur\n) {\n    // Affectations\n}'],
['Initialiser','Ces lignes vont dans le constructeur. Elles conservent les valeurs dans l’objet.','$this->modele = $modele;\n$this->couleur = $couleur;'],
['Créer','Avec new, on crée une instance. Les arguments suivent l’ordre des paramètres.','$auto = new Voiture(\n    "Nova", "rouge"\n);\n\necho $auto->modele; // Nova',0]],
6:['Une classe, trois objets',
['Nova','Coupé rouge','$nova = new Voiture(\n    "Nova", "rouge"\n);',0],
['Atlas','SUV bleu','$atlas = new Voiture(\n    "Atlas", "bleu"\n);',1],
['Mira','Citadine jaune','$mira = new Voiture(\n    "Mira", "jaune"\n);',2]],
7:['Chaque voiture a sa vitesse',
['Nova','Deux accélérations','$nova->accelerer(30);\n$nova->accelerer(20);\necho $nova->vitesse;',0,'50 km/h'],
['Atlas','Une accélération','$atlas->accelerer(20);\necho $atlas->vitesse;',1,'20 km/h'],
['Mira','Aucun appel à accelerer()','echo $mira->vitesse;\n// Valeur initiale',2,'0 km/h']],
8:['Le même principe ailleurs',
['Livre','Deux livres, deux titres. Le constructeur reçoit le titre.','$a = new Livre("Dune");\n$b = new Livre("Emma");\n\necho $b->titre;','book','Emma'],
['Lampe','Les deux lampes sont éteintes au départ. On allume la première.','$a = new Lampe();\n$b = new Lampe();\n$a->allumer();\necho $b->etat;','lamp','Éteinte'],
['Compteur','Chaque compteur démarre à zéro. Seul le premier avance.','$a = new Compteur();\n$b = new Compteur();\n$a->ajouter(3);\necho $a->valeur;','count','3']]}

function car(i){
const color=['#fa433d','#288dff','#ffbd23'][i],end=[336,350,307][i],front=[60,44,80][i]
const roof=['M96 81 Q162 9 236 46 L297 84','M69 80 L89 30 Q93 22 110 22 H238 L300 80','M107 84 Q114 29 148 28 H200 Q223 28 264 84'][i]
const glass=['M117 75 Q171 24 231 50 L273 76','M87 73 L102 33 H232 L278 73','M120 74 Q129 38 150 38 H199 Q218 39 244 74'][i]
const wheels=[front+50,end-50].map(x=>`<g transform="translate(${x} 118)"><circle r="30" fill="#07101c"/><circle r="22" fill="#aabaca"/><circle r="19" fill="#172436"/>${Array.from({length:7},(_,k)=>'<path transform="rotate('+k*360/7+')" d="M-3 0L-1 -20H5L2 0" fill="#cbd8de"/>').join('')}<circle r="6" fill="#29384b"/></g>`).join('')
return `<svg viewBox="0 0 400 166" aria-hidden="true"><defs><linearGradient id="paint${i}" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".12" stop-color="${color}"/><stop offset=".52" stop-color="${color}"/><stop offset=".56" stop-color="#fff"/><stop offset=".59" stop-color="${color}"/><stop offset=".96" stop-color="${color}" stop-opacity=".48"/></linearGradient></defs><ellipse cx="195" cy="145" rx="162" ry="8" fill="#001327" opacity=".55"/><path d="${roof} L${end-13} 89 Q${end+6} 92 ${end} 124 H${front} L${front-3} 87 Z" fill="url(#paint${i})"/><path fill="#0c2134" stroke="#c6deee" d="${glass}Z"/><path d="M185 37 L192 76" stroke="#152234" stroke-width="8"/><path d="M151 88h19m40 0h19" stroke="#f3fafc" stroke-width="3"/><path d="M${end-33} 94l29 3v7h-18Z" fill="white"/><path d="M${front-1} 90h24l-6 10h-18Z" fill="#ff373c"/>${wheels}</svg>`}
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog')
const titles=['Introduction','Walid · Classes',lessons[2][0],lessons[3][0],lessons[4][0],'Marouan · Objets',lessons[6][0],lessons[7][0],lessons[8][0],'Remerciements']
const num=i=>String(i).padStart(2,'0')
const code=s=>'<code>'+s.replace(/("[^"]*"|\/\/.*)|\b(class|public|function|new|echo|string|void|int)\b/g,(m,a)=>a?'<mark>'+m+'</mark>':'<strong>'+m+'</strong>')+'</code>'
$('nav').innerHTML=titles.map((s,i)=>`<button aria-label="${s}" onclick="go(${i})"></button>`).join('')
function select(i){
if(active!==i)pulse=.7
active=i
main.querySelectorAll('.shell').forEach((el,k)=>el.classList.toggle('active',k===i))
$('#position').textContent=lessons[page]?'Carte '+num(i+1)+' / 03':''
}
function detail(k){
select(k)
const [title,text,php,img,result]=lessons[page][k+1]
$('#panel').innerHTML='<span class="step">PHP / '+num(k+1)+'</span><h3>'+title+'</h3><p>'+text+'</p>'+code(php)+(result?'<p class="step">Résultat &nbsp; '+result+'</p>':'')
modal.showModal()
}
function go(i,k=0){
modal.close();page=(i+10)%10;active=k;pulse=1
const lesson=lessons[page],name=page===1?'Walid':'Marouan'
document.body.classList.toggle('study',!!lesson)
$('#num').innerHTML=num(page+1)+' <span>/ 10</span>'
document.querySelectorAll('nav button').forEach((b,j)=>b.className=j<page?'done':j===page?'here':'')
if(!lesson){
const opening=page===0,end=page===9
let label=opening?'PHP &nbsp; / &nbsp; Les fondamentaux':end?'Fin de la présentation':page===1?'01 &nbsp; / &nbsp; Les classes':'02 &nbsp; / &nbsp; Les objets'
let title=opening?'Classes<br><em>&amp;</em> objets':end?'Merci <em>!</em>':Array.from(name).map((a,j)=>'<span class="letter" style="animation-delay:'+j*.073+'s">'+a+'</span>').join('')+'<em>.</em>'
main.innerHTML=`<section class="hero"><div class="eyebrow">${label}</div><h1>${title}</h1><div class="by"><button class="start" onclick="move(1)">${end?'Revoir':opening?'Commencer':page===1?'Découvrir les classes':'Explorer les objets'} <span>→</span></button>${end?'Des questions ?':opening?'Walid &nbsp; × &nbsp; Marouan':''}</div></section>`
}else{
main.innerHTML=`<section class="lesson"><div class="step">${page<5?'01 &nbsp; Walid / Classes':'02 &nbsp; Marouan / Objets'}</div><h2>${lesson[0]}</h2><div class="row">${lesson.slice(1).map(([title,text,php,img,result],j)=>`<div class="shell" style="animation-delay:${j*.075}s"><section class="glass"><div class="line"><span class="tag">/ ${num(j+1)}</span><button class="run" aria-label="Agrandir ${title}" onclick="detail(${j})">Code ↗</button></div><h3>${title}</h3>${typeof img==='number'?car(img):''}<p>${text}</p>${code(php)}${result?'<span class="result">'+result+'</span>':''}</section></div>`).join('')}</div></section>`
main.querySelectorAll('.glass').forEach((el,j)=>{
el.onclick=e=>{if(!e.target.closest('button'))select(j)}
el.onpointermove=e=>{
if(e.pointerType!=='mouse'||(!e.movementX&&!e.movementY))return
if(active!==j)select(j)
const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
for(const [key,v] of Object.entries({px:x*100+'%',py:y*100+'%',rx:(.5-y)*9+'deg',ry:(x-.5)*11+'deg'}))el.style.setProperty('--'+key,v)}
el.onpointerleave=()=>el.removeAttribute('style')
})}
select(k)}
function move(d){
if(lessons[page]&&active+d>=0&&active+d<3)select(active+d)
else go(page+d,d<0?2:0)}
$('#back').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('#menu').onclick=()=>{
$('#panel').innerHTML='<h3>Sommaire</h3>'+titles.map((s,j)=>`<button class="jump" onclick="go(${j})">${num(j+1)} &nbsp; / &nbsp; ${s}</button>`).join('')
modal.showModal()}
modal.onclick=e=>{if(e.target===modal)modal.close()}
onkeydown=e=>{
if(e.repeat||modal.open)return
if(['ArrowRight','ArrowDown',' '].includes(e.key)){e.preventDefault();move(1)}
if(['ArrowLeft','ArrowUp'].includes(e.key))move(-1)
if(e.key==='f')$('#full').click()
if(e.key==='m')$('#menu').click()
if(e.key==='r')go(page)
if(e.key==='Enter'&&lessons[page]&&e.target===document.body)detail(active)}
onpointermove=e=>{
mouseX=e.clientX/innerWidth-.5;mouseY=e.clientY/innerHeight-.5
document.body.style.setProperty('--x',e.clientX+'px');document.body.style.setProperty('--y',e.clientY+'px')}
let touch
main.ontouchstart=e=>touch=e.touches[0].clientX
main.ontouchend=e=>{let dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>65)move(dx<0?1:-1)}
go(0)
