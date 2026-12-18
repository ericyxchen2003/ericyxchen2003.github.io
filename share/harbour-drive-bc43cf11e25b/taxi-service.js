/* Stand detection, driver-initiated pickup and the two-rate Hong Kong urban taximeter. */
window.HKTaxiService=(()=>{
  'use strict';
  const stopped=.12;
  const daytime={mean:10,max:20},overnight={mean:20,max:40};
  const luggageRate=600; // HK cents per piece, separate from the meter.
  const harbourToll=2500,returnSurcharge=2500;
  const ordinaryCrossHarbourChance=.10;
  const crossings=new Map([[-5,'紅隧'],[-7,'西隧'],[-13,'東隧']]);
  function crossingName(route){
    const layer=route?.layers.find(l=>crossings.has(l));
    return crossings.get(layer)||'';
  }
  function harbourTollPoints(map){
    const points=[];
    // WHC charges on approach. Both CHT readers are on the Hung Hom side,
    // between the tube and the interchange, one per direction. Both EHC
    // readers are in the open cutting on the Lam Tin side.
    for(const id of ['k1195057118','kdt1195057157',247846256,45740986,
      'kdt758594177','kdt758594176']){
      const road=map.roads.find(r=>r.id===id);
      if(!road)continue;
      // Keep the whole gantry clear of the roof and the layer transition.
      const i=road.l===-5?Math.floor((road.p.length-1)/2):0;
      const a=road.p[i],b=road.p[i+1],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
      points.push({road,name:crossings.get(road.l),x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,dx:dx/length,dz:dz/length});
    }
    return points;
  }
  function drawFineCents(random=Math.random){
    return random()<.5?5000:0;
  }
  function fareCents(fastMetres,slowSeconds){
    // Distance starts its next band just beyond the included distance. A minute
    // of low-speed operation contributes one increment, including in the flagfall.
    const excess=Math.max(0,fastMetres-2000);
    const units=slowSeconds/60+excess/200;
    const ticks=excess>0?Math.ceil(units-1e-9):Math.floor(units+1e-9);
    return 2900+210*Math.min(35,ticks)+140*Math.max(0,ticks-35);
  }
  function create(map,sim,random=Math.random){
    const car=sim.state,stands=[],buildings=[],seen=new Set();
    for(const [id,title,alias,en,,,roadId,layout,kind] of HKTaxiRankRows){
      const road=map.roads.find(r=>r.id===roadId);
      if(!road||!layout)continue;
      const [index,along,side,offset]=layout,a=road.p[index-1],b=road.p[index];
      if(!a||!b)continue;
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const anchor=sim.nearestRoad(a[0]+(b[0]-a[0])*along/len,a[1]+(b[1]-a[1])*along/len,
        s=>s.road===road&&(s.forward||s.reverse));
      if(!anchor)continue;
      const s=anchor.segment,dir=s.one||side,yaw=Math.atan2(s.dx*dir,-s.dz*dir);
      const x=anchor.x+s.dz*side*offset,z=anchor.z-s.dx*side*offset;
      const crossHarbour=kind==='crossHarbour';
      stands.push({id:'rank-'+id,name:title+(crossHarbour?'過海的士站':'的士站'),alias,
        en:en+(crossHarbour?' · Cross-harbour Taxi Stand':' · Taxi Stand'),crossHarbour,x,z,anchor,yaw,side,offset,
        layer:s.layer,parking:{x,z,yaw,layer:s.layer}});
    }
    // A curated forecourt supersedes the generic nearest ground-floor frontage.
    const curated=id=>/^(fsn-|ytg-|ltm-|smp-|kwt-|ntk-|jv-|hill-|ml-|soho-|tps-|wc-|ep-|cb-|wx-|th-|hv-|jl-)/.test(id)||id.startsWith('adm-')||id.startsWith('cen-')||id.startsWith('sw-')||id.startsWith('syp-')||id.startsWith('kdt-')||id.startsWith('we-')||id.startsWith('ncw-')||id.startsWith('tws-')||id.startsWith('dh-')||id.startsWith('spk-')||id.startsWith('wts-')||id.startsWith('lf-')||id.startsWith('kh-')||id.startsWith('kw-')||id.startsWith('kai-')||id.startsWith('hmt-')||id.startsWith('tkw-')||id.startsWith('hhr-')||id.startsWith('kc-')||id.startsWith('kt-');
    for(const p of sim.places||[])if(curated(p.id)){
      seen.add(p.name);
      if(p.id==='syp-magistracy')seen.add('西區裁判法院');
    }
    const districtDoors={...window.HKKowloonElevenGuide?.arrivals,...window.HKWongTaiSinGuide?.arrivals,...window.HKLokFuGuide?.arrivals};
    for(const b of map.buildings){
      const name=(b.n||b.en||'').trim();
      if(b.foundation||!b.p?.length||!name||seen.has(name)||/^(第?[\dA-Z]+[座號]?|BLOCK\s+[A-Z\d]+)$/i.test(name))continue;
      if(districtDoors[name.normalize('NFKC').toLowerCase()])continue;
      seen.add(name);buildings.push(b);
    }
    for(const place of sim.places||[]){
      if(curated(place.id)||place.id.startsWith('six-')||place.id.startsWith('sci-')||place.id.startsWith('kb-')||place.id.startsWith('stt-')||place.id.startsWith('th-')||place.id.startsWith('ep-'))buildings.push({p:[[place.x,place.z]],publicStop:place});
    }
    const onIsland=(x,z)=>window.HKKennedyTown?.onIsland(x,z)??false;
    const pools=[[],[]];
    for(const b of buildings)pools[Number(onIsland(...b.p[0]))].push(b);
    // Resolve frontage lazily. Footprint edge midpoints pick the side of the
    // building adjoining a street. Parking and routing use the same road anchor.
    const frontages=new Map();
    function frontage(b){
      if(frontages.has(b))return frontages.get(b);
      if(b.publicStop){
        const place=b.publicStop,hit=sim.mapPoint(place.x,place.z,place.name,place.en,place.street);
        if(!hit)return null;
        const a=hit.anchor,s=a.segment,dir=s.one||1,yaw=Math.atan2(dir*s.dx,-dir*s.dz),offset=dir*Math.max(0,s.half-1.1);
        const x=a.x+s.dz*offset,z=a.z-s.dx*offset;
        const stop=sim.canOccupy(x,z,yaw,s.layer)?{...hit,x,z,yaw,layer:s.layer,buildingId:place.id}:null;
        frontages.set(b,stop);return stop;
      }
      const edges=b.p.map((a,i)=>{const e=b.p[(i+1)%b.p.length];return {x:(a[0]+e[0])/2,z:(a[1]+e[1])/2,len:Math.hypot(a[0]-e[0],a[1]-e[1])};});
      const options=[];
      for(const edge of edges.sort((a,b)=>b.len-a.len).slice(0,4)){
        const p=sim.mapPoint(edge.x,edge.z,b.n||b.en,b.en||'');
        if(!p||p.anchor.distance>40||/(_link|motorway|trunk)/.test(p.anchor.road.cls)||p.anchor.road.bore)continue;
        const a=p.anchor,s=a.segment,side=(edge.x-a.x)*s.dz-(edge.z-a.z)*s.dx>=0?1:-1;
        // Separated carriageways were already selected by the footprint. For
        // two-way streets choose the direction with this kerb on the left.
        const dir=s.one||side,yaw=Math.atan2(s.dx*dir,-s.dz*dir);
        for(const offset of [Math.max(0,s.half-1.4),s.half*.3,0]){
          const x=a.x+s.dz*side*offset,z=a.z-s.dx*side*offset;
          if(!sim.canOccupy(x,z,yaw,s.layer))continue;
          options.push({...p,x,z,buildingId:b.id,yaw,layer:s.layer,score:Math.hypot(x-edge.x,z-edge.z)});break;
        }
      }
      const best=options.sort((a,b)=>a.score-b.score)[0]||null;
      frontages.set(b,best);return best;
    }
    const vacant={phase:'vacant',origin:null,target:null,returnStand:null,wait:0,expectedWaitSeconds:0,fare:0,minimumFare:0,referenceFare:0,fine:0,metres:0,slow:0,fast:0,luggage:0,
      oppositeShore:false,tunnelFee:0,tunnelName:null};
    // A shift may include rest, transfers or vehicle changes while exploring.
    // Keep the driving mode independent of the current passenger transaction.
    let exploring=false;
    const state={...vacant,
      get exploring(){return exploring;},
      get luggageFee(){return this.luggage*luggageRate;},
      get returnFeeWaived(){return !!this.origin?.crossHarbour||!this.oppositeShore;},
      get returnFee(){return this.tunnelFee&&!this.returnFeeWaived?returnSurcharge:0;},
      get totalFare(){return this.fare+this.luggageFee+this.tunnelFee+this.returnFee;}
    };
    let arrivalFactor=0,lastOdo=0,lastTarget=null,retry=0,receiptAge=0;
    const tollPoints=harbourTollPoints(map);
    let previousX=NaN,previousZ=NaN,previousLayer=0,paidPoint=null,tollThisStep=0;
    function detectToll(){
      if(car.layer!==previousLayer){
        previousLayer=car.layer;previousX=NaN;paidPoint=null;
      }
      if(!crossings.has(car.layer))return 0;
      const fromX=previousX,fromZ=previousZ;
      previousX=car.x;previousZ=car.z;
      // Driving advances at most 3.4 m per physics frame. A reset or map
      // transfer can jump between approaches without driving under the reader.
      if(!Number.isFinite(fromX)||Math.hypot(car.x-fromX,car.z-fromZ)>12)return 0;
      for(const p of tollPoints){
        if(p===paidPoint||car.layer!==p.road.l)continue;
        const before=(fromX-p.x)*p.dx+(fromZ-p.z)*p.dz;
        const after=(car.x-p.x)*p.dx+(car.z-p.z)*p.dz;
        if(before>=0||after<0)continue;
        const t=-before/(after-before);
        const x=fromX+(car.x-fromX)*t-p.x,z=fromZ+(car.z-fromZ)*t-p.z;
        if(Math.abs(x*p.dz-z*p.dx)>p.road.w/2+1)continue;
        paidPoint=p;
        return harbourToll;
      }
      return 0;
    }
    function* offers(rank,pool,limit,skip){
      const start=Math.min(pool.length-1,Math.floor(random()*pool.length));
      for(let i=0;i<Math.min(limit,pool.length);i++){
        const b=pool[(i+start)%pool.length];
        if(b===lastTarget||b===skip||Math.hypot(b.p[0][0]-car.x,b.p[0][1]-car.z)<180)continue;
        const stop=frontage(b);
        if(!stop)continue;
        const metres=sim.shortestRoadDistance(rank.anchor,stop.anchor);
        if(metres!==null)yield {building:b,stop,minimum:fareCents(metres,0)};
      }
    }
    function dispatch(rank){
      const home=Number(onIsland(rank.x,rank.z));
      const cross=rank.crossHarbour||random()<ordinaryCrossHarbourChance;
      const pool=pools[cross?1-home:home];
      const chance=car.vehicle?.compareOfferChance??0;
      let compare=chance>0&&random()<chance;
      for(const ordinary of offers(rank,pool,pool.length)){
        let chosen=ordinary;
        if(compare){
          compare=false;
          // Bound the extra search at sparse or disconnected edges of the map.
          const other=offers(rank,pool,12,ordinary.building).next().value;
          if(other&&other.minimum>ordinary.minimum&&sim.navigate(other.stop,rank.anchor))chosen=other;
        }
        if(chosen===ordinary&&!sim.navigate(ordinary.stop,rank.anchor))continue;
        state.minimumFare=chosen.minimum;
        state.referenceFare=Math.round(chosen.minimum*1.5);
        state.target=chosen.stop;
        state.oppositeShore=onIsland(rank.x,rank.z)!==onIsland(chosen.stop.x,chosen.stop.z);
        lastTarget=chosen.building;return true;
      }
      return false;
    }
    function withinBay(bay){
      if(car.layer!==bay.layer)return false;
      const dx=car.x-bay.x,dz=car.z-bay.z,s=bay.anchor.segment;
      const lateral=(dx*s.dz-dz*s.dx)*bay.side,angle=car.yaw-bay.yaw;
      const through=s.road.w/2-s.road.w/(2*(s.road.lanes||1));
      const body=.94*Math.abs(Math.cos(angle))+2.4*Math.abs(Math.sin(angle));
      return Math.abs(dx*s.dx+dz*s.dz)<=2.2&&Math.abs(lateral)<=.45&&Math.abs(Math.cos(angle))>.95&&
        (s.road.rankQueue ? Math.cos(angle)>.95 : bay.offset+lateral-through>=body+1.29+.2);
    }
    function parkedStand(){
      return Math.abs(car.speed)<=stopped?stands.find(withinBay)||null:null;
    }
    function nearestStand(from){
      if(!from){
        const here=stands.find(withinBay);
        if(here)return {stand:here,metres:0};
        from=sim.currentRoadAnchor();
      }
      const origin=from||car;
      const candidates=stands.map(stand=>({stand,lowerBound:Math.hypot(stand.anchor.x-origin.x,stand.anchor.z-origin.z)}))
        .sort((a,b)=>a.lowerBound-b.lowerBound);
      let best=null;
      for(const {stand,lowerBound} of candidates){
        // The road distance cannot be shorter than the straight line between anchors.
        if(!from||(best&&lowerBound>=best.metres))break;
        const metres=sim.shortestRoadDistance(from,stand.anchor);
        if(metres!==null && (!best || metres<best.metres))best={stand,metres};
      }
      if(best)return best;
      // A disconnected stretch still has one free recovery station, even
      // though there is no road fare to quote from it.
      const closest=candidates[0];
      return closest?{stand:closest.stand,metres:closest.lowerBound,offNetwork:true}:null;
    }
    // Snapshot the origin while the map is paused. Quote only opened station
    // cards, using the same directed distance and meter as passenger quotes.
    function standTransfers(currentStand){
      const here=currentStand||stands.find(withinBay);
      const from=here?.anchor||sim.currentRoadAnchor();
      const nearest=here?{stand:here,metres:0}:nearestStand(from);
      const prices=new Map();
      const crossHarbour=stand=>!!from && !!stand && onIsland(from.x,from.z)!==onIsland(stand.x,stand.z);
      function price(stand){
        if(stand===nearest?.stand)return 0;
        if(!from||!stand)return null;
        if(!prices.has(stand)){
          const metres=sim.shortestRoadDistance(from,stand.anchor);
          prices.set(stand,metres===null?null:fareCents(metres,0));
        }
        return prices.get(stand);
      }
      return {nearest,price,crossHarbour};
    }
    function clear(){
      Object.assign(state,vacant);
    }
    function setExploring(enabled){
      if(enabled&&state.phase==='hired')return false;
      if(enabled&&state.phase==='waiting')clear();
      exploring=!!enabled;
      return true;
    }
    function fineCents(){
      return exploring?0:drawFineCents(random);
    }
    // TD rank 79 operates from noon through 05:59 the following morning.
    function openForHire(rank,minutes){
      if(rank?.id==='rank-83')return (minutes>=420&&minutes<600)||(minutes>=960&&minutes<1140);
      return rank?.id!=='rank-79'||minutes<360||minutes>=720;
    }
    function startWaiting(gameMinutes){
      if(exploring||state.phase!=='vacant')return false;
      const rank=parkedStand();
      if(!rank||!openForHire(rank,gameMinutes))return false;
      state.origin=rank;
      state.phase='waiting';
      state.expectedWaitSeconds=(gameMinutes<360?overnight:daytime).mean;
      arrivalFactor=random();
      return true;
    }
    function nearDrop(){
      const p=state.target;if(!p||car.layer!==p.layer)return false;
      const s=p.anchor.segment,dx=car.x-p.x,dz=car.z-p.z;
      return Math.abs(dx*s.dx+dz*s.dz)<=11&&Math.abs(dx*s.dz-dz*s.dx)<=2.8;
    }
    function step(seconds,gameMinutes=12*60){
      tollThisStep=detectToll();
      if(state.phase==='receipt'){
        receiptAge+=seconds;if(receiptAge<8)return;
        clear();
      }
      if(state.phase==='hired'){
        if(tollThisStep){
          if(!state.tunnelFee)state.tunnelName=paidPoint.name;
          else if(state.tunnelName!==paidPoint.name)state.tunnelName='隧道';
          state.tunnelFee+=tollThisStep;
        }
        const delta=Math.max(0,car.odometer-lastOdo);lastOdo=car.odometer;
        state.metres+=delta;
        if(Math.abs(car.speed)*3.6<12)state.slow+=seconds;
        else state.fast+=delta;
        state.fare=fareCents(state.fast,state.slow);
        if(nearDrop()&&Math.abs(car.speed)<=stopped){
          state.returnStand=nearestStand(state.target.anchor)?.stand;
          if(state.fare>state.referenceFare)state.fine=fineCents();
          state.phase='receipt';receiptAge=0;sim.cancelRoute();return 'complete';
        }
        retry-=seconds;
        if(retry<=0&&(!sim.route||(sim.route.arrived&&!nearDrop()))){sim.navigate(state.target);retry=3;}
        return;
      }
      if(exploring||state.phase!=='waiting')return;
      const rank=state.origin;
      if(!openForHire(rank,gameMinutes)||Math.abs(car.speed)>stopped||!withinBay(rank)){clear();return;}
      const period=gameMinutes<6*60?overnight:daytime;
      state.expectedWaitSeconds=period.mean;
      const due=period.max*arrivalFactor;
      state.wait+=seconds;
      if(state.wait+1e-9>=due){
        if(!dispatch(rank)){clear();return;}
        const chance=car.vehicle?.luggageChance??0;
        const two=car.vehicle?.twoBagChance??0;
        const roll=chance+two>0?random():1;
        state.luggage=roll<chance?1:roll<chance+two?2:0;
        state.phase='hired';state.fare=2900;lastOdo=car.odometer;retry=3;
        return 'pickup';
      }
    }
    return {state,stands,tollPoints,get tollThisStep(){return tollThisStep;},get tollName(){return paidPoint?.name;},
      step,setExploring,fineCents,openForHire,startWaiting,parkedStand,withinBay,nearDrop,nearestStand,standTransfers,clear};
  }
  return {create,crossingName,fareCents,drawFineCents,luggageRate,harbourToll,returnSurcharge,maxWaitSeconds:daytime.max,meanWaitSeconds:daytime.mean};
})();
