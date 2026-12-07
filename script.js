const $=s=>document.querySelector(s),D=[["Visage & regard",[["Soin du visage bio","dès 60 €","Diagnostic et soin personnalisé : peaux sèches, mixtes, acnéiques ou matures."],["Teinture des cils","dès 15 €","Pour intensifier le regard, sans extension."],["Pose de faux cils","sur devis","Effet naturel ou plus marqué, selon votre envie."],["Épilations du visage","sur devis","Lèvre, menton, sourcils : des gestes précis et rapides."]]],["Corps",[["Modelage californien","dès 60 €","Fluide et enveloppant, pour relâcher le corps en douceur."],["Modelage ayurvédique","dès 60 €","Inspiré de l’Inde, un travail ample et rythmé avec des huiles choisies."],["Modelage oriental","dès 60 €","Des gestes plus appuyés pour dénouer les tensions."],["Lomi lomi","dès 60 €","Le modelage hawaïen, ample et continu, qui donne l’impression d’être porté."],["Modelage aux huiles essentielles","dès 60 €","Une huile choisie selon votre besoin, pour un soin sur mesure."]]],["Mains & pieds",[["Manucure","dès 30 €","Mise en forme, soin des cuticules et pose de couleur."],["Soin des pieds","sur devis","Un soin complet pour retrouver des pieds confortables."],["Vernis semi-permanent","sur devis","Tenue longue durée, en complément d’une manucure."]]],["Maquillage",[["Maquillage jour ou soirée","dès 30 €","Un maquillage adapté à l’occasion, avec les produits Zao."],["Maquillage mariée","dès 80 €","Essai et maquillage du jour J, ou formule complète."],["Cours d’auto-maquillage","sur devis","Apprendre les gestes qui vous vont, à votre rythme."]]]];
const MO=[["Californien","Un modelage fluide et enveloppant, pour relâcher le corps en douceur.","#cfe0d2"],["Ayurvédique","Un travail ample et rythmé, inspiré de l’Inde, au plus près du corps.","#f0cfa8"],["Oriental","Des gestes plus appuyés pour dénouer les tensions installées.","#e3b4c9"],["Lomi lomi","Le modelage hawaïen, continu et enveloppant, qui donne l’impression d’être porté.","#b9d3dc"],["Huiles essentielles","Un soin sur mesure, avec une huile choisie selon votre besoin.","#d6c3e3"]];
// titre mot par mot
$('#h1').innerHTML=$('#h1').innerHTML.replace(/(<em>)(.*?)(<\/em>)|([^<>\s]+)/g,(m,a,b,c,w)=>w?`<span class="w"><span>${w}</span></span> `:`<em>${b.split(' ').map(x=>`<span class="w"><span>${x}</span></span>`).join(' ')}</em>`);
document.querySelectorAll('h1 .w span').forEach((s,i)=>s.style.animationDelay=.15+i*.12+'s');
// marquee
const T=['Phyt’s bio','Californien','Ayurvédique','Oriental','Lomi lomi','Huiles essentielles','Maquillage Zao','Mariée','Massage assis'];
$('#mq').innerHTML=[...T,...T].map(t=>`<span>${t}</span><span>✦</span>`).join('');
// soins
const tabs=$('#tabs'),list=$('#list');
function show(i){[...tabs.children].forEach((b,j)=>b.classList.toggle('a',i==j));list.innerHTML=D[i][1].map((x,k)=>`<div class="it" style="animation-delay:${k*.08}s"><h3>${x[0]}</h3><b>${x[1]}</b><p>${x[2]}</p></div>`).join('')}
D.forEach((d,i)=>{const b=document.createElement('button');b.textContent=d[0];b.onclick=()=>show(i);tabs.append(b)});show(0);
// modelages
$('#acc').innerHTML=MO.map((m,i)=>`<div style="--h:${m[2]}" class="${i?'':'a'}"><span>0${i+1}</span><h3>${m[0]}</h3><p>${m[1]}</p></div>`).join('');
const ac=[...$('#acc').children];ac.forEach(d=>d.addEventListener('mouseenter',()=>ac.forEach(x=>x.classList.remove('a'))));
ac.forEach(d=>d.addEventListener('click',()=>{ac.forEach(x=>x.classList.remove('a'));d.classList.add('a')}));
// nav, progress, bouton d’appel
const nav=$('#nav'),bar=$('#bar'),call=$('#call');
function sc(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h?y/h:0})`;nav.classList.toggle('s',y>30);call.classList.toggle('v',y>500)}
addEventListener('scroll',sc,{passive:true});sc();
$('#bg').onclick=()=>{const o=nav.classList.toggle('o');$('#bg').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>{nav.classList.remove('o');document.body.style.overflow=''});
// apparition au scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
// effets souris (écrans à pointeur précis)
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const g=$('#glow');let tx=innerWidth/2,ty=300,x=tx,y=ty;
addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});
(function l(){x+=(tx-x)*.08;y+=(ty-y)*.08;g.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(l)})();
document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
document.querySelectorAll('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${px*10}deg) rotateX(${-py*10}deg) translateY(-6px)`;c.style.boxShadow='0 40px 70px -30px rgba(80,30,70,.4)'});c.addEventListener('pointerleave',()=>{c.style.transform='';c.style.boxShadow=''})});
}

// Savon interactif : les clics ajoutent des bulles, l'inactivité les laisse s'envoler.
(function(){
 const soap=$('#soap'),layer=$('#soap-bubbles');
 if(!soap||!layer)return;
 let idleTimer,removeTimer;
 const maxBubbles=72;
 soap.addEventListener('click',()=>{
  clearTimeout(idleTimer);
  clearTimeout(removeTimer);
  layer.classList.remove('is-fading');
  const w=layer.clientWidth,h=layer.clientHeight,cx=w/2,cy=h/2;
  const batch=4;
  for(let i=0;i<batch;i++){
   const angle=(Math.PI*2*(i/batch))+Math.random()*.75+(Math.random()-.5)*.4;
   const radius=Math.min(w,h)*(.42+Math.random()*.17);
   const size=14+Math.random()*27;
   const bubble=document.createElement('span');
   bubble.className='soap-bubble';
   bubble.style.left=(cx+Math.cos(angle)*radius-size/2)+'px';
   bubble.style.top=(cy+Math.sin(angle)*radius-size/2)+'px';
   bubble.style.setProperty('--bubble-size',size+'px');
   bubble.style.setProperty('--bubble-drift',((Math.random()-.5)*22)+'px');
   bubble.style.animationDelay=(-Math.random()*1.8)+'s';
   bubble.style.animationDuration=(2.8+Math.random()*2.2)+'s';
   layer.appendChild(bubble);
  }
  while(layer.children.length>maxBubbles)layer.firstElementChild.remove();
  soap.classList.remove('is-pressed');
  void soap.offsetWidth;
  soap.classList.add('is-pressed');
  idleTimer=setTimeout(()=>{
   layer.classList.add('is-fading');
   removeTimer=setTimeout(()=>{layer.replaceChildren();layer.classList.remove('is-fading')},1900);
  },850);
 });
})();

const T0=document.title;let was=false;
function route(){const d=location.hash==='#devis';document.body.classList.toggle('dv',d);if(d){scrollTo(0,0);document.title='Demander un devis — PLUM’ Beauté et massages'}else{document.title=T0;const id=location.hash.slice(1);if(was&&id)requestAnimationFrame(()=>{const el=document.getElementById(id);if(el)el.scrollIntoView()});else if(was)scrollTo(0,0)}was=d;sc()}
addEventListener('hashchange',route);route();
$('#fm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),g=k=>f.get(k)||'—';const b='Bonjour Florence,\n\nJe souhaite un devis.\n\nPrestation : '+g('p')+'\nDate souhaitée : '+g('d')+'\nCommune : '+g('l')+'\n\n'+g('m')+'\n\n'+g('n')+'\nTéléphone : '+g('t')+'\nE-mail : '+g('e');$('#ok').hidden=false;location.href='mailto:plum.rennes35@gmail.com?subject='+encodeURIComponent('Demande de devis — '+g('p'))+'&body='+encodeURIComponent(b)});
(function(){const R=$('#rv2');let dn=false,sx=0,sl=0;
R.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;sx=e.clientX;sl=R.scrollLeft;R.classList.add('dg')});
addEventListener('pointermove',e=>{if(dn)R.scrollLeft=sl-(e.clientX-sx)});
addEventListener('pointerup',()=>{dn=false;R.classList.remove('dg')});
const st=()=>R.querySelector('.rc').offsetWidth+20;
$('#rp').onclick=()=>R.scrollBy({left:-st(),behavior:'smooth'});$('#rn').onclick=()=>R.scrollBy({left:st(),behavior:'smooth'});
})();
