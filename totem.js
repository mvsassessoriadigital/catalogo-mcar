(()=>{
const OCIOSO=90,AVISO=15,WA='5549991030674'; // segundos parado até perguntar; segundos até voltar ao início; WhatsApp da MCar
const NOME={capo:['Capô','tampa do motor'],paralama:['Para-lamas','em volta da roda da frente'],pc:['Para-choque','onde mais bate pedra'],farol:['Faróis','evita amarelar'],espelho:['Retrovisores','capa dos espelhos'],portas:['Portas','a lateral toda'],lattras:['Lateral traseira','atrás das portas'],teto:['Teto','o teto inteiro'],colunas:['Colunas','ao lado do para-brisa'],quinas:['Quinas das portas','onde bate na parede'],conchas:['Conchas','onde a unha risca'],
 emblema:['Emblema','da grade'],grade:['Friso da grade','a barra cromada'],protecao:['Proteção inferior','peça prata embaixo'],frisos:['Frisos dos vidros','contorno cromado'],macanetas:['Maçanetas','as peças cromadas'],rack:['Rack do teto','as barras prata'],estribo:['Estribo','a barra lateral'],saida:['Aplique lateral','peça do para-lama']};
const SERV={pel:['Películas','Filme no vidro que barra calor e dá privacidade.'],ppf:['PPF','Filme transparente que protege a pintura de pedra e risco.'],cd:['Chrome delete','As peças escolhidas ficam pretas.'],env:['Envelopamento','Adesivo que muda a cor e protege a pintura.']};
const CORES=[['Preto','#0b0c0e'],['Branco','#e6e9ec'],['Prata','#b4b9bf'],['Nardo','#7c7e7f'],['Grafite','#3f444b'],['Vermelho','#b3121c'],['Laranja','#e0610f'],['Amarelo','#e6b812'],['Azul','#1b50bd'],['Verde','#4b5a3b']];
const $=i=>document.getElementById(i),novo=()=>({pel:{on:false,dia:0,pb:0},ppf:{on:false,p:{},fin:'brilho',fume:0},cd:{on:false,p:{},fin:'brilho'},env:{on:false,p:{},fin:'brilho',hex:'',cor:''}});
let C=null,V='',D=null,S=novo(),aba='pel',azul=true,cmp=false,pos=50,fila=0,pedido=0;
const L=window.LISTA||[],DADOS=window.DADOS=window.DADOS||{};window.CARRO=o=>DADOS[o.id]=o;

/* ---- início: a luz passa e mostra o carro pronto ---- */
let hi=0,ht=0,hr=0;
function garagem(){$('garagem').innerHTML=L.map(c=>`<button type="button" class="card" data-c="${c.id}"><img src="${c.capa}" alt=""><span><small>${c.marca}</small><b>${c.nome}</b></span></button>`).join('');$('inicio').style.setProperty('--nl',Math.ceil(L.length/2));}
function heroi(){clearTimeout(ht);cancelAnimationFrame(hr);if($('inicio').hidden||!L.length)return;const c=L[hi%L.length],p=$('palco');
 $('hA').src=c.capa;$('hD').src=c.demo||c.capa;p.style.setProperty('--c','100%');p.style.setProperty('--fo',0);
 document.querySelectorAll('.card').forEach((b,i)=>b.classList.toggle('on',i===hi%L.length));
 const t0=performance.now()+1400,q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/2200)),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;p.style.setProperty('--c',(100-e*100)+'%');p.style.setProperty('--fo',k>0&&k<1?1:0);if(k<1)hr=requestAnimationFrame(q);else ht=setTimeout(()=>{hi++;heroi();},3200);};hr=requestAnimationFrame(q);}
function inicio(){S=novo();C=null;D=null;pedido++;V='';aba='pel';azul=true;compara(false);zoom(1);['sim','fim','ocioso'].forEach(i=>$(i).hidden=true);$('inicio').hidden=false;clearInterval(co);heroi();}

/* ---- abrir carro ---- */
function script(id){return DADOS[id]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='carros/'+id+'.js';s.onload=ok;s.onerror=no;document.head.append(s);});}
async function carro(id){const eu=++pedido,c=L.find(x=>x.id===id);$('inicio').hidden=true;$('sim').hidden=false;S=novo();aba='pel';D=null;$('nome').textContent=c.marca+' '+c.nome;$('quadro').classList.remove('pronto');$('base').src=c.capa;$('painel').innerHTML='';
 try{await script(id);}catch(e){aviso('Não abriu. Volte e tente de novo.');return;}
 if(eu!==pedido)return;C=DADOS[id];await vista(Object.keys(C.vistas)[0]);}
async function vista(v){const eu=++pedido,X=C.vistas[v],Qd=$('quadro');V=v;D=null;Qd.classList.remove('pronto');Qd.style.setProperty('--ar',X.w+'/'+X.h);Qd.style.setProperty('--arn',X.w/X.h);$('base').src=X.base;zoom(1);tela();
 if(!X.D){for(const c in DADOS)if(DADOS[c]!==C)for(const u in DADOS[c].vistas)delete DADOS[c].vistas[u].D; // só um carro na memória
  $('carga').style.setProperty('--p','4%');X.D=await MOTOR.abre(X,p=>{if(eu===pedido)$('carga').style.setProperty('--p',p*100+'%');});}
 if(eu!==pedido)return;D=X.D;pinta();}
function pinta(){if(fila)return;fila=requestAnimationFrame(()=>{fila=0;if(!D)return;MOTOR.render(D,S,$('cv'),{azul:azul&&aba==='ppf'});$('quadro').classList.add('pronto');});}

/* ---- painel ---- */
const nm=p=>(C.nomes&&C.nomes[p])||NOME[p]||[p,''];
const sel=k=>Object.keys(S[k].p).filter(p=>S[k].p[p]);
const conta=k=>!S[k].on?0:k==='pel'?(S.pel.dia?1:0)+(S.pel.pb?1:0):sel(k).length+(k==='ppf'&&S.ppf.fume?1:0);
const tem=(v,p)=>p in C.vistas[v].pecas;
const onde=p=>tem(V,p)?'':(Object.keys(C.vistas).find(v=>tem(v,p))||'');
const item=(on,att,t,d,l)=>`<button type="button" class="it${l?' l':''}" ${att} aria-pressed="${!!on}">${t}<small>${d}</small></button>`;
const itens=(k,ps)=>ps.map(p=>{const o=onde(p);return item(S[k].p[p],`data-p="${p}"`,nm(p)[0],o?'vista '+C.vistas[o].nome.toLowerCase():nm(p)[1]);}).join('');
const acab=(k,a,b)=>`<h3>Acabamento</h3><div class="gr dois">${item(S[k].fin==='brilho','data-fin="brilho"',a[0],a[1])}${item(S[k].fin==='fosco','data-fin="fosco"',b[0],b[1])}</div>`;
const tons=(z,t)=>`<h3>${t}</h3><div class="tons" role="group" aria-label="${t}">${[[0,'Sem',0],[70,'70%',.2],[35,'35%',.55],[20,'20%',.76],[5,'5%',.94]].map(o=>`<button type="button" data-z="${z}" data-g="${o[0]}" aria-pressed="${S.pel[z]===o[0]}"><i style="--e:${o[2]}"></i>${o[1]}</button>`).join('')}</div>`;
const todos=(k,l=C.serv[k])=>l.every(p=>S[k].p[p]);
function painel(topo){const k=aba,s=S[k],q=C.serv,P=$('painel'),y=P.scrollTop,cheio=k==='pel'?s.dia||s.pb:sel(k).length||s.fume;
 let h=`<div class="linha"><p>${SERV[k][1]}</p>${cheio?`<button type="button" class="chave" role="switch" aria-checked="${s.on}" aria-label="${SERV[k][0]} no projeto" data-chave="1"></button>`:''}</div><div class="${cheio&&!s.on?'fora':''}">`;
 if(k==='pel'){const vd=new Set(Object.values(C.vistas).flatMap(v=>Object.keys(v.vidros)));h+=(vd.has('dia')?tons('dia','Laterais'):'')+(vd.has('pb')?tons('pb','Para-brisa'):'')+'<p class="nota">A porcentagem é a luz que passa. Quanto menor, mais escuro.</p>';}
 if(k==='ppf'){const kit=todos(k,q.kit)&&q.ppf.filter(p=>s.p[p]).length===q.kit.length;
  h+=`<h3>Onde aplicar</h3><div class="gr">${item(kit,'data-kit="kit"','Kit frontal','a frente toda')}${item(todos(k),'data-kit="all"','Carro inteiro','toda a pintura')}${itens(k,q.ppf)}</div><h3>Pequenas áreas</h3><div class="gr">${itens(k,q.peq)}${q.ppf.includes('farol')?item(s.fume,'data-fume="1"','Faróis fumê','película escura'):''}</div>`+acab(k,['Brilho','não aparece'],['Fosco','pintura acetinada']);}
 if(k==='cd')h+=`<h3>Quais peças</h3><div class="gr">${item(todos(k),'data-kit="all"','Todas as peças','visual todo preto',1)}${itens(k,q.cd)}</div>`+acab(k,['Black Piano','preto brilhante'],['Preto fosco','sem reflexo']);
 if(k==='env')h+=`<h3>Cor</h3><div class="cores">${CORES.map(c=>`<button type="button" data-cor="${c[0]}" aria-pressed="${s.cor===c[0]}"><i style="--k:${c[1]}"></i>${c[0]}</button>`).join('')}</div><h3>Onde aplicar</h3><div class="gr">${item(todos(k),'data-kit="all"','Carro inteiro','todas as peças',1)}${itens(k,q.env)}</div>`+acab(k,['Brilho','reflexo de pintura'],['Fosco','sem reflexo']);
 P.innerHTML=h+'</div>';P.scrollTop=topo?0:y;rola();}
function rola(){const P=$('painel');P.classList.toggle('rola',P.scrollHeight-P.scrollTop-P.clientHeight>10);}
$('painel').addEventListener('scroll',rola,{passive:true});addEventListener('resize',rola);
function tela(topo){if(!C)return;
 $('abas').innerHTML=Object.keys(SERV).map(k=>{const n=conta(k);return `<button type="button" role="tab" data-aba="${k}" aria-selected="${aba===k}">${SERV[k][0]}${n?`<em>${n}</em>`:''}</button>`;}).join('');
 const vs=Object.keys(C.vistas);$('vistas').innerHTML=vs.length>1?vs.map(v=>`<button type="button" data-v="${v}" aria-pressed="${v===V}">${C.vistas[v].nome}</button>`).join(''):'';
 const n=Object.keys(SERV).reduce((a,k)=>a+conta(k),0);$('vai').disabled=!n;$('vai').textContent=n?'Pedir orçamento':'Escolha um item';$('limpa').style.visibility=n?'visible':'hidden';
 $('azul').hidden=!(aba==='ppf'&&S.ppf.on&&sel('ppf').length);$('azul').setAttribute('aria-pressed',azul);painel(topo);pinta();}
function liga(k,p,v){const s=S[k];s.p[p]=v;s.on=true;if(k==='env'&&!s.hex){s.cor=CORES[0][0];s.hex=CORES[0][1];}}
$('painel').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=S[aba],d=b.dataset,q=C.serv[aba]||[];
 if(d.chave)s.on=!s.on;
 else if(d.z){s[d.z]=+d.g;s.on=!!(s.dia||s.pb);}
 else if(d.p){const v=!s.p[d.p],o=v&&onde(d.p);liga(aba,d.p,v);if(!conta(aba))s.on=false;if(o){vista(o);return;}}
 else if(d.kit){const v=b.getAttribute('aria-pressed')!=='true',l=d.kit==='kit'?C.serv.kit:q;q.forEach(p=>liga(aba,p,v&&l.includes(p)));if(!conta(aba))s.on=false;}
 else if(d.fume){s.fume=s.fume?0:1;s.on=!!(s.fume||sel('ppf').length);}
 else if(d.fin)s.fin=d.fin;
 else if(d.cor){s.cor=d.cor;s.hex=CORES.find(c=>c[0]===d.cor)[1];if(sel('env').length)s.on=true;else aviso('Agora escolha onde aplicar');}
 tela();};
$('abas').onclick=e=>{const b=e.target.closest('[data-aba]');if(b){aba=b.dataset.aba;$('aviso').classList.remove('on');tela(true);}};
$('vistas').onclick=e=>{const b=e.target.closest('[data-v]');if(b&&b.dataset.v!==V)vista(b.dataset.v);};
$('limpa').onclick=()=>{S=novo();compara(false);tela();aviso('Tudo limpo');};
$('azul').onclick=()=>{azul=!azul;tela();};
$('volta').onclick=inicio;
$('garagem').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const r=document.documentElement;if(r.requestFullscreen&&!document.fullscreenElement)r.requestFullscreen().catch(()=>{});carro(b.dataset.c);};
let at;function aviso(t){const n=$('aviso');n.textContent=t;n.classList.add('on');clearTimeout(at);at=setTimeout(()=>n.classList.remove('on'),1900);}

/* ---- foto: toque, comparar, zoom ---- */
const Z={s:1,x:0,y:0},Q=$('quadro');
function corta(){$('cv').style.clipPath=cmp?`inset(0 0 0 ${(pos/100*Q.clientWidth-Z.x)/Z.s}px)`:'none';$('corte').style.left=pos+'%';}
function compara(v){cmp=v;pos=50;Q.classList.toggle('cmp',v);$('comparar').setAttribute('aria-pressed',v);corta();}
$('comparar').onclick=()=>{if(!cmp&&!Object.keys(SERV).some(conta)){aviso('Escolha um item para comparar');return;}compara(!cmp);};
function poe(){const w=Q.clientWidth,h=Q.clientHeight;Z.x=Math.min(0,Math.max(w-w*Z.s,Z.x));Z.y=Math.min(0,Math.max(h-h*Z.s,Z.y));$('lente').style.transform=`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`;$('menos').disabled=Z.s<=1;$('mais').disabled=Z.s>=4;corta();}
function zoom(n,x,y){n=Math.max(1,Math.min(4,n));x=x??Q.clientWidth/2;y=y??Q.clientHeight/2;const k=n/Z.s;Z.x=x-(x-Z.x)*k;Z.y=y-(y-Z.y)*k;Z.s=n;poe();}
$('mais').onclick=()=>zoom(Z.s+1);$('menos').onclick=()=>zoom(Z.s-1);
const T=new Map();let g=null,foi=false;
const par=()=>{const [a,b]=[...T.values()];return {d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};};
const pt=e=>{const r=Q.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
Q.addEventListener('pointerdown',e=>{const p=pt(e);if(e.isPrimary)T.clear();T.set(e.pointerId,p);try{Q.setPointerCapture(e.pointerId);}catch(x){}if(T.size===1){foi=false;g={x0:p.x,y0:p.y,zx:Z.x,zy:Z.y};if(cmp){pos=p.x/Q.clientWidth*100;corta();}}else if(T.size===2){foi=true;g={d:par().d,s:Z.s};}});
Q.addEventListener('pointermove',e=>{if(!T.has(e.pointerId))return;const p=pt(e);T.set(e.pointerId,p);
 if(T.size===2&&g.d){const q=par();zoom(g.s*q.d/g.d,q.x,q.y);return;}if(T.size!==1||g.x0===undefined)return;
 if(Math.hypot(p.x-g.x0,p.y-g.y0)>10)foi=true;if(cmp){pos=Math.max(0,Math.min(100,p.x/Q.clientWidth*100));corta();}else if(foi&&Z.s>1){Z.x=g.zx+p.x-g.x0;Z.y=g.zy+p.y-g.y0;poe();}});
const solta=e=>{const um=T.size===1,p=T.get(e.pointerId);T.delete(e.pointerId);if(e.type==='pointercancel'||!um||foi||cmp||!D||!p)return;const r=Q.getBoundingClientRect();toca((p.x-Z.x)/Z.s/r.width,(p.y-Z.y)/Z.s/r.height);};
Q.addEventListener('pointerup',solta);Q.addEventListener('pointercancel',solta);
// o dedo não acerta peça fina em cheio: sem peça no ponto, vale a mais perto até 14 px
function perto(x,y,l,vd){let p=MOTOR.acha(D,x,y,l,vd);const k=D.w/Q.clientWidth/Z.s;for(let r=2;r<=14&&!p;r+=2)for(let a=0;a<12&&!p;a++){const u=Math.round(x+Math.cos(a*Math.PI/6)*r*k),w=Math.round(y+Math.sin(a*Math.PI/6)*r*k);if(u>=0&&w>=0&&u<D.w&&w<D.h)p=MOTOR.acha(D,u,w,l,vd);}return p;}
function toca(fx,fy){const x=Math.min(D.w-1,fx*D.w|0),y=Math.min(D.h-1,fy*D.h|0);
 if(aba==='pel'){const z=MOTOR.acha(D,x,y,Object.keys(D.v),true);if(!z){aviso('Toque em um vidro');return;}const q=z==='pb'?'pb':'dia',s=S.pel;s[q]=s[q]?0:35;s.on=!!(s.dia||s.pb);aviso((q==='pb'?'Para-brisa: ':'Laterais: ')+(s[q]?s[q]+'%':'sem película'));tela();return;}
 const q=C.serv,p=perto(x,y,aba==='ppf'?q.peq.concat(q.ppf):q[aba]);if(!p){aviso('Toque em uma peça do carro');return;}
 const v=!S[aba].p[p];liga(aba,p,v);if(!conta(aba))S[aba].on=false;aviso(nm(p)[0]+(v?'':': tirado'));tela();}

/* ---- pedido ---- */
function resumo(){const R=[],s=S,lista=k=>{const ps=sel(k),t=todos(k),r=t?ps.filter(p=>!C.serv[k].includes(p)):ps;return (t?[k==='cd'?'todas as peças':'carro inteiro']:[]).concat(r.map(p=>nm(p)[0].replace(/^./,c=>c.toLowerCase()))).join(', ');};
 if(conta('pel'))R.push(['Películas',[s.pel.dia&&'laterais '+s.pel.dia+'%',s.pel.pb&&'para-brisa '+s.pel.pb+'%'].filter(Boolean).join(', ')]);
 if(conta('ppf'))R.push(['PPF',[sel('ppf').length&&lista('ppf')+' ('+s.ppf.fin+')',s.ppf.fume&&'faróis fumê'].filter(Boolean).join(', ')]);
 if(conta('cd'))R.push(['Chrome delete',lista('cd')+' ('+(s.cd.fin==='brilho'?'Black Piano':'preto fosco')+')']);
 if(conta('env'))R.push(['Envelopamento',lista('env')+' ('+s.env.cor.toLowerCase()+' '+s.env.fin+')']);return R;}
$('vai').onclick=()=>{const R=resumo(),t=`Olá! Projeto do totem:\n*${C.marca} ${C.nome}*\n`+R.map(r=>`- ${r[0]}: ${r[1]}`).join('\n')+'\nQual o valor?\n© Simulador MCar';
 $('fimc').textContent=C.marca+' '+C.nome;$('resumo').innerHTML=R.map(r=>`<li><b>${r[0]}</b>${r[1]}</li>`).join('');window.ULTIMO_LINK='https://wa.me/'+WA+'?text='+encodeURIComponent(t).replace(/%2C/g,',').replace(/%3A/g,':');QR.desenha($('qr'),window.ULTIMO_LINK,900);$('fim').hidden=false;};
$('continua').onclick=()=>$('fim').hidden=true;$('acaba').onclick=inicio;

/* ---- parado: volta ao início e apaga as escolhas ---- */
let ul=Date.now(),co=0;const viva=()=>{ul=Date.now();};
['pointerdown','pointermove','keydown','wheel'].forEach(t=>addEventListener(t,viva,{passive:true,capture:true}));$('painel').addEventListener('scroll',viva,{passive:true});
setInterval(()=>{if($('sim').hidden||!$('ocioso').hidden)return;if(Date.now()-ul<(window.OCIOSO_S||OCIOSO)*1000*($('fim').hidden?1:2))return;
 let n=AVISO;$('seg').textContent=n;$('ocioso').hidden=false;clearInterval(co);co=setInterval(()=>{$('seg').textContent=--n;if(n<=0)inicio();},1000);},500);
$('fico').onclick=()=>{clearInterval(co);$('ocioso').hidden=true;viva();};
addEventListener('contextmenu',e=>e.preventDefault());['gesturestart','dblclick'].forEach(t=>addEventListener(t,e=>e.preventDefault()));addEventListener('resize',()=>zoom(1));
window.TOTEM={carro,vista,inicio,estado:()=>S,dados:()=>D,meta:()=>C,vistaAtual:()=>V,pronto:()=>!!D&&Q.classList.contains('pronto')&&!fila};
garagem();heroi();
/* ---- só roda na MCar: arquivo no tablet, rede da loja ou endereço da MCar ---- */
const CASA=!/^https?:$/.test(location.protocol)||/(^|\.)(mvsassessoriadigital\.github\.io|mcardetalhamento\.com\.br|localhost)$|^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)[\d.]+$/.test(location.hostname);
if(CASA)setTimeout(()=>{$('abre').classList.add('sai');setTimeout(()=>$('abre').remove(),500);},1300);
else{document.querySelector('.mk').classList.add('forte');$('abre').innerHTML='<img src="img/logo-mcar.png" alt="MCar"><b>Este simulador é da MCar</b><p>Esta é uma cópia não autorizada. Fale com a MCar Detalhamento Automotivo, em Lages/SC: (49) 99103-0674.</p>';}
})();
