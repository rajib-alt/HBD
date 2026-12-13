function createStory(album, enter){
  const order=['welcome','birthdayMessage','cake','celebration','memories','finalLetter'];
  let current='welcome',locked=false,extinguished=false;
  const reduced=()=>document.body.classList.contains('still');
  const active=()=>document.getElementById(current);
  function nextId(){
    const id=order[order.indexOf(current)+1];
    return id==='memories' && !album.length?'finalLetter':id;
  }
  function goToScene(id){
    if(locked || !id || (id!==nextId() && !(current==='finalLetter' && id==='welcome')))return;
    if(current==='cake'&&!extinguished)return;
    locked=true;
    listener.stop();
    effects.clear();
    const old=active();
    old.inert=true;
    old.classList.add('leaving');
    setTimeout(()=>{
      old.hidden=true;
      old.classList.remove('leaving','out');
      old.inert=false;
      current=id;
      const scene=active();
      scene.hidden=false;
      enter(id);
      const heading=scene.querySelector('h1');
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
      if(id==='celebration')effects.celebrate();
      setTimeout(()=>locked=false,240);
    },reduced()?0:260);
  }
  function nextScene(){goToScene(nextId());}
  function handleCandlesExtinguished(){
    if(current!=='cake'||locked||extinguished)return;
    extinguished=true;
    listener.stop();
    active().classList.add('out');
    active().inert=true;
    setTimeout(nextScene,reduced()?30:650);
  }
  function resetExperience(){
    if(current!=='finalLetter'||locked)return;
    extinguished=false;
    goToScene('welcome');
  }
  return {nextScene,resetExperience,handleCandlesExtinguished,canLight:()=>current==='cake'&&!locked&&!extinguished};
}
