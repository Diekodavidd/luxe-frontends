import { DCLogic } from '../dc/runtime.jsx';
import { getCatalog, money, refreshCatalog, imageFor } from '../lib/cart.js';
import { plateFor, photoKey } from '../lib/plates.js';
/* Home page: continuous scroll; the collection preview flips between Gold and Silver. */
export default class Component extends DCLogic {
constructor(p){super(p);let _in=false;try{_in=localStorage.getItem('lg_auth')==='1'}catch(e){}this._in=_in;refreshCatalog().then(()=>this.setState({}));this.state={metal:'Gold'};}
renderVals(){
const metal=this.state.metal||'Gold';
const cat=getCatalog().products;
const pick=(slug)=>{const p=cat.find(x=>x.slug===slug);if(!p)return null;const url=imageFor(p,metal);const pl=plateFor(photoKey(url),'Olivia','06.14','heart','handwritten');
return{name:p.name,price:'From '+money(p.price),url,plate:pl,ar:pl?pl.ar:1,go:()=>{try{localStorage.setItem('lg_pick',JSON.stringify({glyph:p.glyph,finish:metal,text:'Olivia',date:'06.14'}))}catch(e){}}};};
return{acctHref:this._in?'Welcome.dc.html':'Auth.dc.html',acctLabel:this._in?'My account':'Sign in',
metals:['Gold','Silver'].map(m=>({label:m,on:metal===m,pick:()=>this.setState({metal:m})})),
flipMetal:(e)=>{e&&e.preventDefault&&e.preventDefault();this.setState({metal:metal==='Gold'?'Silver':'Gold'});},
picks:[pick('curb-bar-bracelet'),pick('bar-necklace')].filter(Boolean)};
}
}
