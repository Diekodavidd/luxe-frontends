import { DCLogic } from '../dc/runtime.jsx';
import { adminApi } from '../lib/api.js';
import { loadStats, navBadges } from '../lib/adminData.js';
/* Interaction logic for the AdminChampagneCart page (state + derived values). */
const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const SIGN=()=>{try{localStorage.removeItem('lg_admin')}catch(e){}};

export default class Component extends DCLogic {
constructor(p){super(p);this.state={m:0,sel:'C-113',date:'2026-12-31',blocked:['2026-12-24','2026-12-25'],qs:{},st:{'C-114':'new','C-113':'quote','C-112':'conf','C-111':'done'}};loadStats().then(st=>this.setState({stats:st}));adminApi('/bookings?kind=champagne').then(r=>this.setState({bookings:r,sel:r[0]?r[0].id:'',date:r[0]?r[0].date:this.state.date})).catch(()=>{});adminApi('/blocked-dates').then(r=>this.setState({blocked:r,liveBlocks:true})).catch(()=>{});}
signOut(){SIGN()}
renderVals(){
const s=this.state;
const SAMPLE=[
{id:'C-114',title:'Simone D.',type:'Wedding',date:'2027-01-16',guests:90,place:'Houston',pieces:4,email:'simone.d@example.com',msg:'Cart for the cocktail hour. Gold and blush theme if possible.'},
{id:'C-113',title:'Nova Events',type:'New Year\'s Eve',date:'2026-12-31',guests:150,place:'Galleria area',pieces:5,email:'hello@novaevents.example.com',msg:'Two carts if you have them. Corporate NYE party.'},
{id:'C-112',title:'Danielle P.',type:'Holiday party',date:'2026-12-19',guests:60,place:'Memorial, TX',pieces:4,email:'danielle.p@example.com',msg:'Cart plus glassware for 60 guests.'},
{id:'C-111',title:'Grace Hotel',type:'Brunch',date:'2026-11-28',guests:50,place:'Downtown Houston',pieces:3,email:'events@gracehotel.example.com',msg:'Sunday brunch activation.'}];
const B=s.bookings||SAMPLE;const BLANK={id:'-',title:'',type:'',date:'2026-01-01',guests:0,place:'',pieces:0,email:'',msg:'',status:'new',quote:null};const stOf=b=>s.bookings?b.status:(s.st[b.id]||b.status||'new');
const LAB={new:'New',quote:'Quote sent',conf:'Confirmed',done:'Completed'},ORD=['new','quote','conf','done'];
const sel=B.find(b=>b.id===s.sel)||B[0]||BLANK;const cur=stOf(sel);
const q={rate:150,hours:sel.pieces,fee:75,dep:50,...(sel.quote||{}),...(s.qs[sel.id]||{})};
const set=k=>e=>this.setState({qs:{...s.qs,[sel.id]:{...q,[k]:Number(e.target.value)}}});
const total=q.hours*q.rate+q.fee,dep=total*q.dep/100;
const base=new Date(2026,11+s.m,1);const y=base.getFullYear(),mo=base.getMonth();
const days=new Date(y,mo+1,0).getDate(),lead=base.getDay();
const iso=d=>y+'-'+String(mo+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
const byDate={};B.forEach(b=>{byDate[b.date]=b});
const cells=[];for(let i=0;i<lead;i++)cells.push({n:'',label:'',cls:'cd off',pick:()=>{}});
for(let d=1;d<=days;d++){const k=iso(d),bk=byDate[k],bl=s.blocked.includes(k);
cells.push({n:d,label:bk?bk.title:bl?'Blocked':'',cls:'cd'+(bk?' s-'+stOf(bk):'')+(bl&&!bk?' blk':'')+(k===s.date?' sel':'')+(k==='2026-12-02'?' today':''),pick:()=>this.setState(bk?{date:k,sel:bk.id}:{date:k})});}
const bk=byDate[s.date],isBl=s.blocked.includes(s.date);
const NL={new:'Send quote',quote:'Mark deposit paid',conf:'Mark completed',done:'Completed'};
const HINT={new:'Sends the quote by email with a secure payment link for the deposit.',quote:'Marks the deposit received and holds the date.',conf:'Event done? Move it to completed.',done:'Archived.'};
const patch=nx=>{if(!B.length)return;if(s.bookings){adminApi('/bookings/'+sel.id,{method:'PATCH',body:{status:nx,quote:q}}).then(u=>this.setState({bookings:s.bookings.map(b=>b.id===u.id?u:b)})).catch(()=>{});return;}this.setState({st:{...s.st,[sel.id]:nx}});};
const adv=()=>{const i=ORD.indexOf(cur);if(i<ORD.length-1)patch(ORD[i+1]);};
return{signOut:()=>SIGN(),nb:navBadges(s.stats),sample:!s.bookings,month:base.toLocaleDateString('en-US',{month:'long',year:'numeric'}),prev:()=>this.setState({m:s.m-1}),next:()=>this.setState({m:s.m+1}),cells,
rows:B.map(b=>({id:b.id,title:b.title,type:b.type,place:b.place,date:fmt(b.date).replace(', 2026','').replace(', 2027',''),st:'s-'+stOf(b),label:LAB[stOf(b)],cls:b.id===sel.id?'row sel':'row',pick:()=>this.setState({sel:b.id,date:b.date,m:(new Date(b.date+'T12:00:00').getFullYear()-2026)*12+new Date(b.date+'T12:00:00').getMonth()-11})})),
dateLabel:fmt(s.date),avail:bk?'Booked: '+bk.title:isBl?'Blocked. Not offered to customers.':'Available',canBlock:!bk,blockLabel:isBl?'Unblock':'Block date',toggleBlock:()=>{const nb=isBl?s.blocked.filter(x=>x!==s.date):[...s.blocked,s.date];if(s.liveBlocks){(isBl?adminApi('/blocked-dates/'+s.date,{method:'DELETE'}):adminApi('/blocked-dates',{method:'POST',body:{date:s.date}})).then(()=>this.setState({blocked:nb})).catch(()=>{});}else this.setState({blocked:nb});},
d:{id:sel.id,title:sel.title,when:fmt(sel.date),guests:sel.guests,place:sel.place,st:'s-'+cur,label:LAB[cur],msg:sel.msg,who:sel.type,email:sel.email},
fields:[['hours','RENTAL HOURS'],['rate','HOURLY RATE ($)'],['fee','DELIVERY FEE ($)'],['dep','DEPOSIT (%)']].map(([k,l])=>({id:'c-'+k,label:l,val:q[k],set:set(k)})),
warn:false,warnText:'',calc:q.hours+' hrs × '+money(q.rate)+' + '+money(q.fee)+' delivery',total:money(total),deposit:money(dep)+' ('+q.dep+'%)',
nextLabel:NL[cur],advance:adv,advOp:cur==='done'?'.4':'1',canDecline:cur==='new'||cur==='quote',decline:()=>patch('new'),declineLabel:cur==='quote'?'Back to new':'Decline',hint:HINT[cur]};
}}
