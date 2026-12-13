app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v18片头分件', dest='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var psd=File('D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v18片头分件/片头_祖孙对话与指窗_分层.psd'), output=File('D:/二十四食/二十四食_全片动作修订_v3_交付/片头_祖孙对话_独立绑定_v18.aep');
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
   check(ik,'Duik failed '+name);ik.property(1).setValue(1);
   for(var k=18;k<=20;k++)ik.property(k).setValue(0);
   chains.push({name:name,u:upper,lo:lower,g:goal,c:l});
   log('Duik '+name+' '+ik.matchName);
 }
 function talk(mouth,smile,beats){
    var scale=[],o=[],closed=[];
    for(var j=0;j<beats.length;j++){var f=beats[j][0],v=beats[j][1];scale.push([f,[86+v*.14,Math.max(24,v)]]);o.push([f,v?100:0]);closed.push([f,v?0:100]);}
    keys(S(mouth),scale);keys(O(mouth),o,'hold');keys(O(smile),closed,'hold');
 }
 function inspect(project,cmp){
    var keysN=0,exprN=0,fx=0;
    for(var j=1;j<=cmp.numLayers;j++){
        var l=cmp.layer(j),ef=l.property('ADBE Effect Parade');
        if(ef && ef.property('Pseudo/DUIK 2layer ik'))fx++;
        if(ef && ef.property('ADBE Displacement Map'))throw Error('Displacement '+l.name);
        if(l.source&&l.source.file)check(l.source.mainSource.isStill,'moving input '+l.name);
        var props=[R(l),P(l),S(l),O(l)],n=0;
        for(var a=0;a<props.length;a++){var pr=props[a];if(pr.expressionEnabled){exprN++;pr.valueAtTime(3.6,false);check(!pr.expressionError,'bad expr '+l.name+' '+pr.expressionError);}n+=pr.numKeys;}
        if(n) log(l.name+'  '+n);
        keysN+=n;
    }
    check(fx===2 && keysN>140 && exprN>=4,'Rig validation '+fx+' '+keysN+' '+exprN);
    log('RIG_OK '+fx+' '+keysN+' '+exprN);
 }
 app.beginSuppressDialogs();
 try{
    check(!app.project.file && !app.project.numItems,'Unexpected project');owned=true;
    var p=app.project;log('Fresh');
    $.evalFile(File(w+'/../立夏祖孙_v6/duik_16_2_29_runtime.jsx'));D=$.global.MZ_DuAEF;
    check(D&&D.Duik&&D.Duik.PseudoEffects.TWOLAYER_IK,'Duik unavailable');
    folder=p.items.addFolder('片头｜关节与版画');
    var options=new ImportOptions(psd);options.importAs=ImportAsType.COMP_CROPPED_LAYERS;
    comp=p.importFile(options);
    check(comp instanceof CompItem&&comp.width===832&&comp.height===466,'PSD comp size');
    comp.frameRate=25;comp.duration=8;comp.workAreaStart=0;comp.workAreaDuration=8;
    comp.name='01 片头｜祖孙对话 · 展开控制器按 U';
    log('Import '+comp.numLayers);
    for(var i=1;i<=comp.numLayers;i++){
        var l=comp.layer(i),id=l.name.substr(0,3);map[id]=l;
        l.inPoint=0;l.outPoint=8;l.enabled=true;l.label=id.charAt(0)==='G'?11:id.charAt(0)==='K'?9:12;
    }
    var grandma=ctrl('CTRL 奶奶｜呼吸与重心',[215,321],11),child=ctrl('CTRL 女孩｜探身',[593,325],9);
    var seam=art('G15',[254,221],grandma);keys(O(seam),[[0,100],[67,100],[74,0]]);
    var gHead=art('G03',[211,188],grandma), kHead=art('K03',[594,251],child);
    art('G01',[215,321],grandma);art('G02',[213,195],grandma);
    art('K01',[593,325],child);art('K02',[590,268],child);
    var gArm=art('G10',[129,222],grandma),gSleeve=art('G11',[102,313],gArm),gRest=art('G12',[177,326],gSleeve);
    var kArm=art('K12',[653,265],child),kSleeve=art('K13',[675,308],kArm),kRest=art('K14',[643,316],kSleeve);
    var pony=art('K04',[691,162],kHead),eye=art('K05',[571,197],kHead),blink=art('K06',[571,197],kHead);
    var kVoice=art('K07',[567,223],kHead),kSmile=art('K08',[567,228],kHead);
    var gVoice=art('G14',[261,157],gHead),gSmile=art('G13',[261,167],gHead);
    var gW=ctrl('CTRL 奶奶｜指窗手腕 · Duik',[354,191],1);
    var kW=ctrl('CTRL 女孩｜抬手手腕 · Duik',[515,316],1);
    var fist=art('G07',[319,315]),palm=art('G08',[354,191],gW),finger=art('G09',[384,143],palm);
    var leftHand=art('K11',[515,316],kW);
    rig('奶奶的指窗臂','G04','G05',grandma,gW,[252,224],[308,253],[354,191]);
    art('G06',[354,191],map.G05);
    rig('小时的应答臂','K09','K10',child,kW,[539,264],[506,299],[515,316]);
    P(fist).setValue([354,191]);fist.parent=gW;
    log('Bound');
    motion(grandma,[[0,0,0,0],[17,.7,-.6,.2],[35,-.3,0,-.25],[53,1.2,.4,.56],[65,1.7,.6,.85],[83,-1.1,-1.3,-1.2],[99,-.1,-.5,-.55],[111,1,-.8,.4],[128,.2,-.35,-.04],[143,1,.1,.45],[159,1,-.2,.33]]);
    motion(child,[[0,0,0,0],[9,-.6,.2,-.5],[18,-2.8,-1,-1.8],[23,-1.6,0,-1.1],[37,-3.4,-1.2,-2.5],[47,-2.7,-1,-2],[62,-.4,.1,-.2],[76,-1,0,-.65],[93,.7,-1,.6],[109,1,-.6,1.05],[128,0,0,-.1],[139,-1,-1,-1.1],[155,0,0,.2]]);
    motion(gHead,[[0,0,0,0],[13,.1,.7,1.6],[27,.5,-.65,-.2],[43,.4,.4,2],[52,1,2,5],[60,.6,.4,1],[69,.8,1.1,2.7],[84,-.4,-1,-3.4],[97,.4,.3,-1.6],[105,0,.5,.6],[114,.2,-.3,2.8],[127,.6,.3,1.1],[136,0,.7,3.2],[146,.5,-.25,.8],[159,.15,0,1.2]]);
    motion(kHead,[[0,0,1,-4.2],[8,.2,-.3,-.8],[16,-1,-2,2.8],[22,-1.2,.35,.4],[29,-1.3,-.7,2.4],[38,-.6,-2,5.6],[47,-.5,-1.4,4.6],[58,.5,.3,.1],[72,-.5,-.45,1.6],[81,-1,.5,-.6],[93,-2,-1,4.6],[106,-1.4,-1.7,8.2],[117,-1.2,-.45,6.4],[128,-.7,.2,3.4],[135,-.9,1.3,-2.3],[144,-1,-.8,3.5],[155,0,0,1.9]]);
    keys(R(pony),[[0,1],[11,-3.2],[18,-5.8],[26,3.4],[38,-5],[47,-1],[57,5.2],[66,-1.1],[80,2.2],[95,-8],[108,-3],[120,2.6],[135,6.2],[145,-3.4],[153,1.2],[159,0]]);
    motion(eye,[[0,1,.6],[9,-.7,0],[20,-.8,-.45],[26,-1.3,-.5],[62,-.8,-.25],[80,-1,-1],[88,-3.3,-3],[105,-3,-3.4],[120,-2.6,-2.8],[130,-.2,0],[152,-.7,-.5]]);
    function closeEyes(range){
        var eyeRows=[[0,[100,100]]],v=[[0,0]],open=[[0,100]];
        for(var b=0;b<range.length;b++){var frame=range[b][0],end=range[b][1];
          eyeRows.push([frame-2,[100,100]],[frame,[100,12]],[end,[100,12]],[end+2,[100,100]]);
          v.push([frame,100],[end,0]);open.push([frame,0],[end,100]);
        }
        keys(S(eye),eyeRows);keys(O(blink),v,'hold');keys(O(eye),open,'hold');
    }
    closeEyes([[20,22],[76,78],[135,140]]);
    talk(kVoice,kSmile,[[0,0],[8,0],[9,28],[11,73],[13,46],[16,96],[18,52],[19,0],[24,0],[25,24],[27,100],[29,27],[31,89],[34,36],[36,60],[38,39],[42,82],[44,31],[45,0],[154,0]]);
    talk(gVoice,gSmile,[[0,0],[74,0],[75,24],[78,86],[81,25],[83,72],[85,36],[88,89],[90,17],[92,47],[93,22],[95,90],[98,21],[99,0],[106,0],[107,23],[109,87],[110,58],[112,100],[114,30],[116,55],[118,18],[120,38],[122,62],[125,31],[126,16],[128,83],[131,26],[132,0],[156,0]]);
    arc(kW,[[0,515,316,0],[8,514,315,-1],[15,514,310,-7],[20,513,312,-5],[30,515,306,-8],[38,515,305,-9],[47,515,310,-6],[57,515,316,0],[74,515,316,0],[90,515,314,-1.8],[114,515,316,0],[131,514,316,0],[139,512,310,-7],[149,515,316,0],[159,515,316,0]]);
    keys(R(kRest),[[0,0],[15,1.5],[32,3],[45,1.5],[63,0],[87,1.4],[113,0],[135,3],[151,0]]);
    keys(R(gRest),[[0,0],[45,1.1],[54,-1.8],[64,-.8],[85,-2.8],[98,.5],[116,-.4],[136,.6],[158,0]]);
    arc(gW,[[0,319,315,0],[24,319,315,0],[50,318,315,0],[60,317,316,1.5],[64,319,316,0],[68,332,308,-6],[73,355,284,-13],[78,367,244,-19],[82,364,216,-12],[89,352,187,-2],[97,355,194,1.8],[106,355,192,1.2],[112,352,186,-2.6],[122,355,193,1.4],[130,353,191,0],[140,356,198,3],[150,359,206,6],[159,361,213,8]]);
    // A relaxed closed fist changes to an unfolding palm while the hand rises.
    keys(R(fist),[[66,0],[69,0],[72,7]]);
    keys(S(fist),[[66,[100,100]],[70,[97,96]],[72,[100,88]]]);
    fist.outPoint=73/25;palm.inPoint=73/25;finger.inPoint=73/25;
    keys(R(palm),[[73,67],[77,47],[83,21],[89,0],[99,0],[133,0],[152,4],[159,7]]);
    keys(S(palm),[[73,[77,92]],[79,[93,93]],[87,[100,100]]]);
    keys(R(finger),[[73,54],[77,36],[81,9],[86,-3],[94,0],[111,-3.9],[125,0],[148,5],[159,14]]);
    keys(S(finger),[[73,[18,81]],[76,[57,88]],[82,[100,100]]]);
    var steam=art('B02',[390,125]);
    keys(R(steam),[[0,0],[17,-2],[34,.4],[52,-1.2],[68,1.1],[88,-2.2],[109,1],[130,-1.4],[154,1.1]]);
    keys(O(steam),[[0,77],[19,94],[40,56],[62,82],[84,64],[109,95],[132,55],[159,82]]);
    // Test the end of each forearm against the moving wrist in composition space.
    for(i=0;i<chains.length;i++){
      var chain=chains[i],probe=ctrl('check',[0,0]);var prop=P(probe);
      prop.expression='var a=thisComp.layer("'+chain.g.name+'"),b=thisComp.layer("'+chain.c.name+'");[length(a.toComp(a.anchorPoint),b.toComp(b.anchorPoint)),0]';
      var max=0,bad=-1;
      for(var j=0;j<160;j++){var delta=prop.valueAtTime(j/25,false)[0];if(delta>max){max=delta;bad=j;}}
      log(chain.name+' residual='+max.toFixed(4)+' f'+bad+' '+prop.expressionError+' '+R(chain.u).expressionError+' '+R(chain.lo).expressionError);
      check(!prop.expressionError&&!R(chain.u).expressionError&&!R(chain.lo).expressionError&&isFinite(max)&&max<.33,'IK mismatch '+chain.name);probe.remove();
    }
    comp.hideShyLayers=true;
    var controls=[gW,kW,grandma,child];
    for(i=controls.length-1;i>=0;i--)controls[i].moveToBeginning();
    for(i=1;i<=comp.numLayers;i++)comp.layer(i).selected=false;
    gW.selected=true;
    var marks=[[0,'女孩转头'],[9,'奶奶'],[25,'今天吃什么'],[52,'听见了'],[64,'起腕'],[73,'张掌'],[89,'指向春芽'],[105,'抬头看'],[112,'咱们吃春饼'],[135,'点头'],[152,'接片名']];
    for(i=0;i<marks.length;i++)comp.markerProperty.setValueAtTime(marks[i][0]/25,new MarkerValue(marks[i][1]));
    comp.time=89/25;comp.openInViewer();
    inspect(p,comp);p.save(output);log('SAVED '+output.fsName);
    log('REVIEW_OK');
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
