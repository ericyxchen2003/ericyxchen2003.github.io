// Pre-rendered in the driving scene. Only decode the selected vehicle, and
// drop both layers before allocating the departure map or the driving view.
window.HKTitleScenes=(()=>{
  'use strict';
  const scenes=[
    ['central','中環 · 香港摩天輪'],
    ['mongkok','旺角 · 彌敦道'],
    ['kwuntong','觀塘 · 海濱道'],
    ['peninsula','尖沙咀 · 半島酒店'],
    ['clock','尖沙咀 · 鐘樓']
  ];
  function create(menu,wallet){
    const film=menu.querySelector('#menuFilm'),button=menu.querySelector('#menuMotion');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let index=0,car='',timer,override,pending;
    const enabled=()=>override??(!reduce.matches&&!HKScenery.compact);
    function schedule(){
      clearTimeout(timer);
      const play=enabled()&&!menu.hidden&&!menu.inert&&!document.hidden&&!document.getElementById('clearSaveDialog').open;
      film.dataset.playing=String(play);
      if(play&&!pending)timer=setTimeout(()=>step(1),9000);
    }
    film.addEventListener('animationend',event=>{
      if(event.animationName==='menuFade')event.target.previousElementSibling?.remove();
    });
    async function show(){
      clearTimeout(timer);
      const [key,place]=scenes[index],img=new Image();
      pending?.removeAttribute('src');
      pending=img;
      img.alt='';
      img.dataset.scene=key;
      img.dataset.vehicle=car;
      const load=file=>{
        img.src=HKScenery.url(file,'image/webp',file);
        return img.decode();
      };
      let caption=place;
      try{await load('menu-'+key+'-'+car+'.webp');}
      catch{
        if(pending!==img)return;
        // A new garage model may not have its street renders yet.
        if(!film.childElementCount){
          caption='車庫';
          try{await load('garage-'+car+'.webp');}catch{caption='';}
        }else caption='';
        if(!caption){
          if(pending===img){pending=null;schedule();}
          return;
        }
      }
      if(pending!==img)return;
      pending=null;
      const old=film.lastElementChild;
      if(old&&!reduce.matches){
        if(film.firstElementChild!==old)film.firstElementChild.remove();
        img.classList.add('dissolve');
      }else film.replaceChildren();
      film.append(img);
      menu.querySelector('#menuPlace').textContent=caption;
      schedule();
    }
    function step(delta){
      index=(index+delta+scenes.length)%scenes.length;
      show();
    }
    function sync(){
      const on=enabled(),label=on?'暫停背景動畫':'播放背景動畫';
      button.title=label;button.setAttribute('aria-label',label);
      button.querySelector('use').setAttribute('href',on?'#i-pause':'#i-play');
      const release=menu.hidden||document.getElementById('overlay').dataset.panel==='map';
      if(release||car!==wallet.vehicle.id){
        clearTimeout(timer);
        pending?.removeAttribute('src');pending=null;
        film.replaceChildren();
        film.dataset.playing='false';
        if(release)return;
        car=wallet.vehicle.id;
        menu.querySelector('#menuCar').textContent=wallet.vehicle.name;
      }
      if(!film.childElementCount&&!pending)show();
      else schedule();
    }
    menu.querySelector('#menuPrev').onclick=()=>step(-1);
    menu.querySelector('#menuNext').onclick=()=>step(1);
    button.onclick=()=>{override=!enabled();sync();};
    reduce.addEventListener('change',()=>{override=undefined;sync();});
    document.getElementById('clearSaveDialog').addEventListener('close',sync);
    document.addEventListener('visibilitychange',sync);
    return sync;
  }
  return {create};
})();
