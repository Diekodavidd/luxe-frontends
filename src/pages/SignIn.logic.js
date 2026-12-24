import { DCLogic } from '../dc/runtime.jsx';
import { api, saveSession } from '../lib/api.js';
/* Interaction logic for the SignIn page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);let h='';try{h=window.location.hash}catch(e){}this.state={tab:h==='#signup'?'signup':'signin',name:'',email:'',pass:'',err:'',done:false};}
renderVals(){
const s=this.state,up=s.tab==='signup';
return{
isSignup:up,isSignin:!up,hint:up,done:s.done,notDone:!s.done,hasErr:!!s.err,err:s.err,
title:up?'Create your account':'Welcome back',sub:up?'Join to save your designs, your cart and your orders.':'Sign in to design your piece and check out.',cta:up?'Create account':'Sign in',
doneTitle:up?'Account created':'Signed in',
inBg:up?'transparent':'#915F6D',inFg:up?'#3d2937':'#faf6ef',upBg:up?'#915F6D':'transparent',upFg:up?'#faf6ef':'#3d2937',
name:s.name,email:s.email,pass:s.pass,
goSignin:()=>this.setState({tab:'signin',err:''}),goSignup:()=>this.setState({tab:'signup',err:''}),
setName:e=>this.setState({name:e.target.value}),setEmail:e=>this.setState({email:e.target.value}),setPass:e=>this.setState({pass:e.target.value}),
submit:()=>{let e='';if(up&&!s.name.trim())e='Please enter your name.';else if(!/\S+@\S+\.\S+/.test(s.email))e='Enter a valid email address.';else if(s.pass.length<8)e='Password must be at least 8 characters.';if(e){this.setState({err:e});return;}this.setState({err:'',busy:true});api(up?'/auth/register':'/auth/login',{method:'POST',body:{name:s.name,email:s.email,password:s.pass}}).then(r=>{saveSession(r);this.setState({done:true,busy:false});}).catch(x=>this.setState({busy:false,err:x.message||'Something went wrong.'}));}};
}
}
