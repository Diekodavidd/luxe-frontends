import { DCLogic } from '../dc/runtime.jsx';
import { getCart, getCheckout, money, refreshCatalog, saveCheckout, totals, unitPrice } from '../lib/cart.js';
import { currentUser } from '../lib/api.js';
/* Interaction logic for the CheckoutDetails page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);let g=false;try{g=localStorage.getItem('lg_guest')==='1'&&localStorage.getItem('lg_auth')!=='1';if(!g)localStorage.setItem('lg_auth','1')}catch(e){}this._g=g;refreshCatalog().then(()=>this.setState({}));const co=getCheckout(),d0=co.details||{},u=currentUser()||{};this.state={email:d0.email||(g?'':u.email||''),phone:d0.phone||u.phone||'',name:d0.name||u.name||'',addr:d0.addr||'',city:d0.city||'',region:d0.region||'',zip:d0.zip||'',country:d0.country||'United States',evdate:d0.evdate||'',venue:d0.venue||'',onsite:d0.onsite||'',ship:co.ship!==false,ok:false,err:''};}
renderVals(){return {...this.gv(),...this.rv0()}} gv(){const g=!!this._g;return{guest:g,member:!g,homeHref:g?'Main.dc.html':'Welcome.dc.html',acctHref:g?'Auth.dc.html':'Welcome.dc.html',acctLabel:g?'Sign in':'My account'}} rv0(){
const s=this.state,set=k=>e=>this.setState({[k]:e.target.value,err:''});saveCheckout({ship:s.ship,details:{email:s.email,phone:s.phone,name:s.name,addr:s.addr,city:s.city,region:s.region,zip:s.zip,country:s.country,evdate:s.evdate,venue:s.venue,onsite:s.onsite}});const tt=totals({ship:s.ship,wrap:!!getCheckout().wrap});
const F=a=>a.map(([id,label,ac,col])=>({id:'f-'+id,label,ac,col,val:s[id],set:set(id)}));
const on=b=>b?'#3d2937':'transparent',off=b=>b?'#faf6ef':'#3d2937';
return{
contact:F([['email','EMAIL','email','1 / 3'],['phone','PHONE (FOR DELIVERY UPDATES)','tel','1 / 3']]),
addr:F([['name','FULL NAME','name','1 / 3'],['addr','STREET ADDRESS','street-address','1 / 3'],['city','CITY','address-level2','1 / 2'],['region','STATE / REGION','address-level1','2 / 3'],['zip','ZIP / POSTAL CODE','postal-code','1 / 2'],['country','COUNTRY','country-name','2 / 3']]),
event:F([['evdate','EVENT DATE','off','1 / 2'],['onsite','CONTACT ON THE DAY','off','2 / 3'],['venue','VENUE NAME AND ADDRESS','off','1 / 3']]),
ship:s.ship,pick:!s.ship,shipBg:on(s.ship),shipFg:off(s.ship),pickBg:on(!s.ship),pickFg:off(!s.ship),pickShip:()=>this.setState({ship:true}),pickPick:()=>this.setState({ship:false}),shipLabel:s.ship?'Shipping':'Event delivery',
items:getCart().map(i=>({name:i.name,qty:i.qty,price:money(unitPrice(i.slug)*i.qty)})),subtotal:money(tt.subtotal),shippingTxt:tt.shipping?money(tt.shipping):'Free',taxTxt:money(tt.tax),total:money(tt.total),err:s.err,
goPay:e=>{let m='';if(!getCart().length)m='Your cart is empty.';else if(!/\S+@\S+\.\S+/.test(s.email))m='Enter a valid email address.';else if(s.ship&&(!s.name.trim()||!s.addr.trim()||!s.city.trim()||!s.zip.trim()))m='Please complete your shipping address.';else if(!s.ship&&(!s.evdate.trim()||!s.venue.trim()))m='Add your event date and venue.';else if(s.ship&&!/^(|us|usa|u\.s\.|u\.s\.a\.|united states|united states of america)$/i.test((s.country||'').trim()))m='We currently ship within the United States only. For international or special requests, please contact us.';else if(!s.ok)m='Please confirm you have checked the spelling and dates.';if(m){if(e&&e.preventDefault)e.preventDefault();this.setState({err:m});}},
ok:s.ok,isShip:!!s.ship,shippingFlat:money(10),okBg:on(s.ok),okFg:off(s.ok),okLabel:s.ok?'Spelling confirmed':'I have checked the spelling and dates',toggleOk:()=>this.setState({ok:!s.ok})};
}
}
