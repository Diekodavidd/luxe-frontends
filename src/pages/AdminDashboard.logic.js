import { DCLogic } from '../dc/runtime.jsx';
import { adminApi } from '../lib/api.js';
import { loadStats, navBadges } from '../lib/adminData.js';
/* Interaction logic for the AdminDashboard page (state + derived values). */
const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const SIGN=()=>{try{localStorage.removeItem('lg_admin')}catch(e){}};

export default class Component extends DCLogic {
constructor(p){super(p);this.state={stats:null,failed:false};loadStats().then(st=>this.setState({stats:st,failed:!st}));}
signOut(){SIGN()}
renderVals(){
const st=this.state.stats;const V=(st&&st.spark)||Array(14).fill(0);const mx=Math.max(8,...V),w=600/(V.length-1);
const pts=V.map((v,i)=>[i*w,150-(v/mx)*130]);
let d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
const KL={new:'New',quote:'Quote sent',conf:'Confirmed',done:'Completed'};const ev=st?st.upcoming.map(b=>[b.date,b.title,b.kind==='engraving'?'Live engraving':'Champagne cart',b.place,b.status,KL[b.status],b.kind==='engraving'?'AdminEngraving.dc.html':'AdminChampagne.dc.html']):[];
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
return{signOut:()=>SIGN(),nb:navBadges(st),sample:!st,badge:this.state.failed?'OFFLINE':'LOADING',greet:(h=>h<12?'Good morning':h<18?'Good afternoon':'Good evening')(new Date().getHours()),
stats:(st?[['Orders to handle',String(st.ordersToHandle),st.newOrders+' new, '+st.inEngraving+' in engraving','AdminOrders.dc.html'],['Awaiting a quote',String(st.awaitingQuote),st.awaitingEngraving+' engraving, '+st.awaitingChampagne+' champagne cart','AdminEngraving.dc.html'],['Confirmed events',String(st.confirmedEvents),st.nextEvent?'Next: '+st.nextEvent.date+', '+st.nextEvent.title:'None scheduled','AdminEngraving.dc.html'],['Revenue this month',money(st.revenueMonth),'Shop orders and deposits','AdminOrders.dc.html']]:[['Orders to handle','-','Loading...','AdminOrders.dc.html'],['Awaiting a quote','-','Loading...','AdminEngraving.dc.html'],['Confirmed events','-','Loading...','AdminEngraving.dc.html'],['Revenue this month','-','Loading...','AdminOrders.dc.html']]).map(([l,n,sub,h],i)=>({label:l,n,sub,href:h,dl:(i*.08)+'s'})),
spark:d,sparkArea:d+' L600 160 L0 160 Z',sparkTotal:V.reduce((a,b)=>a+b,0),
recent:(st?st.recent.map(o=>[o.id,o.name,o.tag,o.total,o.status,({new:'New',eng:'Engraving',packed:'Packed',shipped:'Shipped',done:'Delivered'})[o.status]]):[]).map(([id,n,t,tot,stt,l])=>({id,name:n,tag:t,total:money(tot),st:'s-'+stt,label:l})),
todo:(st?[[String(st.newOrders),'s-new','orders are new and need engraving','AdminOrders.dc.html'],[String(st.awaitingEngraving),'s-new','event requests need a quote','AdminEngraving.dc.html'],[String(st.awaitingChampagne),'s-quote','champagne cart requests to answer','AdminChampagne.dc.html'],[String(st.unreadEnquiries),'s-eng','unread messages in the inbox','AdminEnquiries.dc.html']]:[]).map(([n,stt,text,href])=>({n,st:stt,text,href})),
events:ev.map(([dt,title,kind,place,st,label,href])=>({mon:MON[+dt.slice(5,7)-1],day:dt.slice(8),title,kind,place,st:'s-'+st,label,href}))};
}}
