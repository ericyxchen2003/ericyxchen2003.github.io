// One shared, stylised skyline for reflective finishes. No screen-space pass
// or extra scene render. The view ray is evaluated separately in each mirror.
window.HKCityFinish=(()=>{
  'use strict';
  const T=THREE, uniforms={
    hkHorizon:{value:null},hkDay:{value:1},hkDusk:{value:0},
    hkSun:{value:new T.Vector3(0,1,0)},hkOutside:{value:1}
  };
  function panorama(){
    // Linear coefficients for daylight, evening lights, clear sky.
    const w=512,h=128,data=new Uint8Array(w*h*4);
    let seed=289;
    function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
    for(let x=0;x<w;){
      const width=6+Math.floor(random()*21),height=68+Math.floor(random()*52);
      const value=25+random()*56;
      for(let j=0;j<width&&x<w;j++,x++)for(let y=0;y<h;y++){
        const i=4*(x+y*w),sky=y>=height;
        const rib=j%4===0||y%5===0;
        data[i]=sky?205-(y-64)*1.1:y<57?20:value*(rib?.56:1);
        data[i+1]=!sky&&!rib&&y>58&&random()<.3?170:0;
        data[i+2]=sky?255:0;data[i+3]=255;
      }
    }
    const tex=new T.DataTexture(data,w,h);
    tex.wrapS=T.RepeatWrapping;tex.generateMipmaps=true;
    tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
    return tex;
  }
  const lighting=`
    uniform sampler2D hkHorizon;
    uniform float hkDay,hkDusk,hkOutside;
    uniform vec3 hkSun;
    varying vec3 finishWorld;
    vec3 cityReflection(vec3 r,float bias){
      float azimuth=atan(r.z,r.x+0.00001)*0.159155;
      vec3 env=texture2D(hkHorizon,vec2(azimuth,r.y*0.52+0.5),bias).rgb;
      vec3 sky=mix(vec3(.60,.78,.97),vec3(1.,.56,.32),hkDusk);
      vec3 result=env.r*mix(vec3(.42,.55,.66),sky,env.b)*(.08+hkDay);
      result+=vec3(1.,.61,.29)*env.g*(1.-hkDay)*.24;
      float sun=max(0.,dot(r,hkSun));
      return result+vec3(1.,.83,.57)*hkDay*pow(sun,96.)*.9;
    }
  `;
  const direction=`
    vec3 eyeRay=finishWorld-cameraPosition;
    vec3 eye=normalize(eyeRay);
    vec3 upNormal=inverseTransformDirection(normal,viewMatrix);
    vec3 bounce=reflect(eye,upNormal);
    float edge=1.-abs(dot(eye,upNormal));
  `;
  function attach(mat,key,code){
    const original=mat.onBeforeCompile,program=mat.customProgramCacheKey();
    mat.customProgramCacheKey=()=>program+'|city-'+key;
    mat.onBeforeCompile=function(shader,renderer){
      original.call(this,shader,renderer);
      uniforms.hkHorizon.value??=panorama();
      Object.assign(shader.uniforms,uniforms);
      shader.vertexShader='varying vec3 finishWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\nfinishWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader=lighting+shader.fragmentShader.replace('#include <opaque_fragment>',
        '{'+direction+code+'}\n#include <opaque_fragment>');
    };
    return mat;
  }
  function facade(mat,style){
    const glass=style==='glass',stone=style==='stone';
    const bounds=glass?'vec3(2.,3.,51.)':stone?'vec3(11.,10.,41.)':style==='balcony'?'vec3(7.,10.,40.)':'vec3(7.,10.,41.)';
    return attach(mat,style,`
      vec2 bay=vMapUv*8.;
      vec2 p=fract(vec2(bay.x,-bay.y))*64.;
      vec3 frame=${bounds};
      float mask=min(min(p.x,64.-p.x)-frame.x,min(p.y-frame.y,frame.z-p.y));
      mask=min(mask,abs(p.x-32.)-1.);
      float pane=smoothstep(-.4,.8,mask)*(1.-smoothstep(65.,185.,length(eyeRay)));
      // Slight variations in the angle of adjacent glazed units.
      float unit=fract(dot(floor(bay),vec2(.371,.127)));
      bounce.y+=(unit-.5)*.043;
      vec3 reflected=cityReflection(bounce,1.);
      float weight=pane*(.17+.22*edge)*${glass?'1.':'0.73'};
      outgoingLight*=1.-.24*pane*(1.-smoothstep(0.,6.,mask));
      outgoingLight+=weight*reflected*(.62+.38*unit);
    `);
  }
  function curtain(mat){
    return attach(mat,'curtain',`
      // Use only the glazed colours of upright landmark faces. Stone plinths,
      // roofs, lettering and ornamental brass retain their own material.
      float blue=diffuseColor.b-diffuseColor.r;
      float glass=smoothstep(.018,.065,blue)*(1.-smoothstep(.23,.55,diffuseColor.r))*
        (1.-smoothstep(.12,.38,abs(upNormal.y)))*(1.-smoothstep(110.,235.,length(eyeRay)));
      if(glass>.001){
        vec2 bay=vec2(dot(finishWorld.xz,vec2(-upNormal.z,upNormal.x))/1.68,finishWorld.y/3.55);
        vec2 p=fract(bay),rim=min(p,1.-p);
        float pane=smoothstep(.009,.032,rim.x)*smoothstep(.012,.035,rim.y);
        float variation=fract(dot(floor(bay),vec2(.2703,.6721)));
        vec3 reflectCol=cityReflection(bounce+vec3(0.,variation*.02,0.),.85);
        vec3 wall=outgoingLight*(.66+.26*variation)+reflectCol*(.27+.22*edge);
        wall*=1.-.36*smoothstep(.72,.73,p.y);
        vec3 bars=outgoingLight*1.34+vec3(.028,.035,.041)*hkDay;
        outgoingLight=mix(outgoingLight,mix(bars,wall,pane),glass);
      }
      // The large bays stay legible beyond the near curtain-wall detail.
      // Use the existing room map for shells which already have one.
      #ifndef USE_EMISSIVEMAP
        if(finishWorld.y>42.&&blue>.02&&abs(upNormal.y)<.21){
          float weight=smoothstep(160.,360.,length(eyeRay))*smoothstep(42.,72.,finishWorld.y);
          vec2 bay=vec2((finishWorld.x+.73*finishWorld.z)/5.8,finishWorld.y/4.45);
          vec2 cell=floor(bay);
          float unit=fract(52.982*fract(dot(cell,vec2(.06711,.00584))));
          float span=abs(fract(bay.y)-.5);
          float stripe=1.-smoothstep(.17,.43,span);
          float glow=step(.58,unit)*stripe*(1.-hkDay);
          vec3 lamp=mix(vec3(.63,.83,1.),vec3(1.,.72,.39),step(.82,unit));
          float crown=smoothstep(374.,405.,finishWorld.y);
          outgoingLight+=weight*(lamp*glow*.55+vec3(.18,.38,.49)*crown*(1.-hkDay)
            +vec3(.053,.092,.116)*stripe*hkDay);
        }
      #endif
    `);
  }
  // Broad glints broken up by the existing animated water texture. Reuse
  // the reflection panorama instead of rendering the city a second time.
  function harbour(mat){
    return attach(mat,'harbour',`
      float ripple=diffuseColor.g-.251;
      float horizon=smoothstep(.76,.994,edge);
      // Reflect just the light channel. The silhouette used for car paint
      // is too coarse to project as a literal building on open water.
      if(hkDay<.95){
        float bearing=atan(bounce.z,bounce.x+.00001)*.159155;
        float glint=texture2D(hkHorizon,vec2(bearing+.065*ripple,.547+abs(eye.y)*.83+ripple),1.).g;
        outgoingLight+=vec3(.101,.062,.031)*glint*horizon*(1.-hkDay);
      }
      outgoingLight+=horizon*vec3(.03,.044,.065)*hkDay*(.64+ripple);
      outgoingLight+=horizon*vec3(.32,.098,.038)*hkDusk*(.52+2.*ripple);
    `);
  }
  function vehicle(mat,kind){
    const glass=kind==='glass',traffic=kind==='traffic';
    return attach(mat,kind,`
      float windowMask=${traffic?'smoothstep(.023,.059,diffuseColor.b-diffuseColor.r)*(1.-smoothstep(.18,.33,diffuseColor.r))':glass?'1.':'0.'};
      float gloss=${traffic?'smoothstep(.015,.08,max(diffuseColor.r,diffuseColor.g))':'1.'};
      float weight=mix(gloss*(.064+.155*edge*edge),${traffic?'0.27':'0.54'}+.20*edge,windowMask);
      vec3 spec=cityReflection(bounce,mix(1.65,.53,windowMask));
      outgoingLight=outgoingLight*(1.-.22*windowMask)+weight*spec*hkOutside;
      ${glass?'diffuseColor.a=mix(diffuseColor.a,.89,edge*edge);':''}
    `);
  }
  function setTime(light,solar){
    uniforms.hkDay.value=light.day;uniforms.hkDusk.value=light.twilight;
    uniforms.hkSun.value.copy(solar);
  }
  return {facade,curtain,harbour,vehicle,setTime,setCovered(covered){uniforms.hkOutside.value=covered?.035:1;}};
})();
