(()=>{
const OCIOSO=90,AVISO=15,WA='5549991030674'; // segundos parado até perguntar; segundos até voltar ao início; WhatsApp da MCar
const NOME={capo:['Capô','tampa do motor'],paralama:['Para-lamas','em volta da roda da frente'],pc:['Para-choque','onde mais bate pedra'],farol:['Faróis','evita amarelar'],espelho:['Retrovisores','capa dos espelhos'],portas:['Portas','a lateral toda'],lattras:['Lateral traseira','atrás das portas'],teto:['Teto','o teto inteiro'],colunas:['Colunas','ao lado do para-brisa'],quinas:['Quinas das portas','evita marca ao encostar na parede'],conchas:['Conchas das maçanetas','contra unha, chave e anel'],
 emblema:['Emblema','da grade'],grade:['Friso da grade','a barra cromada'],protecao:['Proteção inferior','peça prata embaixo'],frisos:['Frisos dos vidros','contorno cromado'],macanetas:['Maçanetas','as peças cromadas'],rack:['Rack do teto','as barras prata'],estribo:['Estribo','a barra lateral'],saida:['Aplique lateral','peça do para-lama']};
const INT_OFF=true;// PPF por dentro (interior) escondido por enquanto (Marcos, 21/12/2026)
const ENV_OFF=true;// envelopamento desligado por enquanto (Marcos, 21/12/2026): mude para false para religar
const KS=()=>Object.keys(SERV).filter(k=>!(ENV_OFF&&k==='env'));const SERV={pel:['Películas','Filme no vidro que barra o calor, protege da luz UV e dá privacidade.','Menos calor e mais privacidade'],ppf:['PPF','Película transparente sobre a pintura. Protege de pedrinha, risco e abrasão do dia a dia.','Protege a pintura de pedra e risco'],cd:['Chrome delete','Cobre as peças cromadas com película preta, por cima da peça original.','O cromado vira preto'],env:['Envelopamento','Película de cor por cima da pintura original, que fica preservada embaixo.','Troca a cor do carro']};
const CDN={teto:['Friso do teto','o filete cromado do teto'],colunas:['Friso das colunas','o filete cromado das colunas']}; // no chrome delete, teto e colunas são só os frisos, não a pintura
const TIPO=['Hatch e sedã','SUV','Picape'];
const CORES=[['Preto','#0b0c0e'],['Branco','#e6e9ec'],['Prata','#b4b9bf'],['Nardo','#7c7e7f'],['Grafite','#3f444b'],['Vermelho','#b3121c'],['Laranja','#e0610f'],['Amarelo','#e6b812'],['Azul','#1b50bd'],['Verde','#4b5a3b']];
/* ---- informações e valores do catálogo da MCar (mudou no catálogo, mude aqui) ---- */
const PORTE=['Hatch / Sedan','SUV','Caminhonete'];
const LIN={entrada:{n:'Profissional',t:'Profissional de Entrada',b:1,calor:'leve',ate:5,anos:3,l:[790,890,890],f:[300,350,350],d:'Visual, privacidade e proteção UV com menor investimento.',v:['Bloqueia 99% dos raios UV']},
 carbono:{n:'Carbono',t:'Carbono IR 60+',b:2,calor:'alto',ate:45,anos:7,l:[1490,1590,1590],f:[450,500,500],d:'Equilíbrio entre preço e conforto.',v:['Bloqueia 99% dos raios UV','Não desbota']},
 ceramica:{n:'Cerâmica',t:'Nano Cerâmica IR 80+',b:3,calor:'máximo',ate:70,anos:10,l:[1790,1990,1990],f:[690,790,790],d:'Máximo conforto térmico.',v:['Bloqueia 99% dos raios UV','Não desbota','Não afeta celular e GPS'],top:1}};
const LEI={dia:{0:[1,'Vidro original, para comparar.'],70:[1,'Permitido em todos os vidros laterais. Leve reflexo azul-esverdeado.'],50:[1,'Permitido nos vidros traseiros. Nas portas da frente o mínimo é 70%.'],35:[1,'Permitido nos vidros traseiros. Nas portas da frente o mínimo é 70%.'],20:[0,'Mais escuro que o permitido (mínimo 28%). Converse com a MCar.'],5:[0,'Mais escuro que o permitido (mínimo 28%). Converse com a MCar.']},
 pb:z=>z?[0,'Mais escuro que o permitido no para-brisa (mínimo 75%). Converse com a MCar.']:[1,'Para-brisa original.']};
const TETO=['Não tem','Pequeno','Grande'],TETOD=['sem custo','só na frente','panorâmico'];
const SAIBA={pel:[['Fica pronto em 1 dia','Deixe o carro pela manhã e retire no fim da tarde, com a película já assentada.'],['Película antiga','Removemos sem custo ao aplicar uma nova. Só a remoção custa R$ 250.'],['Proteção UV de 99%','Em todas as linhas. Protege a pele e evita o desbotamento do painel e dos bancos.'],['Para-brisa com câmera ou sensor','A película vai por dentro do vidro e não mexe nos módulos. A MCar não se responsabiliza por falhas ou recalibração desses sistemas.']],
 cd:[['A peça original continua lá','É uma mudança de visual feita por cima do cromado.'],['Cada carro tem as suas peças','Grade, frisos, emblema e proteção mudam de um modelo para outro. Mande uma foto do seu carro.']],
 env:[['A pintura fica guardada','A película é aplicada por cima da pintura original. Antes de aplicar, avaliamos o estado dela.'],['Inteiro ou só algumas peças','Teto, capô, colunas e retrovisores são os pedidos mais comuns.']],
 ppf:[['O que ele faz','É uma película de alta resistência sobre o verniz. Absorve impactos leves e reduz marcas de pedrinhas e abrasão do dia a dia.'],['O que ele não faz','Não é blindagem: não impede danos severos e não corrige riscos que a pintura já tem.'],['Garantia de até 10 anos','Contra amarelamento e defeitos de fabricação, conforme as condições do fabricante.'],['Combina com a vitrificação','O PPF protege contra impacto. A vitrificação protege contra agressão química e facilita a limpeza.'],['Pintura repintada','Em peça repintada fora do padrão de fábrica, a tinta pode soltar quando o PPF for removido.']]};
const FATOS={pel:[['99%','bloqueio UV'],['Até 70%','menos calor'],['Até 10 anos','de duração']],cd:[['Por cima','a peça fica guardada'],['Brilho','ou fosco'],['Por peça','ou todas juntas']],env:[['10 cores','para testar'],['Brilho','ou fosco'],['Por peça','ou carro inteiro']],ppf:[['Até 10 anos','de garantia'],['Garware','filme de referência'],['Meio dia','áreas pequenas']]};
const brl=n=>'R$ '+n.toLocaleString('pt-BR'),CEL=()=>innerWidth<=700&&innerHeight>innerWidth;
const lpb=()=>S.pel.lpb||S.pel.linha,mista=()=>lpb()!==S.pel.linha;let zl='';
function valor(){const s=S.pel,q=LIN[s.linha],w=LIN[lpb()],p=C.porte;if(!s.on)return {dia:0,pb:0,teto:0,total:0};const v={dia:s.dia?q.l[p]:0,pb:s.pb?w.f[p]:0,teto:s.teto?Math.round(w.f[p]*(s.teto===1?.5:1)):0};v.total=v.dia+v.pb+v.teto;return v;}
const COR_FAB={'amarokv6':[['Branco Puro','#f3f3f0'],['Prata Pyrit','#b8babd'],['Cinza Oliver','#777a70'],['Cinza Indium','#62666a'],['Preto Mystic','#17181b']],'byd':[['Preto Cosmos','#0d0f12'],['Cinza Time','#70747a'],['Branco Snow','#d9dde0']],'a3sedan':[['Branco Amalfi','#f2f2ee'],['Preto Brilhante','#0b0b0c'],['Prata Gelo','#c3c7ca'],['Cinza Monção','#5e6266'],['Azul Scuba','#1e3a5f'],['Vermelho Misano','#a3101c'],['Marrom Beluga','#3e332d']],'amarok':[['Branco Cristal','#f4f5f3'],['Prata Sírius','#b9bdc0'],['Cinza Indium','#5b5f63'],['Preto Mystic','#0e0f11'],['Azul Ravenna','#17366b'],['Azul Atlantic','#22516f']],'bmw320i':[['Branco Alpino','#f4f4f2'],['Preto Safira','#0c0e12'],['Cinza Skyscraper','#8c9094'],['Azul Portimão','#1b4e8f'],['Azul Phytonic','#1f3a57'],['Cinza Brooklyn','#a9adaf']],'commander':[['Branco Polar','#f1f2f0'],['Preto Carbon','#101113'],['Prata Billet','#aeb2b5'],['Cinza Granite','#55585c'],['Azul Jazz','#1f3452'],['Slash Gold','#9c8f72'],['Cinza Sting','#8e9491']],'compass':[['Branco Polar','#f1f2f0'],['Preto Carbon','#101113'],['Prata Billet','#aeb2b5'],['Cinza Granite','#55585c'],['Azul Jazz','#1f3452'],['Marrom Deep','#3b2a24']],'fusion':[['Branco Sibéria','#f3f4f2'],['Preto Astúrias','#0d0d0f'],['Prata Dublin','#b7bbbe'],['Cinza Moscou','#4f5358'],['Azul Belize','#1c3f6e'],['Vermelho Vermont','#7e121c']],'h6':[['Branco Ágata','#f2f2ef'],['Preto Hematita','#111214'],['Cinza Diamante','#8a8e92'],['Azul Topázio','#24466e'],['Marrom Citrino','#5a4332'],['Vermelho Granada','#7a1620']],'h7':[['Branco Ágata','#f2f2ef'],['Preto Hematita','#111214'],['Cinza Zenith','#8f9496'],['Cinza Grafeno','#4a4e52'],['Verde Tijuca','#3c4f42']],'hilux':[['Branco Polar','#f4f5f3'],['Prata Névoa','#b8bcbf'],['Cinza Granito','#595d60'],['Preto Atitude','#0d0e10'],['Vermelho Volcano','#8c141b']],'jetta':[['Branco Puro','#f5f6f4'],['Preto Mystic','#0e0f11'],['Cinza Puro','#9a9ea1'],['Cinza Platinum','#5c6064'],['Vermelho Kings','#8f0f1e'],['Vermelho Tornado','#c4101a'],['Azul Rising','#1f4e9a']],'nivus':[['Branco Cristal','#f4f5f3'],['Preto Ninja','#0c0c0e'],['Prata Sirius','#babec1'],['Cinza Platinum','#8c9195'],['Cinza Moonstone','#50555a'],['Vermelho Sunset','#a5151d'],['Azul Titan','#1d3557']],'polo':[['Branco Cristal','#f4f5f3'],['Preto Ninja','#0c0c0e'],['Prata Sirius','#babec1'],['Cinza Platinum','#5c6064'],['Azul Night','#1a2a4a'],['Vermelho Tornado','#c4101a']],'q3':[['Branco Cortina','#f2f2ef'],['Preto Brilhante','#0b0b0c'],['Prata Florete','#bfc2c4'],['Azul Utopia','#1d3461'],['Marrom Tundra','#4a3b30'],['Vermelho Misano','#a3101c']],'ranger-antiga':[['Branco Ártico','#f3f4f2'],['Prata Geada','#b6babd'],['Cinza Moscou','#54585c'],['Preto Gales','#101113'],['Azul Belize','#1c3f6e'],['Vermelho Bari','#b3161d'],['Vermelho Toscana','#6e1420']],'ranger':[['Branco Ártico','#f3f4f2'],['Prata Geada','#b6babd'],['Cinza Moscou','#54585c'],['Preto Gales','#101113'],['Azul Belize','#1c3f6e'],['Vermelho Bari','#b3161d']],'s10':[['Branco Summit','#f3f4f2'],['Prata Switchblade','#b4b8bb'],['Cinza Graphite','#4d5155'],['Preto Ouro Negro','#121110'],['Vermelho Chili','#a8141b'],['Edible Berries','#5e1a27'],['Azul Old Blue Eyes','#2b4a70']],'songplus':[['Branco Snow','#f4f4f1'],['Preto Delan','#0f1012'],['Cinza Time','#6c7074'],['Azul Dome','#2c4560'],['Vermelho Emperor','#8e1822']],'titano':[['Branco Banchisa','#f4f5f3'],['Prata Bari','#b5b9bc'],['Cinza Silverstone','#6b7074'],['Preto Vulcano','#0f1012'],['Vermelho Tramonto','#9e1b20']]};
const coresDo=()=>COR_FAB[C.id]||[];
const INT=[['moldura','Moldura do painel'],['quadro','Velocímetro'],['tela','Tela multimídia'],['console','Console central'],['ar','Console do ar'],['coluna','Colunas das portas'],['soleira','Soleiras das portas'],['volante','Moldura do volante'],['porta','Moldura das portas']];
// preço de cada peça do PPF interno (0 = sob avaliação). Quando o Marcos passar os valores, é só preencher aqui: o total sai sozinho
const PRECOI={moldura:0,quadro:0,tela:0,console:0,ar:0,coluna:0,soleira:0,volante:0,porta:0};
const totalInt=()=>{const l=INT.filter(i=>S.ppf.int[i[0]]);return l.length&&l.every(i=>PRECOI[i[0]])?l.reduce((a,i)=>a+PRECOI[i[0]],0):0;};
const fosco=k=>(S.ppf.fi||{})[k]==='fosco';
const KITS={tudo:['Interior completo','tudo do painel',['moldura','quadro','tela','console','ar','volante','porta']],telas:['Velocímetro e multimídia','só as telas',['quadro','tela']],consoles:['Console','central e do ar',['console','ar']]};
let dentroPpf=false;
const PAINEL=['tela','quadro','moldura','console','ar','volante','porta'];
const temInt=()=>INTERIOR[C.id]?PAINEL.filter(k=>k in INTERIOR[C.id].z):PAINEL.slice(0,5);
const kitInt=k=>KITS[k][2].filter(p=>temInt().includes(p));
const nInt=()=>INT.filter(i=>S.ppf.int[i[0]]).length;
const interno=()=>{const id=C.id,I=INTERIOR[id],on=S.ppf.int,pk=S.ppf.p,nome='interior-'+id,marcada=k=>k==='quinas'||k==='conchas'?!!pk[k]:!!on[k];
 const foto=!I?'':`<figure class="interno"><svg viewBox="0 0 ${I.w} ${I.h}" role="img" aria-label="Interior do carro, imagem ilustrativa"><image href="img/${nome}.webp?${VC}" width="${I.w}" height="${I.h}"/>${Object.entries(I.z).map(([k,d])=>`${on[k]?`<clipPath id="ci-${k}"><path d="${d}" clip-rule="evenodd"/></clipPath><image href="img/${nome}-${fosco(k)?'fosco':'brilho'}.webp?${VC}" width="${I.w}" height="${I.h}" clip-path="url(#ci-${k})"/>`:''}<path class="z${on[k]?' on':''}" d="${d}" fill-rule="evenodd" data-pi="${k}"/>`).join('')}</svg><figcaption>${I.ano} · ilustrativo © MCar</figcaption></figure>`;
 const kit=I&&I.kit?`<figure class="pecas"><figcaption>Peças do kit. Toque para escolher.</figcaption><svg viewBox="${I.kit.vb}">${Object.entries(I.kit.z).map(([k,d])=>`<path class="${marcada(k)?'on':''}" d="${d}" fill-rule="evenodd" data-pi="${k}"/>`).join('')}</svg></figure>`:'';
 const linha=(k,nom,dica,at)=>`<div class="pc${marcada(k)?' on':''}"><button type="button" ${at} aria-pressed="${marcada(k)}"><i></i><span><b>${nom}</b>${dica?`<small>${dica}</small>`:''}</span>${PRECOI[k]?`<em>${brl(PRECOI[k])}</em>`:''}</button>${on[k]&&(k==='tela'||k==='quadro')?`<div class="acab" role="group" aria-label="Acabamento"><button type="button" data-fi="${k}" data-v="brilho" aria-pressed="${!fosco(k)}">Brilho</button><button type="button" data-fi="${k}" data-v="fosco" aria-pressed="${fosco(k)}">Fosco</button></div>`:''}</div>`;
 const peca=k=>{const i=INT.find(x=>x[0]===k);return linha(k,i[1],{tela:'brilho ou fosco',quadro:'brilho ou fosco',coluna:'black piano',soleira:'onde o pé raspa'}[k]||'',`data-pi="${k}"`);},t=totalInt();
 return `<div class="luxo"><p class="nota">Película transparente nas telas e no black piano. ${I?'Escolha um kit ou toque em cada peça. O azul é só para mostrar onde vai.':'Escolha um kit ou cada peça na lista.'}</p>${foto}
 <h3>Kits prontos</h3><div class="kits">${Object.entries(KITS).filter(([k])=>kitInt(k).length).map(([k,v])=>`<button type="button" data-ki="${k}" aria-pressed="${kitInt(k).every(p=>on[p])}"><b>${v[0]}</b><small>${v[1]}</small></button>`).join('')}</div>
 <h3>Painel e console</h3><div class="pcs">${temInt().map(peca).join('')}</div>
 <h3>Portas</h3>${kit}<div class="pcs">${(C.serv.peq||[]).map(k=>linha(k,nm(k,'ppf')[0],'',`data-p="${k}"`)).join('')}${['coluna','soleira'].map(peca).join('')}</div>${t?`<div class="total"><span>PPF interno</span><b>${brl(t)}</b></div>`:''}</div>`;};
const $=i=>document.getElementById(i),novo=()=>({pel:{on:false,dia:0,pb:0,teto:0,linha:'ceramica',lpb:''},ppf:{on:false,p:{},fin:'brilho',ff:0,fl:0,int:{},fi:{}},cd:{on:false,p:{},fin:'brilho'},env:{on:false,p:{},fin:'brilho',hex:'',cor:''},car:{hex:'',cor:''}});
let corAberta=false,C=null,V='',D=null,S=novo(),aba='pel',azul=true,cmp=false,pos=50,fila=0,pedido=0;
const L=window.LISTA||[],DADOS=window.DADOS=window.DADOS||{};window.CARRO=o=>DADOS[o.id]=o;

/* ---- início: a luz passa e mostra o carro pronto ---- */
let hi=0,ht=0,hr=0;
let tipo=-1;
function garagem(){const ts=[...new Set(L.map(c=>c.porte))].sort();$('servs').innerHTML=KS().map(k=>`<button type="button" class="srv" data-s="${k}"><i class="pr"></i><span><b>${SERV[k][0]}</b><small>${SERV[k][2]}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('');
 $('tipos').innerHTML=[-1,...ts].map(p=>`<button type="button" data-t="${p}" aria-pressed="${p===tipo}">${p<0?'Todos':TIPO[p]}</button>`).join('');
 const q=($('busca')?$('busca').value:'').trim(),ac=q?acha(q):null,lst=ac?ac.l:L.filter(c=>tipo<0||c.porte===tipo);
 $('achou').textContent=ac&&!ac.l.length?'Nada parecido com "'+q+'". Tente outro nome.':ac&&!ac.ex?'Não achei "'+q+'" igual. Estes são os mais parecidos:':'';$('achou').hidden=!$('achou').textContent;
 $('garagem').innerHTML=lst.map(c=>`<button type="button" class="card" data-c="${c.id}"><img src="${c.capa}" alt=""><span><small>${TIPO[c.porte]}</small><b>${c.marca} ${c.nome}</b></span></button>`).join('');}
// busca por nome: acha pelo trecho; se não houver igual, mostra os mais parecidos (aceita erro de digitação)
const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m||!n)return Math.max(m,n);let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
function acha(q){const t=nz(q).split(' ').filter(Boolean);if(!t.length)return null;const nome=c=>nz(c.marca+' '+c.nome),dir=L.filter(c=>{const n=nome(c);return t.every(x=>n.includes(x));});if(dir.length)return {l:dir,ex:true};
 const pt=(x,pal)=>Math.max(...pal.map(w=>w.startsWith(x)||w.includes(x)?1:1-lev(x,w.slice(0,Math.max(x.length,3)))/Math.max(x.length,3)));
 const sc=L.map(c=>{const pal=nome(c).split(' ');return [c,t.reduce((a,x)=>a+pt(x,pal),0)/t.length];}).filter(x=>x[1]>=.5).sort((a,b)=>b[1]-a[1]).slice(0,6);return {l:sc.map(x=>x[0]),ex:false};}
function escolhe(){pedido++;compara(false);['inicio','sim','fim'].forEach(i=>$(i).hidden=true);$('carros').hidden=false;$('carros').scrollTop=0;}
// um carro por serviço: aparece original, a luz passa e fica pronto. Fotos feitas por ferramentas/fotos-capa.mjs. Dá para arrastar a luz com o dedo
const CENA=[['pel','Jeep Compass','vidro original','película 5%'],['ppf','Volkswagen Jetta','pintura exposta','áreas do PPF frontal'],['cd','Ford Ranger','cromado de fábrica','cromados e rodas em preto, faróis fumê'],['env','BMW 320i','branco de fábrica','envelopado em preto brilho']].filter(c=>!(ENV_OFF&&c[0]==='env')),VC='25120150',CALMO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cena=(k,f)=>`img/c-${k}-${f}.webp?${VC}`;
let hm=false,hx=0;
function luz(e){const p=$('palco');p.style.setProperty('--c',(112-e*124)+'%');$('fio').style.opacity=e>0&&e<1?1:0;const c=CENA[hi%CENA.length],d=e>.5;$('leg').firstChild.textContent=d?'Depois':'Antes';$('leg').lastChild.textContent=c[1]+', '+c[d?3:2];}
async function heroi(){clearTimeout(ht);cancelAnimationFrame(hr);if($('inicio').hidden)return;const eu=++hx,c=CENA[hi%CENA.length],n=CENA[(hi+1)%CENA.length],p=$('palco'),A=$('hA'),B=$('hD');p.classList.add('troca');
 await new Promise(r=>setTimeout(r,A.src?150:0));if(eu!==hx)return;A.src=cena(c[0],'a');B.src=cena(c[0],'d');await Promise.all([A,B].map(i=>i.decode().catch(()=>{})));if(eu!==hx)return;
 hm=false;p.style.setProperty('--t',p.clientHeight*.125+'px');luz(CALMO?1:0);p.classList.remove('troca');['a','d'].forEach(f=>{new Image().src=cena(n[0],f);});
 document.querySelectorAll('.srv').forEach(b=>{b.classList.remove('vez');if(b.dataset.s===c[0]){void b.offsetWidth;b.classList.add('vez');}});
 if(!CALMO){const t0=performance.now()+500,q=t=>{if(hm)return;const k=Math.min(1,Math.max(0,(t-t0)/1000));luz(k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2);if(k<1)hr=requestAnimationFrame(q);};hr=requestAnimationFrame(q);}
 ht=setTimeout(proxima,3000);}
function proxima(){hi++;heroi();}
function inicio(){gira.hidden=true;if($('busca'))$('busca').value='';corAberta=false;S=novo();C=null;D=null;pedido++;V='';aba='pel';azul=true;compara(false);zoom(1);tipo=-1;garagem();['sim','carros','fim','ocioso','cheia'].forEach(i=>$(i).hidden=true);$('inicio').hidden=false;clearInterval(co);heroi();}

/* ---- abrir carro ---- */
function script(id){return DADOS[id]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='carros/'+id+'.js?v=25120150';s.onload=ok;s.onerror=no;document.head.append(s);});}
async function carro(id){const eu=++pedido,c=L.find(x=>x.id===id);$('inicio').hidden=$('carros').hidden=true;$('sim').hidden=false;$('sim').scrollTop=0;D=null;$('nome').textContent=c.marca+' '+c.nome;$('quadro').classList.remove('pronto');$('base').src=c.capa;$('painel').innerHTML='';
 try{await script(id);}catch(e){aviso('Não abriu. Volte e tente de novo.');return;}
 if(eu!==pedido)return;C=DADOS[id];
 // trocou de carro: as escolhas continuam, só saem as peças que este não tem
 for(const k of['ppf','cd','env']){for(const p in S[k].p)if(!C.serv[k].includes(p)&&!(k==='ppf'&&C.serv.peq.includes(p)))delete S[k].p[p];if(!conta(k))S[k].on=false;}
 await vista(Object.keys(C.vistas)[0]);}
async function vista(v){giraTxt(v);const eu=++pedido,X=C.vistas[v],Qd=$('quadro');V=v;D=null;Qd.classList.remove('pronto');Qd.style.setProperty('--ar',X.w+'/'+X.h);Qd.style.setProperty('--arn',X.w/X.h);$('sim').style.setProperty('--arn',X.w/X.h);$('base').src=X.base;zoom(1);tela();
 if(!X.D){for(const c in DADOS)if(DADOS[c]!==C)for(const u in DADOS[c].vistas)delete DADOS[c].vistas[u].D; // só um carro na memória
  $('carga').style.setProperty('--p','4%');X.D=await MOTOR.abre(X,p=>{if(eu===pedido)$('carga').style.setProperty('--p',p*100+'%');});}
 if(eu!==pedido)return;D=X.D;pinta();}
function pinta(){if(fila)return;fila=requestAnimationFrame(()=>{fila=0;if(!D)return;self.KC=C.id==='byd'?1.7:1;self.KD=C.id==='byd'?1.5:1;$('quadro').classList.toggle('car0',!!S.car.hex);if(S.car.hex)MOTOR.render(D,novo(),$('cv0'),{azul:false,car:{hex:S.car.hex,l:C.serv.env}});MOTOR.render(D,S,$('cv'),{azul:azul&&aba==='ppf',car:S.car.hex?{hex:S.car.hex,l:C.serv.env}:null});$('quadro').classList.add('pronto');});}

/* ---- painel ---- */
const nm=(p,k)=>(C.nomes&&C.nomes[p])||(k==='cd'&&CDN[p])||NOME[p]||[p,''];
const sel=k=>Object.keys(S[k].p).filter(p=>S[k].p[p]);
const conta=k=>!S[k].on?0:k==='pel'?(S.pel.dia?1:0)+(S.pel.pb?1:0)+(S.pel.teto?1:0):sel(k).length+(k==='ppf'?(S.ppf.ff?1:0)+(S.ppf.fl?1:0)+nInt():0);
const tem=(v,p)=>p in C.vistas[v].pecas;
const onde=p=>tem(V,p)?'':(Object.keys(C.vistas).find(v=>tem(v,p))||'');
const item=(on,att,t,d,l)=>`<button type="button" class="it${l?' l':''}" ${att} aria-pressed="${!!on}">${t}<small>${d}</small></button>`;
const itens=(k,ps)=>ps.map(p=>{const o=onde(p);return item(S[k].p[p],`data-p="${p}"`,nm(p,k)[0],o?'vista '+C.vistas[o].nome.toLowerCase():nm(p,k)[1]);}).join('');
const passo=(n,t,s)=>`<div class="passo"><i>${n}</i><div><h3>${t}</h3><p>${s}</p></div></div>`;
const acab=(k,a,b)=>`<div class="gr dois">${item(S[k].fin==='brilho','data-fin="brilho"',a[0],a[1])}${item(S[k].fin==='fosco','data-fin="fosco"',b[0],b[1])}</div>`;
const tons=(z,t)=>`<h4 class="zona">${t}<b>${S.pel[z]?S.pel[z]+'%':'Sem película'}</b></h4><div class="tons" role="group" aria-label="${t}">${[[0,'Sem',0,'original'],[70,'70%',.2,'quase claro'],[50,'50%',.4,'leve'],[35,'35%',.55,'médio'],[20,'20%',.76,'escuro'],[5,'5%',.94,'mais escuro']].map(o=>`<button type="button" data-z="${z}" data-g="${o[0]}" aria-pressed="${S.pel[z]===o[0]}"><i style="--e:${o[2]}"></i>${o[1]}<small>${o[3]}</small></button>`).join('')}</div>${lei(z)}`;
const lei=z=>{const n=S.pel[z],l=z==='pb'?LEI.pb(n):LEI.dia[n];return `<p class="lei${l[0]?'':' al'}"><i></i><span><b>${n?n+'%':'Sem película'}:</b> ${l[1]}</span></p>`;};
const dentro=()=>{const n=S.pel.dia,e={0:0,70:.15,50:.28,35:.4,20:.54,5:.72}[n];return `<figure class="dentro"><img src="img/dentro.jpg" alt="Vista de dentro do carro"><img class="vd" src="img/dentro-vidro.png" alt="" style="opacity:${e}"><figcaption><b>De dentro do carro</b>${n?`Com ${n}%, passa ${n}% da luz.`:'Sem película, passa toda a luz.'}</figcaption></figure>`;};
const lin1=(z,at,r)=>`<div class="lins" role="group" aria-label="${r}">${Object.keys(LIN).map(k=>{const q=LIN[k];return `<button type="button" class="lin${q.top?' top':''}" data-${z}="${k}" aria-pressed="${at===k}">${q.top?'<em>Recomendada</em>':''}<b>${q.n}</b><span class="med">${[1,2,3].map(i=>`<i class="${i<=q.b?'s':''}"></i>`).join('')}</span><small>Calor: ${q.calor}</small><small>Dura ${q.anos} anos</small><strong>${brl((z==='lpb'?q.f:q.l)[C.porte])}</strong></button>`;}).join('')}</div>`;
// a linha do para-brisa pode ser outra: S.pel.lpb vazio = a mesma das laterais
const linhas=()=>{const s=S.pel,m=s.lpb;return `<div class="mix" role="group" aria-label="Como usar as linhas"><button type="button" data-mix="" aria-pressed="${!m}">Mesma em tudo</button><button type="button" data-mix="1" aria-pressed="${!!m}">Uma para cada vidro</button></div>`+(m?`<h4 class="zl">Para-brisa</h4>${lin1('lpb',m,'Linha do para-brisa')}<h4 class="zl">Laterais e traseiro</h4>`:'')+lin1('linha',s.linha,m?'Linha das laterais e do traseiro':'Linha da película');};
const detalhe=()=>{const at=zl==='pb'?lpb():S.pel.linha,q=LIN[at],f=q.f[C.porte];return `<div class="det"><h4>${q.t}</h4><p>${q.d}</p><ul>${q.v.concat('Dura '+q.anos+' anos').map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="sol"><h4>Calor do sol que entra no carro</h4>${[['','Sem película',0]].concat(Object.keys(LIN).map(k=>[k,LIN[k].n,LIN[k].ate])).map(x=>`<p class="${x[0]===at?'on':''}"><span>${x[1]}</span><i style="--q:${100-x[2]}%"></i><b>${100-x[2]}%</b></p>`).join('')}<small>${q.ate>=40?`Com a ${q.n}, entra até ${(100/(100-q.ate)).toFixed(1).replace('.',',')} vezes menos calor. `:''}Valores aproximados, mudam com o tom e o vidro.</small></div>`;};
const tetos=()=>{const f=LIN[lpb()].f[C.porte];return `<div class="gr tres">${TETO.map((t,i)=>item(S.pel.teto===i,`data-teto="${i}"`,t,TETOD[i]+(i?'<br>+ '+brl(Math.round(f*(i===1?.5:1))):''))).join('')}</div>`;};
const orca=()=>{const v=valor(),s=S.pel,r=(a,b,c)=>`<li><span>${a}</span><b class="${c||(b?'':'n')}">${c?b:b?brl(b):'Não incluso'}</b></li>`;return `<div class="orc"><p><b>${mista()?'Duas linhas combinadas':LIN[s.linha].t}</b><span>${PORTE[C.porte]}</span></p><ul>${r('Para-brisa'+(mista()?'<small>'+LIN[lpb()].t+'</small>':''),v.pb)}${r('Laterais e vidro traseiro'+(mista()?'<small>'+LIN[s.linha].t+'</small>':''),v.dia)}${s.teto?r('Teto solar '+TETO[s.teto].toLowerCase(),v.teto):''}${r('Remoção da película antiga','Grátis','ok')}${r('Tempo de serviço','1 dia','t')}</ul><div class="tot"><span>Total</span><b>${brl(v.total)}</b></div></div><p class="nota">O valor final é confirmado pela MCar ao ver o carro.</p>`;};
const fume=()=>[['ff','farol','Faróis fumê'],['fl','lanterna','Lanternas fumê']].filter(f=>Object.keys(C.vistas).some(v=>tem(v,f[1]))).map(f=>`<h4 class="zona">${f[2]}<b>${S.ppf[f[0]]?S.ppf[f[0]]+'%':'Original'}</b></h4><div class="gr tres">${[[0,'Original','sem película'],[50,'50%','mais claro'],[20,'20%','mais escuro']].map(o=>item(S.ppf[f[0]]===o[0],`data-fu="${f[0]}" data-g="${o[0]}"`,o[1],o[2])).join('')}</div>`).join('');
const avalia=t=>`<div class="orc sob"><div class="tot"><span>Valor</span><b>Sob avaliação</b></div><p>${t}</p></div>`;
const fatos=k=>`<div class="fatos">${FATOS[k].map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join('')}</div>`;
const saiba=k=>`<h3>Bom saber</h3><dl class="saiba">${SAIBA[k].map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl>`;
const todos=(k,l=C.serv[k])=>l.every(p=>S[k].p[p]);
function painel(topo){const k=aba,s=S[k],q=C.serv,P=$('painel'),y=P.scrollTop,yc=$('sim').scrollTop,cheio=k==='pel'?s.dia||s.pb||s.teto:sel(k).length||s.ff||s.fl||(k==='ppf'&&nInt());
 PAINEL.forEach(k=>{if(!temInt().includes(k))delete S.ppf.int[k];});
 if(S.car.cor&&!coresDo().some(c=>c[0]===S.car.cor))S.car={hex:'',cor:''};
 const corcar=!coresDo().length?'':`<div class="corcar${corAberta?' ab':''}"><button type="button" class="corbt" data-abrecor="1" aria-expanded="${corAberta}"><i style="--k:${S.car.hex||'conic-gradient(#e6e9ec,#b4b9bf,#3f444b,#e6e9ec)'}"></i><span>Cor do seu carro<b>${S.car.cor||'Da foto'}</b></span><em>${corAberta?'Fechar':'Trocar'}</em></button><div class="rol" role="group" aria-label="Cor do seu carro"><button type="button" data-car="" aria-pressed="${!S.car.cor}"><i style="--k:conic-gradient(#e6e9ec,#b4b9bf,#3f444b,#e6e9ec)"></i>Da foto</button>${coresDo().map(c=>`<button type="button" data-car="${c[0]}" aria-pressed="${S.car.cor===c[0]}"><i style="--k:${c[1]}"></i>${c[0]}</button>`).join('')}</div></div>`;
 let h=corcar+`<div class="linha"><p class="oque">${k==='ppf'&&dentroPpf?'Película transparente nas telas e no black piano. Protege dos riscos do dia a dia.':SERV[k][1]}</p>${cheio?`<button type="button" class="chave" role="switch" aria-checked="${s.on}" aria-label="${SERV[k][0]} no projeto" data-chave="1"></button>`:''}</div>${k==='ppf'&&dentroPpf?'':fatos(k)}<div class="${cheio&&!s.on?'fora':''}">`;
 if(k==='pel'){const vd=new Set(Object.values(C.vistas).flatMap(v=>Object.keys(v.vidros)));h+=passo(1,'Escolha o tom','O número é a luz que passa pelo vidro. Menor é mais escuro e dá mais privacidade.')+(vd.has('pb')?tons('pb','Para-brisa'):'')+(vd.has('dia')?tons('dia','Laterais e traseiro'):'')+(vd.has('dia')?dentro():'')+passo(2,'Escolha a linha','Muda quanto calor a película barra e quanto tempo ela dura.')+linhas()+detalhe()+passo(3,'Seu carro tem teto solar?','Ele é cobrado à parte, com base no para-brisa.')+tetos()+passo(4,'Seu orçamento','Calculado com o que você escolheu acima.')+orca()+saiba(k);}
 if(k==='ppf'&&!INT_OFF)h+=`<div class="mix" role="group" aria-label="Onde proteger"><button type="button" data-lado="" aria-pressed="${!dentroPpf}">Por fora (pintura)</button><button type="button" data-lado="1" aria-pressed="${dentroPpf}">Por dentro (interior)</button></div>`;
 if(k==='ppf'&&dentroPpf)h+=interno()+(totalInt()?'':avalia('Depende do modelo do carro.'));
 else if(k==='ppf'){const E=['pc','farol','espelho'].filter(p=>q.ppf.includes(p)),ess=E.every(p=>s.p[p])&&q.ppf.filter(p=>s.p[p]).length===E.length,kit=todos(k,q.kit)&&q.ppf.filter(p=>s.p[p]).length===q.kit.length;
  const np=sel(k).filter(p=>q.ppf.includes(p)).length;h+=passo(1,'Pequenas áreas','Proteja só o que mais sofre. Fica pronto em meio dia.')+`<div class="gr">${itens(k,q.peq)}</div>`+passo(2,'Faróis e lanternas fumê','Escurece a lente e deixa o visual esportivo.')+fume()+passo(3,'Áreas maiores: escolha o pacote','As peças protegidas aparecem em azul na foto.')+`<div class="gr tres">${item(ess,'data-kit="ess"','Essencial',E.length+' peças')}${item(kit,'data-kit="kit"','Frontal','a frente toda')}${item(todos(k),'data-kit="all"','Completo','toda a pintura')}</div><div class="prog"><b>${np} de ${q.ppf.length}</b> peças protegidas<span>${q.ppf.map((_,i)=>`<i class="${i<np?'s':''}"></i>`).join('')}</span></div>${passo(4,'Ou marque peça por peça','Toque aqui ou direto na foto do carro.')}<div class="gr">${itens(k,q.ppf)}</div>`+passo(5,'Acabamento da proteção','No brilho, o PPF não aparece.')+acab(k,['Brilho','não aparece'],['Fosco','pintura acetinada'])+avalia('Depende do carro e do estado da pintura. A proteção vai nos dois lados.')+saiba(k);}
 if(k==='cd')h+=passo(1,'Escolha as peças','Todas de uma vez ou só algumas.')+`<div class="gr">${item(todos(k),'data-kit="all"','Todas as peças','visual todo preto',1)}${itens(k,q.cd)}</div>`+passo(2,'Escolha o acabamento','Combine com as rodas e os detalhes do carro.')+acab(k,['Black Piano','preto brilhante'],['Preto fosco','sem reflexo'])+avalia('As peças variam conforme o modelo do carro.')+saiba(k);
 if(k==='env')h+=passo(1,'Escolha a cor','Teste à vontade. Nada muda no carro de verdade.')+`<div class="cores">${CORES.map(c=>`<button type="button" data-cor="${c[0]}" aria-pressed="${s.cor===c[0]}"><i style="--k:${c[1]}"></i>${c[0]}</button>`).join('')}</div>${passo(2,'Escolha onde aplicar','O carro inteiro ou só algumas peças.')}<div class="gr">${item(todos(k),'data-kit="all"','Carro inteiro','todas as peças',1)}${itens(k,q.env)}</div>`+passo(3,'Escolha o acabamento','Muda o jeito que a luz bate no carro.')+acab(k,['Brilho','reflexo de pintura'],['Fosco','sem reflexo'])+avalia('Depende das peças e do tamanho do carro.')+saiba(k);
 const pe=KS().some(conta),vt=valor().total;P.innerHTML=h+'</div>'+(pe?`<button type="button" class="vai vaif" data-vai="1">Pedir orçamento${vt?`<small>Películas: ${brl(vt)}</small>`:''}</button>`:'');P.scrollTop=topo?0:y;if(CEL()){if(!topo)$('sim').scrollTop=yc;else if(yc>INICIO_ABAS())$('sim').scrollTop=INICIO_ABAS();}rola();}
const INICIO_ABAS=()=>{const q=$('quadro').offsetHeight;return $('barra').offsetTop+$('barra').offsetHeight-q*.84;}; // no celular: rolagem em que as abas encostam na foto
// no celular a foto fica presa no topo, em largura total (a faixa do teto e o fim do piso ficam escondidos)
function rola(){const P=$('painel');P.classList.toggle('rola',P.scrollHeight-P.scrollTop-P.clientHeight>10);}
$('painel').addEventListener('scroll',rola,{passive:true});addEventListener('resize',rola);
function tela(topo){if(!C)return;
 $('abas').innerHTML=KS().map(k=>{const n=conta(k);return `<button type="button" role="tab" data-aba="${k}" aria-selected="${aba===k}">${SERV[k][0]}${n?`<em>${n}</em>`:''}</button>`;}).join('');
 const vs=Object.keys(C.vistas);$('vistas').innerHTML=vs.length>1?vs.map(v=>`<button type="button" data-v="${v}" aria-pressed="${v===V}">${C.vistas[v].nome}</button>`).join(''):'';
 const n=KS().reduce((a,k)=>a+conta(k),0);$('vai').disabled=!n;$('sim').classList.toggle('vazio',!n);{const v=valor().total;$('vai').innerHTML=n?'Pedir orçamento'+(v?`<small>Películas: ${brl(v)}</small>`:''):'Escolha um item';}$('limpa').style.visibility=n?'visible':'hidden';
 $('azul').hidden=!(aba==='ppf'&&S.ppf.on&&sel('ppf').length);$('azul').setAttribute('aria-pressed',azul);painel(topo);pinta();}
function liga(k,p,v){const s=S[k];s.p[p]=v;s.on=true;if(k==='env'&&!s.hex){s.cor=CORES[0][0];s.hex=CORES[0][1];}}
$('painel').onclick=e=>{const b=e.target.closest('button,path[data-pi]');if(!b)return;const s=S[aba],d=b.dataset,q=C.serv[aba]||[];
 if(d.vai){$('vai').click();return;}
 if('lado' in d){dentroPpf=!!d.lado;tela();return;}
 if(d.fi){S.ppf.fi[d.fi]=d.v;tela();return;}
 if(d.pi||d.ki){const p=S.ppf;if(d.pi==='quinas'||d.pi==='conchas')p.p[d.pi]=!p.p[d.pi];else if(d.pi)p.int[d.pi]=!p.int[d.pi];else{const l=kitInt(d.ki),v=!l.every(x=>p.int[x]);l.forEach(x=>p.int[x]=v);}p.on=!!(nInt()||sel('ppf').length||p.ff||p.fl);tela();return;}
 if(d.abrecor)corAberta=!corAberta;
 else if('car' in d){corAberta=false;const c=coresDo().find(c=>c[0]===d.car);S.car=c?{cor:c[0],hex:c[1]}:{hex:'',cor:''};aviso(c?'Cor do seu carro: '+c[0]:'Cor da foto');}
 else if(d.chave)s.on=!s.on;
 else if(d.z){s[d.z]=+d.g;s.on=!!(s.dia||s.pb||s.teto);}
 else if('mix' in d){s.lpb=d.mix?s.lpb||s.linha:'';zl='';}
 else if(d.lpb){s.lpb=d.lpb;zl='pb';}
 else if(d.linha){s.linha=d.linha;zl='';if(!s.dia&&!s.pb&&!s.teto)aviso(LIN[d.linha].n+': agora escolha o tom');}
 else if(d.teto){s.teto=+d.teto;s.on=!!(s.dia||s.pb||s.teto);}
 else if(d.p){const v=!s.p[d.p],o=v&&onde(d.p);liga(aba,d.p,v);if(!conta(aba))s.on=false;if(o){vista(o);return;}}
 else if(d.kit){const v=b.getAttribute('aria-pressed')!=='true',l=d.kit==='kit'?C.serv.kit:d.kit==='ess'?['pc','farol','espelho']:q;q.forEach(p=>liga(aba,p,v&&l.includes(p)));if(!conta(aba))s.on=false;}
 else if(d.fu){s[d.fu]=+d.g;s.on=!!(s.ff||s.fl||sel('ppf').length);const p=d.fu==='ff'?'farol':'lanterna',v=d.fu==='ff'?'frente':'traseira',o=s[d.fu]&&(tem(v,p)?(V===v?'':v):onde(p));if(o){vista(o);return;}}
 else if(d.fin)s.fin=d.fin;
 else if(d.cor){s.cor=d.cor;s.hex=CORES.find(c=>c[0]===d.cor)[1];if(sel('env').length)s.on=true;else aviso('Agora escolha onde aplicar');}
 tela();};
$('abas').onclick=e=>{const b=e.target.closest('[data-aba]');if(b){aba=b.dataset.aba;$('aviso').classList.remove('on');tela(true);}};
const gira=document.createElement('button');gira.id='gira';gira.type='button';gira.className='gira';gira.hidden=true;$('quadro').appendChild(gira);gira.addEventListener('pointerdown',e=>e.stopPropagation());gira.onclick=()=>{const o=Object.keys(C.vistas).find(k=>k!==V);if(o)vista(o);};
function giraTxt(v){const ks=C?Object.keys(C.vistas):[];gira.hidden=ks.length<2;const o=ks.find(k=>k!==v);gira.textContent=o==='traseira'?'Traseira ⟲':'Frente ⟲';}
$('vistas').onclick=e=>{const b=e.target.closest('[data-v]');if(b&&b.dataset.v!==V)vista(b.dataset.v);};
$('limpa').onclick=()=>{const k=S.car;S=novo();S.car=k;compara(false);tela();aviso('Tudo limpo');};
$('azul').onclick=()=>{azul=!azul;tela();};
$('volta').onclick=escolhe;$('capa').onclick=inicio;
// link direto por carro: /byd ou /?c=byd abre o simulador desse carro (Trocar carro volta ao menu normal)
{const ALIAS={bydking:'byd'},q=(new URLSearchParams(location.search).get('c')||'').toLowerCase(),id=ALIAS[q]||q;if(id&&L.some(x=>x.id===id))carro(id);}
$('comeca').onclick=()=>{aba=CENA[hi%CENA.length][0];cheia();escolhe();};
{const p=$('palco'),vai=e=>{const r=p.getBoundingClientRect();luz(Math.min(.999,Math.max(.001,(1.12-(e.clientX-r.left)/r.width)/1.24)));};
 p.addEventListener('pointerdown',e=>{hm=true;clearTimeout(ht);document.querySelectorAll('.srv.vez').forEach(b=>b.classList.add('parada'));try{p.setPointerCapture(e.pointerId);}catch(x){}vai(e);});
 p.addEventListener('pointermove',e=>{if(hm&&e.buttons)vai(e);});const s=()=>{clearTimeout(ht);ht=setTimeout(proxima,4000);document.querySelectorAll('.parada').forEach(b=>b.classList.remove('parada'));};p.addEventListener('pointerup',s);p.addEventListener('pointercancel',s);}
$('servs').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;aba=b.dataset.s;cheia();escolhe();};
$('busca').oninput=()=>garagem();$('buscaX').onclick=()=>{$('busca').value='';garagem();$('busca').focus();};
$('tipos').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tipo=+b.dataset.t;garagem();}};
function cheia(){const r=document.documentElement;if(!CEL()&&r.requestFullscreen&&!document.fullscreenElement)r.requestFullscreen().catch(()=>{});}
$('garagem').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cheia();carro(b.dataset.c);};
let at;function aviso(t){const n=$('aviso');n.textContent=t;n.classList.add('on');clearTimeout(at);at=setTimeout(()=>n.classList.remove('on'),1900);}

/* ---- foto: toque, comparar, zoom ---- */
const Z={s:1,x:0,y:0},Q=$('quadro');
function corta(){$('cv').style.clipPath=cmp?`inset(0 0 0 ${(pos/100*Q.clientWidth-Z.x)/Z.s}px)`:'none';$('corte').style.left=pos+'%';}
function compara(v){cmp=v;pos=50;Q.classList.toggle('cmp',v);$('comparar').setAttribute('aria-pressed',v);corta();}
$('comparar').onclick=()=>{if(!cmp&&!S.car.cor&&!KS().some(conta)){aviso('Escolha um item para comparar');return;}compara(!cmp);};
function poe(){const w=Q.clientWidth,h=Q.clientHeight;Z.x=Math.min(0,Math.max(w-w*Z.s,Z.x));Z.y=Math.min(0,Math.max(h-h*Z.s,Z.y));$('lente').style.transform=`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`;$('menos').disabled=Z.s<=1;$('mais').disabled=Z.s>=4;Q.classList.toggle('perto',Z.s>1);corta();}
function zoom(n,x,y){n=Math.max(1,Math.min(4,n));x=x??Q.clientWidth/2;y=y??Q.clientHeight/2;const k=n/Z.s;Z.x=x-(x-Z.x)*k;Z.y=y-(y-Z.y)*k;Z.s=n;poe();}
$('mais').onclick=()=>zoom(Z.s+1);$('menos').onclick=()=>zoom(Z.s-1);
const T=new Map();let g=null,foi=false;
const par=()=>{const [a,b]=[...T.values()];return {d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};};
const pt=e=>{const r=Q.getBoundingClientRect(),k=Q.clientWidth/r.width||1;return {x:(e.clientX-r.left)*k,y:(e.clientY-r.top)*k};};
Q.addEventListener('pointerdown',e=>{const p=pt(e);if(e.isPrimary)T.clear();T.set(e.pointerId,p);try{Q.setPointerCapture(e.pointerId);}catch(x){}if(T.size===1){foi=false;g={x0:p.x,y0:p.y,zx:Z.x,zy:Z.y};if(cmp){pos=p.x/Q.clientWidth*100;corta();}}else if(T.size===2){foi=true;g={d:par().d,s:Z.s};}});
Q.addEventListener('pointermove',e=>{if(!T.has(e.pointerId))return;const p=pt(e);T.set(e.pointerId,p);
 if(T.size===2&&g.d){const q=par();zoom(g.s*q.d/g.d,q.x,q.y);return;}if(T.size!==1||g.x0===undefined)return;
 if(Math.hypot(p.x-g.x0,p.y-g.y0)>10)foi=true;if(cmp){pos=Math.max(0,Math.min(100,p.x/Q.clientWidth*100));corta();}else if(foi&&Z.s>1){Z.x=g.zx+p.x-g.x0;Z.y=g.zy+p.y-g.y0;poe();}});
const solta=e=>{const um=T.size===1,p=T.get(e.pointerId);T.delete(e.pointerId);if(e.type==='pointercancel'||!um||foi||cmp||!D||!p)return;toca((p.x-Z.x)/Z.s/Q.clientWidth,(p.y-Z.y)/Z.s/Q.clientHeight);};
Q.addEventListener('pointerup',solta);Q.addEventListener('pointercancel',solta);
// o dedo não acerta peça fina em cheio: sem peça no ponto, vale a mais perto até 14 px
function perto(x,y,l,vd){let p=MOTOR.acha(D,x,y,l,vd);const k=D.w/Q.clientWidth/Z.s;for(let r=2;r<=14&&!p;r+=2)for(let a=0;a<12&&!p;a++){const u=Math.round(x+Math.cos(a*Math.PI/6)*r*k),w=Math.round(y+Math.sin(a*Math.PI/6)*r*k);if(u>=0&&w>=0&&u<D.w&&w<D.h)p=MOTOR.acha(D,u,w,l,vd);}return p;}
function toca(fx,fy){const x=Math.min(D.w-1,fx*D.w|0),y=Math.min(D.h-1,fy*D.h|0);
 if(aba==='pel'){const z=MOTOR.acha(D,x,y,Object.keys(D.v),true);if(!z){aviso('Toque em um vidro');return;}const q=z==='pb'?'pb':'dia',s=S.pel;s[q]=s[q]?0:35;s.on=!!(s.dia||s.pb||s.teto);aviso((q==='pb'?'Para-brisa: ':'Laterais: ')+(s[q]?s[q]+'%':'sem película'));tela();return;}
 const q=C.serv,p=perto(x,y,aba==='ppf'?q.peq.concat(q.ppf):q[aba]);if(!p){aviso('Toque em uma peça do carro');return;}
 const v=!S[aba].p[p];liga(aba,p,v);if(!conta(aba))S[aba].on=false;aviso(nm(p,aba)[0]+(v?'':': tirado'));tela();}

/* ---- pedido ---- */
function resumo(){const R=[],s=S,lista=k=>{const ps=sel(k),t=todos(k),r=t?ps.filter(p=>!C.serv[k].includes(p)):ps;return (t?[k==='cd'?'todas as peças':'carro inteiro']:[]).concat(r.map(p=>nm(p,k)[0].replace(/^./,c=>c.toLowerCase()))).join(', ');};
 if(conta('pel')){const v=valor(),um=[v.dia,v.pb,v.teto].filter(Boolean).length<2,$v=x=>um?'':' ('+brl(x)+')';const mx=mista(),L1=mx?' em '+LIN[lpb()].t:'',L2=mx?' em '+LIN[s.pel.linha].t:'';R.push(['Películas',(mx?'':LIN[s.pel.linha].t+': ')+[s.pel.pb&&'para-brisa '+s.pel.pb+'%'+L1+$v(v.pb),s.pel.dia&&'laterais e traseiro '+s.pel.dia+'%'+L2+$v(v.dia),s.pel.teto&&'teto solar '+TETO[s.pel.teto].toLowerCase()+L1+$v(v.teto)].filter(Boolean).join(', '),brl(v.total)]);}
 if(conta('ppf')>nInt())R.push(['PPF',[sel('ppf').length&&lista('ppf')+' ('+s.ppf.fin+')',s.ppf.ff&&'faróis fumê '+s.ppf.ff+'%',s.ppf.fl&&'lanternas fumê '+s.ppf.fl+'%'].filter(Boolean).join(', ')]);
 if(conta('ppf')&&nInt())R.push(['PPF interno',INT.filter(i=>s.ppf.int[i[0]]).map(i=>i[1].toLowerCase()+(i[0]==='tela'||i[0]==='quadro'?' ('+(s.ppf.fi[i[0]]==='fosco'?'fosco':'brilho')+')':'')).join(', '),totalInt()?brl(totalInt()):'']);
 if(conta('cd'))R.push(['Chrome delete',lista('cd')+' ('+(s.cd.fin==='brilho'?'Black Piano':'preto fosco')+')']);
 if(conta('env'))R.push(['Envelopamento',lista('env')+' ('+s.env.cor.toLowerCase()+' '+s.env.fin+')']);return R;}
$('vai').onclick=()=>{const R=resumo(),EM={'Películas':'🪟','PPF':'🛡️','PPF interno':'✨','Chrome delete':'⚫','Envelopamento':'🎨'},cap=x=>x.replace(/^./,c=>c.toUpperCase()),bloco=r=>{let c=r[1].replace(/ \(R\$[^)]*\)/g,''),h='';if(r[0]==='Películas'){const i=c.indexOf(': ');if(i>0){h=c.slice(0,i);c=c.slice(i+2);}}return `${EM[r[0]]||'▪️'} *${r[0]}*\n`+(h?`_${h}_\n`:'')+c.split(', ').map(i=>`   ▫️ ${cap(i)}`).join('\n')+(r[2]?`\n   💰 *${r[2]}*`:'');},t=`*✨ MCar Detalhamento Automotivo ✨*\n_Simulação feita no nosso simulador_\n\n🚗 *Carro simulado:* ${C.marca} ${C.nome}\n`+(S.car.cor?`🎨 *Cor atual do carro:* ${S.car.cor}\n`:'')+'\n'+R.map(bloco).join('\n\n')+'\n\n━━━━━━━━━━━━━━\n'+(R.some(r=>!r[2])?'Podem me passar o valor e a disponibilidade? 🙏':'Quando posso levar meu carro? 🙏')+'\n\n🚘 *Meu carro é:* ';
 $('fimc').textContent='Simulado no '+C.marca+' '+C.nome+(S.car.cor?', cor '+S.car.cor.toLowerCase():'')+'. No WhatsApp, diga qual é o seu carro.';$('resumo').innerHTML=R.map(r=>`<li><b>${r[0]}</b>${r[1]}<strong>${r[2]||'Sob avaliação'}</strong></li>`).join('');window.ULTIMO_LINK='https://wa.me/'+WA+'?text='+encodeURIComponent(t).replace(/%2C/g,',').replace(/%3A/g,':');$('zap').href=window.ULTIMO_LINK;QR.desenha($('qr'),window.ULTIMO_LINK,900);$('fim').hidden=false;};
$('continua').onclick=()=>$('fim').hidden=true;$('acaba').onclick=inicio;

/* ---- parado: volta ao início e apaga as escolhas ---- */
let ul=Date.now(),co=0;const viva=()=>{ul=Date.now();};
['pointerdown','pointermove','keydown','wheel'].forEach(t=>addEventListener(t,viva,{passive:true,capture:true}));$('painel').addEventListener('scroll',viva,{passive:true});
setInterval(()=>{if(CEL()||!$('inicio').hidden||!$('ocioso').hidden)return;if(Date.now()-ul<(window.OCIOSO_S||OCIOSO)*1000*($('fim').hidden?1:2))return;
 let n=AVISO;$('seg').textContent=n;$('ocioso').hidden=false;clearInterval(co);co=setInterval(()=>{$('seg').textContent=--n;if(n<=0)inicio();},1000);},500);
$('fico').onclick=()=>{clearInterval(co);$('ocioso').hidden=true;viva();};
addEventListener('contextmenu',e=>e.preventDefault());['gesturestart','dblclick'].forEach(t=>addEventListener(t,e=>e.preventDefault()));addEventListener('resize',()=>{if(Q.clientWidth!==larg){larg=Q.clientWidth;zoom(1);}});let larg=0;
/* no celular, limpar e pedir orçamento ficam pequenos no canto de cima da foto, para sobrar tela */
const rodape=document.querySelector('#sim footer'),lado=rodape.parentNode,acoes=document.createElement('div'),poeRodape=()=>{acoes.className='acoes';const barra=$('barra');if(CEL()){if(acoes.parentNode!==Q.parentNode)Q.after(acoes);[rodape,$('grande')].forEach(e=>{if(e.parentNode!==acoes)acoes.appendChild(e);});if(gira.parentNode!==Q)Q.appendChild(gira);if(barra.parentNode!==Q)Q.appendChild(barra);}else{if(barra.parentNode===Q)Q.after(barra);if(rodape.parentNode!==lado)lado.appendChild(rodape);[$('grande'),gira].forEach(e=>{if(e.parentNode!==Q)Q.appendChild(e);});acoes.remove();}};
rodape.addEventListener('pointerdown',e=>e.stopPropagation());$('barra').addEventListener('pointerdown',e=>e.stopPropagation());addEventListener('resize',poeRodape);poeRodape();
/* tela grande: foto parada do projeto (no celular em pé ela abre deitada); tocar mostra o original */
let tgAntes=false;
const pintaGrande=()=>{const c=$('tgc'),b=$('base'),v=$('cv'),w=b.naturalWidth,h=b.naturalHeight,x=c.getContext('2d');c.width=w;c.height=h;x.drawImage(b,0,0,w,h);if(Q.classList.contains('pronto')){if(!tgAntes)x.drawImage(v,0,0,w,h);else if(S.car.hex)x.drawImage($('cv0'),0,0,w,h);}$('tg').style.setProperty('--r',(w/h).toFixed(4));$('tgr').textContent=tgAntes?(S.car.hex?'Sem os serviços · toque para ver o projeto':'Original · toque para ver o projeto'):'Seu projeto · toque para ver o original';};
$('grande').addEventListener('pointerdown',e=>e.stopPropagation());
$('grande').onclick=()=>{tgAntes=false;pintaGrande();$('cheia').hidden=false;};
$('tg').onclick=()=>{tgAntes=!tgAntes;pintaGrande();};
$('fecha').onclick=()=>$('cheia').hidden=true;
window.TOTEM={precos:PRECOI,proxima,carro,vista,inicio,estado:()=>S,dados:()=>D,meta:()=>C,vistaAtual:()=>V,pronto:()=>!!D&&Q.classList.contains('pronto')&&!fila};
garagem();heroi();
/* ---- só roda na MCar: arquivo no tablet, rede da loja ou endereço da MCar ---- */
const CASA=!/^https?:$/.test(location.protocol)||/(^|\.)(mvsassessoriadigital\.github\.io|catalogomcar\.mvsteste\.com\.br|mcardetalhamento\.com\.br|localhost)$|^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)[\d.]+$/.test(location.hostname);
if(CASA)setTimeout(()=>{$('abre').classList.add('sai');setTimeout(()=>$('abre').remove(),500);},1300);
else{document.querySelector('.mk').classList.add('forte');$('abre').innerHTML='<img src="img/logo-mcar.png" alt="MCar"><b>Este simulador é da MCar</b><p>Esta é uma cópia não autorizada. Fale com a MCar Detalhamento Automotivo, em Lages/SC: (49) 99103-0674.</p>';}
})();
