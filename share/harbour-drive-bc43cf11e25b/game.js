(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  async function boot(){
    const wallet=await HKWallet.open();
    const map=window.HKMAP,height=HKWorld.groundSampler(map.terrain),sim=HKDriving.create(map,height);
    const service=HKTaxiService.create(map,sim,Math.random,point=>districtAt(point)[0]),taxi=service.state;
    sim.state.taxi=taxi;sim.state.vehicle=wallet.vehicle;sim.taxiStands=service.stands;sim.tollPoints=service.tollPoints;
    const dayClock=HKDayCycle.createClock();
    const hired=()=>taxi.phase==='hired'||taxi.phase==='pickup'||!!service.platform.queued;
    const signals=HKSignals.create(map);
    let world, preparing;
    const game=$('game'),menu=$('titleMenu'),loading=$('loading');
    const phone=HKScenery.compact&&Math.min(innerWidth,innerHeight)<=600;
    // The title follows the browser. Keep the preferred gameplay orientation
    // independent of graphics presets, even with OS rotation locked.
    const orientationKey='harbour-drive.phone-orientation';
    let portrait=false,drivingLayout=false;
    if(phone)try{portrait=localStorage.getItem(orientationKey)==='portrait';}catch{}
    function syncOrientation(){
      const sideways=drivingLayout&&(portrait?innerWidth>innerHeight:innerHeight>innerWidth);
      if(sideways!==game.classList.contains('sideways'))clearInputs();
      game.classList.toggle('sideways',sideways);
      game.classList.toggle('phone-drive',drivingLayout&&!portrait);
      game.classList.toggle('portrait-drive',drivingLayout&&portrait);
      game.querySelector('.landscape-hint').hidden=portrait;
    }
    function setDrivingLayout(active){
      if(!phone)return;
      drivingLayout=active;
      syncOrientation();
      if(active)world?.resize();
    }
    const syncMenuFilm=HKTitleScenes.create(menu,wallet);
    let started=false,frameId=0,prev=0;
    let dragId=null,dragX=0,dragLook=0;
    const keys={},touch={},held=()=>({throttle:keys.KeyW||keys.ArrowUp||touch.throttle,brake:keys.KeyS||keys.ArrowDown||touch.brake,left:keys.KeyA||keys.ArrowLeft||touch.left,right:keys.KeyD||keys.ArrowRight||touch.right,handbrake:keys.Space});
    let panel='',toastTimer=0,lastCollision=0,arrived=false,uiTimer=0,districtMap=null,lastFocus=null,blockedFrames=0;
    syncOrientation();
    const driverPhone=HKDriverPhone.create(service,dayClock,clearInputs,toast,()=>{
      setGuideStand(null);arrived=false;hud();
      const next=service.platform.queued;
      toast(next?'已預接 · 送達後前往'+next.from.name+'接客':'已接單 · 前往'+taxi.target.name+'接客');
    },(time,status,mark,online)=>world?.setPhoneDisplay(time,status,mark,online));
    function showPixels(){
      if(panel!=='graphics')return;
      const canvas=$('world');
      let w=canvas.clientWidth,h=canvas.clientHeight;
      if(phone&&($('gfxOrientation').value==='portrait'?w>h:w<h))[w,h]=[h,w];
      const ratio=HKScenery.renderRatio(w,h,{resolution:Number($('gfxScale').value)});
      $('gfxPixels').textContent='目標 '+Math.floor(w*ratio)+' × '+Math.floor(h*ratio);
    }
    const menuQuality=$('menuQuality').querySelector('select');
    function applyGraphics(settings){
      const saved=HKScenery.setGraphics(settings);
      menuQuality.value=HKScenery.presetName(HKScenery.graphics);
      world?.resize();blockedFrames=0;
      if(!saved)$('menuGraphics').title='瀏覽器未能儲存，畫質設定只在本次遊戲生效。';
    }
    menuQuality.value=HKScenery.presetName(HKScenery.graphics);
    menuQuality.onchange=()=>applyGraphics(HKScenery.preset(menuQuality.value));
    $('menuGraphics').onclick=openGraphics;
    function openGraphics(){
      if(panel&&panel!=='pause')return;
      showPanel('graphics','GRAPHICS','畫質設定');
      const body=$('panelBody');
      body.append($('graphicsPanel').content.cloneNode(true));
      const controls=body.querySelectorAll('[data-setting]'),modes=body.querySelectorAll('[data-mode]');
      const orientation=$('gfxOrientation');
      orientation.parentElement.hidden=!phone;
      orientation.value=portrait?'portrait':'landscape';
      orientation.onchange=showPixels;
      $('gfxScale').max=HKScenery.maxResolution;
      $('gfxNote').textContent=HKScenery.compact?'倍率以螢幕尺寸為基準，像素設有上限。':'100% 為原有均衡畫質，只調整 3D 畫面。';
      let draft;
      function update(){
        const mode=HKScenery.presetName(draft);
        for(const button of modes)button.setAttribute('aria-pressed',String(mode===button.dataset.mode));
        $('gfxState').textContent=mode==='custom'?'自訂':'';
        for(const control of controls){
          if(control.dataset.setting==='mirror'||control.dataset.setting==='refresh')
            control.disabled=draft.mirrors==='off';
        }
        $('gfxTip').textContent={
          full:'輪流更新看得見的鏡面。',
          eco:'平時減少更新，倒車時恢復正常。',
          center:'只更新中央鏡，兩側保留深色鏡面。',
          off:'已停止所有後視鏡的即時渲染。'
        }[draft.mirrors];
        $('gfxPercent').textContent=draft.resolution+'%';
        $('gfxScale').setAttribute('aria-valuetext',draft.resolution+'%');
        showPixels();
      }
      function load(value){
        draft={...value};
        for(const control of controls)control.value=draft[control.dataset.setting];
        update();
      }
      for(const button of modes)button.onclick=()=>load(HKScenery.preset(button.dataset.mode));
      for(const control of controls)control.oninput=()=>{
        const key=control.dataset.setting;
        draft[key]=typeof draft[key]==='number'?Number(control.value):control.value;
        update();
      };
      $('gfxReset').onclick=()=>load(HKScenery.preset('balanced'));
      $('gfxCancel').onclick=dismissPanel;
      $('gfxApply').onclick=()=>{
        if(phone){
          portrait=orientation.value==='portrait';
          try{localStorage.setItem(orientationKey,orientation.value);}catch{}
          syncOrientation();
        }
        applyGraphics(draft);dismissPanel();
      };
      load(HKScenery.graphics);
    }
    // Fullscreen the document, not the canvas. The rotated map, controls and
    // native dialogs must stay in the same viewport as the street scene.
    const root=document.documentElement;
    const screenElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
    const canExpand=()=>!!((document.fullscreenEnabled&&root.requestFullscreen)||
      (document.webkitFullscreenEnabled&&root.webkitRequestFullscreen));
    const installed=navigator.standalone||matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
    const appleMobile='standalone' in navigator||/iPhone|iPad|iPod/.test(navigator.userAgent);
    const menuScreen=$('menuScreen'),pauseScreen=menuScreen.cloneNode(true);
    pauseScreen.id='pauseScreen';
    function screenGuide(){
      if(panel&&panel!=='pause')return;
      showPanel('screen','HONG KONG TAXI SIMULATOR',appleMobile?'隱藏 Safari 工具列':'全螢幕顯示');
      if(appleMobile){
        $('panelBody').append($('safariGuide').content.cloneNode(true));
      }else{
        const note=document.createElement('p');
        note.textContent=screenElement()?'請使用瀏覽器的退出全螢幕功能。':'瀏覽器未允許全螢幕顯示。請用系統瀏覽器開啟遊戲，或從瀏覽器選單加入主畫面。';
        $('panelBody').append(note);
      }
      const back=menu.hidden?'返回暫停選單':'返回主選單';
      $('closePanel').setAttribute('aria-label',back);
      addButton(back,'primary',dismissPanel);
    }
    function syncScreen(){
      const active=!!screenElement();
      for(const button of [menuScreen,pauseScreen]){
        button.hidden=false;
        button.querySelector('span').textContent=active?'退出全螢幕':canExpand()?'全螢幕':'全螢幕指南';
        button.querySelector('use').setAttribute('href',active?'#i-shrink':'#i-expand');
      }
    }
    async function toggleScreen(){
      if(!screenElement()&&!canExpand()){screenGuide();return;}
      try{
        if(screenElement())await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
        else if(document.fullscreenEnabled&&root.requestFullscreen)await root.requestFullscreen({navigationUI:'hide'});
        else await root.webkitRequestFullscreen();
      }catch{screenGuide();}
    }
    if(HKScenery.compact&&!installed){
      $('closePanel').before(pauseScreen);
      menuScreen.onclick=pauseScreen.onclick=toggleScreen;
      for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>{
        clearInputs();syncScreen();syncOrientation();world?.resize();blockedFrames=0;
      });
      document.addEventListener('webkitfullscreenerror',screenGuide);
      syncScreen();
    }
    const bars=[];for(let i=0;i<18;i++){const bar=document.createElement('i');bars.push(bar);$('meter').append(bar);}
    function toast(msg,seconds=2){$('toast').textContent=msg;$('toast').classList.add('show');toastTimer=seconds;}
    let savedMinute=null;
    function showWallet(){
      $('walletCaption').textContent=wallet.persistent?'餘額':'餘額 · 僅本次';
      $('walletBalance').textContent=HKWallet.format(wallet.balance);
      districtMap?.refreshWallet();
    }
    function applyVehicle(){
      sim.state.vehicle=wallet.vehicle;
      world?.setVehicle(wallet.vehicle.id);
    }
    function settled(result,fare=0,fareFine=0,redLightFine=0,tunnel='隧道',nextStop){
      if(!hired()&&sim.state.vehicle.id!==wallet.vehicle.id)applyVehicle();
      if(result.record.minute>dayClock.totalMinutes)dayClock.startAt(result.record.minute);
      showWallet();
      const messages=[];
      if(fare){
        HKSound.payment();
        messages.push('車資入帳 +'+HKWallet.format(fare));
        if(nextStop)messages.push('下一單 · 前往'+nextStop+'接客');
        else messages.push('可在地圖上免費傳送至最近的的士站。');
      }
      if(result.transferCents)messages.push('已扣傳送費 '+HKWallet.format(result.transferCents));
      if(result.tollCents)messages.push('易通行 · '+tunnel+'已扣 '+HKWallet.format(result.tollCents));
      if(fareFine)messages.push('車資超出參考價上限，罰款 −'+HKWallet.format(fareFine));
      if(redLightFine)messages.push('衝紅燈，罰款 −'+HKWallet.format(redLightFine));
      if(result.fee)messages.push('已扣日租 · '+HKWallet.describeRent(result.record.lastRent));
      if(messages.length)toast(messages.join('　·　'),4);
    }
    function saveDriving(fare=0,fareFine=0,redLightFine=0,checkpointStandId,tollCents=0){
      if(!started||confirmClear.disabled)return;
      const minute=dayClock.totalMinutes;
      savedMinute=Math.floor(minute);
      const tunnel=service.tollName,nextStop=service.platform.queued?.from.name;
      wallet.settle(minute,fare,fareFine+redLightFine,{checkpointStandId,tollCents}).then(result=>{
        if(!handleExternalReset(result))settled(result,fare,fareFine,redLightFine,tunnel,nextStop);
      });
    }
    const restDialog=$('restDialog');
    restDialog.oncancel=event=>event.preventDefault();
    $('waitBtn').onclick=()=>{
      if(panel||!menu.hidden)return;
      if(taxi.phase==='waiting')service.clear();
      else if(service.startWaiting(dayClock.minutes))setGuideStand(taxi.origin);
      hud();
    };
    $('rankGarage').onclick=()=>{if(!panel&&menu.hidden&&!hired()&&service.parkedStand())openGarage();};
    $('restBtn').onclick=async()=>{
      if(panel||!menu.hidden||hired()||taxi.phase==='receipt'||!service.parkedStand())return;
      const wakeMinute=dayClock.totalMinutes+8*60;
      const durationMs=5000;
      panel='rest';
      clearInputs();
      HKSound.step(0,false,true);
      $('restWake').textContent='醒來時間　'+HKDayCycle.format(wakeMinute%1440);
      restDialog.style.setProperty('--rest-duration',durationMs+'ms');
      restDialog.showModal();
      await new Promise(resolve=>setTimeout(resolve,durationMs));
      if(panel!=='rest')return;
      const result=await wallet.settle(wakeMinute);
      if(handleExternalReset(result))return;
      settled(result);
      savedMinute=Math.floor(dayClock.totalMinutes);
      service.clear();
      world.setTime(dayClock.minutes);
      hud();
      restDialog.close();
      panel='';
      prev=performance.now();
      if(!result.fee)toast('已休息 8 小時');
      if(document.hidden)openPause();
      else $('game').focus({preventScroll:true});
    };
    window.addEventListener('pagehide',()=>saveDriving());
    function clearInputs(){dragLook=0;dragId=null;for(const k in keys)delete keys[k];for(const k in touch)delete touch[k];document.querySelectorAll('.touch .active').forEach(b=>b.classList.remove('active'));}
    function closePanel(){districtMap?.close();delete $('overlay').dataset.panel;panel='';$('overlay').hidden=true;menu.inert=false;syncMenuFilm();clearInputs();prev=performance.now();if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});else $('game').focus({preventScroll:true});}
    function showMenu(){
      cancelAnimationFrame(frameId);
      setDrivingLayout(false);
      closePanel();lastFocus=null;
      HKSound.step(sim.state.speed,false,true);
      $('world').inert=true;$('hud').hidden=true;
      $('startLabel').textContent=started?'繼續駕駛':'開始駕駛';
      menu.hidden=false;syncMenuFilm();$('startDrive').focus({preventScroll:true});
    }
    const clearDialog=$('clearSaveDialog'),confirmClear=$('confirmClear'),cancelClear=$('cancelClear');
    function handleExternalReset(result){
      if(result.resetElsewhere)resetToMenu('本機存檔已在另一個分頁重設。');
      return result.resetElsewhere;
    }
    function resetToMenu(message){
      driverPhone.close();started=false;savedMinute=null;
      dayClock.startAt(HKDayCycle.defaultStart);
      service.clear();service.setExploring(false);service.platform.setOnline(false);setGuideStand(null);sim.reset();arrived=false;
      applyVehicle();
      restDialog.close();clearDialog.close();loading.hidden=true;
      showWallet();showMenu();$('saveNotice').textContent=message;
    }
    $('clearSave').onclick=()=>{
      $('saveNotice').textContent='';$('clearSaveError').hidden=true;
      clearDialog.showModal();syncMenuFilm();cancelClear.focus();
    };
    cancelClear.onclick=()=>clearDialog.close();
    clearDialog.oncancel=event=>{if(confirmClear.disabled)event.preventDefault();};
    confirmClear.onclick=async()=>{
      if(confirmClear.disabled||!clearDialog.open)return;
      confirmClear.disabled=cancelClear.disabled=true;
      $('clearSaveError').hidden=true;
      try{
        await wallet.reset();
      }catch{
        $('clearSaveError').textContent='未能清除本機存檔，請再試一次。';
        $('clearSaveError').hidden=false;
        return;
      }finally{
        confirmClear.disabled=cancelClear.disabled=false;
      }
      resetToMenu(wallet.persistent?'本機存檔已清除。':'本次遊戲已重設。瀏覽器儲存空間無法使用。');
    };
    function startDrive(){
      // Keep the departure screen on top while the first frame builds nearby scenery.
      world.setTime(dayClock.minutes);world.frame(0,false);
      menu.hidden=true;closePanel();started=true;
      showSound();$('world').inert=false;$('hud').hidden=false;
      hud();loading.hidden=true;$('game').focus({preventScroll:true});
      prev=performance.now();frameId=requestAnimationFrame(tick);
      if(document.hidden)openPause();
    }
    function showPanel(name,kicker,title){
      driverPhone.close();
      districtMap?.close();$('overlay').dataset.panel=name;clearInputs();if(!panel)lastFocus=document.activeElement;panel=name;menu.inert=true;$('panelKicker').textContent=kicker;$('panelTitle').textContent=title;$('overlay').hidden=false;$('panelBody').replaceChildren();$('closePanel').focus({preventScroll:true});
      $('closePanel').setAttribute('aria-label',name==='map'&&!started?'返回主選單':'關閉');syncMenuFilm();
    }
    function addButton(label,cls,action,parent=$('panelBody')){const el=document.createElement('button');el.textContent=label;el.className=cls;el.onclick=action;parent.append(el);return el;}
    let guideFromPause=false,garageFromPause=false,garageSaving=false;
    function dismissPanel(){
      if(garageSaving)return;
      if((panel==='garage'&&garageFromPause)||(panel==='help'&&guideFromPause)||((panel==='screen'||panel==='graphics')&&menu.hidden)){openPause();return;}
      if(panel==='map'&&!started)setDrivingLayout(false);
      closePanel();
    }
    function openPause(){
      const previousPanel=panel;
      showPanel('pause','HONG KONG TAXI SIMULATOR','駕駛已暫停');
      const p=document.createElement('p');p.className='panelHint';p.textContent=sim.state.roadName+' · '+sim.state.vehicle.name;$('panelBody').append(p);
      if(wallet.lastRent){
        const rent=document.createElement('p');rent.className='panelHint';
        rent.textContent='上次 06:00 扣租 · '+HKWallet.describeRent(wallet.lastRent);$('panelBody').append(rent);
      }
      const actions=document.createElement('div');actions.className='panelActions';$('panelBody').append(actions);
      addButton('繼續駕駛','primary',closePanel,actions);
      const toggle=addButton('探索模式','explore-switch',()=>{
        if(panel!=='pause'||!service.setExploring(!taxi.exploring))return;
        showMode();hud();
      },actions);
      toggle.setAttribute('role','switch');
      toggle.setAttribute('aria-label','探索模式');
      toggle.setAttribute('aria-describedby','exploreNote');
      const note=document.createElement('small');note.id='exploreNote';toggle.append(note);
      function showMode(){
        toggle.disabled=hired();
        toggle.setAttribute('aria-checked',String(taxi.exploring));
        note.textContent=hired()?'載客中，送達後才可開啟。':
          (taxi.phase==='waiting'?'開啟後會取消候客。\n':'')+
          'Harbour Go 停用，退出後需重新上線。\n不接單、免罰款，可穿過路旁設施。\n車租、隧道費及傳送費照常收取。';
      }
      showMode();
      const guide=addButton('駕駛操作指南','subbtn',openHelp,actions);
      addButton('街區地圖','subbtn',openMap,actions);
      const garage=addButton('車庫','subbtn',openGarage,actions);
      const graphics=addButton('畫質設定','subbtn',openGraphics,actions);
      addButton('主選單','subbtn',showMenu,actions);
      if(previousPanel==='graphics')graphics.focus();
      if(previousPanel==='help')guide.focus({preventScroll:true});
      if(previousPanel==='garage')garage.focus();
      if(previousPanel==='screen')pauseScreen.focus({preventScroll:true});
    }
    function openGarage(){
      if(panel&&panel!=='pause')return;
      garageFromPause=panel==='pause';
      const rank=service.parkedStand();
      showPanel('garage','HONG KONG TAXI SIMULATOR','車庫');
      const body=$('panelBody');body.append($('garageScreen').content.cloneNode(true));
      const find=selector=>body.querySelector(selector),options=find('.garage-options');
      const confirm=find('.garage-use'),error=find('.garage-error'),portrait=find('.garage-portrait');
      const close=$('closePanel');close.setAttribute('aria-label',garageFromPause?'返回暫停選單':'返回駕駛');
      let selected=(rank&&rank===guideStand&&guideVehicle)||sim.state.vehicle;
      function preview(vehicle){
        selected=vehicle;error.hidden=true;
        for(const button of options.children)button.setAttribute('aria-pressed',String(button.dataset.vehicle===vehicle.id));
        $('garageName').textContent=vehicle.name;
        find('.garage-body-type').textContent=vehicle.body;
        const figures=HKDriving.performanceFigures(vehicle.id);
        find('.garage-acceleration').textContent=figures.accelerationSeconds.toFixed(1)+' 秒';
        find('.garage-braking').textContent=figures.brakingMetres.toFixed(1)+' 米';
        find('.garage-coasting').textContent=figures.coastingSeconds.toFixed(1)+' 秒';
        const file='garage-'+vehicle.id+'.webp';portrait.src=HKScenery.url(file,'image/webp',file);
        const make=vehicle.make??'Toyota';
        find('.garage-showroom header span').textContent=make;
        portrait.alt=make+' '+vehicle.name+(vehicle.platformOnly?' 私家車':' 市區的士');
        find('.garage-rent').textContent='HK$'+vehicle.dailyRent/100;
        const fee=HKTaxiService.luggageRate/100;
        find('.garage-luggage').textContent=vehicle.luggageChance?'HK$'+fee+'／件':'無附加費';
        find('.garage-terms').textContent=vehicle.platformOnly?'打開手機上線接單，不設站內候客。四個乘客座位，最多兩件收費行李，每件 HK$'+fee+'。':vehicle.compareOfferChance?'較容易接到長程高車資訂單。每程最多可接載兩件收費行李，每件 HK$'+fee+'。':vehicle.luggageChance?'可在的士站接載攜帶大件行李的乘客，每件行李可額外收取 HK$'+fee+'。':'在的士站候客，按跳錶車資結算。';
        const active=vehicle.id===sim.state.vehicle.id;
        const dayLocked=!wallet.canSwitch(dayClock.totalMinutes);
        confirm.disabled=hired()||active||Boolean(rank&&dayLocked);
        if(hired())confirm.textContent='載客中，暫不能換車';
        else if(active)confirm.textContent='使用中';
        else if(!rank)confirm.textContent='前往的士站換車';
        else confirm.textContent=dayLocked?'下個早上 6 時可換車':vehicle.platformOnly?'使用這輛私家車':'使用這輛的士';
      }
      for(const vehicle of HKWallet.vehicles){
        const button=addButton('','garage-option',()=>preview(vehicle),options);
        button.dataset.vehicle=vehicle.id;
        const label=document.createElement('strong'),rent=document.createElement('small');
        label.textContent=vehicle.name;rent.textContent='HK$'+vehicle.dailyRent/100+'／日'+(vehicle.id===sim.state.vehicle.id?' · 使用中':'');
        button.append(label,rent);
      }
      preview(selected);
      confirm.onclick=async()=>{
        if(garageSaving||hired()||panel!=='garage'||confirm.disabled)return;
        if(!service.parkedStand()){openMap({changeTo:selected});return;}
        garageSaving=true;confirm.disabled=close.disabled=true;options.inert=true;error.hidden=true;
        try{
          const result=await wallet.selectVehicle(selected.id,dayClock.totalMinutes);
          if(handleExternalReset(result))return;
          applyVehicle();settled(result);blockedFrames=0;
          if(result.switchBlocked){preview(selected);return;}
          if(taxi.phase==='waiting'||service.platform.online)service.clear();
          guideVehicle=null;
          if(garageFromPause)openPause();
          else{closePanel();hud();toast('已換用 '+sim.state.vehicle.name);}
        }catch{
          error.hidden=false;confirm.disabled=false;confirm.focus();
        }finally{
          garageSaving=false;close.disabled=false;options.inert=false;
        }
      };
    }
    function openSources(){
      showPanel('sources','MAP & MODELS','地圖及模型資料');
      const info=document.createElement('div');info.className='info sourceInfo';info.innerHTML=window.HK_SOURCE_HTML;$('panelBody').append(info);
      for(const a of info.querySelectorAll('a[href$="map.js"]')){
        a.onclick=e=>{e.preventDefault();const url=URL.createObjectURL(new Blob(['window.HKMAP='+JSON.stringify(map)+';'],{type:'text/javascript'}));
          const link=document.createElement('a');link.href=url;link.download='map.js';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
      }
      $('closePanel').setAttribute('aria-label','返回主選單');
      addButton('返回主選單','subbtn',dismissPanel);
    }
    function openHelp(){
      if(panel!=='help')guideFromPause=panel==='pause';
      showPanel('help','DRIVER’S GUIDE','駕駛操作指南');
      $('panelBody').append($('driverGuide').content.cloneNode(true));
      const backLabel=guideFromPause?'返回暫停選單':menu.hidden?'返回駕駛':'返回主選單';
      $('closePanel').setAttribute('aria-label',backLabel);
      addButton(backLabel,'primary',dismissPanel);
    }
    let guideStand=null,guideVehicle=null,rankRetry=0;
    function setGuideStand(stand,vehicle=null){
      guideStand=stand;guideVehicle=vehicle;rankRetry=0;
    }
    $('dismissRankGuide').onclick=()=>{
      if(hired()||taxi.phase==='receipt'||taxi.phase==='waiting'||(guideStand&&service.withinBay(guideStand)))return;
      setGuideStand(null);sim.cancelRoute();arrived=false;
      hud();$('game').focus({preventScroll:true});
    };
    function maintainRankRoute(dt){
      if(!guideStand||hired())return;
      if(service.withinBay(guideStand)){
        // An explorer can leave a visited rank without being routed back to it.
        if(taxi.exploring&&!guideVehicle){
          if(sim.route?.target===guideStand)sim.cancelRoute();
          setGuideStand(null);
        }
        return;
      }
      rankRetry=Math.max(0,rankRetry-dt);
      const r=sim.route,s=sim.state;
      const leftArrival=s.layer!==guideStand.layer||Math.hypot(s.x-guideStand.x,s.z-guideStand.z)>9;
      if(!rankRetry&&(!r||r.target!==guideStand||(r.arrived&&leftArrival))){
        sim.navigate(guideStand);rankRetry=1.5;
      }
    }
    function turnAdvice(r){
      if(!r||r.arrived)return '';
      const turns={'keep-left':'靠左分流','keep-right':'靠右分流','u-turn':'掉頭',right:'右轉',left:'左轉',arrive:'抵達',straight:'直行'};
      return fmt(r.turnDistance)+' 後'+(turns[r.nextTurn]||'直行');
    }
    function updateTask(){
      const r=sim.route,receipt=taxi.phase==='receipt',waiting=taxi.phase==='waiting';
      const parked=hired()||receipt?null:service.parkedStand();
      const stand=parked||guideStand;
      const inBay=!!stand&&service.withinBay(stand);
      let title='',detail='',metric='',estimate='';
      if(receipt){
        title='已送達'+taxi.target.name;metric=HKWallet.format(taxi.totalFare);
        detail=taxi.order?'Harbour Go · 實收入帳':taxi.fine?'超出參考價上限 · 罰款 '+HKWallet.format(taxi.fine):'乘客已下車 · 行程完成';
      }else if(hired()){
        const pickup=taxi.phase==='pickup';
        title=(pickup?'接客 · ':'送乘客前往')+taxi.target.name;
        const near=service.nearDrop(),matching=r?.target===taxi.target;
        metric=matching?'餘下 '+metres(r.remaining):near?'已到達下客位':'';
        const action=pickup?'上':'下';
        detail=near?'請靠邊停定，讓乘客'+action+'車。':matching&&r.arrived?'請駛入綠色'+action+'客位。':turnAdvice(r)||'正在重新規劃行車路線…';
      }else if(stand){
        if(inBay){
          title=waiting?'在'+stand.name+'候客':stand.name;
          if(waiting){
            metric='已等候 '+waitTime(taxi.wait);estimate='預計約 '+taxi.expectedWaitSeconds+' 秒';
            detail='請保持停車，等候乘客上車。';
          }else if(!parked)detail='請在 TAXI 候客位停定。';
          else if(guideVehicle&&stand===guideStand)detail='選「換車」以使用 '+guideVehicle.name+'。';
          else if(sim.state.vehicle.platformOnly)detail=taxi.exploring?'探索中 · Harbour Go 已停用。':service.platform.online?'Harbour Go 在線 · 可打開手機挑單。':'Model Y · 打開手機登入 Harbour Go 接單。';
          else if(taxi.exploring)detail='探索中 · 在暫停選單關閉探索模式即可候客。';
          else if(service.platform.online)detail='Harbour Go 在線 · 打開手機挑單，離線後可在本站候客。';
          else if(!service.openForHire(stand,dayClock.minutes))detail=stand.id==='rank-83'?
            '本站每日 07:00–10:00、16:00–19:00 候客，其他時間可到銅鑼灣道站。':'過海站每日 12:00 至翌日 06:00 候客，可到附近時代廣場站接單。';
        }else{
          title='前往'+stand.name+(guideVehicle?'換車':taxi.exploring||sim.state.vehicle.platformOnly?'':'載客或休息');
          const matching=r?.target===stand;
          if(matching){
            // The navigation line ends at the street centre. In the final
            // approach include the remaining distance into the parking bay.
            const toBay=sim.state.layer===stand.layer?Math.hypot(sim.state.x-stand.x,sim.state.z-stand.z):Infinity;
            const remaining=toBay<25?Math.max(r.remaining,toBay):r.remaining;
            metric='餘下 '+metres(remaining);
          }
          detail=matching&&r.arrived?'駛入地上的 TAXI 候客位並停定。':turnAdvice(r)||'正在重新規劃行車路線…';
        }
      }else if(r){
        title='前往'+r.target.name;metric=r.arrived?'已抵達':'餘下 '+metres(r.remaining);detail=turnAdvice(r);
        if(r.arrived&&!arrived){arrived=true;toast('已抵達 · '+r.target.name,3);}
      }
      if(hired()||receipt){
        const fees=[];
        if(taxi.order){
          const o=taxi.order;
          if(receipt)fees.push('一口價 '+HKWallet.format(o.fare),'平台 15% −'+HKWallet.format(o.commission));
          else fees.push('Harbour Go '+o.rate.toFixed(2)+'×','扣佣後 '+HKWallet.format(o.net));
        }else if(receipt&&(taxi.luggage||taxi.tunnelFee))fees.push('跳錶 '+HKWallet.format(taxi.fare));
        if(taxi.luggage)fees.push('行李 '+taxi.luggage+' 件 +'+HKWallet.format(taxi.luggageFee));
        if(taxi.phase!=='pickup'&&(taxi.tunnelFee||(!receipt&&taxi.oppositeShore))){
          const expected=taxi.tunnelFee===0;
          const tunnel=expected?(HKTaxiService.crossingName(r)||'隧道'):taxi.tunnelName;
          fees.push((expected?'預計':'')+tunnel+'費'+' '+HKWallet.format(expected?HKTaxiService.harbourToll:taxi.tunnelFee));
          fees.push(taxi.returnFeeWaived?'回程費豁免':(expected?'預計回程費':'回程費')+' '+HKWallet.format(HKTaxiService.returnSurcharge));
        }
        estimate=fees.join(' · ');
      }
      $('rankGuide').hidden=!title;
      $('rankGuide').classList.toggle('explore-bay',taxi.exploring&&!!parked&&!guideVehicle);
      for(const [id,value] of [['guideStandName',title],['guideStandDistance',metric],['guideStandEstimate',estimate],['guideStandAction',detail]]){
        if($(id).textContent!==value)$(id).textContent=value;
      }
      $('rankActions').hidden=!parked;
      const waitBtn=$('waitBtn');
      waitBtn.hidden=taxi.exploring||service.platform.online||!!sim.state.vehicle.platformOnly;
      const disabled=taxi.exploring||!service.openForHire(parked,dayClock.minutes);
      if(waitBtn.disabled!==disabled)waitBtn.disabled=disabled;
      if(waitBtn.getAttribute('aria-pressed')!==String(waiting)){
        waitBtn.setAttribute('aria-pressed',String(waiting));
        waitBtn.textContent=waiting?'取消候客':'開始候客';
      }
      const dismiss=$('dismissRankGuide');dismiss.hidden=hired()||receipt||inBay;
      const label=stand?'關閉候客指引':'取消導航';
      dismiss.title=label;dismiss.setAttribute('aria-label',label);
    }
    async function departStand(stand,transferCents,shift,changeTo=null,crossHarbour=false){
      if(panel!=='map'||!service.stands.includes(stand))return;
      if(transferCents===null)return;
      if(hired()){toast('載客中 · 請先完成行程');return;}
      if(!started)HKSound.activate();
      panel='departure';cancelAnimationFrame(frameId);clearInputs();HKSound.step(0,false,true);
      $('loadingText').textContent='正在載入'+stand.name+'的街景…';
      loading.classList.add('departing');loading.hidden=false;menu.hidden=true;syncMenuFilm();
      $('overlay').hidden=true;$('hud').hidden=true;$('world').inert=true;
      loading.focus({preventScroll:true});
      let result;
      try{
        // A frame between these callbacks lets the browser paint before synchronous 3D work.
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        if(panel!=='departure')return;
        await ensureWorld();
        await world.prepareDeparture(stand.x,stand.z);
        if(panel!=='departure')return;
        const checkpointStandId=crossHarbour?stand.id:undefined;
        result=shift
          ?await wallet.start(shift.minutes,shift.savedMinute,transferCents,shift.checkpoint,checkpointStandId)
          :await wallet.settle(dayClock.totalMinutes,0,0,{transferCents,checkpointStandId});
        if(handleExternalReset(result))return;
      }catch(error){
        console.error(error);
        panel='map';menu.hidden=started;$('hud').hidden=!started;$('world').inert=!started;
        $('overlay').hidden=false;loading.hidden=true;
        const status=$('panelBody').querySelector('.dm-distance');
        if(status){status.setAttribute('role','alert');status.textContent='暫時未能載入站點，請再試一次。';}
        const retry=$('panelBody').querySelector(shift?'.dm-card .dm-nav':'.dm-card .dm-depart');
        (retry||$('closePanel')).focus({preventScroll:true});
        if(started){blockedFrames=2;prev=performance.now();frameId=requestAnimationFrame(tick);}
        return;
      }
      if(result.insufficientFunds||result.checkpointChanged){
        loading.hidden=true;menu.hidden=started;$('hud').hidden=!started;$('world').inert=!started;
        showWallet();openMap({changeTo});
        const notice=document.createElement('p');notice.className='dm-transfer-note';notice.setAttribute('role','alert');
        notice.textContent=result.checkpointChanged?'另一分頁已完成行程，出發站已更新。':'餘額不足，可免費傳送至最近的士站。';
        $('panelBody').querySelector('.dm-find').append(notice);
        if(started){blockedFrames=2;prev=performance.now();frameId=requestAnimationFrame(tick);}
        return;
      }
      dayClock.startAt(result.record.minute);savedMinute=Math.floor(dayClock.totalMinutes);
      applyVehicle();
      service.clear();sim.reset(stand);
      if(taxi.exploring&&!changeTo)setGuideStand(null);
      else{sim.navigate(stand,stand.anchor);setGuideStand(stand,changeTo);}
      world.resetCamera();arrived=false;
      $('saveNotice').textContent='';startDrive();
      toast('已抵達起點 · '+stand.name);
      settled(result);
    }
    const atlas=HKCartography.create(map,sim);
    const drawMiniMap=HKDistrictMap.createMini($('mini'),$('miniPins'),atlas,sim);
    function openMap({changeTo=null}={}){
      if(started&&HKScenery.compact)world.stream.pauseForMap(sim.state.x,sim.state.z);
      showPanel('map','',started?'街區地圖':'選擇出發的士站');
      $('closePanel').dataset.back=started?'返回駕駛':'返回主選單';
      districtMap??=HKDistrictMap.create(map,sim,atlas);
      if(!started){
        // Scene creation can block input for hundreds of milliseconds per batch.
        // Keep selection interactive. Departure already paints a loading screen first.
        const savedMinuteOnMap=wallet.minute,checkpoint=wallet.checkpointStandId;
        const current=service.stands.find(s=>s.id===checkpoint)||service.nearestStand()?.stand;
        const transfers=service.standTransfers(current);
        districtMap.open($('panelBody'),{savedMinute:savedMinuteOnMap,vehicleId:wallet.vehicle.id,peakRent:wallet.peakRent,
          nearest:transfers.nearest,price:transfers.price,crossHarbour:transfers.crossHarbour,balance:()=>wallet.balance,
          pickStand:(stand,minutes)=>departStand(stand,transfers.price(stand),{minutes,savedMinute:savedMinuteOnMap,checkpoint},null,transfers.crossHarbour(stand))});
        return;
      }
      const transfers=hired()?null:service.standTransfers();
      districtMap.open($('panelBody'),{close:closePanel,departStand:stand=>departStand(stand,transfers?.price(stand)??null,null,changeTo,transfers?.crossHarbour(stand)),
        forVehicleChange:!!changeTo,hired:hired(),exploring:taxi.exploring,nearest:transfers?.nearest,price:transfers?.price,crossHarbour:transfers?.crossHarbour,balance:()=>wallet.balance,navigate:place=>{
        if(hired())return false;
        const r=sim.navigate(place);
        if(!r)return false;
        setGuideStand(service.stands.includes(place)?place:null,changeTo);
        arrived=false;closePanel();hud();toast(r.arrived?'已在目的地附近':'開始導航 · '+r.target.name);return true;
      }});
    }
    $('startDrive').onclick=()=>{
      if(menu.hidden||panel)return;
      HKSound.activate();setDrivingLayout(true);
      if(started)startDrive();else openMap();
    };
    $('menuHelp').onclick=openHelp;$('menuSources').onclick=openSources;
    $('miniBtn').onclick=openMap;$('helpBtn').onclick=openHelp;$('pauseBtn').onclick=openPause;$('closePanel').onclick=dismissPanel;$('overlay').onclick=e=>{if(e.target===$('overlay'))dismissPanel();};
    function showSound(){
      const on=HKSound.enabled,button=$('soundBtn'),label=(on?'關閉':'開啟')+'聲音 (V)';
      button.querySelector('use').setAttribute('href',on?'#i-sound':'#i-mute');button.setAttribute('aria-pressed',String(on));
      button.setAttribute('aria-label',label);button.title=label;
    }
    function toggleSound(){
      const on=HKSound.toggle();showSound();toast(on?'聲音已開啟 · B 響號':'聲音已關閉');
    }
    $('soundBtn').onclick=toggleSound;
    const headlightSelect=$('headlights'),headlightControl=$('headlightControl');
    function showHeadlights(){
      const mode=world.headlightMode,on=world.headlightsOn;
      headlightSelect.value=mode;
      headlightControl.classList.toggle('lit',on);
      headlightControl.querySelector('small').hidden=mode!=='auto';
      headlightControl.title=headlightSelect.selectedOptions[0].text+' · '+(on?'已開':'已關')+' (L)';
    }
    function setHeadlights(mode){
      world.setHeadlights(mode);showHeadlights();
      toast('車燈 · '+headlightSelect.selectedOptions[0].text);
    }
    headlightSelect.onchange=()=>{setHeadlights(headlightSelect.value);$('game').focus({preventScroll:true});};
    function switchView(){toast(world.cameraMode());hud();}
    $('viewBtn').onclick=switchView;
    const touchScreen=matchMedia('(any-pointer: coarse)');
    function guardDrivingGesture(e){
      if(!touchScreen.matches||!started||!menu.hidden||panel)return;
      const element=e.target.nodeType===Node.ELEMENT_NODE?e.target:e.target.parentElement;
      if(!element?.closest('input,textarea,select,[contenteditable]'))e.preventDefault();
    }
    $('game').addEventListener('selectstart',guardDrivingGesture);
    $('game').addEventListener('contextmenu',guardDrivingGesture);
    for(const b of document.querySelectorAll('[data-key]')){
      b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch[b.dataset.key]=true;b.classList.add('active');};
      b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{touch[b.dataset.key]=false;b.classList.remove('active');};
    }
    const driveKeys=['KeyW','KeyS','KeyA','KeyD','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE'];
    window.addEventListener('keydown',e=>{
      if(panel==='rest'||panel==='departure')return;
      if(e.defaultPrevented||e.isComposing||e.keyCode===229||e.metaKey||e.ctrlKey||e.altKey)return;
      if(panel&&e.code==='Tab'){const focusable=[...$('overlay').querySelectorAll('button:not(:disabled),input,select,summary,a[href],[tabindex="0"]')].filter(el=>el.tabIndex>=0&&el.getClientRects().length);if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus();}return;}
      if(!menu.hidden){
        if(panel&&e.code==='Escape'){e.preventDefault();dismissPanel();}
        return;
      }
      if(panel==='map'&&e.target instanceof HTMLInputElement&&e.code!=='Escape')return;
      if(!panel&&driverPhone.key(e))return;
      if(e.target===headlightSelect&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Enter','Home','End'].includes(e.code))return;
      if(e.code==='Space'&&e.target.closest?.('#rankGuide button'))return;
      if(!panel&&driveKeys.includes(e.code)){e.preventDefault();keys[e.code]=true;return;}
      if(e.repeat)return;
      if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();if(panel)dismissPanel();else openPause();return;}
      if(panel==='garage'||panel==='graphics')return;
      if(e.code==='KeyM'){e.preventDefault();if(panel==='map')closePanel();else openMap();return;}
      if(e.code==='KeyH'){if(panel==='help')dismissPanel();else openHelp();return;}
      if(panel)return;
      if(e.code==='KeyL')setHeadlights(e.shiftKey?'auto':world.headlightsOn?'off':'on');
      if(e.code==='KeyV')toggleSound();
      if(e.code==='KeyB')HKSound.horn();
      if(e.code==='KeyC')switchView();
      if(e.code==='Equal'||e.code==='NumpadAdd')world.zoomBy(.87);
      if(e.code==='Minus'||e.code==='NumpadSubtract')world.zoomBy(1.15);
    });
    window.addEventListener('keyup',e=>{delete keys[e.code];});
    window.addEventListener('blur',clearInputs);document.addEventListener('visibilitychange',()=>{
      clearInputs();
      if(document.hidden)saveDriving();
      if(document.hidden&&menu.hidden&&!panel)openPause();
    });
    $('world').addEventListener('wheel',e=>{e.preventDefault();if(!panel)world.zoomBy(Math.exp(Math.max(-.15,Math.min(.15,e.deltaY*.003))));},{passive:false});
    const windscreen=$('world');
    const lookX=e=>game.classList.contains('sideways')?(portrait?-e.clientY:e.clientY):e.clientX;
    windscreen.addEventListener('pointerdown',e=>{
      $('game').focus({preventScroll:true});
      if(panel||!['driver','chase'].includes(windscreen.dataset.view)||e.button!==0||dragId!==null)return;
      dragId=e.pointerId;dragX=lookX(e);dragLook=0;windscreen.setPointerCapture(dragId);
    });
    windscreen.addEventListener('pointermove',e=>{
      if(e.pointerId!==dragId)return;
      const x=lookX(e);
      if(windscreen.dataset.view==='chase'){world.orbitCar((x-dragX)*.009);dragX=x;return;}
      dragLook=Math.max(-1,Math.min(1,(dragX-x)/Math.min(190,windscreen.clientWidth*.31)));
    });
    const endLook=e=>{if(e.pointerId===dragId){dragId=null;dragLook=0;}};
    for(const event of ['pointerup','pointercancel','lostpointercapture'])windscreen.addEventListener(event,endLook);
    const fmt=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.round(m)+' m';
    const distanceNumber=new Intl.NumberFormat('en-HK',{maximumFractionDigits:0});
    const metres=m=>distanceNumber.format(m)+' m';
    const waitTime=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds)%60).padStart(2,'0');
    let shownPhase,shownFare;
    const districtName=document.querySelector('.district b'),districtEn=document.querySelector('.district span');
    function hudText(node,value){
      const text=String(value);
      if(node.textContent!==text)node.textContent=text;
    }
    const edgeReturn=$('edgeReturn');
    edgeReturn.onclick=()=>{
      if(panel||!sim.atBoundaryReturn())return;
      if(!sim.returnFromBoundary()){toast('請稍候，西行線有車');return;}
      clearInputs();world.resetCamera();arrived=false;edgeReturn.hidden=true;
      toast('已返回東區走廊西行線');
    };
    function districtAt(s){
      const inTaiKokTsui=window.HKTaiKokTsui && window.HKTaiGuide?.contains(s.x,s.z);
      const cultural=window.HKWestKowloon&&s.x< -810&&s.z> -747;
      const westKowloon=window.HKWestKowloon&&s.x< -365&&s.z< -680&&s.z> -1600;
      return s.layer===-13?['東區海底隧道（東隧）','EASTERN HARBOUR CROSSING']:
        s.layer===-5?['海底隧道（紅隧）','CROSS-HARBOUR TUNNEL']:
        s.layer===-12?['中環及灣仔繞道','CENTRAL–WAN CHAI BYPASS']:
        s.layer===-7?['西區海底隧道','WESTERN HARBOUR CROSSING']:window.HKWTSEightGuide?.districtAt(s.x,s.z)??window.HKKowloonSevenGuide?.districtAt(s.x,s.z)??window.HKKowloonElevenGuide?.districtAt(s.x,s.z)??window.HKSSPSixGuide?.districtAt(s.x,s.z)??window.HKKennedyTownGuide?.districtAt(s.x,s.z)??window.HKFourShunGuide?.districtAt(s.x,s.z)??window.HKYauTongGuide?.districtAt(s.x,s.z)??window.HKLamTinGuide?.districtAt(s.x,s.z)??window.HKSauMauPingGuide?.districtAt(s.x,s.z)??window.HKKwunTongGuide?.districtAt(s.x,s.z)??window.HKNgauTauKokGuide?.districtAt(s.x,s.z)??window.HKJordanValleyGuide?.districtAt(s.x,s.z)??window.HKKowloonBayGuide?.districtAt(s.x,s.z)??window.HKNgauChiWanGuide?.districtAt(s.x,s.z)??window.HKTszWanShanGuide?.districtAt(s.x,s.z)??window.HKDiamondHillGuide?.districtAt(s.x,s.z)??window.HKSanPoKongGuide?.districtAt(s.x,s.z)??window.HKWongTaiSinGuide?.districtAt(s.x,s.z)??window.HKLokFuGuide?.districtAt(s.x,s.z)??window.HKStonecuttersGuide?.districtAt(s.x,s.z)??window.HKLaiChiKokGuide?.districtAt(s.x,s.z)??window.HKCheungShaWanGuide?.districtAt(s.x,s.z)??window.HKShekKipMeiGuide?.districtAt(s.x,s.z)??window.HKShamShuiPoGuide?.districtAt(s.x,s.z)??window.HKKaiTakGuide?.districtAt(s.x,s.z)??window.HKKowloonTongGuide?.districtAt(s.x,s.z)??window.HKKowloonCityGuide?.districtAt(s.x,s.z)??window.HKYTMGuide?.districtAt(s.x,s.z)??window.HKHoManTinGuide?.districtAt(s.x,s.z)??window.HKToKwaWanGuide?.districtAt(s.x,s.z)??(window.HKTsimGuide?.east(s.x,s.z)?['尖沙咀東','TSIM SHA TSUI EAST']:window.HKHungGuide?.districtAt(s.x,s.z))??(cultural?['西九文化區','WEST KOWLOON CULTURAL DISTRICT']:westKowloon?['西九龍','WEST KOWLOON']:inTaiKokTsui?['大角咀','TAI KOK TSUI']:window.HKYauGuide?.contains(s.x,s.z)?['油麻地','YAU MA TEI']:window.HKJordanGuide?.contains(s.x,s.z)?['佐敦','JORDAN']:s.z>-955?['尖沙咀','TSIM SHA TSUI']:s.z>-1490?['佐敦','JORDAN']:s.z>-2140?['油麻地','YAU MA TEI']:!window.HKMKGuide.prince(s.x,s.z)?['旺角','MONG KOK']:['太子','PRINCE EDWARD']);
    }
    function hud(){
      const time=HKDayCycle.format(dayClock.minutes);
      if($('gameTime').textContent!==time)$('gameTime').textContent=time;
      if(headlightSelect.value!==world.headlightMode||headlightControl.classList.contains('lit')!==world.headlightsOn)showHeadlights();
      shownPhase=taxi.phase;shownFare=taxi.fare;
      // Read the map dimensions before changing text that can trigger layout.
      if(panel!=='map')drawMiniMap();
      const s=sim.state,v=Math.round(Math.abs(s.speed)*3.6);
      const atEdge=sim.atBoundaryReturn();
      if(edgeReturn.hidden===atEdge)edgeReturn.hidden=!atEdge;
      if(atEdge){
        edgeReturn.disabled=Math.abs(s.speed)>.1;
        hudText(edgeReturn,edgeReturn.disabled?'前方為西灣河地圖邊界 · 停車可返回西行線':'西灣河地圖邊界 · 返回西行線');
      }
      hudText($('speed'),v);hudText($('gear'),s.gear);
      driverPhone.update(time,!!panel);
      hudText($('streetName'),s.roadName);hudText($('streetEn'),s.roadEn);
      hudText($('odo').firstChild,(s.odometer/1000).toFixed(2)+' ');
      bars.forEach((el,i)=>el.classList.toggle('on',i<Math.ceil(v/120*bars.length)));
      const district=districtAt(s);
      hudText(districtName,district[0]);hudText(districtEn,district[1]);
      const signal=world.currentSignal;
      $('signalHUD').hidden=!signal;
      if(signal){
        const text={red:'紅燈 · 停車',amber:'黃燈 · 準備停車',redAmber:'紅黃燈 · 保持停車',green:'綠燈 · 可以通行'};
        if($('signalHUD').dataset.phase!==signal.phase){
          $('signalTower').dataset.phase=signal.phase;$('signalHUD').dataset.phase=signal.phase;
        }
        hudText($('signalAdvice'),text[signal.phase]);
        hudText($('signalMetres'),Math.max(0,Math.round(signal.distance)));
      }
      const waiting=taxi.phase==='waiting',receipt=taxi.phase==='receipt',money=HKWallet.format(receipt?taxi.totalFare:taxi.order?.fare??taxi.fare);
      updateTask();
      hudText($('vehicleClass'),s.vehicle.platformOnly?'Model Y':'市區的士');
      hudText($('taxiBadge'),taxi.exploring?'探索':taxi.phase==='pickup'?'接客':hired()?'載客':waiting?'候客':service.platform.online?'在線':s.vehicle.platformOnly?'離線':'空車');
      $('taxiBadge').classList.toggle('exploring',taxi.exploring);
      $('taxiReadout').hidden=!hired()&&!receipt;
      hudText($('taxiCaption'),receipt?(taxi.order?'本程實收':'本程車資'):taxi.order?'一口價':'跳錶車資');
      hudText($('taxiValue'),money);
      $('referenceReadout').hidden=!!taxi.order||(!hired()&&!receipt);
      if(!taxi.order&&(hired()||receipt))hudText($('referenceValue'),HKWallet.formatRange(taxi.minimumFare,taxi.referenceFare));

    }
    window.addEventListener('resize',()=>{syncOrientation();showPixels();blockedFrames=0;});
    function ensureWorld(){
      if(!preparing)preparing=prepareWorld().catch(error=>{preparing=null;throw error;});
      return preparing;
    }
    async function prepareWorld(){
      window.HK_BASE_GROUNDS=await HKScenery.loadOverviews(HK_GROUND_TILES);
      const canvas=$('world');
      const initializeDriver=await HKWorld.prepare(canvas,map,sim,signals,height);
      world=HKWorld.create(canvas,map,sim,signals,height,initializeDriver);
    }
    showWallet();loading.hidden=true;showMenu();
    let lastTickMs=0;
    function tick(now){
      const tickStart=performance.now();
      const elapsed=Math.max(0,(now-prev)/1000),dt=Math.min(.10,elapsed);prev=now;
      const input=driverPhone.open?{handbrake:true}:held();
      if(!panel){
        dayClock.advance(elapsed);world.setTime(dayClock.minutes);
        signals.step(dt);sim.step(dt,input);
        const event=service.step(elapsed,dayClock.minutes);
        maintainRankRoute(elapsed);
        if(event==='invite')HKSound.invite();
        if(event==='nextPickup'){setGuideStand(null);arrived=false;}
        if(event==='pickupFailed')toast('未能規劃下一單接客路線，已恢復在線等單');
        if(event==='pickup'){setGuideStand(null);arrived=false;HKSound.pickup();toast('乘客已上車 · 前往'+taxi.target.name,4);}
        world.frame(dt,true,input.brake||input.handbrake,(keys.KeyQ?1:0)-(keys.KeyE?1:0)+dragLook,elapsed,lastTickMs,tickStart);blockedFrames=0;
        const redLightFine=world.redCrossed?service.fineCents():0;
        if(world.redCrossed&&!taxi.exploring&&!redLightFine)toast('已越過紅燈停止線',2.4);
        const toll=service.tollThisStep;
        if(event==='complete')saveDriving(taxi.totalFare,taxi.fine,redLightFine,taxi.returnStand?.id,toll);
        else if(toll||redLightFine||Math.floor(dayClock.totalMinutes)!==savedMinute)saveDriving(0,0,redLightFine,undefined,toll);
      }
      else if(!(panel==='map'&&HKScenery.compact)&&blockedFrames++<2)world.frame(0,false);
      uiTimer-=dt;if(uiTimer<=0||taxi.phase!==shownPhase||taxi.fare!==shownFare){
        uiTimer=.09;hud();HKSound.step(sim.state.speed,input.throttle,!!panel,sim.state.vehicle.id,input.brake);
      }
      if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('toast').classList.remove('show');}
      if(!panel&&!world.redCrossed&&sim.state.collision&&now-lastCollision>4200){
        const message={post:'已碰到路旁設施 · 可倒車調整',traffic:'前方有車 · 請煞車',building:'已碰到建築 · 可倒車調整',water:'已到水邊',boundary:'已到地圖邊界',deck:'已到橋面邊緣',barrier:'已到地道護牆',headroom:'橋下空間不足 · 請倒車'};
        toast(message[sim.state.collisionKind]);lastCollision=now;
      }
      lastTickMs=performance.now()-tickStart;
      frameId=requestAnimationFrame(tick);
    }
  }
  window.addEventListener('load',()=>requestAnimationFrame(()=>setTimeout(async()=>{
    try{
      await boot();
    }catch(err){console.error(err);$('loadingText').textContent='無法載入 3D 街景。請使用已開啟 WebGL 的 Chrome、Safari 或 Edge，並保持遊戲檔案在同一資料夾。';}
  },16)));
})();
