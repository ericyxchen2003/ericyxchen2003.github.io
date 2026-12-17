// Bake the surveyed courts and the running oval into the shared Kai Tak sheet.
HKKowloonBaySites.paint=c=>{
  for(const [type,[a,b,d,e]] of HKKowloonBaySites.courts){
    let l=Math.hypot(b[0]-a[0],b[1]-a[1]),w=Math.hypot(e[0]-a[0],e[1]-a[1]);
    const q=w>l?e:b;
    if(w>l)[l,w]=[w,l];
    c.save();c.translate((a[0]+d[0])/2,(a[1]+d[1])/2);
    c.rotate(Math.atan2(q[1]-a[1],q[0]-a[0]));
    const fill=(x,y,h,k,col)=>{c.fillStyle=col;c.fillRect(x,y,h,k);};
    c.strokeStyle='#ede6cc';c.lineWidth=.24;
    if(type==='track'){
      const oval=r=>{c.beginPath();c.roundRect(-(l-w)/2-r,-r,l-w+2*r,2*r,r);};
      oval(w/2);c.fillStyle='#b36a53';c.fill();
      for(let i=1;i<=8;i++){oval(w/2-i*1.22);c.stroke();}
      c.fillStyle='#718f59';c.fill();
    }else{
      const ball=type==='basketball';
      fill(-l/2,-w/2,l,w,ball?'#52877e':'#6f965a');
      if(!ball)for(let i=0;i<10;i+=2)fill(-l/2+i*l/10,-w/2,l/10,w,'#789e63');
      for(const s of [-1,1]){
        if(ball)fill(s*l/2,-2.4,-s*5.6,4.8,'#c48665');
        c.strokeRect(s*(l/2-.3),-w*.23,-s*l*.16,w*.46);
      }
      c.strokeRect(-l/2+.3,-w/2+.3,l-.6,w-.6);
      c.beginPath();c.moveTo(0,-w/2);c.lineTo(0,w/2);c.stroke();
      c.beginPath();c.arc(0,0,ball?1.8:Math.min(9.15,w*.14),0,2*Math.PI);c.stroke();
    }
    c.restore();
  }
};
