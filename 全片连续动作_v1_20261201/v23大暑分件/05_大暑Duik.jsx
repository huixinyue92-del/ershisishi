app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v23大暑分件', dest='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var dir='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v23大暑分件/', output=File('D:/二十四食/二十四食_全片动作修订_v3_交付/大暑_切瓜与递瓜_独立绑定_v23.aep');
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
 function take(n){
    var opt=new ImportOptions(File(dir+n+'.psd'));opt.importAs=ImportAsType.COMP_CROPPED_LAYERS;
    var src=p.importFile(opt);
    for(var i=1;i<=src.numLayers;i++){
      var l=src.layer(i),id=l.name.substr(0,3);
      check(!map[id],'重复 '+id);
      l.copyToComp(comp);l=comp.layer(1);map[id]=l;l.inPoint=0;l.outPoint=comp.duration;l.enabled=true;
      l.label=/^G/.test(id)?11:/^K/.test(id)?9:/^[PF]/.test(id)?2:12;
      countP++;
    }
    log('PSD '+n+' '+src.numLayers);src.remove();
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
        r.push([t-2,[100,100]],[t,[100,60]],[end,[100,60]],[end+2,[100,100]]);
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
 function stage(name,h,n,psds,order){
   comp=p.items.addComp(name,832,h,1,n/25,25);comp.parentFolder=folder;
   frames=n;controls=[];chains=[];map={};
   for(var j=0;j<psds.length;j++)take(psds[j]);
   var stack=order.split(' ');check(stack.length===comp.numLayers,'排序');
   for(j=stack.length-1;j>=0;j--)map[stack[j]].moveToBeginning();
 }
 function transfer(){
   stage('13 大暑｜接稳瓜角再咬一口',467,140,['大暑_女孩表情','大暑_奶奶递瓜','大暑_西瓜与咬口','大暑_女孩接瓜'],'K16 K13 F02 F01 G08 K15 K12 K09 K08 K07 K04 K03 K01 K02 K11 K14 K10 G05 G04 G03 G07 G10 G09 G01 G02 G06 F03 B03 B02 B01');
   // 给案板上的瓜尖留出前景，挡住椅背下缘原画。
   var fix=map.B02.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'),ht=A(map.B02).value,hp=P(map.B02).value;
   var pts0=[[507,374],[522,345],[531,344],[548,374]],rs=[],ms=new Shape();
   for(var kk=0;kk<pts0.length;kk++)rs.push([pts0[kk][0]+ht[0]-hp[0],pts0[kk][1]+ht[1]-hp[1]]);
   ms.vertices=rs;ms.closed=true;fix.property('ADBE Mask Shape').setValue(ms);fix.maskMode=MaskMode.SUBTRACT;
   var handle=control('西瓜｜案板到嘴边',[490,254],2);
   var f=art('F01',[490,254],handle),cap=art('F02',[490,254],handle),shade=art('F03',[490,271]);
   var cover=map.B01.duplicate();cover.name='前景｜半个瓜遮住收回的手';cover.moveBefore(map.K16);cover.inPoint=78/25;
   var edge=cover.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'),edgeShape=new Shape();
   edgeShape.vertices=[[250,361],[255,348],[272,337],[289,330],[314,326],[337,327],[361,332],[379,340],[393,352],[396,362],[394,379],[387,399],[375,413],[357,425],[321,421],[286,413],[263,397]];
   edgeShape.closed=true;edge.property('ADBE Mask Shape').setValue(edgeShape);
   var give=arm('奶奶递瓜','G06','G07','G08',[285,229],[335,285],[396,272]);
   var near=arm('奶奶搭手','G03','G04','G05',[158,232],[120,320],[155,341]);
   var thumb=map.G08.duplicate();thumb.name='G08 拇指扣住瓜皮';thumb.moveBefore(cap);
   var a=A(thumb).value,m=thumb.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'),sh=new Shape(),pts=[[399,230],[450,226],[460,237],[461,248],[444,255],[438,266],[423,275],[398,276]];
   var v=[];for(var i=0;i<pts.length;i++)v.push([pts[i][0]-396+a[0],pts[i][1]-272+a[1]]);sh.vertices=v;sh.closed=true;m.property('ADBE Mask Shape').setValue(sh);
   function reach(name,u,l,h,s,e,rest,wr){
     var c=control(name+'｜Duik',rest,1);rig(name,u,l,null,c,s,e,rest);
     var hand=art(h,wr);P(hand).setValue(rest);hand.parent=c;return c;
   }
   var catchHand=reach('女孩接瓜','K14','K15','K16',[673,272],[687,334],[622,315],[642,315]);
   var rear=reach('女孩托底','K11','K12','K13',[575,262],[536,304],[536,259],[522,326]);
   var gh=art('G01',[230,180]),gs=art('G09',[278,160],gh),go=art('G10',[278,160],gh);
   var head=art('K01',[618,239]),tail=art('K02',[719,165],head),shirt=art('K10',[620,346]);
   var eyes=art('K03',[602,175],head),shut=art('K04',[602,175],head);
   var chew=art('K07',[589,201],head),open=art('K08',[589,201],head),smile=art('K09',[589,201],head);
   var route=[[0,422,403,0],[9,422,403,0],[13,422,403,0],[22,434,366,-3],[32,452,322,-5],[41,469,285,-3],[51,487,261,-1],[58,492,254,0],[64,493,255,0],[71,501,258,1],[80,529,271,1.8],[87,551,280,-1],[92,560,278,-2],[100,575,267,3],[105,578,255,4],[108,579,254,4],[117,576,286,0],[124,574,301,-2],[132,574,296,-1],[139,575,299,-1]];
   arc(handle,route);
   keys(O(shade),[[0,94],[13,94],[24,0]]);motion(shade,[[0,-68,149],[13,-68,149],[24,-56,149]]);
   keys(O(cap),[[0,100],[108,0]],'hold');
   var mask=cap.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
   mask.name='唇边咬口';mask.maskMode=MaskMode.ADD;
   var path=mask.property('ADBE Mask Shape'),ax=A(cap).value[0]-490,ay=A(cap).value[1]-254;
   var edges=[[98,174],[101,184],[104,194],[106,209],[108,228]];
   for(i=0;i<edges.length;i++){
     sh=new Shape();var y=ay+edges[i][1];sh.vertices=[[ax+427,y-4],[ax+549,y+4],[ax+549,ay+272],[ax+427,ay+272]];
     sh.closed=true;path.setValueAtTime(edges[i][0]/25,sh);
   }
   var release=[[0,320,332,45],[9,344.7,346.5,47],[13,344.7,346.5,47],[22,344.7,331.5,32],[32,357.8,305.1,21],[41,373.3,283.1,12],[51,392,272.4,4],[58,398,272,0],[64,399,273,0]];
   release.push([70,392,282,6],[77,370,295,14],[89,325,306,24],[102,294,310,39],[115,285,314,43],[130,283,315,44],[139,283,315,44]);
   arc(give,release);
   motion(near,[[0,0,0,0],[16,2,-1,-1],[39,0,0,0],[59,1,-2,-1],[78,2,-.5,0],[94,3,-1,-.5],[117,1,-3,-2],[139,0,0,0]]);
   var cKeys=[[0,649,321,-14],[19,648,319,-13],[34,639,320,-10],[44,607,301,-1],[51,572,276,0]];
   var rKeys=[[0,536,329,-24],[18,537,328,-22],[35,517,324,-11],[45,502,307,-1],[52,506,309,4],[58,500,302,6],[64,496,301,6],[71,485,296,8],[80,489,294,3]];
   for(i=0;i<route.length;i++){
      var step=route[i],x=step[1],y0=step[2],deg=step[3],ang=deg*Math.PI/180;
      if(step[0]>=58)cKeys.push([step[0],x+66*Math.cos(ang)-10*Math.sin(ang),y0+66*Math.sin(ang)+10*Math.cos(ang),deg]);
      if(step[0]>=87)rKeys.push([step[0],x-48*Math.cos(ang)-20*Math.sin(ang),y0-48*Math.sin(ang)+20*Math.cos(ang),deg]);
   }
   arc(catchHand,cKeys);arc(rear,rKeys);
   motion(gh,[[0,0,0,0],[14,4,5,4],[36,1,2,1],[54,2,1,-1],[67,0,0,-2],[79,-1,0,0],[95,1,1,1.5],[107,0,0,-1],[119,3,4,3.6],[132,1,1,0],[139,1,0,0]]);
   keys(O(gs),[[0,100],[42,0],[69,100],[110,0]],'hold');keys(O(go),[[0,0],[42,100],[69,0],[110,100]],'hold');
   keys(S(go),[[42,[95,48]],[49,[100,97]],[57,[100,66]],[63,[99,96]],[68,[96,43]],[110,[99,46]],[118,[103,104]],[129,[100,91]],[139,[100,99]]]);
   motion(shirt,[[0,0,0,0],[35,0,0,-.4],[56,-2,0,-2],[82,-1,0,-.5],[105,-1,0,-1],[120,0,0,1],[139,0,0,0]]);
   motion(head,[[0,0,0,0],[23,0,1,-1],[38,-2,3,-3],[57,-5,3,-5],[68,-3,1,-2],[83,2,-1,1.5],[94,-1,0,-1],[104,-3,3,-4],[108,-3,3,-4.4],[116,1,-1,2.5],[123,0,1,-1],[132,1,0,1],[139,0,0,0]]);
   keys(R(tail),[[0,0],[39,2],[59,6],[73,-2],[88,-4],[108,5],[120,-5],[127,3],[139,0]]);
   blink(eyes,shut,[[30,32],[65,67],[105,114],[126,141]]);
   keys(O(smile),[[0,100],[40,0],[69,100],[93,0]],'hold');keys(O(open),[[0,0],[40,100],[69,0],[93,100],[108,0]],'hold');keys(O(chew),[[0,0],[108,100]],'hold');
   keys(S(open),[[40,[90,32]],[46,[100,100]],[61,[100,92]],[68,[92,39]],[93,[94,38]],[100,[100,100]],[104,[100,95]],[107,[94,48]]]);
   keys(S(chew),[[108,[94,84]],[112,[103,104]],[116,[96,90]],[120,[103,103]],[125,[97,91]],[130,[104,104]],[135,[98,93]],[139,[100,100]]]);
   motion(chew,[[108,0,-1],[112,1,1],[116,0,-1],[120,-1,1],[125,0,-.7],[130,1,1],[135,0,-.4],[139,0,0]]);
   verify([[0,'靠近瓜角'],[13,'托起'],[40,'双人中景'],[58,'伸手接瓜'],[70,'松开'],[87,'两手握稳'],[100,'贴唇'],[108,'咬下'],[126,'眯眼回味']],58);
   return comp;
 }
 function kitchen(){
   var c=p.itemByID(26000);c.name='13 大暑｜切开西瓜';c.parentFolder=folder;
   // 保留原来双臂的 Duik 链与手腕曲线，修正交叠和翻面时的落点。
   function amend(l,offsets){
      for(var f=0;f<65;f++){
         var k=1;while(k<offsets.length-1&&f>offsets[k][0])k++;
         var a=offsets[k-1],b=offsets[k],u=(f-a[0])/(b[0]-a[0]);u=u*u*(3-2*u);
         var pos=P(l).valueAtTime(f/25,true),rr=R(l).valueAtTime(f/25,true);
         P(l).setValueAtTime(f/25,[pos[0]+a[1]*(1-u)+b[1]*u,pos[1]+a[2]*(1-u)+b[2]*u]);
         R(l).setValueAtTime(f/25,rr+a[3]*(1-u)+b[3]*u);
      }
   }
   amend(c.layer(6),[[0,0,0,0],[7,-30,-4,2],[12,-41,-4,1],[18,-22,0,1],[25,0,0,0],[64,0,0,0]]);
   amend(c.layer(5),[[0,0,0,0],[9,4,1,0],[20,0,0,0],[40,0,0,0],[44,-18,0,0],[48,-30,13,3],[51,-31,22,6],[57,-28,24,6],[64,-28,19,6]]);
   function reset(prop){while(prop.numKeys)prop.removeKey(1);}
   var opt=new ImportOptions(File(dir+'大暑_切瓜补画.psd'));opt.importAs=ImportAsType.COMP_CROPPED_LAYERS;
   var ps=p.importFile(opt),layers={};
   for(var j=1;j<=ps.numLayers;j++)layers[ps.layer(j).name.substr(0,3)]=ps.layer(j);
   function swap(n,key,pt){
     var s=layers[key],l=c.layer(n),p0=P(s).value,a0=A(s).value;
     l.replaceSource(s.source,false);l.name=s.name;A(l).setValue([pt[0]-p0[0]+a0[0],pt[1]-p0[1]+a0[1]]);
     return l;
   }
   var l=swap(17,'C06',[316,438]),r=c.layer(16);
   swap(8,'C05',[341,270]);swap(18,'C04',[345,438]);swap(19,'C03',[345,438]);swap(20,'C02',[346,444]);
   // 两半瓜以剖面中点为轴向两侧滚开。剖面由细缝展成椭圆，瓜皮同时向下转。
   function turn(slice,husk,side,w,h){
     var left=side<0,ctr=A(slice).value;
     A(slice).setValue([ctr[0],ctr[1]-(left?92:81)]);
     A(husk).setValue([A(husk).value[0],A(husk).value[1]-78]);
     var m=slice.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
     m.name='剖面随瓜皮翻开';var path=m.property('ADBE Mask Shape');
     var ps=[P(slice),R(slice),S(slice),O(slice),P(husk),R(husk),S(husk),O(husk)];
     var a=A(slice).value;
     for(var j=0;j<ps.length;j++)reset(ps[j]);
     keys(O(slice),[[0,0],[41,100]],'hold');
     keys(O(husk),[[0,0],[38,0],[39,100],[50,100],[53,0]]);
     for(var f=39;f<=54;f++){
       var u=Math.max(0,Math.min(1,(f-40)/11));u=u*u*(3-2*u);
       var angle=u*Math.PI/2,q=Math.sin(angle),z=Math.cos(angle);
       var x=345+(left?-56:126)*q+side*4*u;
       var y=360+q*(left?-6:4);
       var t=f/25;
       P(husk).setValueAtTime(t,[x,y]);R(husk).setValueAtTime(t,side*90*u);
       S(husk).setValueAtTime(t,[100-(left?15:24)*q,100+4*q]);
       P(slice).setValueAtTime(t,[x,y]);R(slice).setValueAtTime(t,side*(90*u-90));
       S(slice).setValueAtTime(t,[(left?91:93)-3*z,Math.max(1,100*q*(left?.93:.96))]);
     }
     for(var k=0;k<4;k++){
        var sh=new Shape(),v=[],ext=[0,0,27,72][k];
        for(var n=0;n<48;n++){var phi=n*Math.PI/24,dy=Math.sin(phi);
          v.push([a[0]+(w+ext*.41)*Math.cos(phi),a[1]+(h+(dy>0?ext:0))*dy]);}
        sh.vertices=v;sh.closed=true;path.setValueAtTime([40,48,51,53][k]/25,sh);
     }
     P(slice).setValueAtTime(58/25,[x+side*4,y-1]);
     P(slice).setValueAtTime(64/25,[x+side*3,y]);
     R(slice).setValueAtTime(58/25,side*1.9);R(slice).setValueAtTime(64/25,0);
   }
   turn(l,c.layer(19),-1,92,49);turn(r,c.layer(18),1,88,44);
   var before=c.layer(24),wall=layers.C01;
   var panel=c.layers.add(wall.source);panel.name=wall.name;P(panel).setValue(P(wall).value);panel.enabled=true;panel.inPoint=0;panel.outPoint=c.duration;panel.moveBefore(before);
   function patch(points){
     var a=A(panel).value,p0=P(panel).value,poly=[],m=panel.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'),shape=new Shape();
     for(var k=0;k<points.length;k++)poly.push([a[0]+points[k][0]-p0[0],a[1]+points[k][1]-p0[1]]);
     shape.vertices=poly;shape.closed=true;m.property('ADBE Mask Shape').setValue(shape);m.property('ADBE Mask Feather').setValue([2,2]);
   }
   patch([[295,257],[347,246],[377,249],[417,265],[416,357],[304,356],[300,331]]);
   patch([[174,271],[217,265],[228,284],[229,343],[173,343]]);
   var shirt=layers.C07;panel=c.layers.add(shirt.source);panel.name=shirt.name;P(panel).setValue(P(shirt).value);panel.enabled=true;panel.inPoint=0;panel.outPoint=c.duration;panel.moveBefore(before);
   patch([[44,254],[92,245],[150,255],[178,262],[179,320],[117,329],[75,332],[50,319]]);
   patch([[304,231],[327,226],[396,229],[401,341],[397,361],[314,361],[298,330]]);
   ps.remove();
   for(var i=5;i<=7;i++){check(!P(c.layer(i)).expressionError,'旧绑定异常');}
   for(i=12;i<=15;i++){R(c.layer(i)).valueAtTime(48/25,false);check(!R(c.layer(i)).expressionError,'切瓜绑定异常');}
   c.markerProperty.setValueAtTime(12/25,new MarkerValue('抬腕'));
   c.markerProperty.setValueAtTime(42/25,new MarkerValue('两半分开'));
   return c;
 }
 app.beginSuppressDialogs();
 try{
    check(!app.project.file&&!app.project.numItems,'请在单独实例中运行');
    p=app.open(File(w+'/qc/source.aep'));owned=true;
    $.evalFile(File(w+'/../立夏祖孙_v6/duik_16_2_29_runtime.jsx'));D=$.global.MZ_DuAEF;
    check(D&&D.Duik&&D.Duik.PseudoEffects.TWOLAYER_IK,'Duik runtime unavailable');
    folder=p.items.addFolder('v23｜大暑');
    var first=kitchen(),second=transfer();
    main=p.items.addComp('大暑｜切瓜、递瓜与咬瓜 · 8秒',832,467,1,8,25);main.parentFolder=folder;
    var a=main.layers.add(first);a.outPoint=60/25;S(a).setValue([100,100*467/466]);
    var b=main.layers.add(second);b.name='案板近景｜从瓜皮下托起';b.startTime=60/25;b.inPoint=60/25;b.outPoint=100/25;
    A(b).setValue([408,315]);P(b).setValue([416,233.5]);S(b).setValue([147,147]);
    keys(A(b),[[60,[408,307]],[78,[415,307]],[99,[438,283]]]);
    var c=main.layers.add(second);c.name='双人中景｜接稳以后再松手';c.startTime=60/25;c.inPoint=100/25;c.outPoint=8;
    p.reduceProject([main]);main.openInViewer();first.openInViewer();second.openInViewer();second.time=58/25;
    log('TOTAL '+[countP,countA,countK,countE].join(' '));check(countP===30&&countA===4,'分件与绑定');p.save(output);
    log('READY '+output.fsName);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
