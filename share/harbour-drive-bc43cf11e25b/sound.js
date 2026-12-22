/* Unlock driving audio from a menu gesture; the engine starts with the drive. */
window.HKSound=(()=>{
  const Audio=window.AudioContext||window.webkitAudioContext;
  let context,master,engine,tone,pulse,volume,motor,enabled=Boolean(Audio);
  let cycling=false,lastClock=-1,clockSince=0,stalled=false;
  function setup(){
    try{context=new Audio();}catch{context=null;enabled=false;return;}
    motor=null;cycling=false;lastClock=-1;stalled=false;
    context.addEventListener('statechange',recover);
    master=context.createGain();master.gain.value=1;master.connect(context.destination);
    engine=context.createBiquadFilter();engine.type='lowpass';engine.frequency.value=155;engine.Q.value=.65;
    volume=context.createGain();volume.gain.value=0;volume.connect(engine);engine.connect(master);
    tone=context.createOscillator();tone.type='sawtooth';tone.frequency.value=39;tone.connect(volume);tone.start();
    pulse=context.createOscillator();pulse.type='triangle';pulse.frequency.value=19.5;const overtone=context.createGain();overtone.gain.value=.45;pulse.connect(overtone);overtone.connect(volume);pulse.start();
  }
  function resetGraph(){
    const old=context;
    old.removeEventListener('statechange',recover);
    if(old.state!=='closed'){
      master.disconnect();
      old.close().catch(()=>{});
    }
    setup();
  }
  function activate(){
    if(!enabled)return;
    if(!context)setup();
    else if(context.state==='closed'||stalled)resetGraph();
    recover();
  }
  // iOS may interrupt a live context during a call or an output change.
  // A denied automatic resume is retried synchronously on the next gesture.
  function recover(){
    if(!enabled||!context||document.hidden||cycling)return;
    if(context.state==='interrupted'||context.state==='suspended'){
      context.resume().catch(()=>{});
    }
  }
  function gesture(){
    if(context&&enabled&&!document.hidden&&(context.state!=='running'||stalled))activate();
  }
  async function routeChanged(){
    if(!enabled||!context||document.hidden||cycling)return;
    if(context.state!=='running')return recover();
    // Reopen the default output without requesting device or microphone access.
    const current=context;
    cycling=true;
    try{await current.suspend()}catch{}finally{
      if(context===current){cycling=false;recover()}
    }
  }
  document.addEventListener('visibilitychange',recover);
  for(const event of ['pageshow','focus'])window.addEventListener(event,recover);
  for(const event of ['pointerdown','touchend','keydown'])
    window.addEventListener(event,gesture,{capture:true,passive:true});
  window.navigator?.mediaDevices?.addEventListener?.('devicechange',routeChanged);
  function toggle(){
    enabled=Boolean(Audio)&&!enabled;
    if(enabled){
      // Off/on also repairs a silent output whose clock still advances.
      if(context)resetGraph();
      activate();
    }else if(context)master.gain.setTargetAtTime(0,context.currentTime,.055);
    return enabled;
  }
  // Low motor note with two quiet harmonics that also carry on small speakers.
  function createMotor(){
    const rotor=context.createOscillator(),level=context.createGain();
    rotor.setPeriodicWave(context.createPeriodicWave(
      new Float32Array(4),new Float32Array([0,1,.32,.18])));
    rotor.frequency.value=58;level.gain.value=0;
    rotor.connect(level);level.connect(master);rotor.start();
    return {rotor,level};
  }
  function step(speed,throttle,paused,vehicle,brake=false){
    if(!enabled||!context||context.state==='closed')return;
    const kmh=Math.abs(speed)*3.6,t=context.currentTime;
    // Some interrupted outputs still report "running" with a frozen clock.
    // Avoid piling up automation events and rebuild only on user interaction.
    if(!paused&&context.state==='running'&&!document.hidden){
      if(t===lastClock){
        if(performance.now()-clockSince>1500)stalled=true;
        return;
      }
      lastClock=t;clockSince=performance.now();stalled=false;
    }else{
      lastClock=-1;
      if(!paused)return;
    }
    const modelY=vehicle==='modely';
    if(!paused&&(modelY||vehicle==='mifa7')){
      motor??=createMotor();
      volume.gain.setTargetAtTime(0,t,.035);
      const driving=speed<0?brake&&!throttle:throttle&&!brake;
      const moving=Math.min(1,kmh/4);
      const pitch=modelY?66+1.58*kmh/(1+kmh/90):58+1.25*kmh/(1+kmh/120);
      motor.rotor.frequency.setTargetAtTime(pitch,t,.12);
      motor.level.gain.setTargetAtTime(moving*(modelY?(driving?.017:.005):(driving?.021:.0038)),t,.09);
      return;
    }
    if(motor)motor.level.gain.setTargetAtTime(0,t,.035);
    if(paused){volume.gain.setTargetAtTime(0,t,.035);return;}
    const gear=kmh<20?0:kmh<38?1:2;
    const hybrid=vehicle==='hybrid';
    const rev=hybrid?32+Math.min(kmh,80)*.48+(throttle?18:0):33+(kmh-[0,13,26][gear])*1.1+(throttle?13:0);
    const level=hybrid?(throttle?.014+.048*Math.min(1,kmh/28):.004+.019*Math.min(1,kmh/45)):(throttle?.077:.045);
    tone.frequency.setTargetAtTime(rev,t,.12);pulse.frequency.setTargetAtTime(rev*.50,t,.12);engine.frequency.setTargetAtTime(120+rev*(throttle?1.15:.7),t,.13);
    volume.gain.setTargetAtTime(level,t,.1);
  }
  function horn(){
    if(!enabled||context?.state!=='running')return;const t=context.currentTime;
    const g=context.createGain();g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.038,t+.025);g.gain.setValueAtTime(.038,t+.25);g.gain.exponentialRampToValueAtTime(.001,t+.34);g.connect(master);
    for(const hz of [340,423]){const o=context.createOscillator();o.type='triangle';o.frequency.value=hz;o.connect(g);o.start(t);o.stop(t+.35);o.onended=()=>o.disconnect();}
  }
  function note(start,hz,duration,level,type){
    const oscillator=context.createOscillator(),envelope=context.createGain();
    oscillator.type=type;oscillator.frequency.value=hz;
    envelope.gain.setValueAtTime(0,start);
    envelope.gain.linearRampToValueAtTime(level,start+.008);
    envelope.gain.exponentialRampToValueAtTime(.0001,start+duration);
    oscillator.connect(envelope);envelope.connect(master);
    oscillator.onended=()=>{oscillator.disconnect();envelope.disconnect();};
    oscillator.start(start);oscillator.stop(start+duration);
  }
  function invite(){
    if(!enabled||context?.state!=='running')return;
    const t=context.currentTime;
    note(t,830,.16,.095,'sine');
    note(t+.11,1109,.18,.09,'sine');
    note(t+.23,1661,.32,.075,'sine');
  }
  function pickup(){
    if(!enabled||context?.state!=='running')return;
    const t=context.currentTime;
    note(t,587,.13,.10,'triangle');
    note(t+.15,784,.23,.10,'triangle');
  }
  function payment(){
    if(!enabled||context?.state!=='running')return;
    const t=context.currentTime;
    note(t,1319,.085,.085,'sine');
    note(t+.09,1760,.28,.080,'sine');
    note(t+.09,2850,.11,.024,'sine');
  }
  return {activate,toggle,step,horn,invite,pickup,payment,get enabled(){return enabled;}};
})();
