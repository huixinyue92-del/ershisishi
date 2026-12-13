app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v19立春分件', dest='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var dir='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v19立春分件/', output=File('D:/二十四食/二十四食_全片动作修订_v3_交付/立春_卷饼与咬春_独立绑定_v19.aep');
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
    var opt=new ImportOptions(File(dir+'立春_'+n+'.psd'));opt.importAs=ImportAsType.COMP_CROPPED_LAYERS;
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
 app.beginSuppressDialogs();
 try{
    check(!app.project.file&&!app.project.numItems,'Another project');p=app.project;owned=true;
    $.evalFile(File(w+'/../立夏祖孙_v6/duik_16_2_29_runtime.jsx'));D=$.global.MZ_DuAEF;
    check(D&&D.Duik&&D.Duik.PseudoEffects.TWOLAYER_IK,'Duik runtime unavailable');
    folder=p.items.addFolder('02 立春｜四个动作');
    main=p.items.addComp('02 立春｜卷一张春饼',832,467,1,8,25);main.parentFolder=folder;

    shot('夹菜落饼','立春 A｜松筷落豆芽',0,50);
    var hold=arm('奶奶持筷','G01','G02','G03',[132,217],[108,303],[185,293]);
    var rear=art('P01',[246,256],map.G03),near=art('P02',[231,253],map.G03);
    var buds=art('P03',[321,351]),shadow=art('P04',[321,390]);
    var g=art('G04',[211,182]),k=art('K01',[610,245]),tail=art('K02',[696,141],k);
    arc(hold,[[0,203,280,-6],[6,208,277,-7],[15,205,281,-5.4],[25,195,294,1],[31,194,301,4.3],[34,193,300,4.7],[39,186,292,1],[46,172,283,-5],[49,164,286,-7]]);
    keys(R(rear),[[0,0],[28,0],[33,-2.8],[38,-4.5],[45,-1.7],[49,-1]]);
    keys(R(near),[[0,0],[28,0],[33,2.9],[37,4.3],[43,2.8],[49,1]]);
    // Bind the sprout to the grip until the tips separate, then keep the release position on the plate.
    var q=ctrl('落点采样',[0,0]);P(q).expression='var a=thisComp.layer("'+hold.name+'");a.toComp([136,58])';
    var drop=P(q).valueAtTime(31/25,false);check(!P(q).expressionError,'tip');q.remove();
    keys(P(buds),[[0,[321,351]],[31,[321,351]],[35,[321.2,356]],[38,[321.5,355.5]],[49,[321.5,355.5]]]);
    P(buds).expression='var a=thisComp.layer("'+hold.name+'");a.toComp([136,58],Math.min(time,31/25)) + value - [321,351]';
    R(buds).expression='thisComp.layer("'+hold.name+'").rotation.valueAtTime(Math.min(time,31/25))+value';
    keys(R(buds),[[0,-2],[10,1.5],[19,-.5],[31,0],[35,-2.3],[41,-1.5]]);
    keys(S(buds),[[0,[98,100]],[31,[100,100]],[35,[108,92]],[40,[105,96]]]);
    motion(shadow,[[0,24,-2],[16,19,0],[31,drop[0]-321,2],[39,drop[0]-321,3],[49,drop[0]-321,3]]);
    keys(O(shadow),[[0,37],[22,54],[31,100],[39,78],[49,79]]);
    motion(g,[[0,0,0,.6],[10,.3,-.6,-.3],[28,1,.3,3],[36,1,.55,3.8],[49,0,0,.9]]);
    motion(k,[[0,0,0,-1.9],[10,-.4,.6,1.6],[26,-1.7,1.3,-1.1],[35,-2,.8,-3.6],[44,-.5,.05,-.5],[49,-1,.1,.5]]);
    keys(R(tail),[[0,0],[12,-3.6],[21,1],[37,4],[46,-1.1],[49,-1.9]]);
    verify([[0,'持筷'],[6,'提起'],[25,'落下'],[31,'松筷'],[38,'收腕']],31);

    shot('伸手扶饼','立春 B｜伸手扶住饼沿',50,20);
    var reach=arm('女孩扶边','K09','K10','K11',[540,251],[519,299],[487,333]);
    var h=art('K01',[596,236]),pon=art('K02',[688,145],h);
    arc(reach,[[0,505,312,11],[5,503,315,8],[11,496,324,3],[16,488,332,-1],[19,488,331,.8]]);
    motion(h,[[0,2,-1,2.2],[7,-.7,0,.2],[15,-2,.8,-3],[19,-1.8,1,-2]]);
    keys(R(pon),[[0,-2],[9,2],[17,4],[19,3]]);
    verify([[0,'探身'],[11,'伸手'],[16,'扶住']],12);

    shot('合手卷饼','立春 C｜祖孙四手卷饼',70,55);
    var roll=control('卷边向前推',[366,370],2);
    var gNear=arm('奶奶近手','G10','G11','G12',[136,224],[111,314],[206,334]);
    var gFar=arm('奶奶远手','G04','G05','G07',[255,229],[284,319],[334,328]);
    var kFar=arm('女孩扶边','K09','K10','K11',[521,257],[520,315],[482,322]);
    var kNear=arm('女孩近手','K12','K13','K14',[645,268],[642,315],[578,334]);
    var sheet=art('F01',[366,370],roll), shade=art('F02',[366,370],roll),filling=art('B02',[365,399]);
    g=art('G03',[217,183]);k=art('K03',[589,249]);tail=art('K04',[678,148],k);
    var eyes=art('K05',[572,205],k),lids=art('K06',[572,205],k);
    blink(eyes,lids,[[30,32]]);
    arc(roll,[[0,365,353,-1.4],[8,365,352,-1.4],[19,366,366,-.7],[25,367,370,0],[30,367,369,.15],[43,368,382,.4],[48,368,384,.6],[54,368,383,.5]]);
    keys(S(sheet),[[0,[99,30]],[12,[99.5,61]],[25,[100,91]],[33,[100,88]],[46,[100,108]],[54,[100,104]]]);
    keys(O(shade),[[0,14],[21,73],[30,67],[46,98],[54,88]]);
    keys(S(filling),[[0,[100,100]],[25,[100,96]],[42,[98,60]],[54,[98,50]]]);
    motion(filling,[[0,0,-2],[21,.8,-1],[39,1,-3],[54,1,-6]]);
    // Four separate wrist keys describe the stagger before and after applying pressure.
    motion(gNear,[[0,-5,-11,3],[6,-2,-12,1],[18,0,-3,0],[24,1,0,-2],[29,0,-1,-2],[40,4,9,2],[46,5,13,3.2],[54,3,9,.3]]);
    motion(gFar,[[0,2,-10,2],[8,1,-12,1],[20,0,-3,0],[26,0,0,-1],[30,0,-1,-1.5],[43,3,10,3],[48,4,13,3.6],[54,3,11,1]]);
    motion(kFar,[[0,0,-8,2],[7,0,-9,-1],[12,0,-10,0],[23,0,-2,0],[28,0,0,-.5],[32,0,0,0],[45,2,10,-2],[50,2,13,-3],[54,2,12,-2]]);
    motion(kNear,[[0,3,-16,4],[8,2,-13,1],[14,1,-9,0],[24,1,-2,0],[32,0,1,0],[45,0,9,1],[50,-1,13,1],[54,0,12,0]]);
    motion(g,[[0,0,0,.9],[10,.4,-.6,-.25],[24,1.1,1,2.2],[32,.4,-.3,1.5],[44,1.4,1.2,4],[54,.4,0,.4]]);
    motion(k,[[0,0,.2,-.9],[9,-1,.75,-2.5],[18,0,.8,-1.1],[27,-1,1,-3.3],[35,0,0,.8],[47,-1.2,1.5,-3.7],[54,-.8,-.2,1.9]]);
    keys(R(tail),[[0,2],[12,4],[19,-2.3],[31,2.6],[39,-2],[50,4],[54,-.5]]);
    verify([[0,'抓饼边'],[9,'奶奶先推'],[19,'女孩跟上'],[29,'收紧'],[45,'压实']],27);

    shot('双手咬春','立春 D｜捧饼轻咬与咀嚼',125,75);
    var bite=control('双手捧饼到嘴边',[544,256],2);
    var left=arm('女孩画左手','K09','K10','K11',[548,257],[497,309],[507,275]);
    var right=arm('女孩画右手','K12','K13','K14',[647,268],[637,321],[571,294]);
    left.parent=bite;right.parent=bite;
    var skin=art('P01',[544,256],bite),crumb=art('P02',[544,256],bite);
    g=art('G01',[212,185]);k=art('K01',[595,235]);tail=art('K02',[695,165],k);
    eyes=art('K03',[580,171],k);lids=art('K04',[580,171],k);
    var smile=art('F04',[570,204],k),open=art('F02',[570,202],k);
    // Keep v14's ten wrist beats. Carry the food, both wrist goals and the new cut edge on the same control.
    arc(bite,[[0,541,275,-4],[8,541,273,-3.8],[15,542,267,-2.6],[22,544,259,-.6],[28,546,252.5,.15],[33,546,253,0],[39,544,260,-.6],[48,542,268,-2.6],[60,541,270,-3.2],[74,541,270,-3.1]]);
    keys(R(left),[[0,2.2],[14,1],[29,0],[36,.1],[49,1.2],[65,2.4],[74,2]]);
    keys(R(right),[[0,-2],[18,-.2],[31,0],[42,-.7],[55,-2.2],[69,-1.6],[74,-1.8]]);
    motion(k,[[0,.4,-.2,2.6],[8,0,0,1],[20,-1.9,1.2,-2.4],[28,-3,2.3,-3.5],[32,-3.6,2.8,-4.4],[37,-2.1,.1,-.5],[43,-.6,-1.4,2.3],[48,-.4,0,.7],[54,.1,-.3,2.1],[60,-.3,.6,.4],[66,.2,-1,2.7],[71,.2,-.2,3.8],[74,.3,-.4,3.1]]);
    motion(g,[[0,0,0,0],[25,.5,.1,.9],[34,1,1,2.8],[43,0,0,-.4],[60,.3,.1,1.2],[74,0,0,.4]]);
    keys(R(tail),[[0,-3.1],[10,-1.5],[21,1.8],[34,5],[41,-2],[46,-4],[54,1.7],[62,2.1],[70,-2],[74,-.8]]);
    motion(eyes,[[0,-1,1],[15,-1.2,1.4],[25,-.7,.3],[40,-.3,0],[54,-1,-.3],[64,-1.5,-1],[74,-1,-.6]]);
    blink(eyes,lids,[[27,38],[65,72]]);
    keys(S(open),[[0,[98,32]],[9,[98,32]],[13,[100,58]],[21,[100,83]],[27,[100,100]],[31,[100,83]],[34,[99,53]],[36,[98,24]],[74,[98,24]]]);
    keys(O(open),[[0,0],[10,0],[12,100],[34,100],[36,0],[74,0]]);
    keys(O(smile),[[0,100],[10,100],[12,0],[34,0],[36,100],[74,100]]);
    keys(S(smile),[[0,[100,96]],[36,[82,64]],[40,[70,78]],[45,[84,99]],[49,[77,74]],[54,[85,95]],[59,[83,78]],[65,[100,99]],[70,[105,110]],[74,[104,105]]]);
    motion(smile,[[0,0,0],[36,0,0],[40,.8,1],[45,-.4,0],[49,.8,1],[54,-.2,.2],[59,.5,1],[65,.1,.1],[74,0,0]]);
    // A subtract mask uncovers a scalloped bite at the closed mouth, without duplicating the roll.
    var mk=skin.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
    mk.name='合嘴后缺口';mk.maskMode=MaskMode.SUBTRACT;
    var path=new Shape(), orig=A(skin).value;
    var vtx=[[533,198],[536,207],[541,213],[546,214],[550,219],[556,220],[560,223],[566,221],[572,219],[582,219],[582,195]];
    for(var u=0;u<vtx.length;u++){vtx[u][0]+=orig[0]-544;vtx[u][1]+=orig[1]-256;}
    path.vertices=vtx;path.closed=true;
    var prior=new Shape(),off=[];
    for(var e=0;e<vtx.length;e++)off.push([vtx[e][0],vtx[e][1]-24]);
    prior.vertices=off;prior.closed=true;
    var shapeProp=mk.property('ADBE Mask Shape');
    shapeProp.setValueAtTime(32/25,prior);
    shapeProp.setValueAtTime(35/25,path);
    mk.property('ADBE Mask Opacity').setValue(100);
    keys(O(crumb),[[0,0],[32,0],[35,100],[74,100]]);
    verify([[0,'捧稳'],[12,'张口'],[28,'贴合'],[33,'咬断'],[39,'放下'],[48,'轻嚼'],[65,'眯眼笑']],28);

    for(var i=0;i<shots.length;i++){
        var sh=shots[i],lay=main.layers.add(sh.c);
        lay.startTime=sh.f/25;lay.inPoint=sh.f/25;lay.outPoint=(sh.f+sh.n)/25;
        if(i===3){A(lay).setValue([570,212.5]);S(lay).setValue([162,162]);}
        // Cut to the girl's wrist and the filled wrapper between the two wide poses.
        else if(i===1){A(lay).setValue([361,334]);S(lay).setValue([183,183]);}
        else S(lay).setValue([101,101]);
        main.markerProperty.setValueAtTime(sh.f/25,new MarkerValue(sh.c.name));
    }
    main.openInViewer();main.time=153/25;comp.openInViewer();comp.time=28/25;
    check(countA===8&&countP===55&&countK>250,'inventory');
    log('TOTAL '+[countP,countA,countK,countE].join(' '));p.save(output);log('READY '+output.fsName);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
