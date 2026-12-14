(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v22小暑分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v22小暑分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var qc=w+'/qc/vine';if(!Folder(qc).exists)Folder(qc).create();
 var f=File(qc+'/build.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'14334_Q1.png');d=src.duplicate('小暑分件',false);
 var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
 A.name='原稿';
 function top(l){l.move(d,ElementPlacement.PLACEATBEGINNING);d.activeLayer=l;return l;}
 function bind(n,l){l.name=n;map[n.substr(0,3)]=l;return l;}
 function box(x,y,X,Y){return [[x,y],[X,y],[X,Y],[x,Y]];}
 function mask(points,soft){d.selection.select(points,SelectionType.REPLACE,soft===undefined?.36:soft,true);}
 function cut(source,points,soft){
    d.activeLayer=source;
    var l=source.duplicate();l.visible=true;top(l);
    mask(points,soft);d.selection.invert();d.selection.clear();d.selection.deselect();return l;
 }
 function shape(points,col,soft,opacity){
    var l=top(d.artLayers.add()),c=new SolidColor();
    c.rgb.red=col[0];c.rgb.green=col[1];c.rgb.blue=col[2];
    mask(points,soft);d.selection.fill(c,ColorBlendMode.NORMAL,opacity||100,false);d.selection.deselect();return l;
 }
 function lay(n,src,points,soft){return bind(n,cut(src,points,soft));}
 function flat(a,b){d.activeLayer=b;b.move(a,ElementPlacement.PLACEBEFORE);return b.merge();}
 function clone(s,x,y,X,Y,dx,dy,sx,sy,soft){
     var l=cut(s,box(x,y,X,Y),soft===undefined?.2:soft);
     if(sx!==100||sy!==100)l.resize(sx,sy,AnchorPosition.TOPLEFT);
     l.translate(dx-x,dy-y);return l;
 }
 function patch(a,x,y,X,Y,dx,dy,sx,sy,soft){return flat(a,clone(A,x,y,X,Y,dx,dy,sx,sy,soft));}
 function blob(x,y,rx,ry,k){
    var a=[];for(var i=0;i<30;i++){var t=i*Math.PI/15;a.push([x+rx*Math.cos(t)+k*ry*Math.sin(t),y+ry*Math.sin(t)]);}return a;
 }


 function erase(l,p,s){d.activeLayer=l;mask(p,s);d.selection.clear();d.selection.deselect();return l;}
 function solid(a,p,c,s){return flat(a,shape(p,c,s));}
 function outlined(p,q,col){return flat(shape(p,[62,34,18],.38),shape(q,col,.41));}
 var cream=[253,231,195],ink=[65,32,15],red=[187,51,17];
 function save(n,ids,hidden){
    A.remove();B.remove();
    var names=ids.split(' '),i;
    for(i=names.length-1;i>=0;i--){var key=names[i],l=top(map[key]);l.visible=!hidden.test(key);log(l.name+' '+l.bounds.join(' '));}
    if(d.layers.length!==names.length)throw Error('extra layers '+d.layers.length+' vs '+names.length);
    var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
    d.saveAs(File(dst+'/'+n+'.psd'),opt,true,Extension.LOWERCASE);
    function proof(s){d.saveAs(File(qc+'/'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='V01';proof('BG');
    log('READY '+names.length);
 }

 // 借放瓜镜头补回竹架和枝叶。
 var bg=top(A.duplicate()),cloth=[253,235,204],edge=[65,35,12],flesh=[254,188,113];
 function layOver(base,source,poly,soft){return flat(base,cut(source,poly,soft));}
 function cropInto(base,source,from,to,points,soft) {
    var x=from[0],y=from[1],width=from[2]-x,height=from[3]-y;
    var tile=clone(source,x,y,from[2],from[3],to[0],to[1],100*(to[2]-to[0])/width,100*(to[3]-to[1])/height,0);
    if(points){d.activeLayer=tile;mask(points,soft===undefined?.38:soft);d.selection.invert();d.selection.clear();d.selection.deselect();}
    return flat(base,tile);
 }
 var alt=openAsset(media+'14335_Q2.png');alt.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var B=d.layers[0];
 var head=[[420,59],[418,54],[418,47],[421,40],[427,35],[434,32],[440,25],[447,19],[455,15],[465,12],[478,11.6],[491,13],[502,18],[509,24],[513,31],[522,33],[529,38],[535,46],[538,54],[538,69],[542,76],[544,83],[543,91],[538,99],[537,107],[532,114],[527,117],[523,123],[517,127],[510,127],[504,130],[495,132],[487,131],[481,130],[474,132],[465,133],[454,132],[443,128],[436,124],[429,117],[424,110],[421,102],[421,90],[417,85],[413,78],[413,69],[416,62]];
 var covered=[[413,58],[410,34],[434,29],[445,16],[465,10],[490,10],[508,16],[518,29],[530,32],[542,46],[547,86],[539,113],[514,135],[484,137],[465,127],[435,129],[404,101]];
 bg=cropInto(bg,A,[373,1,417,25],[406,5,551,138],covered,.46);
 bg=cropInto(bg,A,[352,48,414,100],[410,66,549,146],[[410,76],[420,76],[437,80],[454,95],[467,107],[478,116],[481,130],[461,130],[435,128],[410,114]],.66);
 bg=cropInto(bg,A,[541,96,604,152],[468,88,548,149],[[478,123],[485,109],[498,104],[505,99],[520,104],[528,96],[544,101],[545,119],[535,130],[500,139],[481,138]],.5);
 bg=layOver(bg,B,[[298,50],[352,54],[403,55],[410,64],[410,88],[420,104],[438,116],[440,126],[423,137],[411,154],[405,184],[389,211],[376,221],[325,219],[309,161],[300,128]],.39);
 bg=cropInto(bg,B,[355,168,396,220],[375,139,422,212],[[386,156],[396,144],[416,139],[416,166],[400,207],[386,205]],.7);
 // 补全下层衣襟与肩部，肘弯露出原蓝花。
 var torso=outlined([[386,251],[391,218],[398,194],[410,162],[420,139],[430,127],[442,124],[479,128],[490,137],[498,148],[498,174],[487,213],[496,253],[478,261],[422,265],[399,259]],
 [[388,250],[393,218],[400,194],[412,162],[422,139],[432,128],[442,126],[478,130],[488,138],[496,148],[496,174],[485,213],[494,252],[478,259],[422,263],[399,257]],cloth);
 torso=layOver(torso,A,[[411,171],[417,151],[424,141],[431,130],[440,129],[454,133],[474,131],[483,130],[497,145],[496,173],[475,190],[436,178],[411,174]],.34);
 torso=layOver(torso,A,[[388,251],[394,211],[426,218],[454,223],[480,207],[487,207],[497,254],[464,265],[422,267],[396,260]],.36);
 torso=cropInto(torso,A,[429,226,486,255],[431,177,483,224],[[432,180],[480,182],[482,211],[465,225],[431,221]],.9);
 torso=cropInto(torso,A,[397,221,422,249],[404,172,429,211],[[411,174],[430,177],[429,194],[423,211],[405,206],[405,194]],.9);
 torso=cropInto(torso,A,[397,227,419,252],[393,193,423,225],[[396,210],[403,197],[425,201],[423,224],[394,222]],.95);
 torso=cropInto(torso,A,[431,228,461,250],[425,200,463,232],[[427,207],[457,205],[461,217],[452,228],[427,226]],.71);
 torso=solid(torso,[[434,169],[436,169],[426,209],[425,226],[423,228],[425,207]],ink,.29);
 torso=solid(torso,[[446,119],[467,119],[479,123],[478,132],[447,144]],ink,.3);
 torso=solid(torso,[[448,121],[465,121],[477,124],[477,131],[448,142]],flesh,.4);
 bg=flat(bg,torso);
 // 重建卷须后面的竹节，单独的 V10 只负责回弹。
 bg=cropInto(bg,B,[362,51,388,80],[312,53,343,90],[[319,54],[331,54],[340,85],[324,85]],.75);
 bg=solid(bg,[[307,96],[313,93],[343,96],[341,110],[324,123],[308,121]],[69,119,24],1);
 bg=solid(bg,[[305,82],[341,87],[339,97],[306,92]],[252,182,99],.45);
 bind('V01 瓜架与碎花衫补底',bg);
 lay('V02 奶奶笑脸',A,head,.21);
 // 远侧肩袖沿肘弯延伸，手腕藏在反折袖口。
 var far=outlined([[392,136],[395,127],[403,121],[412,121],[427,124],[441,128],[433,143],[426,149],[416,165],[398,156]],[[394,136],[397,128],[403,123],[412,123],[427,126],[439,130],[431,142],[424,148],[415,163],[400,155]],cloth);
 far=layOver(far,A,[[394,129],[404,120],[416,124],[431,128],[438,129],[429,140],[422,142],[415,157],[402,153],[398,146]],.25);
 bind('V03 远侧提瓜上臂',far);
 var topSleeve=outlined([[381,102],[413,124],[418,132],[418,143],[412,152],[403,157],[393,153],[373,136],[359,121],[358,115],[371,95]],[[381,104],[411,125],[416,132],[416,142],[411,150],[403,155],[394,151],[375,135],[361,121],[360,115],[372,97]],cloth);
 topSleeve=layOver(topSleeve,A,[[358,119],[359,112],[365,114],[371,104],[374,94],[391,104],[409,117],[415,128],[409,149],[402,154],[389,147],[373,134],[360,123]],.26);
 topSleeve=solid(topSleeve,[[405,153],[412,144],[415,135],[414,127],[417,132],[417,141],[413,149],[409,153]],[239,207,179],.7);
 bind('V04 远侧提瓜卷袖',topSleeve);
 lay('V05 指尖拈瓜蒂',A,[[326,94],[327,85],[330,79],[335,75],[342,72],[351,71],[357,72],[364,77],[370,86],[377,97],[375,104],[370,112],[364,118],[358,110],[351,104],[348,103],[343,105],[339,103],[339,97],[336,94],[333,98],[332,103],[329,102]],.24);
 var near=outlined([[432,181],[453,165],[471,154],[480,151],[489,152],[498,159],[499,172],[493,187],[478,202],[458,218],[448,220],[435,217],[426,209],[425,197]],[[434,182],[454,167],[472,156],[480,153],[489,154],[496,160],[497,172],[491,186],[477,200],[458,216],[448,218],[436,215],[428,208],[427,197]],cloth);
 near=layOver(near,A,[[435,185],[448,176],[466,162],[477,154],[485,150],[493,149],[499,154],[500,165],[499,177],[493,189],[477,202],[459,216],[446,210]],.41);
 bind('V06 近侧托瓜上臂',near);
 var low=outlined([[400,174],[444,181],[456,184],[463,191],[464,202],[460,211],[451,218],[441,222],[425,220],[409,216],[392,209],[392,202]],[[402,176],[444,183],[455,186],[461,192],[462,202],[458,210],[450,216],[441,220],[426,218],[410,214],[394,208],[394,202]],cloth);
 low=layOver(low,A,[[399,174],[403,173],[420,176],[441,180],[457,187],[462,199],[460,213],[447,222],[429,222],[414,218],[392,211],[391,204],[397,204],[402,182]],.32);
 bind('V07 近侧托瓜卷袖',low);
 lay('V08 掌心托瓜',A,[[399,177],[402,178],[401,187],[396,204],[380,196],[366,198],[354,196],[345,192],[339,186],[336,178],[336,170],[339,167],[350,171],[363,172],[367,171],[362,163],[360,157],[362,153],[367,154],[371,159],[382,164],[389,173]],.23);
 var fruit=outlined([[332,96],[339,94],[340,111],[346,114],[351,124],[372,172],[371,176],[365,183],[357,184],[347,181],[331,155],[324,132],[325,119],[332,112]],[[334,97],[337,96],[338,112],[344,116],[349,125],[370,172],[369,176],[364,181],[357,182],[348,179],[332,154],[326,132],[327,120],[334,113]],[64,102,4]);
 fruit=layOver(fruit,A,[[332,111],[333,99],[337,96],[339,97],[340,112],[345,114],[350,123],[360,150],[360,157],[367,171],[358,172],[339,167],[331,153],[325,134],[324,124],[327,115]],.22);
 bind('V09 嫩黄瓜与短瓜蒂',fruit);
 var tendril=shape([[299,107],[308,112],[315,112],[321,109],[325,102],[328,88],[326,72],[320,58],[325,56],[331,69],[334,85],[332,101],[327,111],[321,116],[313,118],[305,116],[299,112]],[211,223,45],.38);
 tendril=layOver(tendril,B,[[302,108],[310,112],[316,112],[322,108],[327,94],[328,84],[326,72],[322,58],[326,55],[332,71],[335,87],[333,101],[328,111],[320,117],[311,119],[302,115]],.3);
 bind('V10 藤须回弹',tendril);
 save('小暑_双手摘瓜','V08 V07 V06 V05 V09 V04 V02 V03 V10 V01',/^Z/);
 } catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
