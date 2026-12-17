// Site-specific details for Wan Chai's coast, sports grounds and uplands.
// Extra shop and villa walls reuse the valley street batch and atlas.
window.HKWanNine=(()=>{
  'use strict';
  const {shell}=HKCoastModels.geometry;
  const {rect,label}=HKTsimModels.geometry,{block}=HKJordanModels.geometry;
  const lots=[
    [14031741,[-1, 13, 15, 17]],
    [14064062,[-1, 24]],
    [14118186,[-1, 9, 10, 12, 14]],
    [14120158,[-1, 13]],
    [14127453,[-1, 14, 16]],
    [14225112,[-1, 19, 21, 23]],
    [14241306,[-1, 1, 6, 8, 24]],
    [14245036,[-1, 0, 19, 20, 21, 22]],
    [14316149,[-1, 5]],
    [14316350,[-1, 2]],
    [14327842,[-1, 2]],
    [14044539,[2, 3, 4]],
    [14044540,[5, 1]],
    [14045795,[0, 0, 1]],
    [14045858,[14, 2]],
    [14045967,[5, 10, 11]],
    [14046150,[14, 2]],
    [14059208,[-1, 1, 6, 8, 13]],
    [14059209,[-1, 2]],
    [14059273,[-1, 5, 9]],
    [14059274,[-1, 2]],
    [14061764,[10, 5, 6]],
    [14070139,[12, 0]],
    [14070140,[12, 0]],
    [14070145,[12, 1]],
    [14070347,[6, 2]],
    [14070613,[6, 2]],
    [14077159,[0, 0, 3]],
    [14077160,[14, 2]],
    [14077161,[14, 3]],
    [14077162,[12, 0]],
    [14077163,[14, 3]],
    [14077164,[12, 0]],
    [14077165,[14, 7]],
    [14077166,[1, 2]],
    [14077219,[19, 2, 3, 4]],
    [14080742,[12, 0]],
    [14080796,[13, 0]],
    [14080799,[13, 2]],
    [14081834,[12, 1]],
    [14081836,[12, 0]],
    [14081838,[12, 1]],
    [14085455,[8, 0, 2, 4, 6]],
    [14085946,[5, 1, 2, 3, 4, 5, 6, 8]],
    [14085947,[5, 1, 3]],
    [14086826,[14, 8, 9]],
    [14086881,[15, 2, 3, 4]],
    [14086891,[3, 0, 1]],
    [14086893,[19, 4]],
    [14086894,[15, 0, 2]],
    [14092275,[-1, 0, 12, 13]],
    [14092276,[-1, 6, 7]],
    [14092335,[-1, 3, 5]],
    [14092336,[-1, 7, 11, 13, 15]],
    [14093054,[14, 2]],
    [14093118,[1, 3]],
    [14094119,[6, 2]],
    [14101123,[0, 7]],
    [14101449,[12, 0]],
    [14101450,[13, 2]],
    [14106172,[-1, 2, 4, 9]],
    [14106587,[-1, 6]],
    [14106596,[-1, 7]],
    [14142100,[5, 0]],
    [14143227,[5, 0]],
    [14144505,[-1, 0]],
    [14144550,[5, 1]],
    [14144772,[5, 0]],
    [14144776,[19, 1, 12, 13]],
    [14144777,[15, 1, 3, 4]],
    [14144999,[1, 0]],
    [14145008,[1, 0]],
    [14171535,[5, 1, 3]],
    [14175535,[0, 0, 1]],
    [14175537,[13, 2]],
    [14175747,[12, 0, 1]],
    [14175748,[12, 0]],
    [14176671,[12, 0]],
    [14176883,[13, 3]],
    [14177078,[12, 0]],
    [14177082,[12, 0, 7]],
    [14178371,[13, 2]],
    [14178793,[0, 6]],
    [14178795,[0, 5]],
    [14178799,[0, 4]],
    [14179108,[1, 2]],
    [14179535,[15, 0, 2]],
    [14179675,[1, 0]],
    [14179880,[0, 2]],
    [14179940,[1, 2]],
    [14180092,[0, 5]],
    [14180095,[0, 1]],
    [14180140,[5, 1, 3]],
    [14180426,[-1, 12, 14, 17]],
    [14180928,[1, 1, 5]],
    [14180965,[2, 2, 3]],
    [14180966,[2, 1, 2]],
    [14181847,[-1, 0]],
    [14224404,[-1, 1]],
    [14230184,[-1, 3]],
    [14230756,[1, 1]],
    [14232190,[12, 0]],
    [14233076,[-1, 2]],
    [14233242,[-1, 2, 3, 4, 5]],
    [14233250,[5, 0, 2]],
    [14233452,[-1, 0, 1, 4, 11]],
    [14233547,[1, 1]],
    [14234082,[15, 0, 2, 3]],
    [14234579,[15, 0, 2, 3, 4]],
    [14234708,[2, 1, 2]],
    [14234730,[19, 0, 1, 2, 8]],
    [14239253,[0, 3]],
    [14239663,[15, 10, 16, 32, 33]],
    [14239855,[6, 9]],
    [14248427,[0, 7, 8, 9]],
    [14248636,[5, 0, 1]],
    [14248817,[1, 0]],
    [14248819,[5, 0, 2]],
    [14248973,[6, 0]],
    [14250221,[12, 3]],
    [14256023,[1, 2]],
    [14256202,[0, 5]],
    [14258118,[4, 0, 2, 3, 4, 5, 6, 14, 25]],
    [14273619,[13, 1, 3, 7, 11, 12, 20]],
    [14289112,[15, 0, 2]],
    [14291933,[-1, 2]],
    [14305076,[-1, 7]],
    [14180348,[-1, 5]],
    [14293169,[-1, 14]],
    [14021594,[-1, 4]],
    [14021595,[-1, 1]],
    [14087731,[-1, 1, 7]],
    [14144075,[-1, 2]],
    [14213687,[-1, 0, 3]],
    [14278954,[-1, 1, 2, 3]],
    [14093406,[-1, 3, 7]],
    [14093461,[-1, 11]],
    [14121036,[-1, 0, 7]],
    [14233270,[-1, 15, 16]],
    [14255568,[-1, 0, 11, 13, 16]],
    [14255569,[-1, 1]],
    [14256331,[-1, 20, 22, 25, 26, 28, 30]],
    [14320581,[-1, 11, 12]],
  ];
  const bone='#ede6d4',gold='#e5b856',navy='#20415c',jade='#226254',red='#983c33';
  const labels={},reserved=new Set();
  for(const [key,id,wall,cn,en,colour,base] of [
    ['wxArena',14239854,3,'伊利沙伯體育館','QUEEN ELIZABETH STADIUM','#874838','#d6c5ae'],
    ['wxTang',14239664,21,'聖公會鄧肇堅中學','SKH TANG SHIU KIN SECONDARY SCHOOL',navy,'#e3d6ba'],
    ['wxHallSchool',14106597,2,'孔聖講堂','CONFUCIUS HALL',red,'#e5d3ad'],
    ['wxLodge',14213476,9,'新德倫山莊','SANDILANDS CENTRE',navy,'#d7ceba'],
    ['wxBoat',14213726,3,'黃泥涌水塘','WONG NAI CHUNG RESERVOIR',jade,'#ded3b7'],
    ['wxGazebo',14227643,2,'碧雅亭','RESERVOIR PAVILION','#703f31','#ddd2ad'],
    ['wxRecreation',14254217,7,'紀律人員體育及康樂會','DISCIPLINED SERVICES SPORTS CLUB',navy,'#d3d6cb']
  ]){
    labels[key]=[cn,en,colour,base];
    HKKennedyTownSites.groups[key]=[id];
    HKKennedyTownSites.fronts[id]=wall;
    reserved.add(id);
  }
  HKKennedyTownPlaces.facades=HKKennedyTownPlaces.facades.filter(r=>!reserved.has(r[5]));
  function face(m,s,l,k,f,main,y,t,height){
    const w=f.w,h=t-y;
    if(w<4.5||h<3)return;
    const compact=window.HKScenery?.compact;
    if(k==='wxYacht'||k==='wxYard'){
      // Painted rail, mahogany handrail and signal pennants above the verandah.
      const a=k==='wxYacht'?y+h*.52:t-1.92;
      block(m,f,0,a,w,.23,.07,.79,bone);
      rect(m,f,0,a+1.14,w,.108,.852,'#774f35');
      for(const v of [.48,.79])rect(m,f,0,a+v,w,.055,.849,bone);
      if(!compact)for(let u=-w/2+.3;u<w/2;u+=1.52)rect(m,f,u,a+.21,.066,.94,.858,bone);
      if(main||w>21){
        const r=4*Math.min(1.56,w/10)+.51;
        for(const u of [-r,r])block(m,f,u,t-.76,.068,1.1+.016*r*r,.07,.91,navy);
        for(let i=0;i<9;i++){
          const u=(i-4)*Math.min(1.56,w/10),v=t+.27+.016*u*u;
          m.tri(f.at(u-.49,v,.96),f.at(u+.49,v,.96),f.at(u,v-.82,.96),[navy,red,gold,bone][i%4]);
          const step=Math.min(1.56,w/10),x=u-step/2,z=u+step/2;
          const rope=(q,h)=>f.at(q,t+.27+.016*q*q+h,.971);
          m.quad(rope(x,0),rope(z,0),rope(z,.043),rope(x,.043),'#675342');
        }
      }
    }else if(k==='wxNorth'||k==='wxSouth'){
      const n=Math.max(1,Math.round(w/4.2)),pitch=w/n,food=k==='wxSouth';
      for(let i=0;i<n;i++){
        const u=(i+.5-n/2)*pitch;
        if(main&&Math.abs(u)<7.72+pitch/2)continue;
        const [x,,z]=f.at(u,0,.4),a=height(x,z),sw=pitch-.19;
        rect(m,f,u,a-.41,pitch,3.4,.216,'#303936');
        window.HKValleyRenew?.display(s,f,u,a+.15,sw,2.55,.24,food?[3,2,0][i%3]:i%3?1:2);
        block(m,f,u,a+.22,sw,.52,.25,.32,'#995c3c','#623e31');
        rect(m,f,u,a+.69,sw,.095,.59,bone);
        if(!compact&&!food&&i%3){
          // Split the produce bins with dividers and a row of price cards.
          for(const d of [-1,0,1]){
            const center=u+d*sw*.31;
            block(m,f,center,a+.76,sw*.29,.18,.27,.26,['#89a347','#de8137','#cc4b32'][d+1]);
            rect(m,f,center,a+.96,.31,.17,.48,bone);
            rect(m,f,center,a+1,.23,.038,.486,red);
          }
        }
        const tint=[red,jade,'#c2832b'][(i+(food?1:0))%3];
        const stripes=compact?1:7;
        for(let j=0;j<stripes;j++){
          const p=u-sw*.5+sw*j/stripes,q=p+sw/stripes,c=j%2?bone:tint;
          m.quad(f.at(p,a+3.17,.18),f.at(q,a+3.17,.18),f.at(q,a+2.76,1.18),f.at(p,a+2.76,1.18),c);
          rect(m,f,(p+q)/2,a+2.56,q-p,.2,1.18,c);
        }
        if(w>9&&i%2===0)l?.litPanel(f.at,u,a+2.48,.62,sw*.8,.09,'#ffcf86');
      }
    }else if(k==='wxPool'&&w>9){
      for(let j=0;j<2;j++)for(let i=0;i<24;i++){
        const wave=a=>f.at((a/24-.5)*w,t-1.69+j*.46+.32*Math.sin(a*.63),.162);
        const a=wave(i),b=wave(i+1);
        m.quad(a,b,[b[0],b[1]+.31,b[2]],[a[0],a[1]+.31,a[2]],j?'#f1f2df':'#167992');
      }
      for(let u=-w/2+.65;u<w/2;u+=4.3)if(!main||Math.abs(u)>7.44)
        block(m,f,u,y,.28,h,.06,.47,'#d7e2dc','#5398a8');
    }else if(k==='wxMuseum'||k==='wxHallSchool'||k==='wxGazebo'){
      const tint=k==='wxMuseum'?'#405c4d':'#863f31';
      block(m,f,0,t-.61,w,.18,.09,.64,tint);
      block(m,f,0,t-.43,w,.15,.09,.48,bone);
      const n=Math.round(w/3.3);
      for(let i=0;i<n;i++){
        const u=w*((i+.5)/n-.5),a=t-h*.38;
        for(const d of [-1,1])rect(m,f,u+d*w/n*.404,a,.16,h*.26,.166,tint);
        rect(m,f,u,a+h*.13,w/n*.78,.09,.172,bone);
      }
    }else if(k==='wxArena'&&w>11){
      // Recessed glazing between vertical blades, with a broad crown.
      rect(m,f,0,y+6,w,h-7,.15,'#37525c');
      for(let u=-w/2+.52;u<w/2;u+=2.32)
        block(m,f,u,y+5.45,.54,h-5.31,.17,.88,'#d7c3a6','#935745');
      for(const v of [5.2,h-2.1,h-1.3])block(m,f,0,y+v,w,.46,.26,.91,'#bf8060','#834732');
      if(main)label(s,f,0,t-6.1,1.12,20,3.5,'伊利沙伯體育館','QUEEN ELIZABETH STADIUM','#753d2d',bone);
    }else if(w>8){
      const school=['wxTang','wxIve'].includes(k);
      const tint=school?'#a35b3c':k==='wxHall'?'#9b7751':k==='wxHospital'||k==='wxCricket'||k==='wxTennis'?jade:k==='wxClub'||k==='wxBowls'?red:navy;
      const pitch=school?3.8:5.42;
      for(let u=-w/2+.6;u<w/2;u+=pitch){
        if(main&&Math.abs(u)<7)continue;
        block(m,f,u,y-.22,.38,h+.41,.13,.42,bone,tint);
      }
      rect(m,f,0,t-1.02,w,.21,.565,tint);
      if(!compact&&h>8)block(m,f,0,y+4.6,w,.28,.11,.64,bone,tint);
    }
  }
  function entrance(m,s,l,k,f,y,t,a,w,tint){
    const span=Math.min(w+.75,f.w-.2);
    for(const d of [-1,1]){
      block(m,f,d*(span*.5-.14),y-.32,.28,a-y-.28,.34,.5,bone,tint);
      rect(m,f,d*w*.135,y+.89,.07,.63,.237,'#e3c695');
    }
    block(m,f,0,a-.85,span,.18,.36,.62,tint);
    rect(m,f,0,a-.88,span,.048,.995,gold);
    l?.litPanel(f.at,0,a-.91,.83,w*.83,.076,'#fff1cc');
    if(k==='wxNorth'||k==='wxSouth'){
      const food=k==='wxSouth';
      rect(m,f,0,y+.09,w*.925,2.35,.225,'#21302e');
      for(const d of [-1,1]){
        window.HKValleyRenew.display(s,f,d*w*.3,y+.11,w*.29,2.28,.232,food?3:1);
        block(m,f,d*w*.15,y+.04,.12,2.68,.23,.12,bone);
      }
      label(s,f,0,a-1.22,.34,3.24,.53,food?'熟食中心 ↑':'鮮活街市','',tint,bone);
    }else if(k==='wxBowls'||k==='wxClub'||k==='wxOlympic'||k==='wxHospital'||k==='wxHall'){
      if(t-a<3.3)return;
      const sports=k==='wxBowls'||k==='wxClub',u=f.w>24?Math.min(12,f.w*.33):0;
      const cy=a+2.03;
      if(k==='wxHospital'){
        rect(m,f,u,cy-1.35,2.7,2.7,.62,bone);
        rect(m,f,u,cy-.34,2.27,.68,.65,jade);rect(m,f,u,cy-1.13,.68,2.26,.65,jade);
      }else if(k==='wxHall'){
        for(const d of [-1,1])for(let i=0;i<6;i++)block(m,f,d*(6+i*.87),y,.23,a+2-y,.62,.14,'#937354');
      }else{
        const cn=sports?k==='wxBowls'?'保 齡 球':'南 華 會':'奧 運 大 樓';
        block(m,f,u,cy-1.06,7.6,2.12,.52,.25,tint);
        label(s,f,u,cy,.8,7.45,1.99,cn,sports?k==='wxBowls'?'BOWLING CENTRE':'S C A A':'OLYMPIC HOUSE',tint,bone);
      }
    }
  }

  function stand(m,pt){
    // Alternating seating banks and pale stairs follow the stand's own rake.
    const row=(u,d)=>pt(u,d,18.07+d*4.4/6);
    for(let j=0;j<18;j++){
      const v=j+.86;
      m.quad(row(-72,j),row(72,j),row(72,v),row(-72,v),j<6?'#29715e':j<12?'#c28843':'#316c68');
    }
    for(let i=-64;i<=64;i+=16){
      const p=(a,d)=>pt(a,d,18.15+d*4.4/6);
      m.quad(p(i-.64,0),p(i+.64,0),p(i+.64,18),p(i-.64,18),'#cbc7ae');
      const h=16*(1-(i/80)**2);
      m.quad(pt(i-.21,0,29+h),pt(i+.21,0,29+h),pt(i+.21,17,31.34+h),pt(i-.21,17,31.34+h),'#81959b');
    }
  }
  function clearTree(x,z){
    if(z>3200&&z<3212&&x> -85&&x< -70)return true;
    if(z>4302&&z<4315&&x>2554&&x<2586)return true;
    return x>1377&&x<1397&&Math.abs(z-2334+(x-1381)*5/6)<5;
  }
  function prepare(stream){
    for(const [key,x,z] of [['summit',529,3722],['garden',1388,2333],['play',-76,3205],['lake',2561,4310],['cut',2395,4307],['marina',1254,1274]]){
      (stream.bucket(x,z).wanNine??=[]).push(key);
    }
  }
  function scenery(cell,props,signs,height,group){
    const m=shell('灣仔山海',group);
    const box=(x,y,z,w,h,d,c)=>props.add('box',x,y+h/2,z,w,h,d,c);
    const pole=(x,y,z,h,r,c)=>props.add('pole',x,y+h/2,z,r,h,r,c);
    function seat(x,z,floor=height(x,z)){
      const y=floor+.51;
      for(const dx of [-.83,.83]){
        const h=height(x+dx,z);
        box(x+dx,h-.33,z,.11,Math.max(.16,y-h+.33),.51,'#424f48');
      }
      for(let i=0;i<3;i++)box(x,y,z+i*.18-.18,2,.082,.16,'#ac7543');
      box(x,y+.12,z-.22,2,.38,.074,'#985e38');
    }
    function shelter(x,z,h,colour){
      const roof=height(x,z)+h;
      for(const dx of [-1.48,1.48])for(const dz of [-1.48,1.48]){
        const y=height(x+dx,z+dz)-.32;
        pole(x+dx,y,z+dz,Math.max(.3,roof-y),.095,colour);
      }
      const p=[[-2,-2],[2,-2],[2,2],[-2,2]].map(([a,b])=>[x+a,roof,z+b]);
      for(let i=0;i<4;i++)m.tri(p[i],p[(i+1)%4],[x,roof+1.4,z],i%2?colour:'#4d7771');
      box(x,roof-.16,z,4,.16,4,bone);
    }
    for(const k of cell.wanNine){
      if(k==='cut'){
        // Keep the cutting open. The two retaining walls climb to the deck
        // along the verge, with a level soffit below the bridge parapets.
        for(const d of [-1,1])for(let z=4284;z<4329;z++){
          const point=(v,u,up)=>{
            const x=2396.1+(v-4310.3)*(v<4310.3?5.1/29.3:.7/7.5)+d*(3.23+u);
            const h=height(x,v),blend=Math.min(1,(v-4284)/16,(4329-v)/15);
            return [x,up?h+.14+blend*(202.59-.08*(v-4307)-h):h-.3,v];
          };
          const a=point(z,0,true),b=point(z+1,0,true);
          m.quad(point(z,0,false),point(z+1,0,false),b,a,z%4?'#817f74':'#77766e');
          m.quad(a,b,point(z+1,.56,true),point(z,.56,true),'#b3ac98');
          if(z%4===0)rect(m,{at:(u,y,t)=>[a[0]-d*t,y,z+u]},0,height(a[0],z)+.62,.23,.115,.05,gold);
        }
      }else if(k==='summit'){
        // Uneven stepped blocks. Each foot penetrates its own terrain sample,
        // so no polygon spans the saddle or flattens the DTM.
        for(let i=0;i<54;i++){
          const a=i*2.4,r=4.9*Math.sqrt(i),x=531+Math.sin(a)*r,z=3726+Math.cos(a)*r*.74;
          const radius=2.8+2.48*Math.cos(i*.71)**2,h=(1-r/55)*(3.3+3.6*Math.cos(i)**2);
          const y=height(x,z),toe=[],rim=[];
          for(let j=0;j<6;j++){
            const b=a+j*Math.PI/3,dx=Math.cos(b)*radius,dz=Math.sin(b)*radius*.72;
            toe.push([x+dx,height(x+dx,z+dz)-1.1,z+dz]);
            rim.push([x+dx*.62+.41,y+h*(.77+.14*Math.cos(b)),z+dz*.66]);
          }
          for(let j=0;j<6;j++){
            const n=(j+1)%6,col=['#777866','#8a816e','#67695d','#7e7869'][(j+i)%4];
            m.quad(toe[j],toe[n],rim[n],rim[j],col);
            m.tri(rim[j],rim[n],[x+.35,y+h,z],i%3?'#99917c':'#778058');
          }
        }
      }else if(k==='garden'){
        // Terraced pergola above Wong Nai Chung Road.
        for(let j=0;j<3;j++){
          const x=1381+j*6,z=2334-j*5,floor=height(x,z)+1.35,y=floor+3;
          box(x,floor-3.08,z,6,2.84,4.6,'#827464');
          box(x,floor-.24,z,6.12,.24,4.7,'#cdb697');
          for(const d of [-1,1]){
            box(x+d*2.85,floor,z,.28,.52,4.5,'#b59e82');
            box(x+d*2.85,floor+.52,z,.38,.46,4.38,'#53733a');
          }
          if(j<2){
            const rise=height(x+6,z-5)+1.35-floor;
            for(let i=0;i<12;i++){
              const v=floor+rise*(i+1)/12;
              box(x+2+(i+.5)/3,v-2.55,z-2.5,.336,2.55,1.53,'#bca68b');
            }
          }
          for(const d of [-1,1]){
            for(const dx of [-2.4,2.4]){
              const h=height(x+dx,z+d*1.5)-.55;
              box(x+dx,h,z+d*1.5,.29,Math.max(.4,y-h),.29,bone);
            }
            box(x-1.5*d,y-.2,z, .23,.2,3.85,'#714e32');
            box(x,y,z+d*1.5,5.84,.22,.19,'#6a4831');
          }
          for(let u=-2.72;u<2.8;u+=.68)box(x+u,y+.22,z,.19,.13,3.9,'#987554');
          seat(x,z,floor);
        }
      }else if(k==='play'){
        // Rubber tiles conform to the slope rather than a single raised slab.
        for(let i=-84;i< -71;i++)for(let j=3201;j<3211;j++){
          const p=(a,b)=>[a,height(a,b)+.096,b];
          m.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),j<3206?'#99624c':i< -78?'#54867f':'#447276');
        }
        seat(-70,3211);seat(-65,3211);
        for(const x of [-81,-74]){
          shelter(x,3204,3.24,x===-81?'#aa4934':jade);
          box(x,height(x,3204)+1.22,3204,3.26,.21,3.26,'#ce8035');
        }
        const p=(x,d,y)=>[x,height(x,3204)+y,3204+d];
        for(let i=-81;i< -74;i++){
          m.quad(p(i,-.83,1.41),p(i+1,-.83,1.41),p(i+1,.83,1.41),p(i,.83,1.41),gold);
          for(const d of [-.82,.82])m.quad(p(i,d,1.4),p(i+1,d,1.4),p(i+1,d,2.04),p(i,d,2.04),red);
        }
        for(const x of [-81,-74]){
          const start=height(x,3204)+1.44,end=height(x,3210)+.16;
          const slide=(d,t,y)=>[x+d,start+(end-start)*t+y,3205.6+4.4*t];
          m.quad(slide(-.62,0,0),slide(.62,0,0),slide(.62,1,0),slide(-.62,1,0),gold);
          for(const d of [-.62,.62])m.quad(slide(d,0,0),slide(d,1,0),slide(d,1,.23),slide(d,0,.23),red);
        }
      }else if(k==='lake'){
        seat(2559,4309);seat(2555,4310);
        const y=height(2558,4305);
        for(const d of [-1,1])box(2558+d*1.49,y-.72,4305,.16,3.06,.16,'#6b513c');
        box(2558,y+2.27,4305,3.72,.21,.83,jade);
        box(2558,y+.85,4305,3,1.42,.24,'#644336');
        label(signs,{at:(u,v,d)=>[2558-u,v,4305-d]},0,y+1.56,.14,2.89,1.26,'黃泥涌水塘公園','RESERVOIR PARK',jade,bone);
      }else if(k==='marina'){
        // Hoist on the existing roof flagstaff. Three lines of triangular bunting.
        const roof=HKKennedyTown.buildings.find(b=>b.id===14229423).top;
        for(const [dx,dz] of [[12,8],[-9,-6],[0,10]]){
          const p=(t,d)=>[1254+dx*t,roof+6.67-5.66*t-.72*Math.sin(t*Math.PI)-d,1274+dz*t];
          for(let j=0;j<11;j++){
            const a=j/11,b=(j+1)/11;
            m.quad(p(a,0),p(b,0),p(b,.049),p(a,.049),bone);
            m.tri(p(a,.04),p(b,.04),p((a+b)/2,.91),[navy,bone,red,gold][j%4]);
          }
        }
      }
    }
    m.finish();
  }
  return {lots,labels,clearTree,face,entrance,stand,prepare,scenery};
})();
