(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v22小暑分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v22小暑分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var f=File(w+'/qc/body.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'14337_Q4.png');d=src.duplicate('小暑分件',false);
 var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
 A.name='原稿';
 function part(doc,id){
    app.activeDocument=doc;
    for(var i=0;i<doc.artLayers.length;i++)if(doc.artLayers[i].name.substr(0,3)===id){
       doc.artLayers[i].duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
       var l=d.layers[0];l.visible=true;return l;
    }throw Error(id+' missing');
 }
 var kitchen=openAsset(media+'14336_Q3.png');kitchen.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var B=d.layers[0];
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
    for(i=names.length-1;i>=0;i--){var key=names[i],l=top(map[key]);l.visible=!hidden.test(key);log(l.name);}
    if(d.layers.length!==names.length)throw Error('extra layers '+d.layers.length+' vs '+names.length);
    var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
    d.saveAs(File(dst+'/'+n+'.psd'),opt,true,Extension.LOWERCASE);
    function proof(s){d.saveAs(File(w+'/qc/body'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='B02';proof('BG');
    log('READY '+names.length);
 }
 log('start');
 var bg=cut(A,box(490,0,832,467),0);
 function place(x,y,X,Y,a,b,sx,sy,r){bg=flat(bg,clone(A,x,y,X,Y,a,b,sx,sy,r));}
 // 窗外叶片、窗框、椅背和空桌分区复原。
 place(446,40,540,98,530,40,115,101,.28);
 place(742,43,819,99,637,43,99,100,.21);
 place(569,2,591,45,569,44,100,126,0);
 place(452,98,540,126,532,98,108,100,0);
 place(734,98,816,126,624,98,113,100,0);
 place(451,129,538,194,505,124,188,159,.25);
 place(757,129,828,220,657,124,134,112,.23);
 place(757,144,828,224,493,176,144,63,.15);
 place(751,226,810,305,494,225,449,101,0);
 place(727,306,796,324,491,305,335,91,.24);
 bg=flat(bg,cut(A,[[490,311],[563,311],[595,314],[642,324],[678,338],[682,460],[490,458]],.14));
 place(745,307,795,315,491,305,379,94,0);
 place(764,149,817,212,611,180,107,78,0);
 bg=flat(bg,cut(A,[[490,0],[831,0],[831,224],[751,224],[751,155],[727,126],[710,120],[704,96],[692,87],[676,69],[646,54],[609,51],[587,56],[567,72],[550,95],[549,123],[490,123]],.53));
 bg=flat(bg,cut(A,box(735,225,831,306),.2));
 place(756,232,785,299,665,232,249,100,.29);
 place(752,308,811,323,637,306,171,105,.68);
 place(754,223,783,298,720,223,124,100,0);
 place(737,21,807,46,577,36,150,104,.67);
 place(569,1,590,34,569,26,100,117,0);
 bind('B02 厨房窗景与空椅',bg);
 var vest=outlined([[559,305],[564,218],[573,209],[600,202],[630,197],[665,214],[678,226],[666,305]],[[561,303],[566,219],[574,211],[600,204],[630,199],[664,216],[676,227],[664,303]],red);
 vest=flat(vest,clone(A,578,248,630,278,565,244,188,201,.42));
 vest=flat(vest,cut(A,[[562,302],[570,211],[593,204],[633,201],[671,218],[658,240],[655,278],[628,273],[610,280],[602,304]],.33));
 vest=solid(vest,[[594,185],[635,183],[639,206],[628,218],[600,217]], [253,184,117],.53);
 vest=solid(vest,[[594,201],[608,204],[636,200],[629,209],[613,212],[598,211]],[248,155,88],1);
 vest=flat(vest,cut(A,[[592,207],[597,207],[599,214],[606,222],[630,217],[637,204],[644,207],[638,222],[613,248],[595,227]],.45));
 var shoulder=outlined([[538,245],[544,228],[552,217],[560,212],[572,209],[583,210],[572,251],[556,274]],[[540,245],[546,229],[553,219],[561,214],[572,211],[580,212],[570,250],[557,271]],cream);
 vest=flat(shoulder,vest);
 bind('K10 红背心与衣领',vest);
 var up=outlined([[498,273],[509,256],[529,243],[547,225],[554,218],[560,215],[566,216],[570,223],[572,241],[565,281],[548,300],[531,306],[516,305],[503,295]],[[500,274],[511,257],[531,244],[548,227],[555,220],[560,217],[565,218],[568,224],[570,241],[563,280],[546,298],[531,304],[517,303],[505,294]],cream);
 up=solid(up,[[527,267],[551,269],[563,254],[560,273],[541,285],[528,284]],[250,217,172],2.6);
 up=solid(up,[[539,257],[549,261],[554,272],[548,264]],[212,143,79],.74);
 bind('K11 持瓜上臂',up);
 var fore=outlined([[494,281],[495,258],[498,232],[503,222],[511,218],[524,217],[535,222],[542,233],[548,266],[547,284],[544,292],[538,299],[530,303],[520,305],[511,303],[505,300],[499,295],[496,288]],[[496,281],[497,259],[500,233],[504,224],[512,220],[523,219],[534,224],[540,234],[546,267],[545,284],[542,291],[537,297],[529,301],[520,303],[512,301],[506,298],[501,293],[498,287]],cream);
 fore=solid(fore,[[501,227],[512,219],[528,219],[537,228],[535,240],[528,246],[516,247],[505,242]], [254,213,157],.55);
 fore=solid(fore,[[500,226],[505,235],[511,241],[520,243],[530,239],[537,227],[536,235],[531,241],[522,245],[514,245],[504,239]],ink,.4);
 fore=solid(fore,[[501,276],[504,285],[513,293],[525,296],[514,295],[506,291]],[244,212,168],.86);
 fore=solid(fore,[[539,244],[543,253],[542,275],[540,266]], [212,141,77],.77);
 bind('K12 持瓜前臂',fore);
 lay('K13 握瓜手',A,[[500,229],[502,219],[508,212],[515,208],[522,207],[530,209],[533,212],[533,216],[532,218],[535,221],[536,226],[534,229],[535,231],[536,235],[533,240],[535,243],[534,254],[528,263],[519,268],[511,267],[506,263],[506,251],[502,242]],.24);
 var stick=outlined([[505,224],[516,199],[525,186],[534,186],[549,190],[553,198],[546,221],[535,236],[529,241],[513,235]],[[507,224],[518,200],[526,188],[534,188],[547,192],[551,198],[544,220],[534,234],[528,239],[515,233]],[64,108,4]);
 stick=flat(stick,cut(A,[[516,208],[520,195],[526,185],[534,186],[537,189],[543,190],[546,188],[551,190],[554,196],[548,216],[542,230],[536,236],[536,217],[531,208]],.28));
 stick=erase(stick,[[515,188],[527,179],[559,182],[551,190],[546,190],[542,193],[537,192],[534,188],[527,187]],.29);
 bind('P01 黄瓜与咬痕',stick);
 var cap=outlined([[520,198],[523,187],[527,179],[533,174],[541,172],[549,175],[554,181],[554,192],[551,201],[540,202],[526,195]],[[522,198],[525,188],[529,180],[534,176],[541,174],[548,177],[552,182],[552,192],[550,199],[540,200],[528,194]],[72,120,4]);
 cap=solid(cap,[[520,199],[524,192],[536,195],[546,198],[551,192],[551,201],[547,206],[538,203]],[79,127,4],.45);
 cap=solid(cap,[[528,191],[531,183],[536,178],[542,176],[547,179],[540,179],[534,184],[531,192]],[130,171,8],.69);
 cap=solid(cap,blob(537,188,1.4,1.8,0),[203,215,58],.3);
 cap=solid(cap,[[550,180],[551,189],[546,198],[548,202],[552,192],[552,185]],[45,86,4],.75);
 bind('P02 咬下的一口',cap);
 lay('K14 扶桌上臂',A,[[654,248],[659,230],[665,220],[672,217],[679,222],[693,244],[707,267],[713,281],[710,298],[681,304],[659,290]],.35);
 var lo=outlined([[644,282],[662,271],[685,268],[703,277],[711,287],[711,303],[698,314],[652,316]],[[646,283],[663,273],[685,270],[702,279],[709,288],[709,302],[697,312],[654,314]],cream);
 lo=flat(lo,cut(A,[[654,274],[674,264],[693,267],[705,275],[713,285],[714,300],[709,309],[701,315],[659,317],[665,306],[661,286]],.35));
 bind('K15 扶桌前臂',lo);
 lay('K16 扶桌手指',A,[[604,304],[609,292],[617,284],[627,279],[638,278],[649,280],[659,286],[664,295],[666,308],[663,313],[654,315],[648,318],[632,318],[613,315],[606,312]],.25);
 bind('P03 手臂投影',shape(blob(527,307,33,5,0),[115,51,11],1.9,47));
 save('小暑_女孩与黄瓜','K13 P02 P01 K12 K11 K16 K15 K14 K10 P03 B02',/^P02/);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
