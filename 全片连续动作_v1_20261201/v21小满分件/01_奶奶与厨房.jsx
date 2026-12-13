(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v21小满分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v21小满分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var qc=w+'/qc/grand';if(!Folder(qc).exists)Folder(qc).create();
 var f=File(qc+'/build.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'14088_Q4.png');d=src.duplicate('小满分件',false);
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
    A.remove();
    var names=ids.split(' '),i;
    for(i=names.length-1;i>=0;i--){var key=names[i],l=top(map[key]);l.visible=!hidden.test(key);log(l.name+' '+l.bounds.join(' '));}
    if(d.layers.length!==names.length)throw Error('extra layers '+d.layers.length+' vs '+names.length);
    var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
    d.saveAs(File(dst+'/'+n+'.psd'),opt,true,Extension.LOWERCASE);
    function proof(s){d.saveAs(File(qc+'/'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='B01';proof('BG');map.G02.visible=true;map.G06.visible=true;proof('Shirt');
    log('READY '+names.length);
 }

 // Keep the hanging basket, blue bowl, stove and serving plate. Fill the covered wall with sections of its own texture.
 var bg=top(A.duplicate()),cloth=[253,235,204],edge=[65,35,12],flesh=[254,188,113];
 function layOver(base,source,poly,soft){return flat(base,cut(source,poly,soft));}
 function cropInto(base,source,from,to,points,soft) {
    var x=from[0],y=from[1],width=from[2]-x,height=from[3]-y;
    var tile=clone(source,x,y,from[2],from[3],to[0],to[1],100*(to[2]-to[0])/width,100*(to[3]-to[1])/height,0);
    if(points){d.activeLayer=tile;mask(points,soft===undefined?.38:soft);d.selection.invert();d.selection.clear();d.selection.deselect();}
    return flat(base,tile);
 }
 function wood(x,y,X,Y,u,v,r,b,poly){bg=cropInto(bg,A,[x,y,X,Y],[u,v,r,b],poly,.45);}
 var facing=top(A.duplicate());
 facing=patch(facing,6,100,134,175,134,0,104,139,0);
 facing=patch(facing,10,99,135,172,262,0,102,148,0);
 facing=patch(facing,6,100,136,174,133,99,103,152,0);
 facing=patch(facing,4,102,135,174,262,99,102,155,0);
 facing=patch(facing,5,104,130,174,158,190,155,104,0);
 bg=layOver(bg,facing,[[162,0],[362,0],[362,118],[345,129],[345,149],[339,166],[327,181],[333,198],[349,211],[323,228],[318,256],[148,257],[136,245],[139,63],[148,52],[158,31]],.35);
 facing.remove();
 // Cabinet and tabletop join beneath the resting elbows.
 wood(0,267,114,352,101,263,331,353);
 wood(5,267,111,286,102,254,336,271);
 wood(4,266,110,285,103,266,330,285);
 wood(0,354,114,382,96,352,375,381,[[96,352],[374,352],[374,357],[355,362],[335,368],[321,375],[313,381],[96,381]]);
 wood(1,354,114,374,325,349,389,361,[[326,350],[385,349],[385,356],[362,360],[325,360]]);
 // Reflect the clean left lip of the washing bowl about its axis.
 var bow=cut(A,[[39,211],[48,207],[74,201],[105,201],[108,262],[39,266]],.27);
 bow.resize(-100,100,AnchorPosition.MIDDLECENTER);bow.translate(67,0);bg=flat(bg,bow);
 // Stove front. The original right strip gives the corner profile and the firebox bevels.
 wood(462,215,485,349,316,215,397,350,[[325,215],[397,215],[397,350],[319,350],[319,239],[313,235],[313,223]]);
 bg=layOver(bg,A,[[341,153],[363,136],[475,134],[489,347],[385,348],[380,315],[370,290],[354,260],[340,237],[327,217],[350,215],[350,184],[332,180]],.16);
 bg=layOver(bg,A,[[336,167],[348,167],[352,176],[343,183],[332,180],[332,171]],.16);
 bg=layOver(bg,A,[[0,0],[161,0],[161,40],[145,62],[138,79],[138,176],[140,193],[156,201],[151,206],[121,203],[103,207],[103,265],[79,274],[50,285],[0,285]],.26);
 // Extend the blue bowl without bringing along the original outline of the left shoulder.
 bg=layOver(bg,A,[[0,174],[104,174],[136,191],[145,201],[151,207],[151,218],[136,256],[125,264],[104,266],[100,287],[0,287]],.32);
 bg=layOver(bg,A,[[40,206],[101,200],[142,203],[150,210],[145,245],[136,259],[128,266],[89,266],[39,255]],.46);
 wood(4,264,113,286,2,264,172,286,[[100,265],[165,264],[165,287],[99,287]]);
 wood(19,289,77,350,103,286,176,353,[[104,286],[142,286],[143,352],[104,352]]);
 wood(1,352,114,377,90,352,230,377,[[90,352],[224,352],[224,375],[90,375]]);
 wood(461,241,484,349,348,240,399,351,[[351,255],[391,255],[396,350],[348,350]]);
 // Redraw the cabinet behind the pot, keeping the firebox opening intact.
 bg=layOver(bg,A,[[396,243],[483,243],[483,350],[398,350]],.24);
 bg=flat(bg,shape(blob(227,357,112,8,-.5),[110,51,9],2.5,52));
 bg=flat(bg,shape(blob(246,358,109,7,-.1),[112,49,5],2.3,37));
 bind('B01 厨房补底与原桌面',bg);
 log('kitchen');

 // Neck, shirt placket, lower folds and print stay below the two moving sleeves.
 var body=outlined([[149,351],[156,314],[165,276],[168,220],[176,209],[188,198],[200,191],[214,186],[230,179],[259,178],[282,190],[298,195],[314,205],[324,219],[327,239],[319,268],[311,307],[314,352]],
 [[151,349],[158,314],[167,276],[170,221],[178,210],[189,200],[201,193],[214,188],[230,181],[259,180],[282,192],[298,197],[313,207],[322,220],[325,239],[317,268],[309,307],[312,350]],cloth);
 body=solid(body,[[151,349],[159,298],[186,278],[252,304],[298,305],[309,350]],[251,226,193],.85);
 body=layOver(body,A,[[170,215],[176,208],[184,202],[193,196],[204,190],[218,185],[230,183],[247,193],[264,196],[281,194],[295,193],[306,199],[316,208],[324,219],[328,233],[316,250],[315,273],[311,296],[308,310],[301,313],[288,318],[276,314],[254,315],[243,318],[225,312],[205,307],[192,310],[174,269]],.36);
 body=solid(body,[[172,242],[190,231],[199,235],[201,276],[192,303],[185,330],[164,347],[159,344]],cloth,.66);
 body=solid(body,[[214,198],[228,178],[231,162],[274,168],[285,183],[271,212],[265,218],[247,209]],[254,187,115],.58);
 body=solid(body,[[231,161],[232,178],[235,187],[234,188],[229,180],[229,163]],ink,.21);
 body=solid(body,[[281,169],[278,192],[272,207],[276,205],[282,191],[284,169]],ink,.3);
 body=layOver(body,A,[[207,192],[218,185],[226,184],[230,182],[234,187],[244,195],[265,205],[276,198],[287,195],[296,196],[302,207],[299,234],[281,244],[266,239],[239,244],[225,229]],.23);
 body=solid(body,[[271.2,309],[273.8,309],[273.2,322],[270,350],[267.8,350],[270.9,321]],ink,.24);
 function flower(dst,x,y) {return flat(dst,clone(A,225,261,243,278,x-9,y-8,100,100,.42));}
 body=flower(body,181,282);body=flower(body,193,327);body=flower(body,230,337);body=flower(body,288,333);
 body=flat(body,clone(A,257,266,273,282,262,315,100,100,.48));
 // Keep the sleeve seam on the shirt; the upper arm rotates underneath.
 erase(body,[[314.9,213],[330,218],[342,314],[307,319],[312.5,302],[314.6,282],[314.1,241]],.21);
 body=solid(body,[[314.7,220],[315.7,234],[315.9,269],[313.8,297],[310.2,315],[308.5,315],[311.5,297],[314,269],[313.7,236]],ink,.33);
 body=layOver(body,A,[[213,184],[217,191],[192,201],[174,214],[170,220],[163,217],[172,208],[186,196],[198,190]],.2);
 bind('G02 立领碎花衫与脖颈',body);
 log('shirt');
 var contour=[[140,127],[140.5,119],[142.5,113],[146.5,106],[144.5,100],[144,92],[145,84],[147,76],[150,69],[154,63],[160,58],[166,54],[169,47],[174,39],[181,31],[190,22],[202,14],[215,8],[229,5],[241,3.4],[254,4.2],[267,6.9],[278,11],[285,15],[290,21.6],[297,23],[304,26],[310,30],[316,36],[322,46],[326,56],[328,68],[327.5,79],[325.6,89],[328,105],[328.3,116],[332,125],[335.4,135],[335.6,146],[333.9,154],[329,166],[322,175],[315.3,182],[309.2,187.4],[300.7,192.4],[290.7,195.6],[281,196.4],[269,194.8],[257,191.4],[247,186.4],[234,180.6],[229.6,184.2],[221,186.7],[212,187.3],[202.3,185.6],[195,182.4],[191,178.5],[184,178],[176,176.2],[167,171],[161,163.2],[158,154],[150,149.3],[144.7,143.7],[141,136.6]];
 var head=cut(A,contour,.28);
 head=solid(head,[[276,160],[283,161],[297,162],[304,158],[311,151],[314,154],[309,163],[303,167],[287,170],[276,166]],[253,189,119],1.19);
 bind('G01 奶奶头发和笑眼',head);
 lay('G09 奶奶嘴角微笑',A,[[276,161],[283,163],[291,164],[299,162],[305,159],[310,153.6],[314,154],[312,159],[307,164],[300,167],[288,168.4],[279,166.6],[276,164]],.34);
 log('head');

 // The shoulder patch continues beyond the forearm so the blue trim never opens against the tabletop.
 var lhs=outlined([[126,297],[132,275],[141,248],[148,232],[156,218],[163,211],[176,207],[190,210],[200,222],[204,244],[203,267],[198,289],[193,310],[184,329],[170,344],[149,352],[133,345],[122,333]],[[128,298],[134,276],[143,249],[150,233],[157,220],[164,213],[176,209],[189,212],[198,223],[202,244],[201,267],[196,289],[191,310],[182,327],[169,342],[149,350],[135,343],[124,332]],cloth);
 lhs=layOver(lhs,A,[[121,322],[125,297],[131,275],[137,256],[145,236],[153,220],[160,211],[166,206],[175,205],[186,210],[195,216],[202,228],[206,242],[207,262],[204,278],[201,291],[196,297],[195,307],[186,306],[179,303],[167,303],[153,305],[143,316],[135,332]],.25);
 bind('G03 画左肩袖',lhs);
 var fore=outlined([[122,316],[127,310],[138,306],[150,304],[169,304],[186,307],[204,310],[222,315],[240,317],[246,324],[246,354],[239,365],[164,366],[143,361],[127,355],[120,341]],[[124,317],[129,312],[138,308],[150,306],[169,306],[186,309],[204,312],[222,317],[238,319],[244,325],[244,353],[238,363],[165,364],[143,359],[129,353],[122,340]],cloth);
 fore=layOver(fore,A,[[119,330],[121,315],[123,305],[127,299],[138,303],[150,305],[162,302],[174,302],[186,306],[200,309],[215,312],[224,316],[242,317],[245,320],[239,326],[234,343],[235,357],[242,358],[239,364],[230,367],[216,365],[189,368],[163,367],[144,364],[130,358],[122,351],[119,343]],.32);
 bind('G04 画左卷袖前臂',fore);
 var palm=cut(A,[[233,352],[234,341],[236,331],[240,322],[248,320],[258,316],[269,314],[278,315],[287,319],[296,326],[301,335],[303,345],[302,351],[298,357],[293,362],[288,364],[282,366],[277,368],[272,368],[267,366],[262,364],[257,361],[249,361],[241,359],[233,359]],.23);
 bind('G05 画左搭手',palm);
 var rhs=outlined([[291,255],[301,226],[305,210],[316,207],[325,215],[337,236],[352,264],[368,290],[379,314],[377,332],[371,344],[347,351],[331,336],[303,303]],[[293,256],[303,227],[307,212],[315,209],[323,216],[335,237],[350,266],[366,291],[377,314],[375,331],[369,342],[348,349],[333,335],[305,302]],cloth);
 rhs=layOver(rhs,A,[[306,204],[313,205],[322,213],[331,225],[344,248],[357,271],[371,292],[377,306],[381,319],[380,330],[374,333],[364,316],[354,307],[343,305],[334,309],[323,313],[311,315],[315,284],[312,256],[314,231]],.26);
 erase(rhs,[[310,203],[325,199],[339,220],[361,255],[387,306],[381,327],[377,308],[366,288],[352,266],[338,244],[326,220],[318,212]],.29);
 rhs=layOver(rhs,A,[[310,205],[314,204],[322,211],[329,220],[339,239],[347,251],[358,271],[370,290],[377,305],[371,305],[363,285],[349,265],[335,242],[324,222],[316,214]],.23);
 bind('G06 画右肩袖',rhs);
 var rlo=outlined([[310,309],[322,303],[342,299],[359,301],[372,304],[379,317],[380,333],[376,343],[368,351],[355,354],[341,358],[324,352],[309,339]],[[312,310],[323,305],[342,301],[359,303],[370,306],[377,318],[378,333],[374,342],[367,349],[354,352],[341,356],[326,350],[311,338]],cloth);
 rlo=layOver(rlo,A,[[307,315],[313,310],[318,307],[327,302],[341,298],[352,299],[362,301],[371,302],[377,306],[381,316],[381,330],[378,343],[373,349],[367,352],[352,355],[344,359],[333,359],[323,357],[330,352],[334,343],[331,332],[324,324],[316,318]],.3);
 bind('G07 画右卷袖前臂',rlo);
 var right=outlined([[277,323],[292,316],[302,315],[316,319],[326,325],[333,336],[335,347],[331,353],[323,357],[311,359],[304,365],[293,362],[279,358],[274,345]],[[279,324],[293,318],[301,317],[315,321],[325,327],[331,337],[333,346],[329,352],[322,355],[310,357],[303,363],[294,360],[281,356],[276,345]],flesh);
 right=layOver(right,A,[[285,320],[292,316],[300,314],[311,316],[320,319],[329,326],[334,335],[336,345],[333,352],[327,355],[320,358],[308,360],[304,364],[297,364],[294,362],[300,354],[303,345],[301,337],[297,330]],.27);
 bind('G08 画右垫手',right);
 log('arms');
 save('小满_奶奶与厨房','G05 G04 G03 G08 G07 G09 G01 G02 G06 B01',/^Z/);
 } catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
