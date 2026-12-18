import { DCLogic } from '../dc/runtime.jsx';
import { api } from '../lib/api.js';
/* Interaction logic for the AdminLogin page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);this.state={email:'',pw:'',show:false,ee:'',pe:'',reset:false,done:false};}
renderVals(){const s=this.state;
const go=()=>{const ee=/\S+@\S+\.\S+/.test(s.email)?'':'Enter a valid email address.',pe=s.pw.length>=8?'':'Password must be at least 8 characters.';this.setState({ee,pe,done:false});if(ee||pe)return;api('/auth/login',{method:'POST',body:{email:s.email,password:s.pw}}).then(r=>{if(!r.user||r.user.role!=='admin'){this.setState({pe:'This account does not have admin access.'});return;}try{localStorage.setItem('lg_admin','1');localStorage.setItem('lg_admin_token',r.token)}catch(e){}this.setState({done:true});}).catch(x=>this.setState({pe:x.message||'Sign in failed.'}));};
return{email:s.email,pw:s.pw,setEmail:e=>this.setState({email:e.target.value,ee:''}),setPw:e=>this.setState({pw:e.target.value,pe:''}),emailErr:s.ee,pwErr:s.pe,ptype:s.show?'text':'password',toggle:()=>this.setState({show:!s.show}),toggleLabel:s.show?'Hide':'Show',forgot:()=>this.setState({reset:true}),resetMsg:s.reset,submit:e=>{if(e&&e.preventDefault)e.preventDefault();go();},done:s.done,notDone:!s.done};}}
