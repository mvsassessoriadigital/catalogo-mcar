/* QR Code (modo byte, correção L), gerado no próprio tablet. */
window.QR=(()=>{
const EC=[0,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],NB=[0,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25];
const bruto=v=>{let r=(16*v+128)*v+64;if(v>=2){const n=(v/7|0)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36;}return r;};
const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((y>>>i)&1)*x;}return z;};
function gera(txt){
 const by=[...new TextEncoder().encode(txt)];let v=1,cap;for(;;v++){if(v>40)throw Error('texto longo');cap=(bruto(v)>>3)-EC[v]*NB[v];if(4+(v<10?8:16)+by.length*8<=cap*8)break;}
 const bits=[],add=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push((x>>>i)&1);};add(4,4);add(by.length,v<10?8:16);by.forEach(b=>add(b,8));add(0,Math.min(4,cap*8-bits.length));add(0,(8-bits.length%8)%8);for(let p=0xec;bits.length<cap*8;p^=0xec^0x11)add(p,8);
 const dt=[];for(let i=0;i<bits.length;i+=8)dt.push(parseInt(bits.slice(i,i+8).join(''),2));
 const nb=NB[v],ec=EC[v],raw=bruto(v)>>3,curtos=nb-raw%nb,tam=raw/nb|0,div=Array(ec-1).fill(0).concat(1);let r=1;for(let i=0;i<ec;i++){for(let j=0;j<ec;j++){div[j]=mul(div[j],r);if(j+1<ec)div[j]^=div[j+1];}r=mul(r,2);}
 const bl=[];for(let i=0,k=0;i<nb;i++){const d=dt.slice(k,k+tam-ec+(i<curtos?0:1));k+=d.length;const e=Array(ec).fill(0);d.forEach(b=>{const f=b^e.shift();e.push(0);div.forEach((c,q)=>e[q]^=mul(c,f));});if(i<curtos)d.push(0);bl.push(d.concat(e));}
 const cw=[];for(let i=0;i<bl[0].length;i++)bl.forEach((b,j)=>{if(i!==tam-ec||j>=curtos)cw.push(b[i]);});
 const n=v*4+17,M=Array.from({length:n},()=>Array(n).fill(false)),F=Array.from({length:n},()=>Array(n).fill(false)),set=(x,y,d)=>{M[y][x]=!!d;F[y][x]=true;};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
 [[3,3],[n-4,3],[3,n-4]].forEach(([x,y])=>{for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const d=Math.max(Math.abs(a),Math.abs(b)),X=x+a,Y=y+b;if(X>=0&&X<n&&Y>=0&&Y<n)set(X,Y,d!==2&&d!==4);}});
 const pos=[];if(v>1){const q=(v/7|0)+2,st=v===32?26:Math.ceil((v*4+4)/(q*2-2))*2;pos.push(6);for(let i=0,p=n-7;i<q-1;i++,p-=st)pos.splice(1,0,p);}
 pos.forEach((x,i)=>pos.forEach((y,j)=>{if(i===0&&j===0||i===0&&j===pos.length-1||i===pos.length-1&&j===0)return;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)set(x+a,y+b,Math.max(Math.abs(a),Math.abs(b))!==1);}));
 const fmt=m=>{const d=1<<3|m;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=(d<<10|r)^0x5412,g=i=>(b>>>i)&1;for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));for(let i=0;i<8;i++)set(n-1-i,8,g(i));for(let i=8;i<15;i++)set(8,n-15+i,g(i));set(8,n-8,1);};
 fmt(0);if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25);const b=v<<12|r;for(let i=0;i<18;i++){const a=n-11+i%3,c=i/3|0;set(a,c,(b>>>i)&1);set(c,a,(b>>>i)&1);}}
 let i=0;for(let q=n-1;q>=1;q-=2){if(q===6)q=5;for(let k=0;k<n;k++)for(let j=0;j<2;j++){const x=q-j,y=((q+1)&2)===0?n-1-k:k;if(!F[y][x]&&i<cw.length*8){M[y][x]=!!((cw[i>>3]>>>(7-(i&7)))&1);i++;}}}
 const MK=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>((x/3|0)+(y/2|0))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
 const ap=m=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&MK[m](x,y)===0)M[y][x]=!M[y][x];};
 const pen=()=>{let p=0,k=0;for(let a=0;a<n;a++)for(const t of[0,1]){let c=0,u=null;for(let b=0;b<n;b++){const d=t?M[b][a]:M[a][b];if(d===u){c++;if(c===5)p+=3;else if(c>5)p++;}else{u=d;c=1;}}}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(M[y][x])k++;if(x<n-1&&y<n-1&&M[y][x]===M[y][x+1]&&M[y][x]===M[y+1][x]&&M[y][x]===M[y+1][x+1])p+=3;}return p+10*Math.floor(Math.abs(k*20-n*n*10)/(n*n));};
 let bm=0,bp=1e9;for(let m=0;m<8;m++){ap(m);fmt(m);const p=pen();if(p<bp){bp=p;bm=m;}ap(m);}ap(bm);fmt(bm);return M;}
function desenha(cv,txt,px=560){const M=gera(txt),n=M.length+8,s=Math.max(3,Math.floor(px/n));cv.width=cv.height=n*s;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,n*s,n*s);c.fillStyle='#05070b';M.forEach((l,y)=>l.forEach((d,x)=>{if(d)c.fillRect((x+4)*s,(y+4)*s,s,s);}));}
return {desenha};})();
