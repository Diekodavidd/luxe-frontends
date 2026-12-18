import { DCLogic } from '../dc/runtime.jsx';
import { adminApi } from '../lib/api.js';
import { loadStats, navBadges } from '../lib/adminData.js';
/* Interaction logic for the AdminOrders page (state + derived values). */
const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const SIGN=()=>{try{localStorage.removeItem('lg_admin')}catch(e){}};

export default class Component extends DCLogic {
constructor(p){super(p);this.state={f:'all',q:'',sel:'LG-1042',track:'',slip:false,st:{'LG-1042':'new','LG-1041':'eng','LG-1040':'packed','LG-1039':'shipped','LG-1038':'done','LG-1037':'done','LG-1043':'new','LG-1036':'eng'}};loadStats().then(st=>this.setState({stats:st}));adminApi('/orders').then(r=>this.setState({orders:r,sel:r[0]?r[0].id:''})).catch(()=>{});}
signOut(){SIGN()}
renderVals(){
const s=this.state;
const SAMPLE=[
{id:'LG-1043',name:'Imani Walker',tag:'GUEST',email:'imani.w@example.com',date:'2026-12-02',total:62,addr:'Katy, TX 77494',method:'SHIP TO',lines:[['Keychain','Mama',1,'none','script'],['Dog tag','Isaiah 41:10',1,'cross','classic']]},
{id:'LG-1042',name:'Olivia Miller',tag:'ACCOUNT',email:'olivia@example.com',date:'2026-12-01',total:148,addr:'2210 Rosewood Ln, Houston, TX 77004',method:'SHIP TO',lines:[['Disc necklace','Lucas & Olivia 06.14.2026',1,'heart','script'],['Bar bracelet','Grace',2,'star','modern']]},
{id:'LG-1041',name:'Daniel Reyes',tag:'GUEST',email:'d.reyes@example.com',date:'2026-11-30',total:54,addr:'Sugar Land, TX 77479',method:'SHIP TO',lines:[['Dog tag','Semper Fi 1998',1,'cross','classic']]},
{id:'LG-1040',name:'Priya Nair',tag:'ACCOUNT',email:'priya.n@example.com',date:'2026-11-28',total:42,addr:'Delivery to event · Dec 12, The Woodlands',method:'EVENT DELIVERY',lines:[['Compact mirror','Priya',1,'star','script']]},
{id:'LG-1039',name:'Jordan Ellis',tag:'GUEST',email:'jordan.e@example.com',date:'2026-11-25',total:28,addr:'Pearland, TX 77584',method:'SHIP TO',lines:[['Keychain','J + M 09.12',1,'heart','modern']]},
{id:'LG-1038',name:'Chloe Martin',tag:'ACCOUNT',email:'chloe.m@example.com',date:'2026-11-20',total:64,addr:'Houston, TX 77019',method:'SHIP TO',lines:[['Leather bracelet','Psalm 23:1',1,'cross','classic']]},
{id:'LG-1037',name:'Marcus Bell',tag:'GUEST',email:'m.bell@example.com',date:'2026-11-18',total:46,addr:'Spring, TX 77379',method:'SHIP TO',lines:[['Necklace','Mom',1,'heart','script']]},
{id:'LG-1036',name:'Tasha Brooks',tag:'ACCOUNT',email:'tasha.b@example.com',date:'2026-11-16',total:88,addr:'Missouri City, TX 77459',method:'SHIP TO',lines:[['Bar bracelet','Tasha',1,'star','script'],['Keychain','Brooks',1,'none','classic']]}];
const O=s.orders||SAMPLE;const BLANK={id:'-',name:'',tag:'ACCOUNT',email:'',date:'2026-01-01',total:0,addr:'',method:'',lines:[]};const stOf=o=>s.orders?o.status:(s.st[o.id]||o.status||'new');
const ST=[['new','New'],['eng','Engraving'],['packed','Packed'],['shipped','Shipped'],['done','Delivered']];
const lab=k=>ST.find(x=>x[0]===k)[1];
const cnt=k=>O.filter(o=>stOf(o)===k).length;
const FAM={script:'"Dancing Script",cursive',classic:'"Playfair Display",serif',modern:'Jost,sans-serif'};
const ICN={heart:'♥ Heart',cross:'✝ Cross',star:'★ Star',none:'No icon'};
const q=s.q.trim().toLowerCase();
const list=O.filter(o=>(s.f==='all'||stOf(o)===s.f)&&(!q||(o.id+o.name+o.email).toLowerCase().includes(q)));
const sel=O.find(o=>o.id===s.sel)||O[0]||BLANK;const cur=stOf(sel);const ci=ST.findIndex(x=>x[0]===cur);
const NL={new:'Start engraving',eng:'Mark as packed',packed:'Mark as shipped',shipped:'Mark as delivered',done:'Delivered'};
const adv=()=>{if(ci>=ST.length-1||!O.length)return;const nx=ST[ci+1][0];if(s.orders){adminApi('/orders/'+sel.id,{method:'PATCH',body:{status:nx,tracking:s.track}}).then(u=>this.setState({orders:s.orders.map(o=>o.id===u.id?u:o),track:''})).catch(()=>{});return;}this.setState({st:{...s.st,[sel.id]:nx},track:''});};
return{signOut:()=>SIGN(),nb:navBadges(s.stats),sample:!s.orders,
stats:[['New orders','new'],['In engraving','eng'],['Packed','packed'],['Shipped','shipped']].map(([l,k],i)=>({label:l,n:cnt(k),dl:(i*.08)+'s'})),
chips:[['all','All',O.length],...ST.map(([k,l])=>[k,l,cnt(k)])].map(([k,l,n])=>({label:l,n,bg:s.f===k?'#915F6D':'transparent',fg:s.f===k?'#faf6ef':'#3d2937',pick:()=>this.setState({f:k})})),
q:s.q,setQ:e=>this.setState({q:e.target.value}),
rows:list.map(o=>({id:o.id,name:o.name,tag:o.tag,items:o.lines.map(l=>l[0]+(l[2]>1?' ×'+l[2]:'')).join(', '),total:money(o.total),st:'s-'+stOf(o),label:lab(stOf(o)),cls:o.id===sel.id?'row sel':'row',pick:()=>this.setState({sel:o.id,track:''})})),none:list.length===0,
d:{id:sel.id,date:fmt(sel.date),tag:sel.tag==='GUEST'?'Guest checkout':'Account',st:'s-'+cur,label:lab(cur),name:sel.name,email:sel.email,addr:sel.addr,method:sel.method,total:money(sel.total)},
steps:ST.map(([k,l],i)=>({label:l,bar:i<=ci?'linear-gradient(90deg,#d4ad57,#8f6a22)':'#e8d8dd',fg:i<=ci?'#3d2937':'#8b7683'})),
lines:sel.lines.map(([n,t,qy,ic,fo])=>({name:n,qty:qy,text:t,meta:ICN[ic]+' · '+fo,fam:FAM[fo],fs:t.length>16?'26px':'36px'})),
showTrack:cur==='packed',track:s.track,setTrack:e=>this.setState({track:e.target.value}),shipped:cur==='shipped'||cur==='done',
nextLabel:NL[cur],advance:adv,advOp:cur==='done'?'.4':'1',slip:()=>this.setState({slip:!s.slip}),slipLabel:s.slip?'Slip sent to printer':'Print packing slip'};
}}
