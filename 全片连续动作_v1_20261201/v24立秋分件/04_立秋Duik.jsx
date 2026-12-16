app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v24立秋分件', dest='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var dir='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v24立秋分件/', output=File('D:/二十四食/二十四食_全片动作修订_v3_交付/立秋_舀料与浇汁_独立绑定_v24.aep');
 var f=File(w+'/qc/rig.log');f.encoding='UTF-8';f.open('w');f.close();
 function log(s){f.open('a');f.writeln(s);f.close();}
 function check(b,s){if(!b)throw Error(s);}
 function tr(l,n){return l.property('ADBE Transform Group').property('ADBE '+n);}
 function P(l){return tr(l,'Position');}function A(l){return tr(l,'Anchor Point');}function R(l){return tr(l,'Rotate Z');}
 function S(l){return tr(l,'Scale');}function O(l){return tr(l,'Opacity');}
 function pivot(l,pt){var a=A(l).value,b=P(l).value;A(l).setValue([pt[0]-b[0]+a[0],pt[1]-b[1]+a[1]]);P(l).setValue(pt);return l;}
 var map={}, comp,folder,D,chains=[],owned=false;
 function art(key,pt,parent){var l=map[key];check(l,'Layer missing '+key);pivot(l,pt);if(parent)l.parent=parent;return l;}
 function ctrl(name,pt,label){var l=comp.layers.addNull(comp.duration);l.name=name;l.guideLayer=true;l.label=label||1;A(l).setValue([0,0]);P(l).setValue(pt);l.source.parentFolder=folder;return l;}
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
 function reset(prop){while(prop.numKeys)prop.removeKey(1);}
 function take(c,names,before){
   var imp=new ImportOptions(File(dir+names+'.psd'));imp.importAs=ImportAsType.COMP_CROPPED_LAYERS;
   var pc=p.importFile(imp);
   check(pc.width===832&&pc.height===467,'PSD canvas '+names);
   for(var i=1;i<=pc.numLayers;i++){
      var original=pc.layer(i),a=c.layers.add(original.source),k=original.name.substr(0,3);
      a.name=original.name;a.enabled=true;a.inPoint=0;a.outPoint=c.duration;P(a).setValue(P(original).value);a.label=9;
      if(before)a.moveBefore(before);else a.moveToEnd();
      map[k]=a;
   }
   pc.remove();
 }
 function garden(){
  var c=p.items.addComp('14 立秋｜枝头紫茄与风',832,467,1,2,25);c.parentFolder=folder;
  take(c,'立秋_菜园茄子');
  var crop=ctrlForGarden();
  function ctrlForGarden(){comp=c;return ctrl('CTRL 推近｜从茄花到紫茄',[416,233.5],1);}
  for(var i=2;i<=c.numLayers;i++)c.layer(i).parent=crop;
  // 在默认变换下重新定位锚点，父级坐标以画幅中心为原点。
  function plant(k,pt){var l=map[k];l.parent=null;pivot(l,pt);l.parent=crop;return l;}
  var egg=plant('D04',[283,56]),flower=plant('D05',[155,96]),leaf=plant('D06',[167,257]);
  var cloud=plant('D01',[635,86]),tree=plant('D02',[573,188]);
  keys(S(crop),[[0,[104,104]],[49,[113,113]]]);motion(crop,[[0,7,0],[49,19,-12]]);
  keys(S(egg),[[0,[94,94]],[34,[100,100]],[49,[100,100]]]);
  keys(R(egg),[[0,1.3],[11,1.8],[32,-1.55],[49,.36]]);
  keys(R(leaf),[[0,.2],[7,-1.08],[22,1.15],[36,-.86],[49,.55]]);
  keys(R(flower),[[0,-1],[6,2.2],[17,-2.75],[32,2.1],[47,-1.5],[49,-1.42]]);
  motion(cloud,[[0,0,0],[49,15,-1]]);
  motion(tree,[[0,0,0],[14,-1.5,0],[33,1.1,0],[49,-.7,0]]);
  c.markerProperty.setValueAtTime(6/25,new MarkerValue('风过花叶'));c.markerProperty.setValueAtTime(32/25,new MarkerValue('果梗回摆'));
  return c;
 }
 function girl(c,before){
   take(c,'立秋_女孩看勺',before);
   var body=art('K02',[618,352]),head=art('K06',[619,273],body),tail=art('K05',[704,149],head);
   var left=art('K04',[580,350]),right=art('K03',[648,353]),eye=art('K09',[592,210],head),blink=art('K10',[592,210],head),smile=art('K08',[594,243],head),mouth=art('K07',[594,243],head);
   motion(body,[[0,0,0,.15],[14,-1,1,-.6],[33,0,0,.25],[54,-2.4,1,-1.06],[68,-2.7,1.3,-1.24],[88,-1,0,-.45],[100,.5,-1,.24],[109,0,0,0]]);
   motion(left,[[0,0,0,0],[23,0,0,.6],[52,-2.2,0,-1.4],[73,-2,0,-1],[101,0,0,.4],[109,0,0,0]]);
   motion(right,[[0,0,0,.2],[15,-1,0,-.6],[37,0,0,.35],[60,-1.5,0,-1.25],[80,-1.6,0,-1.3],[103,0,0,.18],[109,0,0,0]]);
   motion(head,[[0,0,0,0],[11,-2,1,-1.9],[26,-3,-1,.7],[37,-2,0,-.7],[51,-4,2,-2.7],[68,-5,2,-3.2],[78,-3,1,-1.9],[87,-1,-1,1.1],[94,-2,2,-1.8],[103,0,0,.9],[109,0,0,.32]]);
   keys(R(tail),[[0,0],[14,3],[31,-3],[44,.8],[60,3.7],[73,2],[81,-1.2],[90,-4.4],[98,2.8],[107,-.92],[109,-.6]]);
   motion(eye,[[0,-1.8,.7],[10,-1.9,1.1],[20,-1.4,-1],[33,.48,-1],[40,.1,.8],[66,.4,1.15],[86,-1,-.2],[101,-1.7,-1],[109,-1.2,-.4]]);
   keys(S(eye),[[0,[100,100]],[18,[100,100]],[20,[100,18]],[23,[100,90]],[25,[100,100]],[81,[100,100]],[83,[100,15]],[89,[100,18]],[91,[100,96]],[93,[100,100]]]);
   keys(O(eye),[[0,100],[20,0],[22,100],[83,0],[90,100]],'hold');keys(O(blink),[[0,0],[20,100],[22,0],[83,100],[90,0]],'hold');
   keys(O(smile),[[0,100],[26,0],[73,100],[95,0]],'hold');keys(O(mouth),[[0,0],[26,100],[73,0],[95,100]],'hold');
   keys(S(mouth),[[26,[86,42]],[32,[97,93]],[45,[105,106]],[56,[93,79]],[65,[103,99]],[72,[90,42]],[95,[88,47]],[100,[101,103]],[109,[98,92]]]);
 }
 function kitchen(){
   var c=p.itemByID(26432);check(c&&c.numLayers===35,'原始 Duik 层');c.name='14 立秋｜舀料、浇汁与收勺';c.parentFolder=folder;
   var landed=c.layer(1),orig=c.layer(2),goal=c.layer(3),tip=c.layer(4),ladle=c.layer(5),wrist=c.layer(6),shoulder=c.layer(7),support=c.layer(8),hand=c.layer(10),sauce=c.layer(11),spoon=c.layer(12),fore=c.layer(13),upper=c.layer(15),panel=c.layer(28),base=c.layer(32),plate=c.layer(24);
   check(wrist.property('ADBE Effect Parade').property('Pseudo/DUIK 2layer ik'),'原绑定缺失');
   take(c,'立秋_舀料与点头',panel);
   function change(target,code,pt){
     var a=map[code],p0=P(a).value,a0=A(a).value;
     target.replaceSource(a.source,false);
     A(target).setValue([pt[0]-p0[0]+a0[0],pt[1]-p0[1]+a0[1]]);
     a.remove();
   }
   // Duik 原脚本把旧 PSD 的像素锚点写成常数。按新图层重设骨骼局部坐标。
   var plateRim=c.layer(9),tea=c.layer(27),surface=c.layer(26),cap=c.layer(14);
   map.H10.remove();map.H11.remove();
   take(c,'立秋_手臂与餐具',panel);
   take(c,'立秋_肩袖与面部修复',panel);
   map.H01.remove();map.H02.remove();map.H04.remove();map.N03.remove();
   map.H01=map.J01;map.H02=map.J03;map.H04=map.J04;
   cap.enabled=false;map.N07.enabled=false;map.N08.enabled=false;
   change(upper,'J02',[170,231]);change(fore,'N04',[119,315]);
   change(hand,'N06',[216,293]);
   // 去掉手背与袖口交界处多出的一小截底线
   function notch(l,pts){
     var an=A(l).value,g=l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'),h=new Shape(),v=[];
     for(var ni=0;ni<pts.length;ni++)v.push([an[0]+pts[ni][0],an[1]+pts[ni][1]]);
     h.vertices=v;h.closed=true;g.maskMode=MaskMode.SUBTRACT;g.property('ADBE Mask Shape').setValue(h);
     g.property('ADBE Mask Feather').setValue([.55,.55]);g.name='腕口修边';
   }
   notch(hand,[[-23,14],[-7,18],[1.5,23],[2,30],[-20,37]]);
   var elbow=c.layers.addNull(c.duration);elbow.guideLayer=true;elbow.name='CTRL 手肘｜肩下弧线';elbow.label=1;
   elbow.moveAfter(shoulder);A(elbow).setValue([0,0]);
   // 肘的朝向由关键帧给定，肩肘距离不变。前臂伸向观众时只缩短沿骨轴的投影。
   var bends=[[0,[102,298]],[8,[102,302]],[15,[103,299]],[20,[106,303]],[26,[112,308]],[34,[117,314]],[50,[119,315]],[68,[122,317]],[81,[119,314]],[93,[114,312]],[109,[109,309]]];
   keys(P(elbow),bends);
   for(var be=2;be<bends.length;be++){
     P(elbow).setSpatialContinuousAtKey(be,true);P(elbow).setSpatialAutoBezierAtKey(be,true);
     P(elbow).setTemporalContinuousAtKey(be,true);P(elbow).setTemporalAutoBezierAtKey(be,true);
   }
   P(fore).expression='parent.anchorPoint+[-51,84]';
   var ik=wrist.property('ADBE Effect Parade').property('Pseudo/DUIK 2layer ik');
   var newEnd=A(fore).value;
   ik.property(36).expression='['+(newEnd[0]+100)+','+newEnd[1]+']';
   var proj='var u=thisComp.layer("'+shoulder.name+'").position;var e=thisComp.layer("'+elbow.name+'").position;var b=thisComp.layer("'+wrist.name+'").position;var q=u+normalize(e-u)*Math.sqrt(9657);';
   // 用 Duik 的肘心驱动花袖下缘，上缘固定在衣领坐标。避免上下两条肩线错开。
   var corner=upper.property('ADBE Effect Parade').addProperty('ADBE Corner Pin');
   corner.name='花袖上沿固定｜下沿跟肘';
   var left=170-A(upper).value[0],top=231-A(upper).value[1];
   for(var ip=0;ip<4;ip++){
     var xx=left+(ip%2?upper.source.width:0),yy=top+(ip>1?upper.source.height:0);
     corner.property(ip+1).expression=proj+'var xy=['+xx+','+yy+'];thisLayer.fromComp(xy+(q-[119,315])*'+(ip>1?1.12:0)+');';
     corner.property(ip+1).valueAtTime(.32,false);check(!corner.property(ip+1).expressionError,corner.property(ip+1).expressionError);
   }
   S(fore).expression=proj+'[length(b,q),100]';
   var cuff=map.N05;pivot(cuff,[119,315]);cuff.moveBefore(fore);
   cuff.setParentWithJump(fore);P(cuff).setValue([newEnd[0],newEnd[1]]);R(cuff).setValue(0);
   S(cuff).expression='var f=parent.scale[0];[10000/f*(.61+.39*f/100),100]';
   var table=map.N01,bowl=map.N02,shift=70;
   table.moveBefore(panel);bowl.moveBefore(plate);surface.remove();tea.remove();
   function right(l){var xy=P(l).value;P(l).setValue([xy[0]+shift,xy[1]]);}
   right(bowl);plateRim.moveBefore(plate);
   // 小碗前缘在陶勺上方，碗口遮住舀料时浸没的部分
   var rim=art('H06',[128,422]),pool=art('H07',[128,416]),ring=art('H08',[129,413]);
   right(rim);right(pool);right(ring);rim.moveBefore(hand);pool.moveBefore(rim);ring.moveBefore(pool);
   keys(O(pool),[[0,0],[4,0],[6,100],[9,100],[11,0]]);
   keys(O(ring),[[0,0],[4,0],[7,96],[12,79],[16,0]]);
   keys(S(ring),[[4,[48,36]],[10,[103,90]],[16,[138,107]]]);
   var empty=art('H05',[343,324]);empty.moveBefore(spoon);empty.parent=ladle;P(empty).setValue([60,45]);R(empty).setValue(0);
   // 补上原画已经浸在汁水里的手腕和勺底
   var join=art('H09',[216,293]);join.moveAfter(hand);join.parent=wrist;P(join).setValue([0,0]);R(join).setValue(0);
   var face=art('H03',[276,201]),smile=art('H04',[325,176],face);
   var shirt=map.H01,wall=map.H02;
   shirt.moveBefore(panel);wall.moveBefore(shirt);face.moveBefore(wall);smile.moveBefore(face);map.N08.moveBefore(wall);map.N07.moveBefore(shirt);
   var guides=[[0,143,293,40,34],[4,140,303,44,36],[8,136,307,48,38],[11,138,305,45,33],[15,144,288,33,16],[19,152,276,21,-5],[24,170,273,12,-16],[29,194,276,5,-16],[34,210,283,1,-7],[38,214,285,2,-2]];
   function evalPose(tab,f,j){
      var i=1;while(i<tab.length-1&&f>tab[i][0])i++;
      var b=tab[i-1],d=tab[i],a=tab[Math.max(i-2,0)],e=tab[Math.min(tab.length-1,i+1)];
      var h=d[0]-b[0],t=(f-b[0])/h;
      var m0=h*(d[j]-a[j])/(d[0]-a[0]),m1=h*(e[j]-b[j])/(e[0]-b[0]);
      return (2*t*t*t-3*t*t+1)*b[j]+(t*t*t-2*t*t+t)*m0+(-2*t*t*t+3*t*t)*d[j]+(t*t*t-t*t)*m1;
   }
   function offset(x,y,u,v,r){var t=r*Math.PI/180;return [x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t)];}
   var back=[[86,221,285,-1.2,-8],[90,212,278,-3,-15],[96,193,274,-3,-22],[103,175,281,-.4,-26],[109,166,287,1,-24]];
   for(var k=0;k<110;k++){
     if(k>=38&&k<=86)continue;
     var row=k<38?guides:back, t=k/25, x=evalPose(row,k,1),y=evalPose(row,k,2),hr=evalPose(row,k,3),sr=evalPose(row,k,4);
     var grip=offset(x,y,67,-14,hr),lip=offset(grip[0],grip[1],80,61,sr);
     P(wrist).setValueAtTime(t,[x,y]);R(wrist).setValueAtTime(t,hr);R(ladle).setValueAtTime(t,sr);
     P(ladle).setValueAtTime(t,grip);P(tip).setValueAtTime(t,lip);P(orig).setValueAtTime(t,lip);
     if(k<17){
       var z=Math.max(0,Math.min(1,(k-5)/7));z=z*z*(3-2*z);
       S(sauce).setValueAtTime(t,[58+42*z,21+79*z]);O(sauce).setValueAtTime(t,100*z);
     }
     if(k>86)O(sauce).setValueAtTime(t,Math.max(0,56-4*(k-86)));
   }
   motion(face,[[0,-1,0,-.8],[10,-3,2,-2.8],[26,0,-1,.4],[36,1,0,1.45],[52,2,2,2.1],[70,1,3,2.7],[85,1,0,.65],[94,0,-2,-1.25],[101,1,0,.65],[109,0,-1,-.35]]);
   keys(O(smile),[[0,100],[20,100],[22,0],[44,0],[46,100],[79,100],[81,0],[105,0],[107,100]],'hold');
   girl(c,base);
   var marks=[[0,'对准蘸料碗'],[8,'勺沿浸入'],[15,'舀起'],[33,'移至盘上'],[46,'淋汁'],[80,'末滴'],[97,'收手']];
   for(k=0;k<marks.length;k++)c.markerProperty.setValueAtTime(marks[k][0]/25,new MarkerValue(marks[k][1]));
   var v=c.layers.addNull(c.duration);v.guideLayer=true;
   P(v).expression='var a=thisComp.layer("'+goal.name+'"),b=thisComp.layer("'+wrist.name+'"),h=thisComp.layer("'+ladle.name+'"),q=thisComp.layer("'+tip.name+'");[length(a.toComp(a.anchorPoint),b.toComp(b.anchorPoint)),length(h.toComp([80,61]),q.toComp(q.anchorPoint))]';
   var err=0,le=0;
   for(var j=0;j<110;j++){var ev=P(v).valueAtTime(j/25,false);err=Math.max(err,ev[0]);le=Math.max(le,ev[1]);}
   check(!P(v).expressionError,P(v).expressionError);v.remove();log('Duik wrist max '+err+' lip '+le);check(err<.15&&le<.15,'手腕或勺沿偏移');
   var qv=c.layers.addNull(c.duration);qv.guideLayer=true;
   P(qv).expression='var a=thisComp.layer("'+fore.name+'");a.toComp(a.anchorPoint)';
   var last=null,dist=0,records=File(w+'/qc/armTrack.tsv');records.open('w');
   for(var jj=0;jj<110;jj++){var t0=jj/25,bp=P(qv).valueAtTime(t0,false),wp=P(wrist).valueAtTime(t0,false);
    records.writeln([jj,bp[0],bp[1],wp[0],wp[1],S(fore).valueAtTime(t0,false)[0]].join(' '));
    if(last)dist=Math.max(dist,Math.sqrt(Math.pow(bp[0]-last[0],2)+Math.pow(bp[1]-last[1],2)));last=bp;
   }records.close();qv.remove();log('Elbow max motion '+dist);check(dist<5,'手肘相邻帧变化过大');
   return c;
 }
 function count(c){
   var all=0,expr=0;
   for(var i=1;i<=c.numLayers;i++){
     var l=c.layer(i),props=[P(l),R(l),S(l),O(l)],col=[];
     for(var j=0;j<props.length;j++){
        var pr=props[j];if(pr.numKeys){col.push(['位置','旋转','缩放','不透明度'][j]+' '+pr.numKeys);all+=pr.numKeys;}
        if(pr.expressionEnabled){pr.valueAtTime(.48,false);check(!pr.expressionError,l.name+' '+pr.expressionError);expr++;}
     }
     var path=null;if(l.matchName==='ADBE Vector Layer')path=l.property('ADBE Root Vectors Group');
     log(i+' '+l.name+'|'+col.join('、'));
   }
   log('TOTAL '+c.name+' '+all+' '+expr);
 }
 app.beginSuppressDialogs();
 try{
    check(!app.project.file&&!app.project.numItems,'请使用单独实例');
    var p=app.open(File(w+'/qc/source.aep'));owned=true;folder=p.items.addFolder('v24｜立秋');
    var first=garden(),second=kitchen(); count(first);count(second);
    var main=p.items.addComp('立秋｜枝头到餐桌 · 6.4秒',832,467,1,6.4,25);main.parentFolder=folder;
    var a=main.layers.add(first);a.outPoint=2;
    var b=main.layers.add(second);b.startTime=2;b.inPoint=2;b.outPoint=6.4;
    p.reduceProject([main]);main.openInViewer();first.openInViewer();second.openInViewer();second.time=8/25;
    second.layer(8).selected=true;second.layer(6).selected=true;P(second.layer(6)).selected=true;
    p.save(output);log('READY '+output.fsName);
    var path=w+'/qc/frames';if(!Folder(path).exists)Folder(path).create();
    var picture=p.renderQueue.items.add(main).outputModule(1), presets=picture.templates;
    for(var ti=0;ti<presets.length;ti++)if(/TIFF/.test(presets[ti])){picture.applyTemplate(presets[ti]);break;}
    check(ti<presets.length,'TIFF');picture.file=File(path+'/r_[#####].tif');p.renderQueue.render();log('RENDERED');
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
