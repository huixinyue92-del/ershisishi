app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v20雨水分件', dest='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var dir='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v20雨水分件/', output=File('D:/二十四食/二十四食_全片动作修订_v3_交付/雨水谷雨_下馄饨与提香椿_独立绑定_v20.aep');
 var f=File(w+'/qc/rig.log');f.encoding='UTF-8';f.open('w');f.close();
 function log(s){f.open('a');f.writeln(s);f.close();}
 function check(b,s){if(!b)throw Error(s);}
 function tr(l,n){return l.property('ADBE Transform Group').property('ADBE '+n);}
 function P(l){return tr(l,'Position');}function A(l){return tr(l,'Anchor Point');}function R(l){return tr(l,'Rotate Z');}
 function S(l){return tr(l,'Scale');}function O(l){return tr(l,'Opacity');}
 function pivot(l,pt){var a=A(l).value,b=P(l).value;A(l).setValue([pt[0]-b[0]+a[0],pt[1]-b[1]+a[1]]);P(l).setValue(pt);return l;}
 var map={}, comp,folder,D,chains=[],owned=false;
 function art(key,pt,parent){var l=map[key];check(l,'Layer missing '+key);pivot(l,pt);if(parent)l.parent=parent;return l;}
 function ctrl(name,pt,label){var l=comp.layers.addNull(8);l.name=name;l.guideLayer=true;l.label=label||1;A(l).setValue([0,0]);P(l).setValue(pt);l.source.parentFolder=folder;return l;}
 function keys(p,arr,mode){
  var dims=p.value instanceof Array ? p.value.length : 1;var spatial=p.isSpatial;
  for(var k=0;k<arr.length;k++){
   var t=arr[k][0]/25,v=arr[k][1];p.setValueAtTime(t,v);
   var i=p.nearestKeyIndex(t);
   if(mode==='hold'){p.setInterpolationTypeAtKey(i,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);continue;}
   if(mode==='linear')continue;
   var e=[],len=spatial?1:dims;
   for(var j=0;j<len;j++)e.push(new KeyframeEase(0,39));
   p.setInterpolationTypeAtKey(i,KeyframeInterpolationType.BEZIER,KeyframeInterpolationType.BEZIER);
   p.setTemporalEaseAtKey(i,e,e);
   if(spatial){p.setSpatialContinuousAtKey(i,false);p.setSpatialAutoBezierAtKey(i,false);var z=dims===3?[0,0,0]:[0,0];p.setSpatialTangentsAtKey(i,z,z);}
  }
 }
 function motion(l,rows){
    var p=P(l), base=p.value, xy=[],r=[];
    for(var i=0;i<rows.length;i++){
        var a=rows[i];xy.push([a[0],[base[0]+a[1],base[1]+a[2]]]);if(a.length>3)r.push([a[0],a[3]]);
    }
    keys(p,xy);if(r.length)keys(R(l),r);
 }
 function arc(l,rows){
    var xy=[],angle=[];
    for(var i=0;i<rows.length;i++){var a=rows[i];xy.push([a[0],[a[1],a[2]]]);angle.push([a[0],a[3]]);}
    keys(P(l),xy);keys(R(l),angle);
    for(var k=2;k<rows.length;k++){P(l).setSpatialContinuousAtKey(k,true);P(l).setSpatialAutoBezierAtKey(k,true);P(l).setTemporalContinuousAtKey(k,true);P(l).setTemporalAutoBezierAtKey(k,true);}
 }
 function rig(name,u,lo,parent,l,s,e,wr){
   var upper=art(u,s,parent),lower=art(lo,e,upper),goal=ctrl('末端｜'+name,wr,13);
   goal.parent=lower;goal.shy=true;goal.enabled=false;
   if(D.Duik.setDuikMarker)D.Duik.setDuikMarker(l,name,D.Duik.LayerTypes.CONTROLLER);
   D.Duik.Rigging.twoLayerIK(upper,lower,goal,l);
   var ik=l.property('ADBE Effect Parade').property('Pseudo/DUIK 2layer ik');
   check(ik,'Duik failed '+name);ik.property(1).setValue(1);ik.property(2).setValue(((e[0]-s[0])*(wr[1]-e[1])-(e[1]-s[1])*(wr[0]-e[0]))>0?1:0);
   for(var k=18;k<=20;k++)ik.property(k).setValue(0);
   chains.push({rest:e,ik:ik,name:name,u:upper,lo:lower,g:goal,c:l});
   log('Duik '+name+' '+ik.matchName);
 }

 var p,main,controls,frames,shots=[],countK=0,countE=0,countA=0,countP=0;
 function shot(n,name,first,num){
    var opt=new ImportOptions(File(dir+n+'.psd'));opt.importAs=ImportAsType.COMP_CROPPED_LAYERS;
    comp=p.importFile(opt);comp.parentFolder=folder;comp.name=name;comp.frameRate=25;comp.duration=num/25;comp.workAreaStart=0;comp.workAreaDuration=num/25;
    map={};chains=[];controls=[];frames=num;
    for(var i=1;i<=comp.numLayers;i++){
        var l=comp.layer(i),id=l.name.substr(0,3);map[id]=l;
        l.inPoint=0;l.outPoint=comp.duration;l.enabled=true;
        l.label=/^G/.test(id)?11:/^K/.test(id)?9:/^[PF]/.test(id)?2:12;
        countP++;
    }
    shots.push({c:comp,f:first,n:num});
    log('PSD '+name+' '+comp.numLayers);
 }
 function control(name,pt,lab){var l=ctrl('CTRL '+name,pt,lab||1);controls.push(l);return l;}
 function arm(name,u,lo,h,s,e,w){
    var l=control(name+'｜Duik',w,1);
    rig(name,u,lo,null,l,s,e,w);
    var hand=art(h,w,l);
    return l;
 }
 function blink(eye,shut,ranges){
    var r=[[0,[100,100]]],o=[[0,100]],z=[[0,0]];
    for(var i=0;i<ranges.length;i++){var t=ranges[i][0],end=ranges[i][1];
        r.push([t-2,[100,100]],[t,[100,13]],[end,[100,13]],[end+2,[100,100]]);
        z.push([t,100],[end,0]);o.push([t,0],[end,100]);}
    keys(S(eye),r);keys(O(eye),o,'hold');keys(O(shut),z,'hold');
 }
 function verify(marks,time){
    var i,j;comp.hideShyLayers=true;
    for(i=controls.length-1;i>=0;i--)controls[i].moveToBeginning();
    for(i=0;i<marks.length;i++)comp.markerProperty.setValueAtTime(marks[i][0]/25,new MarkerValue(marks[i][1]));
    for(i=0;i<chains.length;i++){
      var ch=chains[i],probe=ctrl('QC',[0,0]),pr=P(probe);
      pr.expression='var a=thisComp.layer("'+ch.g.name+'"),b=thisComp.layer("'+ch.c.name+'");[length(a.toComp(a.anchorPoint),b.toComp(b.anchorPoint)),0]';
      var max=0,idx=-1;comp.time=1/25;comp.time=0;
      for(j=0;j<frames;j++){var err=pr.valueAtTime(j/25,false)[0];if(err>max){max=err;idx=j;}}
      log(ch.name+' residual '+max.toFixed(4)+' f'+idx+' '+pr.expressionError+' '+R(ch.u).expressionError+' '+R(ch.lo).expressionError);
      check(!pr.expressionError&&!R(ch.u).expressionError&&!R(ch.lo).expressionError&&isFinite(max)&&max<.35,'腕部错位 '+ch.name);
      probe.remove();
    }
    for(i=1;i<=comp.numLayers;i++){
       var l=comp.layer(i),props=[P(l),R(l),S(l),O(l)],keycount=0;
       if(l.property('ADBE Effect Parade').property('Pseudo/DUIK 2layer ik'))countA++;
       for(j=0;j<4;j++){
         if(props[j].expressionEnabled){countE++;props[j].valueAtTime(time/25,false);check(!props[j].expressionError,l.name+' 表达式');}
         keycount+=props[j].numKeys;
       }
       countK+=keycount;
       log(i+' '+l.name+' '+keycount);
       l.selected=false;
    }
    comp.time=time/25;controls[0].selected=true;
 }
 function ease(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);}
 function at(w,pt,origin,t){
   var pos=P(w).valueAtTime(t/25,false),a=R(w).valueAtTime(t/25,false)*Math.PI/180, x=pt[0]-origin[0],y=pt[1]-origin[1];
   return [pos[0]+x*Math.cos(a)-y*Math.sin(a),pos[1]+x*Math.sin(a)+y*Math.cos(a)];
 }
 function cook(src){
   shot('雨水_下馄饨','03 雨水｜奶奶倾勺下馄饨',0,75);
   var pivotPt=[263,277],hand=arm('奶奶持汤勺','G02','G03','G04',[197,226],[172,309],pivotPt);
   var grip=arm('奶奶扶锅','G05','G06','G07',[307,233],[317,348],[366,352]);
   var head=art('G01',[250,177]),body=art('G08',[256,406]);
   var scoop=art('P04',pivotPt,hand),lip=art('P05',pivotPt,hand);
   var left=art('F01',[462,296]),right=art('F02',[508,296]);
   // Carry the source wrist motion and release the empty ladle farther above the pot.
   var old=src.layer('G02_CTL_腕与勺_75帧');
   check(P(old).numKeys===75,'缺原始手腕轨迹');
   for(var i=0;i<75;i++){
      var v=P(old).valueAtTime(i/25,false),a=R(old).valueAtTime(i/25,false);
      var up=ease((i-48)/24),prep=Math.sin(Math.min(1,i/16)*Math.PI);
      P(hand).setValueAtTime(i/25,[v[0]-1.6*prep-8*up,v[1]-3.5*prep-20*up]);
      R(hand).setValueAtTime(i/25,a-.9*prep-4.5*up+3.85*ease((i-36)/7)*(1-ease((i-47)/10)));
   }
   arc(grip,[[0,366,352,0],[9,365.7,352.1,-.2],[23,365,351,1.6],[38,365.1,350.3,3.7],[46,365.1,350.6,3.2],[63,366.2,352.1,-.4],[74,366,352,0]]);
   motion(head,[[0,0,0,-1.2],[8,-.7,-1,-1.8],[21,.5,.4,1],[37,2.6,1,4.8],[43,2.9,1.3,5.6],[52,2.3,1,3.8],[65,.4,-.6,-.8],[74,.1,.2,.4]]);
   motion(body,[[0,0,0,0],[10,0,0,-.12],[25,.1,0,.18],[42,.3,0,.61],[59,.05,0,.22],[74,0,0,0]]);
   function fall(food,pt,release,waterX,waterY,dir){
     // Keep the dumpling in contact with the ladle until it tips. It then floats at a separate world-space position.
     var start=at(hand,pt,pivotPt,release);
     for(var f=0;f<75;f++){
       var t=f/25,point=at(hand,pt,pivotPt,Math.min(release,f));
       var rot=R(hand).valueAtTime(Math.min(f,release)/25,false);
       if(f>release){
         var z=f-release,h=ease(z/8),lift=ease((z-9)/9);
         point=[start[0]+(waterX-start[0])*h+dir*2.8*lift+Math.sin(z*.25)*.7*h,
            start[1]+(waterY+24-start[1])*h-24*lift+Math.sin(z*.48)*.95*h];
         rot+=dir*(14*h-9*lift+2*Math.sin(z*.28)*h);
       }
       P(food).setValueAtTime(t,point);R(food).setValueAtTime(t,rot);
     }
   }
   fall(left,[462,296],36,470,354,-1);fall(right,[508,296],39,544,353,1);
   keys(O(map.P03),[[0,0],[30,0],[38,95],[43,100],[74,100]]);
   // The empty spoon crosses in front of both dumplings on its way back up.
   var front=scoop.duplicate();front.name='P04 空勺回提｜水面前';front.moveBefore(right);
   front.inPoint=47/25;scoop.outPoint=47/25;
   // The original rain, fire, steam, contact rings and bubbles keep their authored timing.
   for(i=8;i>=1;i--)if(i!==6)src.layer(i).copyToComp(comp);
   for(var st=1;st<=3;st++) {
      var steam=comp.layer('R02C_FX_蒸汽'+st+'_原生曲线'),op=O(steam);
      for(var t0=1;t0<=op.numKeys;t0++)op.setValueAtKey(t0,Math.min(56,op.keyValue(t0)*1.8));
   }
   map.P02.moveBefore(comp.layer('R02C_FX_入水两处涟漪_接触后出现'));
   verify([[0,'托稳'],[8,'微提'],[23,'低头送勺'],[36,'左侧入水'],[39,'右侧入水'],[47,'空勺回提'],[65,'看向锅内']],38);
   return comp;
 }
 function water(n,cx,cy,t,len){
   var l=comp.layers.addShape();l.name='水滴 '+n+'｜离开漏孔';
   var g=l.property('ADBE Root Vectors Group'),s=g.addProperty('ADBE Vector Shape - Group'),path=new Shape();
   path.vertices=[[0,-5.4],[-1.95,1.2],[0,3.2],[1.95,1.2]];
   path.inTangents=[[0,0],[0,-1.8],[-1.4,0],[0,1.4]];path.outTangents=[[0,0],[0,1.4],[1.4,0],[0,-1.8]];path.closed=true;
   s.property('ADBE Vector Shape').setValue(path);
   var fill=g.addProperty('ADBE Vector Graphic - Fill');fill.property('ADBE Vector Fill Color').setValue([.81,.91,.96]);
   var edge=g.addProperty('ADBE Vector Graphic - Stroke');edge.property('ADBE Vector Stroke Color').setValue([1,.98,.9]);edge.property('ADBE Vector Stroke Width').setValue(.65);
   var end=t+len,fall=[],dx=n%3-1;
   for(var j=0;j<=len;j++){var z=j/len;fall.push([t+j,[cx+1.2*z*dx,cy+(341-cy)*z*z]]);}
   keys(P(l),fall,'linear');keys(O(l),[[t,45],[t+1,94],[end-1,92],[end,0]]);
   keys(S(l),[[t,[80,44]],[end-2,[89,126]],[end,[116,60]]]);
   l.inPoint=t/25;l.outPoint=(end+1)/25;
   var ring=comp.layers.addShape();ring.name='汤面 '+n+'｜落点涟漪';
   var root=ring.property('ADBE Root Vectors Group');
   var oval=root.addProperty('ADBE Vector Shape - Ellipse');oval.property('ADBE Vector Ellipse Size').setValue([24,5.6]);
   var stroke=root.addProperty('ADBE Vector Graphic - Stroke');stroke.property('ADBE Vector Stroke Color').setValue([.98,.98,.93]);stroke.property('ADBE Vector Stroke Width').setValue(1.15);
   P(ring).setValue([cx+1.2*dx,342]);
   keys(S(ring),[[end-1,[22,19]],[end+3,[92,84]],[end+7,[139,117]]]);
   keys(O(ring),[[end-1,0],[end,98],[end+7,0]]);
   ring.inPoint=(end-1)/25;ring.outPoint=Math.min(2,(end+8)/25);
 }
 function drain(){
    shot('谷雨_提勺沥水','07 谷雨｜提起香椿沥水',75,50);
    var start=[145,249],wrist=arm('奶奶提漏勺','G02','G03','G04',[118,204],[70,257],start);
    var spoon=art('P01',start,wrist),leaves=art('P02',[362,283],spoon);
    var head=art('G01',[183,171]),girl=art('K01',[640,250]),tail=art('K02',[751,161],girl);
    var eyes=art('K03',[635,196],girl),smile=art('K04',[635,196],girl);
    arc(wrist,[[0,151,261,10.1],[4,152,263,11.4],[9,151,260,9.2],[16,148,253,3.8],[21,145,247,-.7],[24,144,245,-1.4],[29,146,250,.5],[34,146,247,-.4],[39,145,250,.5],[44,143,248,-.9],[49,141,247,-.8]]);
    motion(leaves,[[0,-1,.5,1.4],[6,1,1,1.8],[18,0,1,.4],[23,0,0,-.3],[26,.5,-1.5,-1.6],[30,0,.5,1.1],[34,0,-.2,-.5],[40,.3,0,.4],[49,0,0,0]]);
    motion(head,[[0,1.6,1.6,3.6],[7,1.8,2,4.8],[17,1,1,2],[25,0,-.8,-1.8],[33,.25,.1,.1],[40,.6,0,.6],[49,-.7,-.6,-1.1]]);
    motion(girl,[[0,-2.3,1.4,-3.9],[8,-3,2,-5],[15,-3.3,2,-5.2],[24,-.7,.2,-1.3],[30,0,-1,1.3],[39,-.5,-.6,-.5],[49,1,-1,1.8]]);
    keys(R(tail),[[0,2],[11,3.8],[17,3.2],[27,-3.3],[33,1.5],[41,-1],[49,-2.4]]);
    motion(eyes,[[0,-.5,.5],[9,-.5,1.7],[21,-.5,.4],[28,0,-.8],[41,-.4,.4],[49,0,0]]);
    blink(eyes,smile,[[29,32]]);
    map.P03.moveBefore(leaves);map.P03.moveBefore(spoon);
    if(map.P03.index>leaves.index)map.P03.moveBefore(leaves);
    var drops=[[13,362,305,4],[15,384,304,5],[18,343,302,5],[19,368,305,6],[23,394,301,6],[24,354,304,6],[27,374,304,6],[32,360,305,6],[36,390,302,6],[41,370,305,6]];
    for(var k=0;k<drops.length;k++){
       var d=drops[k],p0=at(wrist,[d[1],d[2]],start,d[0]);water(k+1,p0[0],p0[1],d[0],d[3]);
    }
    verify([[0,'勺面入水'],[4,'托起'],[13,'离水'],[23,'沥水'],[30,'女孩眨眼'],[39,'收腕']],24);
    return comp;
 }
 function detail(rain){
    // Extend both dumpling tracks from the last wrist shot. The original pot art is shared between scales.
    var c=p.items.addComp('03 雨水｜馄饨浮起',832,466,1,1,25);c.parentFolder=folder;
    function take(id){
       var old=map[id];var l=c.layers.add(old.source,1);l.name=old.name;
       A(l).setValue(A(old).value);P(l).setValue(P(old).valueAtTime(74/25,false));R(l).setValue(R(old).valueAtTime(74/25,false));
       l.label=old.label;l.outPoint=1;return l;
    }
    take('B01');take('G07');take('P01');
    var left=take('F01'),right=take('F02');
    function floatFood(l,rows){
       var x=P(l).value,r=R(l).value,ps=[],rs=[];
       for(var i=0;i<rows.length;i++){
          var a=rows[i];ps.push([a[0],[x[0]+a[1],x[1]+a[2]]]);rs.push([a[0],r+a[3]]);
       }
       keys(P(l),ps);keys(R(l),rs);
    }
    floatFood(left,[[0,0,0,0],[3,0,.6,-.7],[8,.7,-1.7,-2.6],[12,1.5,.4,-.8],[17,2.8,-1.1,1.7],[21,3.5,.8,1.9],[24,3.8,0,.6]]);
    floatFood(right,[[0,0,0,0],[4,-.8,-1.7,2.3],[9,-2.4,.2,1.2],[13,-3.3,-1.3,-.7],[18,-4.2,1,-1.5],[22,-4.5,-1.4,-.4],[24,-4.7,-1.1,.1]]);
    take('P03');
    function surf(n,x,y,delay){
       var lip=c.layers.addShape();lip.name='水纹｜'+n;
       var g=lip.property('ADBE Root Vectors Group');
       var path=g.addProperty('ADBE Vector Shape - Group'),v=new Shape();
       v.vertices=[[-26,-2.2],[-22,.4],[-4,1.7],[16,.9],[25,-1.9]];
       v.inTangents=[[0,0],[-3,-.6],[-6,0],[-5,.5],[-1,1.6]];
       v.outTangents=[[1.2,1.4],[4,1],[8.6,0],[6,-.7],[0,0]];v.closed=false;
       path.property('ADBE Vector Shape').setValue(v);
       var st=g.addProperty('ADBE Vector Graphic - Stroke');st.property('ADBE Vector Stroke Color').setValue([1,.97,.92]);st.property('ADBE Vector Stroke Width').setValue(.85);
       for(var b=0;b<4;b++){
          var oval=g.addProperty('ADBE Vector Shape - Ellipse'),d=[2.4,3.9,1.9,3][b];
          oval.property('ADBE Vector Ellipse Size').setValue([d,d*.75]);
          oval.property('ADBE Vector Ellipse Position').setValue([[-20,-.5],[-16.5,-.25],[14,.3],[20,-1.4]][b]);
       }
       var white=g.addProperty('ADBE Vector Graphic - Stroke');white.property('ADBE Vector Stroke Width').setValue(.57);white.property('ADBE Vector Stroke Color').setValue([.96,.96,1]);
       keys(P(lip),[[0,[x,y]],[6+delay,[x+.5,y-.6]],[13+delay,[x+1,y+.2]],[19+delay,[x+1.1,y-.55]],[24,[x+1.5,y]]]);
       keys(S(lip),[[0,[90,86]],[7+delay,[102,114]],[15+delay,[92,85]],[24,[103,110]]]);
       keys(O(lip),[[0,55],[5+delay,80],[10+delay,48],[14+delay,74],[18+delay,54],[24,72]]);
    }
    surf('左',468,358.4,1);surf('右',545,357.6,-2);
    var effects=['R02C_FX_锅内轻沸_原生小泡','R02C_FX_蒸汽1_原生曲线','R02C_FX_蒸汽2_原生曲线','R02C_FX_蒸汽3_原生曲线'];
    for(var k=0;k<effects.length;k++){
       rain.layer(effects[k]).copyToComp(c);
       c.layer(1).startTime=-48/25;c.layer(1).inPoint=0;c.layer(1).outPoint=1;
    }
    take('P02');
    var close=p.items.addComp('03 雨水｜汤面近景',832,466,1,1,25);close.parentFolder=folder;
    var framing=close.layers.add(c);framing.name='汤面缓推｜入水后的两只馄饨';
    A(framing).setValue([519,346]);keys(P(framing),[[0,[416,233]],[12,[417,235]],[24,[418,237]]]);
    keys(S(framing),[[0,[345,345]],[12,[350,350]],[24,[354,354]]]);
    check(c.numLayers===13&&c.layer(9).name===right.name&&c.layer(10).name===left.name,'close order');
    for(var f=0;f<25;f+=12)close.saveFrameToPng(f/25,File(w+'/qc/detail'+f+'.png'));
    return close;
 }
 app.beginSuppressDialogs();
 try{
    check(!app.project.file&&!app.project.numItems,'请在单独实例中运行');
    p=app.open(File(w+'/qc/source.aep'));owned=true;
    $.evalFile(File(w+'/../立夏祖孙_v6/duik_16_2_29_runtime.jsx'));D=$.global.MZ_DuAEF;
    check(D&&D.Duik&&D.Duik.PseudoEffects.TWOLAYER_IK,'Duik runtime unavailable');
    var sRain=p.itemByID(12589),sGrain=p.itemByID(14013);
    folder=p.items.addFolder('v20｜下馄饨与提香椿');
    var rain=cook(sRain.layer(3).source);var detailShot=detail(rain);var grain=drain();
    sRain.layer(2).replaceSource(detailShot,false);
    sRain.layer(3).replaceSource(rain,false);sRain.name='雨水｜一碗荠菜馄饨 · 12秒';sRain.parentFolder=folder;
    sGrain.layer(2).replaceSource(grain,false);sGrain.name='谷雨｜香椿入馔 · 5.2秒';sGrain.parentFolder=folder;
    main=p.items.addComp('v20｜下锅与沥水动作对照',832,468,1,5,25);main.parentFolder=folder;
    var a=main.layers.add(rain);a.outPoint=3;
    var b=main.layers.add(grain);b.startTime=3;b.inPoint=3;b.outPoint=5;
    p.reduceProject([sRain,sGrain,main]);sRain.openInViewer();grain.openInViewer();rain.openInViewer();rain.time=38/25;
    log('TOTAL '+[countP,countA,countK,countE].join(' '));
    check(countP===28&&countA===3,'分件与绑定');p.save(output);
    p.reduceProject([rain,grain,detailShot]);p.save(File(w+'/qc/bind.aep'));
    log('READY '+output.fsName);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
