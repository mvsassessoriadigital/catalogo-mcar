/* Motor de pintura: troca a cor de cada peça na foto, no próprio tablet. Sem internet e sem bibliotecas. */
(()=>{
const LIN=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;LIN[i]=c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);}
const gam=c=>c<=0?0:c>=1?255:255*(c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055);
const fL=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
const lum=(r,g,b)=>116*fL(.2126*LIN[Math.min(255,r|0)]+.7152*LIN[Math.min(255,g|0)]+.0722*LIN[Math.min(255,b|0)])-16;
function lab(h){const r=LIN[parseInt(h.slice(1,3),16)],g=LIN[parseInt(h.slice(3,5),16)],b=LIN[parseInt(h.slice(5,7),16)];
 const x=fL((.4124*r+.3576*g+.1805*b)/.95047),y=fL(.2126*r+.7152*g+.0722*b),z=fL((.0193*r+.1192*g+.9505*b)/1.08883);return [116*y-16,500*(x-y),200*(y-z)];}
function rgb(L,a,b){const fy=(L+16)/116,fx=fy+a/500,fz=fy-b/200,i=f=>f>.206893?f*f*f:(f-.137931)/7.787,X=.95047*i(fx),Y=i(fy),Z=1.08883*i(fz);
 return [gam(3.2406*X-1.5372*Y-.4986*Z),gam(-.9689*X+1.8758*Y+.0415*Z),gam(.0557*X-.204*Y+1.057*Z)];}
function blur(src,w,h,r){let a=Float32Array.from(src),b=new Float32Array(a.length);const n=2*r+1;
 for(let p=0;p<2;p++){
  for(let y=0;y<h;y++){let s=0,o=y*w;for(let x=-r;x<=r;x++)s+=a[o+Math.min(w-1,Math.max(0,x))];
   for(let x=0;x<w;x++){b[o+x]=s/n;s+=a[o+Math.min(w-1,x+r+1)]-a[o+Math.max(0,x-r)];}}
  for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=b[Math.min(h-1,Math.max(0,y))*w+x];
   for(let y=0;y<h;y++){a[y*w+x]=s/n;s+=b[Math.min(h-1,y+r+1)*w+x]-b[Math.max(0,y-r)*w+x];}}}
 return a;}
const img=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('imagem não abriu'));i.src=u;});
let PC=null;
function pix(im,w,h){if(!PC)PC=document.createElement('canvas');if(PC.width!==w||PC.height!==h){PC.width=w;PC.height=h;}
 const x=PC.getContext('2d',{willReadFrequently:true});x.clearRect(0,0,w,h);x.drawImage(im,0,0,w,h);return x.getImageData(0,0,w,h).data;}
/* peça esparsa: só os pontos dela. Na borda guarda a cor limpa da peça (F), para não sobrar contorno da cor antiga */
function peca(d,B,w,h,tot){
 const n=w*h;let c=0,x0=w,x1=0,y0=h,y1=0;for(let i=0;i<n;i++)if(d[i*4+3]>3)c++;
 if(!c)return null;
 const idx=new Uint32Array(c),al=new Float32Array(c),F=new Float32Array(c*3),L=new Float32Array(c);let k=0;
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const a=d[i*4+3];if(a<=3)continue;
  if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
  let r=B[i*4],g=B[i*4+1],b=B[i*4+2],lk=-1;
  /* tot entre 245 e 262: emenda de duas peças (fica a cor da foto). Fora disso é borda: o que sobra na mistura é a cor do lado de fora, nunca a da peça */
  if(a<250&&!(tot&&tot[i]>=245&&tot[i]<=262)){let s=0,R=0,G=0,Z=0,u=0,X=0,Y=0,V=0;
   for(let rr=2;rr<=6&&!(s&&u);rr+=2){const ds=!s,du=!u;for(let dy=-rr;dy<=rr;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-rr;dx<=rr;dx++){const xx=x+dx;if(xx<0||xx>=w)continue;const q=(yy*w+xx)*4,e=d[q+3];
    if(ds&&e>=250){s++;R+=B[q];G+=B[q+1];Z+=B[q+2];}else if(du&&e<=3){u++;X+=B[q];Y+=B[q+1];V+=B[q+2];}}}}
   const t=a/255,m=Math.min(1,t*4),lim=(v,bg)=>u?m*(v-Math.min(v,(1-t)*bg/u))/t+(1-m)*v:v;
   if(s)lk=lum(Math.min(R/s,r/t),Math.min(G/s,g/t),Math.min(Z/s,b/t));
   r=lim(r,X);g=lim(g,Y);b=lim(b,V);}
  idx[k]=i;al[k]=a/255;F[k*3]=r;F[k*3+1]=g;F[k*3+2]=b;L[k]=lk>=0?lk:lum(F[k*3],F[k*3+1],F[k*3+2]);k++;}
 const hs=new Uint32Array(101);let t=0;for(let i=0;i<c;i++)if(al[i]>.9){hs[Math.max(0,Math.min(100,Math.round(L[i])))]++;t++;}
 const pc=q=>{let s=0;for(let i=0;i<101;i++){s+=hs[i];if(s>=t*q)return i;}return 100;};
 return {idx,al,F,L,x0,x1,y0,y1,p05:pc(.05),med:pc(.5),p95:pc(.95),p98:pc(.98)};}
/* mapas da peça: claridade suave (r 6 e 12), detalhe limpo e luz da aresta de cima (o reflexo que faz o preto parecer brilhante) */
function mapas(p,w,letra){
 if(p.mp)return p.mp;const P=10,W=p.x1-p.x0+1+2*P,H=p.y1-p.y0+1+2*P,a=new Float32Array(W*H),m=new Float32Array(W*H),n=p.idx.length,q=new Uint32Array(n);
 for(let k=0;k<n;k++){const i=p.idx[k],j=q[k]=((i/w|0)-p.y0+P)*W+i%w-p.x0+P;const v=p.med>45&&p.L[k]<p.med-22?.04:1;a[j]=p.L[k]*p.al[k]*v;m[j]=p.al[k]*v;}
 const borra=r=>{const A=blur(a,W,H,r),M=blur(m,W,H,r);for(let i=0;i<A.length;i++)A[i]=M[i]>.02?A[i]/M[i]:0;return A;};
 const s6=borra(6),s12=borra(12),L1=p.L,L6=new Float32Array(n),L12=new Float32Array(n),rim=new Float32Array(n);
 let area=0;for(let k=0;k<n;k++)area+=p.al[k];
 const s1=borra(1),cf=blur(m,W,H,2),L2=new Float32Array(n),D1=new Float32Array(n);
 for(let k=0;k<n;k++)m[q[k]]=p.al[k];
 if(p.med>55&&!letra){const hb=blur(m,W,H,12);for(let j=0;j<m.length;j++)if(hb[j]>.8)m[j]=1;} // adesivo pequeno na porta não ganha luz de aresta
 const r=letra?1:Math.max(2,Math.min(8,Math.round(area/Math.max(W,H)*.16))),M=blur(m,W,H,r),cen=letra?.6:.8,lg=letra?.25:.13;
 for(let k=0;k<n;k++){const j=q[k],cl=p.med>45;D1[k]=letra||p.med<12?1:Math.min(1,Math.max(0,(cf[j]-.86)/.12));L2[k]=letra||!cl?p.L[k]:(p.L[k]+2*(s1[j]||p.L[k]))/3;L6[k]=s6[j]||p.L[k];L12[k]=s12[j]||p.L[k];
  const gy=M[j+W]-M[j-W],gx=M[j+1]-M[j-1],g=Math.hypot(gx,gy);if(g>.004){const u=(gy+.7*gx)/g/1.15,t=(M[j]-cen)/lg;if(u>0)rim[k]=u*Math.exp(-t*t);}}
 return p.mp={L1:L2,L6,L12,rim,D1};}
/* envelopamento preto: conta em luz de verdade. Brilho (black piano) = o volume liso do fosco em preto fundo + reflexo comprido e limpo do estúdio (reflexo.py) e os pontos de lâmpada. Fosco = carvão liso, só a sombra larga, nenhum ponto de luz */
const YL=new Float32Array(1001);for(let i=0;i<=1000;i++){const f=(i/10+16)/116;YL[i]=f>.206893?f*f*f:(f-.137931)/7.787;}
const luz=L=>YL[L<=0?0:L>=100?1000:L*10|0];
function preta(p,w,fosco){
 const {L1,L6,L12,rim,D1}=mapas(p,w,false),n=p.idx.length,R=new Float32Array(n),m=Math.max(1,p.med0||p.med),faixa=Math.max(7,(p.p95-p.p05)*.6);
 for(let k=0;k<n;k++){const a=L1[k],b=L12[k];
  if(fosco){const d=(b-m)/faixa,u=a-b;R[k]=13.5+(d>0?4.5:5)*Math.tanh(d)+(u<0?Math.max(-6,u*.28):Math.min(.6,u*.04));continue;}
  // o volume do fosco com mais contraste: fundo quase zero, a parte virada para a luz sobe lisa; por cima, o brilho das bordas e o reflexo real da foto
  const d=(b-m)/faixa,t=Math.tanh(d),v=4+(d>0?12*t*t+3*t:2.6*t),hi=Math.max(0,luz(L6[k])-luz(b))*D1[k],f=Math.min(1,Math.max(0,(hi-.015)/.08));
  R[k]=116*fL(luz(v)+(p.rf?5*luz(Math.min(99,p.rf[k])):0)+Math.min(.05,hi*.2)*f+rim[k]*rim[k]*.05)-16;if(p.cap)R[k]=Math.min(R[k],13);}
 return R;}
function pinta(D,p,hex,fin,modo,ref){
 if(hex==="#0b0c0e"&&/^(simb)?rodas/.test(p.id||"")){const o=D.out,{idx,al}=p;for(let k=0;k<idx.length;k++){const j=idx[k]*4,a=al[k];for(let c=0;c<3;c++){const v=o[j+c],w=v*.2+Math.max(0,v-150)*.22+(c===2?2:0);o[j+c]=v+a*(w-v);}}return;}  // roda preta: escurece mantendo raios, sombra e brilho (não chapa)
 if(hex==="#3c4045"&&/^(simb)?rodas/.test(p.id||"")){const o=D.out,{idx,al}=p;for(let k=0;k<idx.length;k++){const j=idx[k]*4,a=al[k];for(let c=0;c<3;c++){const v=o[j+c],w=v*(c===2?.62:.56)+Math.max(0,v-190)*.25;o[j+c]=v+a*(w-v);}}return;}  // fumê na roda: película fumê por cima da roda original, o cromado escurece e os detalhes ficam
 if(D.piano&&modo===''&&fin!=='fosco'&&lab(hex)[0]<9&&!/^(simb)?rodas/.test(p.id||'')){const o=D.out,q=D.piano,{idx,al,F}=p;  // black piano: a própria peça da foto em preto brilho
  for(let k=0,n=idx.length;k<n;k++){const j=idx[k]*4,a=al[k],f=k*3;for(let c=0;c<3;c++)o[j+c]=a===1?q[j+c]:o[j+c]+a*(q[j+c]-F[f+c]);}return;}
 const o=D.out,[Lt,at,bt]=lab(hex),ru=ref&&(Lt>=25||Math.hypot(at,bt)>=8)&&modo===''&&Math.abs(p.med-ref.m)<.35*ref.m,m=ru?Math.max(1,ref.m):Math.max(1,Lt<25&&Math.hypot(at,bt)<8&&p.med0||p.med),fosco=fin==='fosco',preto=Lt<25&&Math.hypot(at,bt)<8,letra=modo==='letra',{idx,al,F}=p,{L1,L6,L12,rim,D1}=mapas(p,D.w,letra);
 const T=new Float32Array(1001*3);for(let i=0;i<=1000;i++){const Ln=i/10;let f=1-(Ln-Lt-8)/45;f=f<.25?.25:f>1?1:f;if(Ln<Lt&&Lt>1)f*=Math.min(1,.35+.65*Ln/Lt);const c=rgb(Ln,at*f,bt*f);T[i*3]=c[0];T[i*3+1]=c[1];T[i*3+2]=c[2];}
 const claro=m>55,sobe=Math.max(5,(ru?ref.p98:p.p98)-m),peça=modo!=='';  // claro: carro branco ou prata, reflexo fraco na foto
 const gs=Math.min(peça?3:2.4,Math.max(.6,(peça?30:32)/sobe)),gd=claro?4.5:m>30?2:1.1,ga=letra?34:peça?38:claro?12:0,K=letra?46:modo==='espelho'?55:85,s=100-Lt;
 const R=preto&&modo===''?preta(p,D.w,fosco):null;
 const sm=(x,a,b)=>{x=(x-a)/(b-a);return x<0?0:x>1?1:x*x*(3-2*x)},wp=modo===''?sm(Lt,52,60)*(1-sm(Lt,88,93))*(1-sm(Math.hypot(at,bt),5,11)):0,prata=wp>0,met=!prata&&modo===''&&!fosco&&!preto&&Lt>=10&&Lt<93&&!self.SEMPEROLA;const graf=met&&claro&&Lt<50&&Math.hypot(at,bt)<10&&!self.SEMGRAF;
 /* tinta metalica/perolada (consenso Gemini+ChatGPT, 26/12): 1) flop: luz e sombra mudam de tom, nao so de brilho (3 tabelas de cor misturadas por u); 2) flakes so na luz (envelope), grao em 3 escalas + faiscas de cauda pesada; 3) cinza neutro nunca ganha tinta azul */
 let TF,TS,PA,SA,SD,KF,KS,WX=D.w;
 if(met){const C0=Math.hypot(at,bt),h0=(Math.atan2(bt,at)*180/Math.PI+360)%360,neu=C0<10,esc=Lt<25,PS=self.PERO||1;
  const dh=neu?0:(h0>=225&&h0<=305?-12:(h0<55||h0>=335?10:8)),kCf=neu?1:.78,kCs=neu?1:1.12,dbF=neu?-1.4:0,dbS=neu?.7:0;
  const mk=(r,kc,db)=>{const c=Math.cos(r),s=Math.sin(r),U=new Float32Array(1001*3);for(let i=0;i<=1000;i++){const Ln=i/10;let f=1-(Ln-Lt-8)/45;f=f<.25?.25:f>1?1:f;if(Ln<Lt&&Lt>1)f*=Math.min(1,.35+.65*Ln/Lt);const c3=rgb(Ln,(at*c-bt*s)*kc*f,((at*s+bt*c)*kc+db)*f);U[i*3]=c3[0];U[i*3+1]=c3[1];U[i*3+2]=c3[2];}return U;};
  TF=mk(dh*Math.PI/180,kCf,dbF);TS=mk(-dh*.8*Math.PI/180,kCs,dbS);PA=(esc?2.8:neu?4.2:3.6)*PS;SA=(esc?16:neu?17:19)*PS;SD=esc?.018:neu?.028:.024;KF=.26;KS=.12;
  if(graf){const tab=(da,db)=>{const U=new Float32Array(3003);for(let i=0;i<=1000;i++){const L=i/10,f=sm(L,2,22)*(1-sm(L,72,98)),c=rgb(L,(at+da)*f,(bt+db)*f);U[i*3]=c[0];U[i*3+1]=c[1];U[i*3+2]=c[2];}return U;};TF=tab(-.55,-3.2);TS=tab(1.35,.85);PA=4.8*PS;SA=23*PS;SD=.016;KF=.32;KS=.09;}}
 const H=(a,b,s)=>{let h=Math.imul(a,374761393)+Math.imul(b,668265263)+s|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296},ss=(x,a,b)=>{x=(x-a)/(b-a);return x<0?0:x>1?1:x*x*(3-2*x)};
 const KCm=self.KC||1,KDm=self.KD||1,piso=!claro&&Lt>50?m*.5:0;  // cor clara em carro escuro: sombra funda da foto não vira mancha
 for(let k=0,n=idx.length;k<n;k++){const l12=Math.max(L12[k],piso),l6=Math.max(L6[k],piso),dt0=L1[k]-L12[k],dt=dt0>.6?(dt0-.6)*D1[k]:dt0<-.6?dt0+.6:0;let Ln;
  if(R)Ln=R[k];
  else if(letra)Ln=fosco?8+15*Math.pow(L1[k]/100,1.2):4+27*Math.pow(L1[k]/100,1.6)+rim[k]*6;  // emblema: a própria foto escurecida, então continua legível
  else if(fosco){const d=l6-m;Ln=Lt+(preto?(d>0?d*.2:d*.12)+dt*.12+(letra?9+rim[k]*16:peça?rim[k]*5:0):(claro?Lt*(Math.pow(L6[k]/m,1.7)-1):d*(d>0?.35:.5))+dt*.45);}
  else if(preto){const d=L12[k]-m,x=(d>0?sobe*gs*(m>30?.8:1.2)*Math.pow(d/sobe,1.35):d*.45)+(dt>0?dt*gd:dt*1.2)+rim[k]*ga;Ln=x>0?Lt+K*(1-Math.exp(-x/K)):Lt*Math.exp(x*(/^(simb)?rodas/.test(p.id||"")&&Lt>9?.005:.035));if(letra)Ln+=6;}
  else if(graf){const r=Math.max(0,l12/m),u=sm(l12-m,0,Math.max(6,100-m)),forma=Lt*Math.pow(r,r<1?4.2:3.4),spec=32*u*u+rim[k]*(5+9*u),det=dt*(dt>0?4.8:1.65),x=forma-Lt+spec+det,teto=96-Lt;Ln=x>0?Lt+teto*Math.tanh(x/teto):Math.max(2.5,Lt+x);}
  else{const x=claro?Lt*(Math.pow(L12[k]/m,L12[k]>m?(Lt<45?1.9:1):(Lt<45?2.2:1.7))-1)+dt*(dt>0?(Lt<45?4.6:2.4):(Lt<45?1.6:.9)):Lt>65?(Lt-4)*Math.pow((l12+14)/(m+14),l12>m?(Lt>88?.2:.12):(Lt>88?.34:.2))-Lt+dt*(dt>0?.9:m<18||p.med0>p.med?.4:1.1):(l12-m)*.55*KCm+dt*.9*KDm;Ln=Lt+(x>0?s*(1-Math.exp(-x/s)):x);}
  if(p.cap&&Ln>Lt){const h=Math.max(3,(/^(simb)?rodas/.test(p.id||"")?25:13)-Lt);Ln=Lt+h*Math.tanh((Ln-Lt)/h*1.1);}  // rodas em preto: raios polidos não sobem para grafite
  let tr=0,tg=0,tb=0;
  if(prata&&!R&&!letra&&!fosco){ // prata/cinza claro metálico: volume com mais contraste, grão fino fixo e leve perolado frio/quente
   const d=Ln-Lt,u=d/14,h=idx[k]*2654435761>>>0,g=((h^h>>>15)*2246822519>>>0)/4294967296-.5,sp=(((h>>>7)*374761393>>>0)%1000)>985?1:0;
   const PG=self.PG||2.0;Ln=Lt+wp*2.2+(d>0?d*1.3*PG+wp*1.2*Math.min(1,d/6):d*1.22*PG)+wp*(g*3+sp*2.6);
   const tq=u>1?1:u<-1?-1:u;if(tq>0){tr=wp*1.2*tq;tg=wp*.5*tq;tb=-wp*1.2*tq;}else{tr=wp*1.5*tq;tg=wp*.3*tq;tb=wp*.2*tq;}}
  let wf=0,wl=0;
  if(met&&!R&&!letra&&!fosco){const d=Ln-Lt,u=Math.min(1,Math.max(0,.5+d/32)),i=idx[k],x=i%WX,y=(i/WX)|0,E=ss(u,.18,.68)*(1-.45*ss(u,.9,1)),n=(H(x,y,11)*.6+H(x>>1,y>>1,29)*.3+H(x>>2,y>>2,53)*.1)*2-1,r=H(x,y,97),sp=r>1-SD?Math.pow((r-1+SD)/SD,2.2):0;
   Ln+=d>0?d*KF:d*KS;Ln+=(n*PA+sp*SA)*E;wf=ss(u,.58,.96);wl=1-ss(u,.06,.42);if(graf){wf=sm(Ln,Lt-2,Lt+28)*.92;wl=(1-wf)*Math.min(.85,.65*(1-sm(Ln,6,Lt))+rim[k]*.35);}}
  let q=Ln*10|0;q=(q<0?0:q>1000?1000:q)*3;const j=idx[k]*4,a=al[k],f=k*3;let cr,cg,cb;
  if(wf+wl>0){const w0=1-wf-wl;cr=T[q]*w0+TF[q]*wf+TS[q]*wl;cg=T[q+1]*w0+TF[q+1]*wf+TS[q+1]*wl;cb=T[q+2]*w0+TF[q+2]*wf+TS[q+2]*wl;}else{cr=T[q]+tr;cg=T[q+1]+tg;cb=T[q+2]+tb;}
  if(a===1){o[j]=cr;o[j+1]=cg;o[j+2]=cb;}
  else{o[j]+=a*(cr-F[f]);o[j+1]+=a*(cg-F[f+1]);o[j+2]+=a*(cb-F[f+2]);}}}
function vidro(D,p,t,f){const o=D.out,h=.5*(1-t),{idx,al}=p;for(let k=0;k<idx.length;k++){const j=idx[k]*4,a=al[k];for(let c=0;c<3;c++){const v=o[j+c];o[j+c]=v+a*(v*f[c]+Math.max(0,v-150)*h-v);}}}
/* fumê de farol e lanterna: 50 (claro, ainda se vê tudo dentro) e 20 (escuro, quase some apagado). O brilho da lente continua por cima */
function fumeM(D,p,n){const o=D.out,q=n===20?.2:.4,cap=n===20?48:92,{idx,al}=p;for(let k=0;k<idx.length;k++){const j=idx[k]*4,a=al[k];for(let c=0;c<3;c++){const v=o[j+c],w=Math.min(v*q,cap);o[j+c]=v+a*(w-v);}}} /* farol de milha: o LED da foto apaga junto com o fumê (regra 27/12) */
function fume(D,p,n){const o=D.out,q=n===20?.2:.5,h=n===20?.3:.22,{idx,al}=p;for(let k=0;k<idx.length;k++){const j=idx[k]*4,a=al[k];for(let c=0;c<3;c++){const v=o[j+c];o[j+c]=v+a*(v*q+Math.max(0,v-200)*h-v);}}}
function ppf(D,ps,fosco,azul){
 const n=D.w*D.h,key=ps.map(p=>p.id).join();let U=D.U;
 if(D.uk!==key){U=new Float32Array(n);let y0=D.h,y1=0;ps.forEach(p=>{for(let k=0;k<p.idx.length;k++){const i=p.idx[k];if(p.al[k]>U[i])U[i]=p.al[k];}y0=Math.min(y0,p.y0);y1=Math.max(y1,p.y1);});
  y0=Math.max(0,y0-4);y1=Math.min(D.h-1,y1+4);let s=U.subarray(y0*D.w,(y1+1)*D.w);const t=D.p.letreiro;if(t){s=s.slice();const z=y0*D.w;for(let k=0;k<t.idx.length;k++){const i=t.idx[k]-z;if(i>=0&&i<s.length&&t.al[k]>s[i])s[i]=t.al[k];}} /* o brilho da borda do filme não contorna letra por letra */
  U.b=blur(s,D.w,y1-y0+1,2);U.y0=y0;U.y1=y1;D.U=U;D.uk=key;}
 const o=D.out;
 if(fosco&&self.KF)ps.forEach(p=>{const S=mapas(p,D.w,false).L6;for(let k=0;k<p.idx.length;k++){const j=p.idx[k]*4,a=p.al[k],l=p.L[k];let t=l>1?S[k]+(l-S[k])*.15:l;if(t>125)t=125+(t-125)*.25;const g=l>1?Math.min(1.5,Math.max(.4,t/l)):1,r=o[j],e=o[j+1],b=o[j+2],R=r*g,G=e*g,B=b*g,y=.3*R+.59*G+.11*B;o[j]=r+a*(y+(R-y)*.7+8-r);o[j+1]=e+a*(y+(G-y)*.7+8-e);o[j+2]=b+a*(y+(B-y)*.7+8-b);}}); /* fosco (satin) dos Omoda/Jaecoo: sem reflexo de brilho, volume suave, tom leitoso levemente dessaturado */
 else if(fosco)ps.forEach(p=>{const S=mapas(p,D.w,false).L6;for(let k=0;k<p.idx.length;k++){const j=p.idx[k]*4,a=p.al[k],g=p.L[k]>1?Math.min(1.5,Math.max(.4,(S[k]+(p.L[k]-S[k])*.35)/p.L[k])):1;for(let c=0;c<3;c++)o[j+c]+=a*(o[j+c]*(g*.93)+12-o[j+c]);}});
 if(azul){const b=U.b,z=U.y0*D.w;for(let i=z,f=(U.y1+1)*D.w;i<f;i++){const A=U[i],B=b[i-z];if(!A&&!B)continue;const j=i*4,e=A*Math.max(0,4*B*(1-B)-.25)*.6,t=A*.42;
  o[j]=(o[j]*(1-t)+70*t)*(1-e)+190*e;o[j+1]=(o[j+1]*(1-t)+155*t)*(1-e)+225*e;o[j+2]=(o[j+2]*(1-t)+255*t)*(1-e)+255*e;}}}
async function abre(V,passo){ // V: {w,h,base,pecas:{id:uri},vidros:{id:uri}}
 const D={w:V.w,h:V.h,p:{},v:{}};D.B=new Uint8ClampedArray(pix(await img(V.base),V.w,V.h));
 const l=[...Object.entries(V.pecas).map(e=>['p',...e]),...Object.entries(V.vidros).map(e=>['v',...e])];let f=0;
 /* soma das peças: no encontro de duas a cor de fundo é a da própria foto, e a emenda não aparece */
 const tot=new Uint16Array(V.w*V.h),im={};for(const [t,id,u] of l){im[t+id]=await img(u);if(t==='p'&&id!=='quinas'&&id!=='conchas'&&id!=='farol'&&id!=='lanterna'&&id!=='lmilha'){const d=pix(im[t+id],V.w,V.h);for(let i=0;i<tot.length;i++)tot[i]+=d[i*4+3];}}
 for(const [t,id] of l){const x=peca(pix(im[t+id],V.w,V.h),D.B,V.w,V.h,t==='p'?tot:null);if(x){x.id=id;D[t][id]=x;}passo&&passo(++f/l.length);await new Promise(r=>setTimeout(r));}
 /* carro escuro: peça estreita só com reflexo (capô visto de lado) não pode ser tratada como pintura clara */
 const LAT=['capo','paralama','portas','lattras','pc','teto','colunas'].map(k=>D.p[k]).filter(Boolean);let sn=0,sm=0;LAT.forEach(p=>{sn+=p.idx.length;sm+=p.med*p.idx.length;});if(sn&&sm/sn<30)LAT.forEach(p=>{p.med0=p.med;p.med=Math.min(p.med,22);});
 /* carro de tom médio (cinza, verde-cinza): peças que caem dos dois lados do limite claro/escuro usam a mesma referência, senão o capô sai de outra cor */
 const MD=LAT.concat(['tampa','pctras','estepe'].map(k=>D.p[k]).filter(Boolean)),mm=sn?sm/sn:0;if(mm>40&&mm<68&&LAT.some(p=>p.med>55)&&LAT.some(p=>p.med<=55))MD.forEach(p=>{p.med0=p.med;p.med=Math.min(55,Math.round(mm));});
 if(V.piano)D.piano=pix(await img(V.piano),V.w,V.h);
 if(V.reflexo){const q=pix(await img(V.reflexo),V.w,V.h);for(const k in D.p){const p=D.p[k];let s=0;const f=new Float32Array(p.idx.length);for(let i=0;i<f.length;i++)s+=f[i]=q[p.idx[i]*4]/2.55;if(s>f.length*.2||k==='pc'||k==='pctras'||k==='colunas')p.rf=f;}}
 D.img=new ImageData(V.w,V.h);D.out=D.img.data;return D;}
/* estado -> foto pintada */
const TOM={70:.85,50:.65,35:.48,20:.26,5:.12};
function render(D,S,cv,opt={}){
 D.out.set(D.B);const cor={};
 if(opt.car){let sm=0,sp=0,sn=0;for(const p of opt.car.l){const q=D.p[p];if(!q||!q.idx)continue;const n=q.idx.length;sm+=q.med*n;sp+=q.p98*n;sn+=n;}const REF=sn?{m:sm/sn,p98:sp/sn}:null;for(const p of opt.car.l)if(D.p[p])cor[p]=[opt.car.hex,'brilho','',REF];} // referência de luz comum a todas as peças: sem degrau de tom entre para-lama e porta
 //// cor do carro do cliente: a pintura toda, e o envelopamento e o chrome delete vêm por cima
 if(S.env.on)for(const p in S.env.p)if(S.env.p[p]&&D.p[p])cor[p]=[S.env.hex,S.env.fin,''];
 if(S.cd.on)for(const p in S.cd.p)if(S.cd.p[p]&&D.p[p])cor[p]=S.cd.roda&&/^(simb)?rodas/.test(p)?[S.cd.roda,S.cd.fin,'']:['#08090b',S.cd.fin,/^(emb|letra|simb)/.test(p)?'letra':p==='espelho'?'espelho':'piano'];
 for(const p in cor)if(/^rodas/.test(p)&&D.p[p])D.p[p].cap=(S.cd&&S.cd.roda)?0:1;  // rodas em preto: raios polidos não sobem para grafite
 for(const p in cor)if(D.p[p+'2'])cor[p+'2']=cor[p];  // parte clara da mesma peça (ripas da grade): acompanha, com o próprio ponto de preto
 // peças grandes primeiro, emblemas por cima
 Object.keys(cor).sort((a,b)=>(cor[a][2]==='letra')-(cor[b][2]==='letra')).forEach(p=>pinta(D,D.p[p],...cor[p]));
 if(S.pel.on){const pb=S.pel.pb,ex=pb?1-.22*(1-TOM[pb]):1;for(const z in D.v){const frente=z==='pb',g=frente?pb:S.pel.dia;if(!g&&(frente||ex===1))continue;
  const t=(g?TOM[g]*(!frente&&g<=35?.78:1):1)*(frente?1:ex);vidro(D,D.v[z],t,g===70?[t*.86,t*.95,Math.min(1,t*1.1)]:[t,t+1/255,Math.min(1,t+3/255)]);}}
 if(S.ppf.on){if(S.ppf.ff&&D.p.farol)fume(D,D.p.farol,S.ppf.ff);if(S.ppf.fl&&D.p.lanterna)fume(D,D.p.lanterna,S.ppf.fl);if(S.ppf.fm&&D.p.lmilha)fumeM(D,D.p.lmilha,S.ppf.fm);const ps=Object.keys(S.ppf.p).filter(p=>S.ppf.p[p]&&D.p[p]).map(p=>D.p[p]);if(ps.length)ppf(D,ps,S.ppf.fin==='fosco',opt.azul&&!(self.KF&&S.ppf.fin==='fosco'));}
 if(cv.width!==D.w||cv.height!==D.h){cv.width=D.w;cv.height=D.h;}cv.getContext('2d').putImageData(D.img,0,0);}
function acha(D,x,y,lista,vidros){const i=y*D.w+x;let m='',ms=1e18;const T=vidros?D.v:D.p;
 for(const p of lista){const q=T[p];if(!q||x<q.x0||x>q.x1||y<q.y0||y>q.y1)continue;let a=0,b=q.idx.length-1;while(a<=b){const c=(a+b)>>1;if(q.idx[c]===i){if(q.al[c]>.4&&q.idx.length<ms){m=p;ms=q.idx.length;}break;}if(q.idx[c]<i)a=c+1;else b=c-1;}}return m;}  // peça sobreposta: vale a menor (a lente da milha dentro do farol)
window.MOTOR={abre,render,acha};
})();
