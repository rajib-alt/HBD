const effects=(()=>{
  const query=matchMedia('(prefers-reduced-motion: reduce)');
  const toggle=document.querySelector('#motion');
  const sky=document.querySelector('#stars');
  function motion(off){
    document.body.classList.toggle('still',off);
    toggle.setAttribute('aria-label',gift.text[off?'play':'pause']);
    if(off) clear();
  }
  function scatter(root,n,kind){
    for(let i=0;i<n;i++){
      const piece=document.createElement('b');
      piece.className=kind;
      piece.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*86+'%;--i:'+i+';--d:'+Math.random()*5+'s;--x:'+(Math.random()*94-47)+'vw;--y:'+(Math.random()*65+12)+'vh';
      root.append(piece);
    }
  }
  function clear(){document.querySelector('#shower')?.remove();}
  function celebrate(){
    if(document.body.classList.contains('still'))return;
    const burst=document.createElement('div');
    burst.id='shower';
    burst.ariaHidden='true';
    scatter(burst,44,'confetti');
    document.body.append(burst);
    burst.addEventListener('animationend',e=>{if(e.target===burst)burst.remove();});
  }
  function init(){
    scatter(sky,90,'star');
    scatter(sky,8,'petal');
    motion(query.matches);
    document.body.classList.add("ready");
    query.addEventListener('change',e=>motion(e.matches));
    toggle.onclick=()=>motion(!document.body.classList.contains('still'));
  }
  return {init,clear,celebrate};
})();
