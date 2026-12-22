// An instrument on the existing driving HUD. No second renderer or game pause.
window.HKDriverPhone=(()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  const money=HKWallet.format;
  const distance=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km';
  const text=(el,value)=>{if(el.textContent!==value)el.textContent=value;};
  function node(parent,tag,cls,value){
    const el=document.createElement(tag);
    el.className=cls;
    if(value!==undefined)el.textContent=value;
    parent.append(el);
    return el;
  }
  function button(parent,cls,title,action){
    const el=node(parent,'button',cls,title);
    el.onclick=action;
    return el;
  }
  function create(service,clock,clearInputs,toast,accepted,setPhoneDisplay){
    const {state,platform:p}=service;
    const focus=$('goFocus'),main=$('goMain'),toggle=$('phoneBtn'),invite=$('goInvite');
    const time=focus.querySelector('time');
    function invitationSwitch(id,key,set,initial){
      const el=$(id);
      let enabled=initial;
      try{
        const saved=localStorage.getItem(key);
        if(saved!==null)enabled=saved!=='off';
        else localStorage.setItem(key,enabled?'on':'off');
      }catch{}
      function apply(){
        set(enabled);
        el.setAttribute('aria-checked',String(enabled));
      }
      apply();
      el.onclick=()=>{
        enabled=!enabled;apply();
        try{localStorage.setItem(key,enabled?'on':'off');}catch{}
        update(HKDayCycle.format(clock.minutes),false);
      };
      return enabled;
    }
    const previous=invitationSwitch('goInvites','harbour-drive.driving-invites',p.setDrivingInvites,true);
    invitationSwitch('goRideInvites','harbour-drive.ride-invites',p.setRideInvites,previous);
    let lastScreen='',shown=null,inviteSpeed;
    function close(){
      if(focus.hidden)return;
      focus.hidden=true;p.browse(false);$('game').classList.remove('go-open');
      $('hud').inert=false;toggle.setAttribute('aria-expanded','false');
      main.replaceChildren();lastScreen='';clearInputs();
      $('game').focus({preventScroll:true});
    }
    function show(){
      if(!focus.hidden){close();return;}
      if(state.exploring)return;
      if(!p.browse(true)){toast('請先停定車輛，再打開手機');return;}
      clearInputs();$('hud').inert=true;focus.hidden=false;
      $('game').classList.add('go-open');toggle.setAttribute('aria-expanded','true');
      update(HKDayCycle.format(clock.minutes),false);
      $('goClose').focus({preventScroll:true});
    }
    toggle.onclick=show;
    $('goClose').onclick=close;
    focus.onclick=e=>{if(e.target===focus)close();};
    function take(order){
      if(!p.accept(order.id)){
        if(!focus.hidden)close();
        toast('訂單已失效或無法到達上客點');
        return;
      }
      close();accepted();
    }
    function skip(){
      p.decline();invite.hidden=true;
      $('game').focus({preventScroll:true});
    }
    function key(e){
      if(e.code==='KeyF'||(!focus.hidden&&e.code==='Escape')){
        e.preventDefault();if(!e.repeat)show();return true;
      }
      if(!focus.hidden){
        if(e.code==='Tab'){
          const controls=[...focus.querySelectorAll('button:not(:disabled)')];
          if(e.shiftKey&&document.activeElement===controls[0]){e.preventDefault();controls.at(-1).focus();}
          else if(!e.shiftKey&&document.activeElement===controls.at(-1)){e.preventDefault();controls[0].focus();}
        }
        return true;
      }
      if(p.invite&&(e.code==='KeyY'||e.code==='KeyN')){
        e.preventDefault();if(!e.repeat)e.code==='KeyY'?take(p.invite):skip();return true;
      }
      return false;
    }
    function card(parent,o,active=false){
      const el=node(parent,'article','go-order');
      const head=node(el,'div','go-row');
      node(head,'b','go-rate',o.rate.toFixed(2)+'×');
      node(head,'span','go-area',o.district+' · 一口價');
      if(!active)node(head,'small','go-left').dataset.id=o.id;
      const price=node(el,'div','go-row go-price');
      node(price,'strong','',money(o.fare));
      node(price,'b','', '預計實收 '+money(o.net+o.luggage*HKTaxiService.luggageRate));
      for(const [place,label,metres] of [[o.from,'接',o.approach],[o.to,'送',o.metres]]){
        const row=node(el,'div','go-row go-route');
        node(row,'small','',label);node(row,'b','',place.name).title=place.name;
        node(row,'span','',distance(metres));
      }
      const luggage=o.luggage?'行李 '+o.luggage+' 件':'無行李';
      node(el,'p','go-meta','佣金 '+money(o.commission)+' · '+luggage+(o.cross?' · 過海另計':''));
      if(active)return;
      const actions=node(el,'div','go-row go-actions');
      if(o===p.invite)button(actions,'go-skip','略過',skip);
      button(actions,'go-primary',state.phase==='hired'?'預接下一單':'接單',()=>take(o));
    }
    function render(){
      const active=state.order;
      const rate=HKTaxiService.timeRate(clock.minutes);
      const signature=[state.phase,state.exploring,p.online,active?.id,p.queued?.id,...p.orders.map(o=>o.id)].join('/');
      if(signature!==lastScreen){
        lastScreen=signature;
        main.replaceChildren();
        if(state.phase==='hired'&&p.online){
          const head=node(main,'div','go-row go-list-title');
          node(head,'h2','',p.queued?'已預接下一單':'下車點附近訂單');
          if(!active&&!p.queued)button(head,'go-off','離線',()=>{p.setOnline(false);render();});
          const list=node(main,'div','go-list');
          node(list,'p','go-tip','本程送往'+state.target.name+' · 送達後再接客');
          if(p.queued)card(list,p.queued,true);
          else{
            for(const o of p.orders)card(list,o);
            if(p.orders.length<3)node(list,'p','go-tip','正在搜尋下車點附近乘客…');
          }
          if(active){
            node(list,'h2','','本程訂單');
            card(list,active,true);
          }
        }else if(active){
          node(main,'h2','',state.phase==='pickup'?'前往接客':state.phase==='receipt'?'行程完成':'送客途中');
          card(main,active,true);
          node(main,'p','go-tip',state.phase==='receipt'?'含附加費實收 '+money(state.totalFare):'已鎖定一口價 · 行李及適用隧道費不抽佣');
        }else if(!p.online){
          const home=node(main,'div','go-home');
          node(home,'div','go-logo','Go');
          node(home,'h2','','Harbour Go 司機端');
          node(home,'p','','網約車司機合作計劃');
          const terms=node(main,'div','go-terms');
          for(const [name,value] of [['時段倍率',''],['平台佣金','車資的 15%'],['行李及隧道附加費','全數歸你']]){
            const row=node(terms,'div','go-row');
            node(row,'span','',name);node(row,'b',value?'':'go-band',value);
          }
          const eligible=state.phase==='vacant'||state.phase==='hired';
          node(main,'p','go-tip',state.phase==='waiting'?'請先取消的士站候客':!eligible?'完成行程後即可上線':state.phase==='hired'?'上線可預接下一單，本程繼續跳錶。':'空車行駛及停定時均可收單。載客時可預接下一單，送達後再接客。');
          button(main,'go-primary','免費加入並上線',()=>{p.setOnline(true);render();}).disabled=!eligible;
        }else{
          const head=node(main,'div','go-row go-list-title');
          node(head,'h2','','附近訂單');
          node(head,'span','go-band');
          button(head,'go-off','離線',()=>{p.setOnline(false);render();});
          const list=node(main,'div','go-list');
          for(const o of p.orders)card(list,o);
          if(p.orders.length<3)node(list,'p','go-tip','正在搜尋附近乘客…');
          node(main,'p','go-info','實收已扣 15% 佣金，含行李。過海費另計。');
        }
      }
      const band=main.querySelector('.go-band');
      if(band)text(band,(p.online?'時段 ':'')+rate.toFixed(2)+'×');
    }
    function update(now,blocked){
      if(toggle.hidden!==state.exploring)toggle.hidden=state.exploring;
      if(state.exploring){
        if(!focus.hidden)close();
        if(shown){shown=null;invite.replaceChildren();}
        if(!invite.hidden)invite.hidden=true;
        toggle.classList.remove('go-online');
        setPhoneDisplay(now,'探索模式',null,false);
        return;
      }
      const o=p.invite;
      toggle.classList.toggle('go-online',p.online);
      const riding=state.phase==='hired',enabled=riding?p.rideInvites:p.drivingInvites;
      const status=p.queued?'已預接':o?(riding?'下一單':'新訂單'):
        state.order?'行程中':p.online?(enabled?'在線':'手動'):'離線';
      setPhoneDisplay(now,status,o?o.rate.toFixed(2)+'×':'Go',p.online);
      if(shown!==o){
        shown=o;invite.replaceChildren();
        if(o){
          const heading=node(invite,'div','go-row go-ping');
          node(heading,'b','','Harbour Go');node(heading,'span','',state.phase==='hired'?'送達後接客':'新訂單邀請');
          inviteSpeed=node(heading,'b','go-speed');
          card(invite,o);
        }
      }
      if(o)text(inviteSpeed,$('speed').textContent+' km/h');
      invite.hidden=!o||blocked||!focus.hidden;
      if(!focus.hidden){text(time,now);render();}
      if(o||!focus.hidden){
        const panel=focus.hidden?invite:main;
        for(const timer of panel.querySelectorAll('.go-left')){
          const order=p.orders.find(v=>v.id===Number(timer.dataset.id));
          if(order)text(timer,Math.ceil(order.left)+' 秒');
        }
      }
    }
    return {update,close,key,get open(){return !focus.hidden;}};
  }
  return {create};
})();
