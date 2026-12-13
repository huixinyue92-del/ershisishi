(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v19立春分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v19立春分件';
 var f=File(w+'/qc/reach.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'16077_Q2.png');d=src.duplicate('立春分件',false);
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
    function proof(s){d.saveAs(File(w+'/qc/reach'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='B01';proof('BG');
    log('READY '+names.length);
 }
 log('start');

 // Extend the chair, stove and the rim behind the girl's hand.
 var bg=clearChild(top(A.duplicate()));
 var s1=openAsset(media+'16076_Q1.png');s1.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var L=d.layers[0];
 bg=flat(bg,cut(L,[[454,236],[496,236],[503,251],[503,289],[500,322],[443,322],[443,304]],.52));
 bg=flat(bg,clone(A,741,254,763,321,498,254,306,100,0));
 bg=flat(bg,clone(A,46,208,66,249,499,210,131,108,.43));
 bg=flat(bg,cut(L,[[414,322],[546,322],[546,350],[502,372],[480,396],[427,391],[421,379],[418,371],[413,365]],.48));
 bg=flat(bg,cut(A,[[385,340],[419,356],[417,368],[425,391],[421,411],[393,414]],.6));
 bg=flat(bg,cut(A,[[481,379],[494,374],[512,359],[555,346],[607,341],[637,354],[677,383],[619,415],[483,413]],.5));
 bg=flat(bg,cut(A,[[597,278],[645,256],[671,262],[691,272],[718,296],[719,337],[624,335],[584,325]],.58));
 bg=flat(bg,cut(A,[[561,233],[615,219],[662,224],[691,258],[709,292],[710,337],[577,344],[552,330],[546,313],[553,285]],.4));
 bg=solid(bg,[[550,241],[575,230],[605,250],[589,278],[572,286],[554,309],[552,321],[535,320],[540,277]],red,.45);
 bg=flat(bg,cut(A,[[543,237],[559,230],[586,243],[609,249],[631,249],[663,232],[679,245],[693,281],[692,315],[618,319],[570,321],[557,316],[557,288]],.36));
 bg=solid(bg,[[552,238],[568,222],[601,228],[621,237],[598,262],[580,251]],[250,180,106],.55);
 // Keep the ink on the collar.
 bg=flat(bg,cut(A,[[566,248],[584,249],[609,244],[631,244],[600,283],[575,270]],.42));
 L.remove();bind('B01 灶台桌面和女孩背心',bg);
 lay('K01 小时低头看饼',A,[[519,214],[520,198],[525,171],[525,157],[529,143],[537,124],[551,106],[577,90],[596,83],[621,80],[641,84],[657,91],[674,108],[684,132],[692,136],[694,150],[688,163],[683,188],[677,211],[671,222],[659,230],[648,231],[638,230],[618,242],[594,250],[571,249],[556,244],[541,233],[531,219],[527,201],[523,216]],.28);
 lay('K02 马尾跟随',A,[[683,139],[692,136],[704,141],[718,151],[729,166],[736,190],[736,209],[731,230],[724,250],[724,264],[735,277],[723,280],[709,275],[698,262],[693,242],[694,208],[697,186],[694,171],[689,157]],.33);
 var up=outlined([[495,278],[513,260],[528,243],[538,236],[548,235],[556,248],[561,267],[560,288],[550,309],[534,321],[515,322],[502,311]],[[497,279],[516,260],[530,244],[539,238],[546,238],[554,249],[559,268],[558,287],[549,307],[534,318],[516,320],[504,310]],cream);
 up=flat(up,cut(A,[[502,281],[521,258],[530,242],[542,236],[549,239],[556,255],[558,280],[554,296],[540,310],[520,304]],.72));
 bind('K09 伸手上臂',up);
 var lo=outlined([[463,325],[468,311],[481,293],[493,282],[509,277],[522,279],[536,289],[542,302],[541,313],[532,326],[520,339],[506,351],[494,353],[479,345]],[[465,325],[470,312],[483,294],[495,284],[509,279],[521,281],[534,290],[540,303],[539,312],[530,325],[518,338],[505,349],[494,351],[480,343]],cream);
 lo=flat(lo,cut(A,[[464,324],[473,303],[489,287],[504,278],[519,279],[530,283],[542,294],[544,308],[538,318],[524,334],[506,352],[497,355],[486,344]],.7));
 bind('K10 袖口和前臂',lo);
 lay('K11 左手探向饼沿',A,[[420,366],[423,354],[432,343],[446,332],[465,324],[474,317],[483,316],[494,319],[502,328],[506,340],[503,347],[493,348],[489,359],[480,369],[468,374],[460,381],[453,380],[451,374],[444,379],[430,380],[422,375]],.29);
 save('立春_伸手扶饼','K01 K02 K11 K10 K09 B01',/^Z/);
 } catch(e){log('ERROR '+e+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
