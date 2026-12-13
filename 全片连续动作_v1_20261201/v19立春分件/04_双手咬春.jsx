(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v19立春分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v19立春分件';
 var f=File(w+'/qc/bite.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'16079_Q4.png');d=src.duplicate('立春分件',false);
 var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
 A.name='原稿';
 function part(doc,id){
    app.activeDocument=doc;
    for(var i=0;i<doc.artLayers.length;i++)if(doc.artLayers[i].name.substr(0,3)===id){
       doc.artLayers[i].duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
       var l=d.layers[0];l.visible=true;return l;
    }throw Error(id+' missing');
 }
 var kitchen=openAsset('D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v18片头分件/片头_祖孙对话与指窗_分层.psd');
 var B=part(kitchen,'B01');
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
 function clearChild(bg){
    bg=flat(bg,cut(B,[[424,0],[832,0],[832,143],[760,143],[758,287],[505,287],[505,141],[424,141]],.2));
    bg=flat(bg,clone(A,753,162,821,239,504,145,383,142,.65));
    return bg;
 }
 function save(n,ids,hidden){
    A.remove();B.remove();
    var names=ids.split(' '),i;
    for(i=names.length-1;i>=0;i--){var key=names[i],l=top(map[key]);l.visible=!hidden.test(key);log(l.name);}
    if(d.layers.length!==names.length)throw Error('extra layers '+d.layers.length+' vs '+names.length);
    var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
    d.saveAs(File(dst+'/'+n+'.psd'),opt,true,Extension.LOWERCASE);
    function proof(s){d.saveAs(File(w+'/qc/bite'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='B01';proof('BG');
    log('READY '+names.length);
 }
 log('start');

 var Q=openAsset('D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v14立春脸型/立春_稳定脸型与小口进食_分层.psd');
 var face=part(Q,'F01');
 var fixed=flat(top(A.duplicate()),face);
 var head=cut(fixed,[[516,191],[517,181],[528,147],[531,133],[541,115],[556,100],[573,89],[589,82],[610,78],[629,80],[648,86],[665,97],[681,117],[690,135],[693,154],[700,161],[697,179],[692,184],[686,209],[678,226],[669,235],[657,239],[646,238],[635,233],[623,238],[611,241],[589,241],[574,239],[561,235],[548,227],[537,217],[529,204],[527,187],[529,170],[523,180],[519,194]],.23);
 head=solid(head,blob(557,164,7.9,13,-.36),[254,189,126],1.28);
 head=solid(head,blob(604,181,8.8,13,-.34),[253,186,122],1.4);
 fixed.remove(); bind('K01 女孩头部｜复用已补下颌',head);
 bind('F02 张嘴与咬合',part(Q,'F02'));
 bind('F04 抿嘴轻嚼',part(Q,'F04'));
 var eyes=cut(A,[[555,152],[565,154],[563,166],[558,176],[549,174],[550,163]],.21);
 eyes=flat(eyes,cut(A,[[601,168],[612,170],[611,179],[608,190],[602,194],[595,190],[597,179]],.25));bind('K03 眼睛｜追随饼尖',eyes);
 var closed=shape([[549,162],[553,160],[557,160],[562,163],[564,167],[562,168],[557,164],[553,163],[549,164]],ink,.28);
 closed=flat(closed,shape([[596,180],[600,178],[605,178],[610,181],[612,185],[611,186],[605,182],[601,181],[597,182]],ink,.22));bind('K04 弯眼',closed);
 lay('K02 马尾',A,[[690,157],[699,156],[711,159],[723,167],[732,182],[737,198],[737,223],[732,247],[725,268],[723,282],[723,293],[734,303],[723,305],[708,300],[698,289],[692,272],[693,252],[698,229],[703,209],[701,190],[697,179],[691,175]],.29);
 lay('G01 奶奶微笑点头',A,[[106,119],[110,105],[117,94],[117,82],[122,70],[137,56],[144,40],[153,29],[167,18],[185,10],[203,6],[225,6],[245,11],[258,19],[267,27],[281,30],[291,39],[297,50],[300,62],[297,86],[297,110],[304,134],[304,150],[300,166],[292,181],[278,191],[263,197],[246,198],[224,195],[204,188],[192,181],[178,184],[160,184],[149,181],[139,175],[129,171],[118,162],[113,153],[112,144]],.3);
 var bg=clearChild(top(A.duplicate()));
 bg=flat(bg,clone(A,13,4,94,177,102,1,256,100,.65));
 bg=flat(bg,clone(A,15,80,96,150,132,136,221,60,.4));
 bg=flat(bg,cut(A,[[127,199],[150,188],[170,182],[189,178],[204,169],[239,177],[260,196],[281,221],[277,243],[141,230]],.62));
 bg=solid(bg,[[193,176],[206,168],[250,179],[240,206],[229,219],[209,196]],[247,170,109],.6);
 bg=flat(bg,cut(A,[[187,184],[200,187],[221,200],[232,208],[245,197],[260,197],[281,226],[268,234],[176,231]],.4));
 bg=flat(bg,clone(A,738,257,760,323,498,257,737,100,0));
 bg=flat(bg,clone(A,341,244,381,324,463,244,91,100,0));
 bg=flat(bg,clone(A,453,228,473,249,477,228,115,100,0));
 bg=flat(bg,clone(A,746,325,830,354,461,325,262,100,.44));
 bg=flat(bg,clone(A,728,346,824,354,463,346,246,100,.32));
 bg=flat(bg,cut(A,[[502,362],[558,352],[599,349],[634,357],[657,375],[666,394],[612,398],[525,391]],.3));
 bg=flat(bg,clone(A,739,257,762,324,659,257,282,100,.31));
 bind('B01 厨房与桌面补画',bg);
 var vest=outlined([[528,325],[530,277],[540,249],[554,234],[573,226],[618,223],[638,236],[657,250],[670,285],[683,326]],[[530,323],[532,278],[542,251],[555,236],[573,228],[618,225],[637,238],[655,252],[668,286],[680,324]],red);
 vest=flat(vest,cut(A,[[531,293],[542,293],[551,280],[575,240],[609,243],[634,230],[656,246],[662,272],[654,310],[672,325],[530,324]],.3));
 vest=solid(vest,[[542,268],[567,249],[599,271],[618,286],[666,318],[666,324],[544,324]],red,.7);
 vest=flat(vest,clone(A,541,300,557,323,545,295,330,123,.8));
 vest=flat(vest,cut(A,[[572,236],[607,240],[631,232],[643,239],[625,262],[609,283],[589,272]],.41));
 vest=solid(vest,[[548,239],[569,214],[621,229],[600,257],[588,263],[567,243]],[249,177,106],.61);
 vest=flat(vest,cut(A,[[574,241],[591,241],[611,241],[623,239],[593,270]],.3));
 bind('K05 红背心与衣领',vest);
 log('heads');

 // Sleeves wrap behind the hands. Ink the unseen arcs of both elbows.
 var up=outlined([[471,308],[476,286],[492,270],[525,239],[552,231],[560,244],[555,267],[537,305],[520,324],[499,332],[480,328]],[[473,307],[478,287],[493,272],[526,241],[551,233],[558,245],[553,267],[535,304],[519,322],[499,330],[482,326]],cream);
 up=solid(up,[[523,264],[536,248],[548,244],[546,267],[534,286]],[247,209,164],1.3);
 bind('K09 画左上臂',up);
 var lo=outlined([[468,314],[469,298],[479,280],[493,267],[518,264],[528,282],[531,303],[524,319],[514,331],[502,335],[485,335],[473,329]],[[470,313],[471,299],[481,281],[494,269],[517,266],[526,283],[529,302],[522,318],[512,329],[501,333],[486,333],[475,328]],cream);
 lo=flat(lo,cut(A,[[469,315],[468,301],[476,284],[491,271],[496,290],[506,298],[522,294],[529,291],[529,309],[521,325],[511,333],[493,336],[475,331]],.53));
 lo=solid(lo,[[475,287],[489,272],[491,282],[492,292],[487,307],[478,315]],cream,.8);
 bind('K10 画左袖口',lo);
 var u2=outlined([[610,305],[614,277],[622,260],[633,250],[647,251],[657,259],[668,284],[670,308],[661,331],[643,344],[624,337]],[[612,304],[616,278],[624,261],[634,252],[646,253],[655,260],[666,285],[668,307],[659,330],[642,342],[626,336]],cream);
 u2=flat(u2,cut(A,[[615,286],[624,264],[638,253],[649,253],[657,258],[665,272],[669,293],[664,315],[652,327],[640,321],[626,302]],.59));bind('K12 画右上臂',u2);
 var l2=outlined([[558,302],[564,281],[578,269],[594,277],[627,290],[647,297],[660,309],[661,325],[652,338],[635,346],[613,346],[588,334],[569,318]],[[560,302],[566,282],[579,271],[594,279],[626,292],[646,299],[658,310],[659,324],[650,336],[635,344],[614,344],[589,332],[570,316]],cream);
 l2=flat(l2,cut(A,[[561,304],[577,284],[584,273],[602,282],[628,292],[645,297],[657,305],[662,319],[658,331],[649,341],[633,347],[615,345],[598,339],[579,327]],.65));bind('K13 画右袖口',l2);
 lay('K11 画左手指和掌心',A,[[492,270],[495,255],[501,245],[510,239],[519,238],[528,241],[533,246],[531,252],[534,257],[531,264],[533,270],[529,276],[523,278],[516,291],[511,298],[502,299],[496,294],[493,285]],.22);
 lay('K14 画右手指和掌心',A,[[536,269],[539,258],[544,250],[551,246],[562,247],[574,253],[581,263],[585,278],[582,288],[575,298],[569,304],[558,299],[549,290],[545,285],[539,283],[535,277]],.26);
 var roll=outlined([[506,280],[517,218],[524,213],[564,219],[548,286],[542,292],[529,292],[512,288]],[[508,280],[519,220],[524,215],[562,221],[546,285],[541,290],[529,290],[513,286]],[245,182,79]);
 roll=flat(roll,cut(A,[[514,238],[518,218],[521,214],[531,209],[542,207],[556,208],[564,211],[573,214],[571,223],[562,246],[552,247],[542,257],[536,271],[538,285],[545,286],[543,291],[530,292],[516,288],[511,282],[521,277],[532,274],[535,250],[529,240]],.2));
 bind('P01 春饼与馅料',roll);
 var edge=shape([[537,208],[541,212],[546,213],[550,218],[556,219],[559,222],[566,221],[571,219],[571,221],[566,224],[560,225],[551,222],[544,219],[537,214]], [148,77,23],.32);
 edge=flat(edge,shape([[538,209],[542,213],[546,214],[550,219],[556,220],[560,223],[566,221],[571,219],[569,222],[563,224],[556,223],[547,220],[541,216]],[255,237,173],.23));
 bind('P02 咬痕内缘',edge);
 save('立春_双手咬春','K14 K11 P02 P01 K13 K10 K12 K09 K03 K04 F02 F04 K01 K02 K05 G01 B01',/^(K04|F04|P02)$/);
 } catch(e){log('ERROR '+e+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
