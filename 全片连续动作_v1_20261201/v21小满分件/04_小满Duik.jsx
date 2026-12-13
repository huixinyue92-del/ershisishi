app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v21小满分件', dest='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var dir='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v21小满分件/', output=File('D:/二十四食/二十四食_全片动作修订_v3_交付/小满_夹菜与尝苦_独立绑定_v21.aep');
 var f=File(w+'/qc/rig.log');f.encoding='UTF-8';f.open('w');f.close();
 function log(s){f.open('a');f.writeln(s);f.close();}
 function check(b,s){if(!b)throw Error(s);}
 function tr(l,n){return l.property('ADBE Transform Group').property('ADBE '+n);}
 function P(l){return tr(l,'Position');}function A(l){return tr(l,'Anchor Point');}function R(l){return tr(l,'Rotate Z');}
 function S(l){return tr(l,'Scale');}function O(l){return tr(l,'Opacity');}
 function pivot(l,pt){var a=A(l).value,b=P(l).value;A(l).setValue([pt[0]-b[0]+a[0],pt[1]-b[1]+a[1]]);P(l).setValue(pt);return l;}
 var map={}, comp,folder,D,chains=[],owned=false;
 function art(key,pt,parent){var l=map[key];check(l,'Layer missing '+key);pivot(l,pt);if(parent)l.parent=parent;return l;}
 function ctrl(name,pt,label){var l=comp.layers.addNull(3.6);l.name=name;l.guideLayer=true;l.label=label||1;A(l).setValue([0,0]);P(l).setValue(pt);l.source.parentFolder=folder;return l;}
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
 function stage(){
   folder=p.items.addFolder('v21｜小满');comp=p.items.addComp('09 小满｜夹菜入口与尝苦',832,467,1,3.6,25);
   comp.parentFolder=folder;frames=90;controls=[];
   take('小满_奶奶与厨房');take('小满_尝苦表情');take('小满_夹菜与扶碗');
   var order='K13 P02 F01 P01 K16 P03 K12 K09 K08 K07 K06 K05 K04 K03 K01 K02 K11 K15 K14 K10 P04 F02 B02 G09 G01 G05 G04 G03 G08 G07 G02 G06 B01'.split(' ');
   for(var i=order.length-1;i>=0;i--)map[order[i]].moveToBeginning();
   var rest=[516,263],hold=control('女孩持筷｜Duik',rest,1);
   rig('女孩持筷','K11','K12',null,hold,[554,255],[517,323],rest);
   var palm=art('K13',[519,307]),grip=ctrl('握点｜筷子俯仰',[524,291],2);grip.parent=palm;
   var back=art('P01',[524,291],grip),front=art('P02',[524,291],grip);
   P(palm).setValue(rest);palm.parent=hold;
   var support=arm('女孩扶碗','K14','K15','K16',[665,261],[701,339],[681,354]);
   var bowl=art('P03',[603,359],support),shade=art('P04',[607,369],support);
   var nearHand=arm('奶奶近手','G03','G04','G05',[181,214],[143,332],[237,343]);
   var farHand=arm('奶奶远手','G06','G07','G08',[309,222],[360,329],[331,339]);
   var gh=art('G01',[245,179]),gs=art('G09',[295,161],gh),gb=art('G02',[248,349]);
   var head=art('K01',[602,229]),tail=art('K02',[701,144],head),shirt=art('K10',[600,347]);
   var eyes=art('K03',[580,170],head),shut=art('K04',[580,170],head);
   var furrow=art('K05',[583,141],head),brows=art('K06',[583,141],head);
   var bite=art('K07',[577,202],head),open=art('K08',[577,202],head),smile=art('K09',[577,202],head);
   var food=art('F01',[496,386]),shadow=art('F02',[501,391]);
   // 依照筷尖位置解手腕。独立握点使手背与竹筷能按不同角度转动。
   var tips=[[0,505,365,29,-56],[6,498,383,37,-66],[10,496,386,38,-67],[13,496,385,38,-67],[18,500,353,20,-52],[24,511,302,-7,-47],[30,534,251,-32,-30],[35,554,211,-49,-18],[39,564,209,-53,-5],[42,565,207,-53,-5],[47,542,229,-48,-20],[55,533,291,-14,-38],[61,561,316,-4,-40],[68,568,321,-2,-41],[74,561,313,-6,-36],[82,570,320,-3,-38],[89,569,317,-3,-37]],wr=[],angles=[];
   var rad=Math.PI/180;
   for(i=0;i<tips.length;i++){
     var row=tips[i],a=row[3]*rad,b=row[4]*rad;
     wr.push([row[0],row[1]-54*Math.cos(a)+41*Math.sin(a)-5*Math.cos(b)-16*Math.sin(b),row[2]-54*Math.sin(a)-41*Math.cos(a)-5*Math.sin(b)+16*Math.cos(b),row[4]]);
     angles.push([row[0],row[3]-row[4]]);
   }
   arc(hold,wr);keys(R(grip),angles);
   for(i=2;i<wr.length;i++){
      if(wr[i-1][0]===13||wr[i-1][0]===42)continue;
      var props=[R(hold),R(grip)];
      for(var k=0;k<props.length;k++){props[k].setTemporalContinuousAtKey(i,true);props[k].setTemporalAutoBezierAtKey(i,true);}
   }
   keys(R(back),[[0,-2.7],[6,-4],[11,0],[39,0],[45,-2],[54,0],[89,-.4]]);
   keys(R(front),[[0,2.7],[6,4],[11,0],[39,0],[45,2],[54,0],[89,.4]]);
   // 夹取前苦菜静置。夹住后跟随握点，调整控制器不致脱筷。
   food.parent=grip;
   var fp=[],fr=[];
   for(i=0;i<=10;i++){
      var t=i/25,h=P(hold).valueAtTime(t,false),rot=R(hold).valueAtTime(t,false),angle=rot+R(grip).valueAtTime(t,false);
      var dx=496-h[0]-5*Math.cos(rot*rad)-16*Math.sin(rot*rad),dy=386-h[1]-5*Math.sin(rot*rad)+16*Math.cos(rot*rad);
      fp.push([i,[dx*Math.cos(angle*rad)+dy*Math.sin(angle*rad),-dx*Math.sin(angle*rad)+dy*Math.cos(angle*rad)]]);
      fr.push([i,-angle]);
   }
   keys(P(food),fp,'linear');keys(R(food),fr,'linear');
   keys(R(food),[[13,-38],[18,-3],[24,28],[30,42],[35,51],[39,53],[43,53]]);
   keys(O(shadow),[[0,80],[12,80],[18,0]]);keys(O(food),[[0,100],[43,0]],'hold');
   var mask=food.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');mask.name='唇边遮挡';mask.maskMode=MaskMode.ADD;
   var path=mask.property('ADBE Mask Shape'),ax=A(food).value[0],ay=A(food).value[1];
   var edges=[[32,34],[35,19],[39,5],[42,-12],[43,-20]];
   for(i=0;i<edges.length;i++){
     var sh=new Shape(),x=ax+edges[i][1];
     sh.vertices=[[ax-33,ay-24],[x+1,ay-24],[x-1,ay+24],[ax-33,ay+24]];
     sh.closed=true;path.setValueAtTime(edges[i][0]/25,sh);
   }
   log('mask keys '+path.numKeys);
   motion(support,[[0,0,0,0],[15,-2,0,.2],[33,-3,-.6,.3],[43,-3,-.6,.3],[57,-1,0,0],[66,-.4,0,.1],[82,-1,0,0],[89,-1.2,0,0]]);
   motion(shirt,[[0,0,0,0],[14,-1,0,-1],[29,0,0,0],[40,-1,0,-1],[57,1,0,1],[75,0,0,-.2],[89,0,0,0]]);
   motion(head,[[0,0,0,-1.5],[12,-4,3,-6],[26,0,-1,-1.2],[33,-1,0,-2.4],[40,-3,3,-5],[45,-3,2,-4.4],[51,0,0,-1],[58,3,-3,4.4],[64,2,-1,2],[71,0,1,-1.5],[78,1,-1,1],[89,0,0,0]]);
   keys(R(tail),[[0,0],[14,6],[28,-4],[43,4],[52,0],[60,-7],[69,4],[76,-2],[89,0]]);
   blink(eyes,shut,[[15,17],[42,45],[55,63],[79,81]]);
   keys(O(brows),[[0,100],[50,0]],'hold');keys(O(furrow),[[0,0],[50,100]],'hold');
   motion(furrow,[[50,0,-1],[56,-1,3],[63,0,1],[72,0,2],[82,0,-1],[89,0,0]]);
   motion(brows,[[0,0,0],[12,-1,1],[28,0,-2],[41,0,-.4],[49,0,0]]);
   keys(O(smile),[[0,100],[27,0]],'hold');keys(O(open),[[0,0],[27,100],[43,0]],'hold');keys(O(bite),[[0,0],[43,100]],'hold');
   keys(S(open),[[27,[92,36]],[33,[100,100]],[39,[100,97]],[42,[92,47]]]);
   motion(open,[[27,-1,-2],[35,0,0],[40,0,0],[42,-1,-1]]);
   keys(S(bite),[[43,[99,87]],[47,[104,105]],[51,[96,88]],[56,[104,106]],[62,[97,94]],[69,[102,103]],[74,[98,93]],[82,[101,102]],[89,[100,100]]]);
   motion(bite,[[43,0,-1],[47,-1,1.3],[51,-.5,-.8],[56,-2,1.3],[62,0,-.9],[69,-1,1.2],[74,0,-.6],[82,-.5,.7],[89,0,0]]);
   motion(nearHand,[[0,0,0,0],[19,-1,0,-.3],[38,1,-1,-1.2],[54,2,-1,0],[65,6,-5,-5],[74,3,-1,-1.3],[89,2,0,0]]);
   motion(farHand,[[0,0,0,0],[19,-1,0,0],[43,.5,-.6,.2],[59,1,-.5,0],[69,2,-1.5,1.3],[83,1,0,0],[89,.5,0,0]]);
   motion(gb,[[0,0,0,0],[22,0,.5,-.4],[45,0,0,.4],[60,1,0,1],[70,2,.2,1.2],[87,0,0,0]]);
   motion(gh,[[0,0,0,0],[15,1,1,1.4],[33,0,-1,-1],[47,1,0,.2],[56,2,-1,-2],[66,5,4,5],[76,3,-2,-1.5],[84,2,.5,1],[89,1,0,.5]]);
   keys(S(gs),[[0,[100,100]],[43,[102,104]],[54,[100,98]],[67,[108,112]],[82,[104,105]],[89,[102,103]]]);
   verify([[0,'探筷'],[10,'夹住苦菜'],[27,'张口'],[39,'送入口中'],[43,'收筷'],[55,'尝到苦味'],[66,'奶奶点头'],[82,'回味']],38);
 }
 app.beginSuppressDialogs();
 try{
    check(!app.project.file&&!app.project.numItems,'请在单独实例中运行');
    p=app.open(File(w+'/qc/source.aep'));owned=true;
    $.evalFile(File(w+'/../立夏祖孙_v6/duik_16_2_29_runtime.jsx'));D=$.global.MZ_DuAEF;
    check(D&&D.Duik&&D.Duik.PseudoEffects.TWOLAYER_IK,'Duik runtime unavailable');
    stage();
    main=p.itemByID(14155);main.layer(1).replaceSource(comp,false);main.layer(1).name=comp.name;main.name='小满｜采菜与尝苦 · 5.4秒';
    p.reduceProject([main]);main.openInViewer();comp.openInViewer();comp.time=38/25;
    log('TOTAL '+[countP,countA,countK,countE].join(' '));
    check(countP===33&&countA===4,'分件与绑定');p.save(output);
    p.reduceProject([comp]);p.save(File(w+'/qc/bind.aep'));
    log('READY '+output.fsName);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
