import { DCLogic } from '../dc/runtime.jsx';
import { clearCart, getCart, getCheckout, money, refreshCatalog, saveLastOrder, totals } from '../lib/cart.js';
import { api } from '../lib/api.js';
/* Interaction logic for the CheckoutPayment page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);let g=false;try{g=localStorage.getItem('lg_guest')==='1'&&localStorage.getItem('lg_auth')!=='1';if(!g)localStorage.setItem('lg_auth','1')}catch(e){}this._g=g;refreshCatalog().then(()=>this.setState({}));this.state={paying:false,payErr:'',method:'card',num:'',exp:'',cvc:'',name:'',zip:'',same:true,save:false};}
renderVals(){return {...this.gv(),...this.rv0()}} gv(){const g=!!this._g;return{guest:g,member:!g,homeHref:g?'Main.dc.html':'Welcome.dc.html',acctHref:g?'Auth.dc.html':'Welcome.dc.html',acctLabel:g?'Sign in':'My account'}} rv0(){
const s=this.state,d=v=>v.replace(/\D/g,'');const co=getCheckout(),dt=co.details||{},tt=totals({ship:co.ship!==false,wrap:!!co.wrap});
const fmtNum=v=>d(v).slice(0,16).replace(/(.{4})/g,'$1 ').trim();
const fmtExp=v=>{const x=d(v).slice(0,4);return x.length>2?x.slice(0,2)+'/'+x.slice(2):x;};
const dn=d(s.num);const brand=dn[0]==='4'?'Visa card':/^5[1-5]/.test(dn)?'Mastercard':/^3[47]/.test(dn)?'American Express':'';
const on=b=>b?'#3d2937':'transparent',off=b=>b?'#faf6ef':'#3d2937';
const M=[['card','Card'],['wallet','Apple Pay / Google Pay'],['link','Link']];
const mn={wallet:'Apple Pay or Google Pay',link:'Link'};
const F=[{id:'cn',label:'CARD NUMBER',col:'1 / 3',ph:'1234 1234 1234 1234',ac:'cc-number',mode:'numeric',val:s.num,set:e=>this.setState({num:fmtNum(e.target.value)})},{id:'ce',label:'EXPIRY',col:'1 / 2',ph:'MM/YY',ac:'cc-exp',mode:'numeric',val:s.exp,set:e=>this.setState({exp:fmtExp(e.target.value)})},{id:'cc',label:'CVC',col:'2 / 3',ph:'123',ac:'cc-csc',mode:'numeric',val:s.cvc,set:e=>this.setState({cvc:d(e.target.value).slice(0,4)})},{id:'cm',label:'NAME ON CARD',col:'1 / 3',ph:'',ac:'cc-name',mode:'text',val:s.name,set:e=>this.setState({name:e.target.value})},{id:'cz',label:'BILLING ZIP / POSTAL CODE',col:'1 / 3',ph:'',ac:'postal-code',mode:'text',val:s.zip,set:e=>this.setState({zip:e.target.value})}];
return{methods:M.map(([id,label])=>({label,bg:on(s.method===id),fg:off(s.method===id),pick:()=>this.setState({method:id})})),isCard:s.method==='card',notCard:s.method!=='card',methodName:mn[s.method]||'',fields:F,brand:'You will enter your card details securely on our secure payment page next. Card details are never stored on our site.',subtotal:money(tt.subtotal),shippingTxt:tt.shipping?money(tt.shipping):'Free',taxTxt:money(tt.tax),total:money(tt.total),itemsLabel:'Items ('+tt.count+')',addrText:co.ship===false?'Delivery to your event · '+(dt.venue||''):[dt.addr,dt.city,[dt.region,dt.zip].filter(Boolean).join(' ')].filter(Boolean).join(', '),deliveryLabel:co.ship===false?'Event delivery':'Ship to me',payErr:s.payErr,paying:s.paying,payLabel:s.paying?'Please wait...':'Pay '+money(tt.total),
payNow:e=>{if(e&&e.preventDefault)e.preventDefault();if(s.paying)return;const cart=getCart();if(!cart.length){this.setState({payErr:'Your cart is empty.'});return;}const nm=dt.name||dt.onsite||(dt.email||'').split('@')[0];this.setState({paying:true,payErr:''});api('/orders',{method:'POST',body:{items:cart.map(i=>({slug:i.slug,text:i.text,date:i.date,icon:i.icon,font:i.font,qty:i.qty})),contact:{name:nm,email:dt.email,phone:dt.phone},delivery:{method:co.ship===false?'event':'ship',address:{street:dt.addr,city:dt.city,region:dt.region,zip:dt.zip,country:dt.country},event:{date:dt.evdate,venue:dt.venue,onsite:dt.onsite}},giftWrap:!!co.wrap,note:co.note||''}}).then(r=>{saveLastOrder(r.order);if(r.url){window.location.href=r.url;return;}clearCart();window.location.assign('/checkout/confirmed?order='+encodeURIComponent(r.order.number));}).catch(err=>this.setState({paying:false,payErr:err.message||'Payment could not start. Please try again.'}));},

same:s.same,sameBg:on(s.same),sameFg:off(s.same),toggleSame:()=>this.setState({same:!s.same}),save:s.save,saveBg:on(s.save),saveFg:off(s.save),toggleSave:()=>this.setState({save:!s.save})};
}
}
