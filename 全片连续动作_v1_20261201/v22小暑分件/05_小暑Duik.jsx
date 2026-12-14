app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v22小暑分件', dest='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var dir='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v22小暑分件/', output=File('D:/二十四食/二十四食_全片动作修订_v3_交付/小暑_摘瓜与咬瓜_独立绑定_v22.aep');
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
 function garden(){
   stage('12 小暑｜奶奶双手摘瓜',466,55,['小暑_双手摘瓜'],'V08 V07 V06 V05 V09 V04 V02 V03 V10 V01');
   var handle=control('黄瓜｜摘下与托稳',[336,96],2),melon=art('V09',[336,96],handle);
   var high=arm('奶奶捏蒂','V03','V04','V05',[440,146],[403,139],[368,106]);
   var low=arm('奶奶托瓜','V06','V07','V08',[479,167],[445,201],[399,190]);
   var head=art('V02',[463,128]),vine=art('V10',[301,111]);
   high.parent=handle;low.parent=handle;
   motion(handle,[[0,0,0,0],[8,1,-1,-2],[14,0,1,2],[20,-1,0,-4],[24,0,1,4],[29,5,11,6],[35,13,22,3],[46,24,32,5],[54,26,31,4]]);
   motion(high,[[0,0,0,0],[10,0,0,-1],[18,0,0,2.5],[24,0,0,-2],[33,0,0,.5],[43,0,0,-.6],[54,0,0,0]]);
   motion(low,[[0,1,1,1],[9,0,0,0],[19,0,-1,-2],[24,0,0,0],[32,0,0,1],[48,0,0,-2],[54,0,0,0]]);
   motion(head,[[0,0,0,0],[11,-2,2,-2.7],[21,-1,1,-1],[29,1,-2,1.6],[43,-2,3,-3.6],[54,-2,3,-3.5]]);
   keys(R(vine),[[0,0],[12,2],[20,-3],[24,2],[28,-10],[33,5],[39,-2],[47,.8],[54,0]]);
   verify([[0,'扶稳黄瓜'],[14,'捏住瓜蒂'],[24,'拧下'],[29,'藤须回弹'],[46,'双手接稳']],35);return comp;
 }
 function tasting(){
   stage('12 小暑｜女孩咬瓜与回味',467,85,['小暑_奶奶与厨房','小暑_女孩表情','小暑_女孩与黄瓜'],'K13 P02 P01 K12 K16 K15 K09 K08 K07 K04 K03 K01 K02 K11 K14 K10 P03 B02 G09 G01 G05 G04 G03 G08 G07 G02 G06 B01');
   var rest=[520,229],hold=control('女孩拿黄瓜｜Duik',rest,1);
   rig('女孩拿黄瓜','K11','K12',null,hold,[560,229],[520,283],rest);
   var palm=art('K13',[520,248]),melon=art('P01',[520,248],palm),cap=art('P02',[520,248],palm);
   P(palm).setValue(rest);palm.parent=hold;
   var support=arm('女孩扶桌','K14','K15','K16',[670,234],[690,290],[656,298]);
   var near=arm('奶奶近手','G03','G04','G05',[194,200],[165,286],[220,293]);
   var far=arm('奶奶远手','G06','G07','G08',[314,201],[356,283],[349,295]);
   var gh=art('G01',[253,151]),gs=art('G09',[293,136],gh),gb=art('G02',[267,302]);
   var head=art('K01',[610,201]),tail=art('K02',[706,138],head),shirt=art('K10',[611,304]);
   var eyes=art('K03',[600,147],head),shut=art('K04',[600,147],head);
   var chew=art('K07',[592,172],head),open=art('K08',[592,172],head),smile=art('K09',[592,172],head);
   var shade=art('P03',[527,307]);
   arc(hold,[[0,508,249,-7],[7,506,251,-10],[14,508,241,0],[20,516,232,13],[26,524,228,24],[30,529,226,30],[34,532,220,30],[41,513,239,11],[50,511,249,-3],[57,514,247,1],[65,514,249,-1],[75,519,247,1],[84,520,248,0]]);
   keys(O(shade),[[0,89],[12,92],[26,36],[35,25],[49,100],[84,86]]);
   keys(O(cap),[[0,100],[34,0]],'hold');
   var mask=cap.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
   mask.name='上唇咬口';mask.maskMode=MaskMode.ADD;
   var path=mask.property('ADBE Mask Shape'),ax=A(cap).value[0]-520,ay=A(cap).value[1]-248;
   var edges=[[26,164],[29,172],[31,180],[33,193],[34,209]];
   for(var i=0;i<edges.length;i++){
     var sh=new Shape(),y=ay+edges[i][1];sh.vertices=[[ax+509,y-5],[ax+566,y+5],[ax+566,ay+229],[ax+509,ay+229]];
     sh.closed=true;path.setValueAtTime(edges[i][0]/25,sh);
   }
   motion(support,[[0,0,0,0],[16,-1,-1,-1],[32,-3,-1,.6],[43,-1,0,0],[57,2,-2,1.4],[68,1,0,.6],[84,0,0,0]]);
   motion(shirt,[[0,0,0,0],[13,0,0,-.3],[30,-1,0,-1.5],[45,0,0,.5],[65,0,0,-.6],[84,0,0,0]]);
   motion(head,[[0,0,0,-1],[7,-1,1,-2],[18,0,-1,1],[30,-4,3,-5],[34,-4,4,-5.5],[43,1,-2,3],[51,0,1,-1],[59,1,0,1],[68,0,1,-1.5],[76,1,-1,1.2],[84,0,0,0]]);
   keys(R(tail),[[0,0],[8,3],[20,-3],[34,6],[47,-7],[56,3],[64,-2],[72,2],[84,0]]);
   blink(eyes,shut,[[6,8],[31,39],[48,56],[69,85]]);
   keys(O(smile),[[0,100],[17,0]],'hold');keys(O(open),[[0,0],[17,100],[34,0]],'hold');
   keys(O(chew),[[0,0],[34,100]],'hold');
   keys(S(open),[[17,[90,30]],[23,[100,98]],[29,[100,100]],[33,[95,47]]]);
   motion(open,[[17,0,-1],[24,0,0],[31,-1,.4],[33,-1,0]]);
   keys(S(chew),[[34,[93,77]],[39,[103,104]],[44,[97,90]],[50,[103,105]],[55,[96,89]],[61,[103,103]],[67,[97,92]],[74,[102,103]],[84,[100,100]]]);
   motion(chew,[[34,-1,-1],[39,0,1],[44,-1,-.8],[50,1,1.2],[55,-.4,-.7],[61,.6,1.1],[67,-1,-.5],[74,0,.8],[84,0,0]]);
   motion(near,[[0,0,0,0],[16,-1,0,0],[31,-3,-2,-2],[46,-1,0,-1],[59,-6,-6,-5],[69,-3,-1,0],[84,0,0,0]]);
   motion(far,[[0,0,0,0],[18,1,-.5,.3],[31,1,0,0],[54,1.3,-1,.5],[65,2,-.6,1],[84,0,0,0]]);
   motion(gb,[[0,0,0,0],[17,0,0,.5],[35,1,0,.7],[48,0,0,.1],[61,1,.3,1],[84,0,0,0]]);
   motion(gh,[[0,0,1,0],[15,2,3,2],[28,1,1,.5],[42,1,1,-1],[52,1,1,-.5],[60,3,5,3.6],[70,2,2,-.7],[78,1,3,1.2],[84,0,1,0]]);
   keys(S(gs),[[0,[100,100]],[14,[97,87]],[31,[100,97]],[43,[98,90]],[56,[102,106]],[63,[101,91]],[72,[102,103]],[84,[100,100]]]);
   verify([[0,'举瓜'],[17,'张口'],[30,'贴唇'],[34,'咬下'],[44,'收手咀嚼'],[60,'奶奶点头'],[69,'眯眼回味']],30);return comp;
 }
 app.beginSuppressDialogs();
 try{
    check(!app.project.file&&!app.project.numItems,'请在单独实例中运行');
    p=app.open(File(w+'/qc/source.aep'));owned=true;
    $.evalFile(File(w+'/../立夏祖孙_v6/duik_16_2_29_runtime.jsx'));D=$.global.MZ_DuAEF;
    check(D&&D.Duik&&D.Duik.PseudoEffects.TWOLAYER_IK,'Duik runtime unavailable');
    folder=p.items.addFolder('v22｜小暑');
    var vine=garden(),bite=tasting();main=p.itemByID(14432);
    main.layer(2).replaceSource(vine,false);main.layer(2).name=vine.name;
    main.layer(1).replaceSource(bite,false);main.layer(1).name=bite.name;
    main.name='小暑｜摘瓜与咬瓜 · 5.6秒';
    p.reduceProject([main]);main.openInViewer();vine.openInViewer();bite.openInViewer();bite.time=30/25;
    log('TOTAL '+[countP,countA,countK,countE].join(' '));check(countP===38&&countA===6,'分件与绑定');p.save(output);
    p.reduceProject([vine,bite]);p.save(File(w+'/qc/bind.aep'));
    log('READY '+output.fsName);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
