export default function hwInit(opts){
  var d=document,w=window,root=d.querySelector('.hw2'),on=false,raf=0,off=[];
  if(!root) return function(){};
  var L=root.querySelector('.hw2-l'),R=root.querySelector('.hw2-r'),nums=[].slice.call(root.querySelectorAll('.hw2-n b')),steps=[].slice.call(root.querySelectorAll('.hw2-r .hs'));
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  function tick(){
    raf=0;if(!on)return;
    var H=w.innerHeight,r=R.getBoundingClientRect(),p=clamp(-r.top/Math.max(1,r.height-H),0,1),i=clamp(Math.round(p*(steps.length-1)),0,steps.length-1);
    root.style.setProperty('--hp',p.toFixed(4));
    steps.forEach(function(s,k){s.classList.toggle('on',k===i)});
    nums.forEach(function(n,k){n.classList.toggle('on',k===i)});
  }
  function kick(){if(!raf)raf=requestAnimationFrame(tick)}
  function start(){if(on)return;on=true;root.classList.add('live');d.documentElement.style.setProperty('--lgvh',w.innerHeight+'px');kick()}
  function stop(){if(!on)return;on=false;root.classList.remove('live');steps.forEach(function(s){s.classList.remove('on')})}
  function check(){var ok=false;try{ok=opts.ok()}catch(e){}ok?start():stop();if(on){d.documentElement.style.setProperty('--lgvh',w.innerHeight+'px');kick()}}
  w.addEventListener('scroll',kick,{passive:true});w.addEventListener('resize',check);
  d.addEventListener('scroll',kick,{passive:true,capture:true});
  off.push(function(){w.removeEventListener('scroll',kick);w.removeEventListener('resize',check);d.removeEventListener('scroll',kick,true)});
  check();
  return function(){off.forEach(function(f){f()});if(raf)cancelAnimationFrame(raf);stop()};
}
