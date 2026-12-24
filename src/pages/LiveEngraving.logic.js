import { DCLogic } from '../dc/runtime.jsx';
import { api } from '../lib/api.js';
/* Interaction logic for the LiveEngraving page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);let _in=false;try{_in=localStorage.getItem('lg_auth')==='1'}catch(e){}this._in=_in;this.state={vid:false,faq:0,name:'',email:'',phone:'',date:'',guests:'',loc:'',items:'',notes:'',type:'',pieces:[],styles:[],errs:{},typeErr:'',pieceErr:'',done:false};}
renderVals(){return {...this.vidVals(),...this.rv0()}}
vidVals(){const o=!!this.state.vid;const src=String(this.props.videoSrc||'').trim();return{vidCls:o?'vm open':'vm',openVid:()=>this.setState({vid:true}),closeVid:()=>this.setState({vid:false}),showVideo:o&&!!src,noVideo:o&&!src,vidSrc:src};}
rv0(){
const s=this.state,on=b=>b?'#3d2937':'transparent',off=b=>b?'#faf6ef':'#3d2937';
const faqs=[["What is your jewelry made of?", "Our jewelry are made from high-quality stainless steel, which means it is waterproof, tarnish-resistant and hypoallergenic. You can wear it every day without worrying about fading, rusting or turning your skin green."], ["Can I choose the pieces for my event?", "Yes. Once you are booked, you choose which pieces to offer your guests, from necklaces and bracelets to leather luggage tags, keychains, rings and dog tags. We are always adding to the collection."], ["Do guests need to decide what to engrave in advance?", "Not at all. They pick a piece, tell us what they would like engraved and watch it happen live. Names, dates, short quotes, coordinates and small symbols are all popular."], ["Where do you offer your services?", "Houston and its surrounding areas."]].map(([q,a],i)=>({q,a,cls:s.faq===i?'fq open':'fq',open:s.faq===i,toggle:()=>this.setState({faq:s.faq===i?-1:i})}));
const mk=(k,type,ac,col,label)=>({id:'l-'+k,label,type,ac,col,val:s[k],err:s.errs[k]||'',set:e=>this.setState({[k]:e.target.value,errs:{...s.errs,[k]:''}})});
const fields=[mk('name','text','name','1 / 3','FULL NAME'),mk('email','email','email','1 / 2','EMAIL'),mk('phone','tel','tel','2 / 3','PHONE'),mk('date','date','off','1 / 2','EVENT DATE'),mk('guests','text','off','2 / 3','GUEST COUNT'),mk('loc','text','street-address','1 / 3','EVENT LOCATION')];
const numFields=[mk('items','text','off','1 / 2','HOW MANY PIECES WOULD YOU LIKE TO OFFER?')];
const T=['Wedding','Bridal shower','Baby shower','Birthday','Corporate','Brand event','Other'],P=['Necklaces','Bracelets','Luggage tags','Keychains','Rings','Dog tags','Not sure yet'];
const tog=(key,v)=>()=>this.setState({[key]:s[key].includes(v)?s[key].filter(x=>x!==v):[...s[key],v],pieceErr:key==='pieces'?'':s.pieceErr});
const n=parseInt(s.items,10);
const submit=()=>{const e={};if(!s.name.trim())e.name='Please enter your name.';if(!/\S+@\S+\.\S+/.test(s.email))e.email='Enter a valid email address.';if(s.phone.replace(/\D/g,'').length<7)e.phone='Enter a phone number we can reach you on.';if(!s.date)e.date='Pick your event date.';if(!s.guests.trim())e.guests='Roughly how many guests?';if(!s.loc.trim())e.loc='Where is the event?';if(!n||n<1)e.items='Roughly how many pieces?';const te=s.type?'':'Choose the type of event.',pe='';this.setState({errs:e,typeErr:te,pieceErr:pe,sendErr:'',done:false});if(Object.keys(e).length===0&&!te&&!pe){this.setState({sending:true});api('/bookings',{method:'POST',body:{kind:'engraving',name:s.name,email:s.email,phone:s.phone,eventType:s.type,date:s.date,guests:s.guests,location:s.loc,items:s.items,pieces:s.pieces,notes:s.notes}}).then(()=>this.setState({done:true,sending:false})).catch(x=>this.setState({sending:false,sendErr:x.message||'Could not send. Please try again.'}));}};
return{acctHref:this._in?'Welcome.dc.html':'Auth.dc.html',acctLabel:this._in?'My account':'Sign in',faqs,fields,numFields,
types:T.map(t=>({label:t,on:s.type===t,bg:on(s.type===t),fg:off(s.type===t),pick:()=>this.setState({type:t,typeErr:''})})),
pieces:P.map(t=>({label:t,on:s.pieces.includes(t),bg:on(s.pieces.includes(t)),fg:off(s.pieces.includes(t)),pick:tog('pieces',t)})),
typeErr:s.typeErr,pieceErr:s.pieceErr,itemsNote:'',
notes:s.notes,setNotes:e=>this.setState({notes:e.target.value}),submit,sendErr:s.sendErr,sending:s.sending,done:s.done,notDone:!s.done,
firstName:(s.name.trim().split(' ')[0])||'friend',emailShown:s.email||'your email',
sumType:s.type||'Not chosen yet',sumDate:s.date||'Not chosen yet',sumPieces:s.pieces.length?s.pieces.join(', '):'Not chosen yet',sumItems:s.items||'Not set yet'};
}
}
