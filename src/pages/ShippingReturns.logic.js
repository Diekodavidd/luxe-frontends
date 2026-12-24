import { DCLogic } from '../dc/runtime.jsx';
/* Interaction logic for the ShippingReturns page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);let _in=false;try{_in=localStorage.getItem('lg_auth')==='1'}catch(e){}this._in=_in;this.state={faq:0};}
renderVals(){
const s=this.state;
const faqs=[["Can I order as a guest?","Yes. You can check out without an account. We email your receipt and tracking link to the address you give us. Create an account any time to save designs and see your orders in one place."],["Can I return an engraved piece?","Engraved pieces are made just for you, so we cannot accept them back for a change of mind. If there is a mistake in the engraving or it arrives damaged, we will remake it or refund you."],["What if my piece arrives damaged?","Send us a photo within [7] days of delivery through the contact page. We will remake it or refund you."],["Does this cover live engraving and the champagne cart?","Those are booked for events and handled by quote, so they are not part of shop checkout. Your quote will explain deposits and cancellation."]].map(([q,a],i)=>({q,a,cls:s.faq===i?'fq open':'fq',open:s.faq===i,toggle:()=>this.setState({faq:s.faq===i?-1:i})}));
return{acctHref:this._in?'Welcome.dc.html':'Auth.dc.html',acctLabel:this._in?'My account':'Sign in',faqs};
}
}
