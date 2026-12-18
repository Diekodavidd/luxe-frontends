/* Scroll motion for the Champagne Cart page. Plain DOM + rAF, shared by the site and the design canvas.
   opts.ok() says whether scroll mode is on (wide window, motion allowed). Returns a cleanup function. */
export default function ccInit(opts){
  var d=document,w=window,off=[],on=false,raf=0;
  var $=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))},rg=function(p,a,b){return clamp((p-a)/(b-a),0,1)};
  var ease=function(t){return 1-Math.pow(1-t,3)};
  var inc=$('.pz'),liq=$('.pz .liq'),str=$('.pz .str'),items=$$('.pz .inc'),
      add=$('#addons'),sws=$$('#addons .sw'),
      gal=$('.ccg'),gtr=$('.ccg .reel'),gbar=$('.ccg .sbar'),
      cta=$('.ctag'),heroImg=$('.pgh-fr img');
  function start(){
    if(on) return; on=true; d.documentElement.classList.add('cc-live');
    [inc,add,gal,cta].forEach(function(e){if(e)e.classList.add('live')});
    kick();
  }
  function stop(){
    if(!on) return; on=false; d.documentElement.classList.remove('cc-live');
    [inc,add,gal,cta].forEach(function(e){if(e)e.classList.remove('live')});
    if(liq)liq.style.transform='';if(str)str.style.transform='';
    items.forEach(function(e){e.style.opacity='';e.style.transform='';e.classList.remove('on')});
    sws.forEach(function(e){e.style.translate='';e.style.rotate='';e.style.opacity=''});
    if(gtr)gtr.style.transform='';if(gal)gal.style.height='';
    if(cta)cta.style.removeProperty('--by');if(heroImg)heroImg.style.objectPosition='';
  }
  function run(){
    raf=0; if(!on) return; var H=w.innerHeight;
    if(heroImg){var hr=heroImg.parentNode.getBoundingClientRect(),hp=clamp(-hr.top/Math.max(1,hr.height+H*.2),0,1);heroImg.style.objectPosition='50% '+(30+hp*40).toFixed(1)+'%';}
    if(inc){var r=inc.getBoundingClientRect(),p=clamp(-r.top/Math.max(1,r.height-H),0,1);
      if(str){var k=rg(p,.03,.1);str.style.transformBox='fill-box';str.style.transformOrigin='50% 0';str.style.transform='scaleY('+k+')';}
      if(liq){var f=ease(rg(p,.1,.72));liq.style.transform='translateY('+(236*(1-f)).toFixed(1)+'px)';}
      items.forEach(function(it,i){var a=.1+i*.12,k2=rg(p,a,a+.08);it.style.opacity=String(.12+.88*k2);it.style.transform='translateX('+(50*(1-k2)).toFixed(1)+'px)';it.classList.toggle('on',p>=a&&p<a+.12||(i===items.length-1&&p>=a));});}
    sws.forEach(function(sw,i){var r2=sw.getBoundingClientRect(),q=clamp((H*.92-r2.top+i*40)/(H*.45),0,1),e=ease(q);
      sw.style.opacity=String(e);sw.style.translate='0 '+(-170*(1-e)).toFixed(1)+'px';sw.style.rotate=((i%2?-1:1)*7*(1-e)).toFixed(2)+'deg';});
    if(gal&&gtr){var wd=d.documentElement.clientWidth||w.innerWidth,dist=Math.max(0,gtr.scrollWidth-wd+wd*.1);gal.style.height=(dist+H)+'px';
      var rr=gal.getBoundingClientRect(),pp=clamp(-rr.top/Math.max(1,rr.height-H),0,1);gtr.style.transform='translateX('+(-dist*pp)+'px)';gal.style.setProperty('--f',pp);}
    if(cta){var rc=cta.getBoundingClientRect(),cp=clamp((H-rc.top)/(H+rc.height),0,1);cta.style.setProperty('--by',(30+40*cp).toFixed(1)+'%');}
  }
  function kick(){ if(!raf) raf=requestAnimationFrame(run); }
  function check(){ if(opts.ok()) {start();kick();} else stop(); }
  w.addEventListener('scroll',kick,{passive:true});d.addEventListener('scroll',kick,{passive:true,capture:true});
  w.addEventListener('resize',check);
  off.push(function(){w.removeEventListener('scroll',kick);d.removeEventListener('scroll',kick,true);w.removeEventListener('resize',check);});
  check();
  return function(){stop();off.forEach(function(f){f()});};
}
