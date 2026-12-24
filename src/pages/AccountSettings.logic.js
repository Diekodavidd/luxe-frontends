import { DCLogic } from '../dc/runtime.jsx';
import { api, currentUser } from '../lib/api.js';
/* Interaction logic for the AccountSettings page (state + derived values). */
export default class Component extends DCLogic {
constructor(p){super(p);try{localStorage.setItem('lg_auth','1')}catch(e){}const u=currentUser()||{},nm=(u.name||'').trim().split(' ');this.state={menu:false,tab:'profile',saved:false,err:'',first:nm[0]||'',last:nm.slice(1).join(' '),email:u.email||'',phone:u.phone||'',cur:'',nw:'',cf:'',pwErr:'',askDel:false,
addrs:[],nl:'',nt:'',
cards:[],n:[true,true,false]};}
menuVals(){const o=!!this.state.menu;return{menu:o,openMenu:()=>this.setState({menu:true}),closeMenu:()=>this.setState({menu:false}),signOut:()=>{try{localStorage.removeItem('lg_auth');localStorage.removeItem('lg_token');localStorage.removeItem('lg_user')}catch(e){}},menuCls:o?'mn open':'mn',menuPE:o?'auto':'none',menuOp:o?'1':'0',menuTx:o?'none':'translateX(-100%)',menuLTx:o?'none':'translateX(-28px)',menuVis:o?'visible':'hidden',menuDelay:o?'0s':'.5s'};}
renderVals(){
const s=this.state,set=k=>e=>this.setState({[k]:e.target.value,saved:false});
const on=b=>b?'#3d2937':'transparent',off=b=>b?'#faf6ef':'#3d2937';
const T=[['profile','Profile'],['password','Password'],['addr','Addresses'],['pay','Payment methods'],['notif','Notifications']];
const NL=[['Order updates','Confirmation, engraving and shipping emails.'],['Event inquiry replies','When we reply to a booking inquiry.'],['New pieces and offers','Occasional news. You can turn this off any time.']];
return{...this.menuVals(),signOut:()=>{try{localStorage.removeItem('lg_auth');localStorage.removeItem('lg_token');localStorage.removeItem('lg_user')}catch(e){}},saved:s.saved,
tabs:T.map(([id,label])=>({label,bg:on(s.tab===id),fg:off(s.tab===id),pick:()=>this.setState({tab:id,saved:false})})),
isProfile:s.tab==='profile',isPassword:s.tab==='password',isAddr:s.tab==='addr',isPay:s.tab==='pay',isNotif:s.tab==='notif',
profile:[['first','FIRST NAME','given-name','text'],['last','LAST NAME','family-name','text'],['email','EMAIL','email','email'],['phone','PHONE','tel','tel']].map(([id,label,ac,type])=>({id:'p-'+id,label,ac,type,val:s[id],set:set(id)})),
save:()=>{api('/auth/me',{method:'PATCH',body:{name:(s.first+' '+s.last).trim(),phone:s.phone}}).then(r=>{try{localStorage.setItem('lg_user',JSON.stringify(r.user))}catch(e){}this.setState({saved:true,pwErr:''});}).catch(x=>this.setState({saved:false,pwErr:x.message}));},askDelete:s.askDel,noDelete:!s.askDel,askDel:()=>this.setState({askDel:true}),cancelDelete:()=>this.setState({askDel:false}),
pw:[['cur','CURRENT PASSWORD','current-password'],['nw','NEW PASSWORD','new-password'],['cf','CONFIRM NEW PASSWORD','new-password']].map(([id,label,ac])=>({id:'w-'+id,label,ac,val:s[id],set:set(id)})),pwErr:s.pwErr,
savePw:()=>{let e='';if(!s.cur)e='Enter your current password.';else if(s.nw.length<8)e='New password must be at least 8 characters.';else if(s.nw!==s.cf)e='The new passwords do not match.';if(e){this.setState({pwErr:e,saved:false});return;}api('/auth/me',{method:'PATCH',body:{currentPassword:s.cur,password:s.nw}}).then(()=>this.setState({pwErr:'',saved:true,cur:'',nw:'',cf:''})).catch(x=>this.setState({pwErr:x.message,saved:false}));},
addrs:s.addrs.map((a,i)=>({...a,remove:()=>this.setState({addrs:s.addrs.filter((_,j)=>j!==i)})})),newLabel:s.nl,newText:s.nt,setNewLabel:e=>this.setState({nl:e.target.value}),setNewText:e=>this.setState({nt:e.target.value}),
addAddr:()=>{if(s.nl.trim()&&s.nt.trim())this.setState({addrs:[...s.addrs,{label:s.nl,text:s.nt,tag:''}],nl:'',nt:'',saved:true});},
cards:s.cards.map((c,i)=>({...c,remove:()=>this.setState({cards:s.cards.filter((_,j)=>j!==i)})})),
notifs:NL.map(([label,sub],i)=>({label,sub,on:s.n[i],bg:s.n[i]?'#915F6D':'#d5bec5',left:s.n[i]?'28px':'4px',flip:()=>this.setState({n:s.n.map((v,j)=>j===i?!v:v),saved:true})}))};
}
}
