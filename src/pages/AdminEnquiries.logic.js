import { DCLogic } from '../dc/runtime.jsx';
import { adminApi } from '../lib/api.js';
import { loadStats, navBadges } from '../lib/adminData.js';
/* Interaction logic for the AdminEnquiries page (state + derived values). */
const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const SIGN=()=>{try{localStorage.removeItem('lg_admin')}catch(e){}};

export default class Component extends DCLogic {
constructor(p){super(p);this.state={tab:'inbox',sel:'M1',read:['M4'],done:['M5'],reply:'',sent:false};loadStats().then(st=>this.setState({stats:st}));adminApi('/enquiries').then(r=>this.setState({enq:r,sel:r[0]?r[0].id:''})).catch(()=>{});}
signOut(){SIGN()}
renderVals(){
const s=this.state;
const SAMPLE=[
{id:'M1',name:'Kemi A.',email:'kemi.a@example.com',topic:'event',subject:'30th birthday, 40 guests',date:'Dec 2',body:'Hi! I am turning 30 on Jan 9 and would love live engraving for my guests. Can you do bracelets with a short phrase? I am in Houston Heights. What does it cost for 40 pieces?'},
{id:'M2',name:'Imani Walker',email:'imani.w@example.com',topic:'order',subject:'Can I change the engraving on LG-1043?',date:'Dec 2',body:'I just ordered and noticed I spelled Mama with one m on the keychain. Is it possible to fix before you engrave?'},
{id:'M3',name:'Brooke H.',email:'brooke.h@example.com',topic:'event',subject:'Bridal shower pieces',date:'Dec 1',body:'Can guests choose between necklaces and compact mirrors? And is the three hour minimum firm for a small shower of about 25?'},
{id:'M4',name:'Daniel Reyes',email:'d.reyes@example.com',topic:'order',subject:'Tracking for LG-1041',date:'Nov 30',body:'Hi, just checking when my dog tag will ship. Thanks!'},
{id:'M5',name:'Press team',email:'hello@houstonbride.example.com',topic:'other',subject:'Feature in our spring issue',date:'Nov 27',body:'We would love to feature Luxe Gatherings in our spring wedding issue. Who is the best person to talk to?'}];
const M=s.enq||SAMPLE;const BLANK={id:'-',name:'',email:'',topic:'other',subject:'',date:'',body:''};const upd=(id,patch)=>this.setState({enq:s.enq.map(m=>m.id===id?{...m,...patch}:m)});
const TOPIC={event:['Event inquiry','s-new'],order:['Order help','s-eng'],other:['Other','s-done']};
const TP={event:'Hi, thank you for thinking of Luxe Gatherings. We would love to be part of your event. Our private bookings have a three hour minimum and a minimum of 20 pieces. Pricing is per piece, so your quote depends on how many pieces you would like engraved. I will send a quote shortly.',order:'Hi, thanks for getting in touch. I have found your order and will take care of it today. You will get an email as soon as there is an update.',thanks:'Thank you so much for your message. We will get back to you within one business day.'};
const sel=M.find(m=>m.id===s.sel)||M[0]||BLANK;
const isDone=id=>s.enq?!!(M.find(m=>m.id===id)||{}).done:s.done.includes(id),isRead=id=>s.enq?!!(M.find(m=>m.id===id)||{}).read:s.read.includes(id);
const inbox=M.filter(m=>!isDone(m.id)),dn=M.filter(m=>isDone(m.id));
const list=s.tab==='inbox'?inbox:dn;
const open=id=>{if(s.enq){this.setState({sel:id,reply:'',sent:false});if(!isRead(id)){upd(id,{read:true});adminApi('/enquiries/'+id,{method:'PATCH',body:{read:true}}).then(()=>loadStats().then(st=>this.setState({stats:st}))).catch(()=>{});}return;}this.setState({sel:id,read:s.read.includes(id)?s.read:[...s.read,id],reply:'',sent:false});};
const t=TOPIC[sel.topic];
return{signOut:()=>SIGN(),nb:navBadges(s.stats),sample:!s.enq,
tabs:[['inbox','Inbox',inbox.length],['done','Resolved',dn.length]].map(([k,l,n])=>({label:l,n,bg:s.tab===k?'#915F6D':'transparent',fg:s.tab===k?'#faf6ef':'#3d2937',pick:()=>this.setState({tab:k})})),
rows:list.map(m=>({name:m.name,subject:m.subject,date:m.date,dot:isRead(m.id)?'transparent':'#d4ad57',cls:m.id===sel.id?'row sel':'row',pick:()=>open(m.id)})),empty:list.length===0,
d:{tag:t[1],topic:t[0],subject:sel.subject,name:sel.name,email:sel.email,date:sel.date,body:sel.body},isEvent:sel.topic==='event',
tpls:[['Event reply',TP.event],['Order reply',TP.order],['Thanks',TP.thanks]].map(([l,x])=>({label:l,pick:()=>this.setState({reply:x,sent:false})})),
reply:s.reply,setReply:e=>this.setState({reply:e.target.value}),sent:s.sent,
send:()=>{if(!s.reply.trim()||!M.length)return;if(s.enq){adminApi('/enquiries/'+sel.id+'/reply',{method:'POST',body:{body:s.reply}}).then(u=>this.setState({enq:s.enq.map(m=>m.id===u.id?u:m),sent:true})).catch(()=>{});return;}this.setState({sent:true,done:isDone(sel.id)?s.done:[...s.done,sel.id]});},
resolve:()=>{if(!M.length)return;if(s.enq){const nd=!isDone(sel.id);adminApi('/enquiries/'+sel.id,{method:'PATCH',body:{done:nd}}).then(u=>this.setState({enq:s.enq.map(m=>m.id===u.id?u:m)})).catch(()=>{});return;}this.setState({done:isDone(sel.id)?s.done.filter(x=>x!==sel.id):[...s.done,sel.id]});},resolveLabel:isDone(sel.id)?'Reopen':'Mark resolved'};
}}
