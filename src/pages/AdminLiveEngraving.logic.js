import { DCLogic } from '../dc/runtime.jsx';
import { adminApi } from '../lib/api.js';
import { loadStats, navBadges } from '../lib/adminData.js';
/* Interaction logic for the AdminLiveEngraving page (state + derived values). */
const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const SIGN=()=>{try{localStorage.removeItem('lg_admin')}catch(e){}};

export default class Component extends DCLogic {
constructor(p){super(p);this.state={sel:'E-220',qs:{},st:{'E-222':'new','E-221':'new','E-223':'new','E-220':'quote','E-219':'conf','E-218':'done'}};loadStats().then(st=>this.setState({stats:st}));adminApi('/bookings?kind=engraving').then(r=>this.setState({bookings:r,sel:r[0]?r[0].id:'',date:r[0]?r[0].date:this.state.date})).catch(()=>{});}
signOut(){SIGN()}
renderVals(){
const s=this.state;
const SAMPLE=[
{id:'E-222',title:'Kemi A.',type:'30th birthday',date:'2027-01-09',guests:40,place:'Houston Heights',pieces:40,email:'kemi.a@example.com',msg:'We want names and a short phrase on bracelets for every guest.'},
{id:'E-221',title:'Naomi & Chris',type:'Wedding',date:'2027-02-13',guests:120,place:'Katy, TX',pieces:100,email:'naomi.c@example.com',msg:'Wedding favours: necklaces and keychains with our date.'},
{id:'E-223',title:'Brooke H.',type:'Bridal shower',date:'2027-01-23',guests:25,place:'Cypress, TX',pieces:25,email:'brooke.h@example.com',msg:'Can guests pick between necklaces and compact mirrors?'},
{id:'E-220',title:'Houston Realty Group',type:'Corporate',date:'2026-12-18',guests:60,place:'The Woodlands',pieces:60,email:'events@hrg.example.com',msg:'Holiday client party. Logo and first name on leather keychains.'},
{id:'E-219',title:'Tiana M.',type:'Bridal shower',date:'2026-12-12',guests:30,place:'Sugar Land, TX',pieces:30,email:'tiana.m@example.com',msg:'Bible verses on bracelets please.'},
{id:'E-218',title:'Lena R.',type:'Baby shower',date:'2026-11-21',guests:35,place:'Pearland, TX',pieces:35,email:'lena.r@example.com',msg:'Baby name and birth date on dog tags and keychains.'}];
const B=s.bookings||SAMPLE;const BLANK={id:'-',title:'',type:'',date:'2026-01-01',guests:0,place:'',pieces:0,email:'',msg:'',status:'new',quote:null};const stOf=b=>s.bookings?b.status:(s.st[b.id]||b.status||'new');
const LAB={new:'New',quote:'Quote sent',conf:'Confirmed',done:'Completed'};
const ORD=['new','quote','conf','done'];
const sel=B.find(b=>b.id===s.sel)||B[0]||BLANK;const cur=stOf(sel);
const q={rate:20,hours:3,fee:50,dep:50,pieces:sel.pieces,...(sel.quote||{}),...(s.qs[sel.id]||{})};
const set=k=>e=>this.setState({qs:{...s.qs,[sel.id]:{...q,[k]:Number(e.target.value)}}});
const total=q.pieces*q.rate+q.fee;const dep=total*q.dep/100;
const col=k=>B.filter(b=>stOf(b)===k).map(b=>({title:b.title,type:b.type,date:fmt(b.date).replace(', 2026','').replace(', 2027',''),pieces:b.pieces,cls:b.id===sel.id?'kc sel':'kc',pick:()=>this.setState({sel:b.id})}));
const NL={new:'Send quote',quote:'Mark deposit paid',conf:'Mark completed',done:'Completed'};
const HINT={new:'Sends the quote by email with a secure payment link for the deposit.',quote:'Marks the deposit received and holds the date on your calendar.',conf:'Event done? Move it to completed.',done:'Archived. A review request can go out from here.'};
const warn=q.pieces<20||q.hours<3;
const patch=nx=>{if(!B.length)return;if(s.bookings){adminApi('/bookings/'+sel.id,{method:'PATCH',body:{status:nx,quote:q}}).then(u=>this.setState({bookings:s.bookings.map(b=>b.id===u.id?u:b)})).catch(()=>{});return;}this.setState({st:{...s.st,[sel.id]:nx}});};
const adv=()=>{const i=ORD.indexOf(cur);if(i<ORD.length-1)patch(ORD[i+1]);};
return{signOut:()=>SIGN(),nb:navBadges(s.stats),sample:!s.bookings,
c0:col('new'),c1:col('quote'),c2:col('conf'),c3:col('done'),cn0:col('new').length,cn1:col('quote').length,cn2:col('conf').length,cn3:col('done').length,
d:{id:sel.id,title:sel.title,when:fmt(sel.date),guests:sel.guests,place:sel.place,st:'s-'+cur,label:LAB[cur],msg:sel.msg,who:sel.type,email:sel.email},
fields:[['pieces','PIECES'],['rate','PRICE PER PIECE ($)'],['hours','EVENT HOURS'],['fee','TRAVEL FEE ($)']].map(([k,l])=>({id:'f-'+k,label:l,val:q[k],set:set(k)})),
warn,warnText:'Below the minimum of 3 hours and 20 pieces for private bookings.',
calc:q.pieces+' pieces × '+money(q.rate)+' + '+money(q.fee)+' travel',total:money(total),deposit:money(dep)+' ('+q.dep+'%)',
nextLabel:NL[cur],advance:adv,advOp:cur==='done'?'.4':'1',canDecline:cur==='new'||cur==='quote',decline:()=>patch('new'),declineLabel:cur==='quote'?'Back to new':'Decline',hint:HINT[cur]};
}}
