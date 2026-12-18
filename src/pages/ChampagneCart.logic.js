import { DCLogic } from '../dc/runtime.jsx';
import { api } from '../lib/api.js';
/* Interaction logic for the ChampagneCart page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);let _in=false;try{_in=localStorage.getItem('lg_auth')==='1'}catch(e){}this._in=_in;this.state={vid:false,name:'',email:'',phone:'',date:'',guests:'',zip:'',notes:'',type:'',flutes:0,floral:false,errs:{},typeErr:'',done:false};}
renderVals(){return {...this.vidVals(),...this.rv0()}}
vidVals(){const o=!!this.state.vid;const src=String(this.props.videoSrc||'').trim();return{vidCls:o?'vm open':'vm',openVid:()=>this.setState({vid:true}),closeVid:()=>this.setState({vid:false}),showVideo:o&&!!src,noVideo:o&&!src,vidSrc:src};}
rv0(){
const s=this.state,on=b=>b?'#3d2937':'transparent',off=b=>b?'#faf6ef':'#3d2937';
const F=[['name','FULL NAME','text','name','1 / 3'],['email','EMAIL','email','email','1 / 2'],['phone','PHONE','tel','tel','2 / 3'],['date','EVENT DATE','date','off','1 / 2'],['guests','NUMBER OF GUESTS','text','off','2 / 3'],['zip','EVENT LOCATION (CITY AND ZIP)','text','postal-code','1 / 3']];
const T=['Wedding','Bridal shower','Baby shower','Birthday','Corporate','Other'];
const fields=F.map(([k,label,type,ac,col])=>({id:'c-'+k,label,type,ac,col,val:s[k],err:s.errs[k]||'',set:e=>this.setState({[k]:e.target.value,errs:{...s.errs,[k]:''}})}));
const submit=()=>{const e={};if(!s.name.trim())e.name='Please enter your name.';if(!/\S+@\S+\.\S+/.test(s.email))e.email='Enter a valid email address.';if(s.phone.replace(/\D/g,'').length<7)e.phone='Enter a phone number we can reach you on.';if(!s.date)e.date='Pick your event date.';if(!s.guests.trim())e.guests='Roughly how many guests?';if(!s.zip.trim())e.zip='Add the event city and ZIP so we can check delivery.';const te=s.type?'':'Choose the type of event.';this.setState({errs:e,typeErr:te,sendErr:'',done:false});if(Object.keys(e).length===0&&!te){this.setState({sending:true});api('/bookings',{method:'POST',body:{kind:'champagne',name:s.name,email:s.email,phone:s.phone,eventType:s.type,date:s.date,guests:s.guests,zip:s.zip,flutes:s.flutes,floral:s.floral,notes:s.notes}}).then(()=>this.setState({done:true,sending:false})).catch(x=>this.setState({sending:false,sendErr:x.message||'Could not send. Please try again.'}));}};
const fc=s.flutes*2,tot=fc+(s.floral?25:0);
return{acctHref:this._in?'Welcome.dc.html':'Auth.dc.html',acctLabel:this._in?'My account':'Sign in',fields,
types:T.map(t=>({label:t,bg:on(s.type===t),fg:off(s.type===t),pick:()=>this.setState({type:t,typeErr:''})})),typeErr:s.typeErr,
flutes:s.flutes,more:()=>this.setState({flutes:s.flutes+10}),fewer:()=>this.setState({flutes:Math.max(0,s.flutes-10)}),
floral:s.floral,floralBg:on(s.floral),floralFg:off(s.floral),floralLabel:s.floral?'Faux florals added (+$25)':'Add faux florals (+$25)',toggleFloral:()=>this.setState({floral:!s.floral}),
notes:s.notes,setNotes:e=>this.setState({notes:e.target.value}),submit,sendErr:s.sendErr,sending:s.sending,done:s.done,notDone:!s.done,
firstName:(s.name.trim().split(' ')[0])||'friend',emailShown:s.email||'your email',
fluteLine:'Extra flutes ('+s.flutes+')',fluteCost:'$'+fc,floralCost:s.floral?'$25':'$0',addTotal:'$'+tot};
}
}
