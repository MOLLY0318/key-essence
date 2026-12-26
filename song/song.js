// 報名後台網址。空白＝示範模式：不會送出、不會存資料。正式上線前一定要填。
const SONG_API='https://script.google.com/macros/s/AKfycbwqHnbMwru9HbWOdFX6s8-Tz1eCz3bYCSej4myoX4lJ_RE0-0B24D9zipSv2juLOQPVKA/exec';
const songLine=t=>'https://line.me/R/oaMessage/%40864ihpsq/?'+encodeURIComponent(t);
// 這段文字＝LINE 後台「自動回應」的關鍵字，要一字不差；改這裡就要一起改後台
const SONG_KEYWORD='我要報名2027流年命盤歌';
const songDay=n=>{const d=new Date(Date.now()+8*36e5+n*864e5);return d.toISOString().slice(0,10)};
const songMD=s=>{const p=s.split('-');return `${+p[1]} 月 ${+p[2]} 日`};
async function songCall(data){
  const api=window.SONG_TEST_API||SONG_API;
  if(!api){await new Promise(r=>setTimeout(r,400));
    if(data.action==='slots')return{ok:true,slots:[0,1,2,5,6,7,8,9].map((n,i)=>({d:songDay(n),cap:2,left:[0,0,1,2,2,2,2,2][i]}))};
    if(data.action==='status')return{ok:true,no:5,call:'小星',state:'排隊中',ahead:3,done:''};
    return{ok:true,no:5}}
  const c=new AbortController(),t=setTimeout(()=>c.abort(),40000);
  try{const r=await fetch(api,{method:'POST',body:JSON.stringify(data),signal:c.signal});return await r.json()}finally{clearTimeout(t)}
}
const songDemo=()=>!(window.SONG_TEST_API||SONG_API);
// 產生 QR Code（固定版本 10、容錯 L，最多 271 個位元組）
function songQRMatrix(text){
  const b=new TextEncoder().encode(text);if(b.length>271)throw Error('too long');
  const bits=[],put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>i&1)};put(4,4);put(b.length,16);b.forEach(x=>put(x,8));put(0,Math.min(4,274*8-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0xEC;data.length<274;p^=0xEC^0x11)data.push(p);
  const E=[],L=[];for(let i=0,x=1;i<255;i++){E[i]=x;L[x]=i;x<<=1;if(x&256)x^=285}const mul=(a,c)=>a&&c?E[(L[a]+L[c])%255]:0;
  let g=[1];for(let i=0;i<18;i++){const n=Array(g.length+1).fill(0);g.forEach((c,k)=>{n[k]^=c;n[k+1]^=mul(c,E[i])});g=n}
  const blocks=[],ecs=[];let o=0;[68,68,69,69].forEach(n=>{const d=data.slice(o,o+=n),m=[...d,...Array(18).fill(0)];for(let i=0;i<n;i++){const f=m[i];if(f)g.forEach((c,k)=>m[i+k]^=mul(c,f))}blocks.push(d);ecs.push(m.slice(n))});
  const all=[];for(let i=0;i<69;i++)blocks.forEach(d=>{if(i<d.length)all.push(d[i])});for(let i=0;i<18;i++)ecs.forEach(d=>all.push(d[i]));
  const N=57,M=Array.from({length:N},()=>Array(N).fill(null)),set=(y,x,v)=>{if(y>=0&&x>=0&&y<N&&x<N)M[y][x]=v?1:0};
  [[0,0],[0,N-7],[N-7,0]].forEach(([y,x])=>{for(let i=-1;i<8;i++)for(let k=-1;k<8;k++){const e=Math.max(Math.abs(i-3),Math.abs(k-3));set(y+i,x+k,e!==2&&e<4)}});
  [6,28,50].forEach(y=>[6,28,50].forEach(x=>{if(M[y][x]!==null)return;for(let i=-2;i<3;i++)for(let k=-2;k<3;k++)set(y+i,x+k,Math.max(Math.abs(i),Math.abs(k))!==1)}));
  for(let i=8;i<N-8;i++){M[6][i]=M[i][6]=i%2?0:1}
  const bch=(v,p,n)=>{let d=v<<n;const len=x=>32-Math.clz32(x);while(len(d)>=len(p))d^=p<<(len(d)-len(p));return v<<n|d};
  const ver=bch(10,0x1f25,12);for(let i=0;i<18;i++){const v=ver>>i&1,a=Math.floor(i/3),c=i%3+N-11;M[a][c]=v;M[c][a]=v}
  const fm=bch(1<<3,0x537,10)^0x5412;for(let i=0;i<15;i++){const v=fm>>i&1;M[i<6?i:i<8?i+1:N-15+i][8]=v;M[8][i<8?N-1-i:i<9?7:14-i]=v}M[N-8][8]=1;
  let k=0,up=true;for(let x=N-1;x>0;x-=2){if(x===6)x--;for(let t=0;t<N;t++){const y=up?N-1-t:t;for(const c of[x,x-1])if(M[y][c]===null){const v=k<all.length*8?all[k>>3]>>(7-(k&7))&1:0;k++;M[y][c]=(v^((y+c)%2===0?1:0))}}up=!up}
  return M;
}
function songQR(text){
  const M=songQRMatrix(text),s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');
  s.setAttribute('viewBox','-4 -4 65 65');s.setAttribute('role','img');s.setAttribute('aria-label','官方 LINE QR Code，報名文字已寫好');s.setAttribute('shape-rendering','crispEdges');
  p.setAttribute('d',M.map((r,y)=>r.map((v,x)=>v?`M${x} ${y}h1v1h-1z`:'').join('')).join(''));p.setAttribute('fill','#111b20');s.append(p);return s;
}
