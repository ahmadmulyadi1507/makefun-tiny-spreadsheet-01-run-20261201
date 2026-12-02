import{mkdirSync as m,readdirSync as r,readFileSync as R,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const err=c=>({e:c}),e=v=>v?.e;
const VE=err('#VALUE!'),DE=err('#DIV/0!'),NE=err('#NUM!'),NA=err('#N/A'),RE=err('#REF!'),ME=err('#NAME?');
const f=Math.floor;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){const T=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))T.push(m);
const o=v=>T[i]&&T[i][5]===v;
const b=(nx,ops)=>()=>{let x=nx();while(T[i]&&ops.includes(T[i][5]))x=['b',T[i++][5],x,nx()];return x};
const p=()=>{const t=T[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const[x,y=x]=t[3].replaceAll('$','').split(':').map(a);return['g',[Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])],x===y]}if(t[4]){const w=t[4].toUpperCase(),z=[];if(!o('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w];for(i++;!o(')');o(',')&&i++)z.push(C());i++;return['f',w,z]}const q=C();i++;return q};
const u=()=>o('-')||o('+')?['u',T[i++][5],u()]:p();
const c=()=>{let x=u();for(;o('%');i++)x=['%',0,x];return x};
const C=b(b(b(b(b(c,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return C()}
const D=(y,m)=>{y-=m<=2?1:0;const e=f(y/400),yo=y-e*400;return e*146097+yo*365+f(yo/4)-f(yo/100)+f((153*(m+(m>2?-3:9))+2)/5)-719468};
function W(text){const M=new Map(),o=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=a(ref),x={c,r};if(s[0]==='='){x.ast=P(s.slice(1));o.push(ref)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x)}
const v=(n,r)=>{const k=n[0];if(k==='g')r.push(n[1]);else if(k==='b'){v(n[2],r);v(n[3],r)}else if(k==='u'||k==='%')v(n[2],r);else if(k==='f')for(const y of n[2])v(y,r)};
const H=[...M.values()].filter(x=>x.ast),d=new Map();
for(const x of H){const q=[],out=new Set();v(x.ast,q);for(const t of q)for(const g of H)if(g.c>=t[0]&&g.c<=t[2]&&g.r>=t[1]&&g.r<=t[3])out.add(g);d.set(x,out)}
const i=new Set();
for(const x of H){const sn=new Set(),st=[...d.get(x)];while(st.length){const y=st.pop();if(y===x){i.add(x);break}if(sn.has(y))continue;sn.add(y);for(const z of d.get(y))st.push(z)}}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(i.has(x))return err('#CIRC!');if(x.v===undefined){x.v=ev(x.ast);if(x.v===null)x.v=0}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const X=y=>{if(typeof y==='number')return y;if(y===null)return 0;if(e(y))return y;if(typeof y==='boolean')return y?1:0;const m=NT.exec(y);return m?(m[2]?+m[1]/100:+m[1]):VE};
const Y=y=>typeof y==='string'?y:y===null?'':e(y)?y:typeof y==='boolean'?(y?'TRUE':'FALSE'):''+(+y.toPrecision(15));
const Z=y=>{if(typeof y==='boolean')return y;if(e(y))return y;if(y===null)return false;if(typeof y==='number')return y!==0;const u=y.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VE};
const F=y=>isFinite(y)?y:NE;
const k=y=>typeof y==='number'?0:typeof y==='string'?1:2;
const ord=(x,y)=>{if(x===null||y===null){if(x===null&&y===null)return 0;if(x===null)x=[0,'',false][k(y)];else y=[0,'',false][k(x)]}if(k(x)!==k(y))return k(x)<k(y)?-1:1;if(k(x)===1){const s=x.toLowerCase(),t=y.toLowerCase();return s<t?-1:s>t?1:0}const s=+x,t=+y;return s<t?-1:s>t?1:0};
const R=n=>n[0]==='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const N=y=>{const o=[];for(const n of y){const q=R(n);if(q){for(const v of A(q)){if(e(v))return v;if(typeof v==='number')o.push(v)}}else{const v=X(ev(n));if(e(v))return v;o.push(v)}}return o};
const L=(y,l,t)=>{let h=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||e(x)||k(x)!==k(y))continue;const o=ord(x,y);if(t===0){if(o===0)return j}else if(t===1?o<=0:o>=0)h=j;else break}return h};
const w=y=>e(y)?y:Math.trunc(y);
const wn=(y,j)=>w(X(ev(y[j])));
const C=(y,l,h)=>y.length<l||y.length>h;
const S=(y,l)=>{if(C(y,1,2))return VE;const t=Y(ev(y[0]));if(e(t))return t;const n=y.length===2?wn(y,1):1;if(e(n))return n;if(n<0)return VE;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const Q=(y,j)=>{if(C(y,1,1))return VE;let n=wn(y,0);if(e(n))return n;n=f(n);if(n<61||n>2958465)return NE;const s=new Date((n-25569)*864e5).toISOString().slice(0,10).split('-');return[+s[0],+s[1],+s[2]][j]};
const ag=(y,h)=>{const x=N(y);return e(x)?x:h(x)};
const U={
SUM:y=>ag(y,x=>F(x.reduce((s,t)=>s+t,0))),
AVERAGE:y=>ag(y,x=>x.length?F(x.reduce((s,t)=>s+t,0)/x.length):DE),
MIN:y=>ag(y,x=>x.length?Math.min(...x):0),
MAX:y=>ag(y,x=>x.length?Math.max(...x):0),
COUNT:y=>{let n=0;for(const x of y){const q=R(x);if(q){for(const v of A(q))if(typeof v==='number')n++;continue}const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!e(X(v))))n++}return n},
IF:y=>{if(C(y,2,3))return VE;const c=Z(ev(y[0]));if(e(c))return c;return c?ev(y[1]):y.length===3?ev(y[2]):false},
VLOOKUP:y=>{if(C(y,3,4))return VE;const v=ev(y[0]);if(e(v))return v;if(v===null)return NA;const q=R(y[1]);if(!q)return VE;const col=wn(y,2);if(e(col))return col;const ap=y.length===4?Z(ev(y[3])):true;if(e(ap))return ap;if(col<1)return VE;if(col>q[2]-q[0]+1)return RE;const z=L(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);return z<0?NA:g(q[0]+col-1,q[1]+z)},
INDEX:y=>{if(C(y,2,3))return VE;const q=R(y[0]);if(!q)return VE;let row=wn(y,1);if(e(row))return row;let col=1;if(y.length===3){col=wn(y,2);if(e(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return VE;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return RE;return g(q[0]+col-1,q[1]+row-1)},
MATCH:y=>{if(C(y,2,3))return VE;const v=ev(y[0]);if(e(v))return v;if(v===null)return NA;const q=R(y[1]);if(!q)return VE;let t=1;if(y.length===3){t=wn(y,2);if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const z=L(v,A(q),t);return z<0?NA:z+1},
CONCAT:y=>{let s='';for(const x of y){const q=R(x);for(const v of q?A(q):[ev(x)]){const t=Y(v);if(e(t))return t;s+=t}}return s},
LEFT:y=>S(y,1),
RIGHT:y=>S(y,0),
LEN:y=>{if(C(y,1,1))return VE;const t=Y(ev(y[0]));return e(t)?t:t.length},
DATE:y=>{if(C(y,3,3))return VE;const p=[wn(y,0),wn(y,1),wn(y,2)];for(const v of p)if(e(v))return v;if(p[0]<1900||p[0]>9999)return NE;const mo=p[0]*12+p[1]-1,yy=f(mo/12),s=D(yy,mo-yy*12+1)+p[2]+25568;return s<61||s>2958465?NE:s},
YEAR:y=>Q(y,0),
MONTH:y=>Q(y,1),
DAY:y=>Q(y,2)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?g(...n[1]):VE;if(k==='n')return ME;if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=X(v);return e(x)?x:-x}if(k==='%'){const x=X(ev(n[2]));return e(x)?x:x/100}if(k==='f'){const h=U[n[1]];return h?h(n[2]):ME}return b(n[1],ev(n[2]),ev(n[3]))}
function b(op,x,y){if(op==='&'){const s=Y(x),t=Y(y);return e(s)?s:e(t)?t:s+t}if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(e(x))return x;if(e(y))return y;const o=ord(x,y);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const s=X(x);if(e(s))return s;const t=X(y);if(e(t))return t;if(op==='+')return F(s+t);if(op==='-')return F(s-t);if(op==='*')return F(s*t);if(op==='/')return t===0?DE:F(s/t);if(s===0&&t===0)return NE;if(s===0&&t<0)return DE;const p=Math.pow(s,t);return p!==p?NE:F(p)}
const fmt=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
let s='';for(const ref of o){const[c,r]=a(ref);s+=`${ref}\t${fmt(g(c,r))}\n`}return s}
for(const id of r(I).sort()){m(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',W(R(I+'/'+id+'/workbook.txt','utf8')))}
