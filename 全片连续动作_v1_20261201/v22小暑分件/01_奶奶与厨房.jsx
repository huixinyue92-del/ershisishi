(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v22小暑分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v22小暑分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var qc=w+'/qc/grand';if(!Folder(qc).exists)Folder(qc).create();
 var f=File(qc+'/build.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'14337_Q4.png');d=src.duplicate('小暑分件',false);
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

 // 从空墙、桌沿以及炉膛侧边各自延展，保留左侧竹篮、木勺与碗。
 var bg=top(A.duplicate()),cloth=[253,235,204],edge=[65,35,12],flesh=[254,188,113];
 function layOver(base,source,poly,soft){return flat(base,cut(source,poly,soft));}
 function cropInto(base,source,from,to,points,soft) {
    var x=from[0],y=from[1],width=from[2]-x,height=from[3]-y;
    var tile=clone(source,x,y,from[2],from[3],to[0],to[1],100*(to[2]-to[0])/width,100*(to[3]-to[1])/height,0);
    if(points){d.activeLayer=tile;mask(points,soft===undefined?.38:soft);d.selection.invert();d.selection.clear();d.selection.deselect();}
    return flat(base,tile);
 }
 function wood(x,y,X,Y,u,v,r,b,poly){bg=cropInto(bg,A,[x,y,X,Y],[u,v,r,b],poly,.45);}
 // 遮挡区的墙纹
 wood(8,4,160,71,151,0,337,76);
 wood(7,5,157,69,146,73,336,148);
 wood(8,4,160,70,145,145,333,225);
 wood(106,70,153,189,126,132,175,230);
 wood(107,70,152,190,315,133,339,202);
 // 壁龛与燃炉，保持桌面与火膛交界
 wood(749,222,785,304,128,222,336,305);
 wood(770,250,788,304,132,251,335,305);
 wood(461,198,480,304,331,198,389,305);
 bg=layOver(bg,A,[[330,135],[395,135],[397,195],[433,194],[434,304],[381,304],[382,276],[369,250],[353,222],[338,198],[333,188],[330,180]],.22);
 bg=layOver(bg,A,[[335,124],[354,124],[351,156],[342,165],[339,198],[332,198],[324,181],[310,171],[305,163],[317,155],[327,141],[332,129]],.34);
 wood(385,306,424,322,137,305,384,322,[[137,305],[384,305],[384,317],[357,316],[329,312],[218,312],[190,317],[175,322],[139,322]]);
 // 补齐木砧板的后沿，投下衣袖软影
 wood(248,318,330,328,203,311,346,321);
 bg=solid(bg,[[182,323],[191,317],[205,313],[223,311],[252,310],[314,310],[343,311],[362,315],[375,320],[380,324],[367,319],[354,316],[338,314],[313,313],[256,313],[223,314],[205,316],[194,319]],[138,63,14],.46);
 bg=flat(bg,shape(blob(251,308,115,7,.05),[114,49,10],2,40));
 bg=flat(bg,shape(blob(252,310,86,6,.15),[110,46,10],1.6,29));
 bind('B01 厨房补底与原桌面',bg);
 log('kitchen');
 // 衣领、脖子及被袖口覆盖的纽扣
 var body=outlined([[157,304],[183,213],[190,180],[203,170],[218,164],[231,160],[261,155],[288,163],[303,168],[315,174],[328,186],[332,199],[321,267],[319,305]],[[159,302],[185,213],[192,181],[204,172],[219,166],[232,162],[261,157],[287,165],[302,170],[314,176],[326,187],[330,200],[319,267],[317,303]],cloth);
 body=layOver(body,A,[[183,185],[195,175],[208,167],[224,161],[231,158],[237,154],[255,161],[270,166],[286,168],[298,166],[314,173],[325,182],[333,194],[329,200],[321,205],[318,214],[326,248],[324,267],[319,274],[307,276],[293,288],[279,276],[267,271],[251,271],[235,279],[221,271],[208,267],[202,256],[187,222]],.29);
 body=solid(body,[[228,161],[232,157],[236,138],[287,142],[284,166],[278,179],[271,189],[259,188],[240,178]],[254,187,115],.28);
 body=solid(body,[[233,145],[235,151],[246,158],[264,165],[281,168],[277,178],[262,174],[245,165],[235,156]], [240,134,69],.61);
 body=solid(body,[[233,142],[235,144],[235,151],[231,160],[229,160],[232,150]],ink,.29);
 body=solid(body,[[284,149],[287,149],[285,165],[280,179],[273,189],[274,185],[281,170]],ink,.29);
 body=layOver(body,A,[[203,174],[218,164],[226,160],[232,154],[238,153],[245,165],[258,177],[271,187],[281,175],[285,167],[297,167],[309,174],[316,186],[308,218],[289,221],[243,217],[216,198]],.3);
 body=solid(body,[[283,269],[285,269],[286,303],[284,303]],ink,.28);
 function flower(dst,x,y){return flat(dst,clone(A,247,235,264,253,x-8,y-9,100,100,.44));}
 body=flower(body,202,287);body=flower(body,235,296);body=flower(body,302,293);
 body=flat(body,clone(A,268,253,284,268,277,283,100,100,.5));
 erase(body,[[318,202],[342,192],[341,298],[322,297],[324,268],[324,246],[320,225]],.26);
 body=solid(body,[[318,205],[320,211],[322,229],[326,251],[325,266],[322,284],[320,281],[323,263],[323,252],[319,226]],ink,.32);
 bind('G02 立领碎花衫与脖颈',body);
 // 脸保持原形，嘴独立
 var contour=[[162,106],[163,99],[166,91],[169,86],[166,81],[166,72],[168,64],[172,57],[176,52],[181,47],[187,44],[190,36],[197,26],[205,18],[217,10],[229,4],[243,0],[273,0],[282,3],[291,8],[295,14],[303,16],[310,21],[315,27],[320,37],[322,53],[321,61],[318,70],[321,80],[322,90],[327,103],[329,113],[329,126],[326,135],[321,145],[312,154],[303,161],[295,165],[284,167],[271,166],[257,163],[246,158],[238,153],[232,151],[225,154],[214,154],[205,151],[200,147],[193,146],[187,143],[181,137],[179,131],[178,127],[172,124],[166,119],[163,113]];
 var head=cut(A,contour,.22);
 head=solid(head,[[274,126],[285,126],[299,124],[308,119],[311,123],[309,141],[303,149],[291,151],[278,143]],[254,186,111],1.04);
 bind('G01 奶奶头发和笑眼',head);
 lay('G09 奶奶开口笑',A,[[275,127],[284,128],[295,126],[307,120],[311,122],[309,136],[305,145],[299,149],[290,149],[282,144],[278,137]],.28);
 log('head');
 // 画左衣袖、袖口与手
 var up=outlined([[142,272],[146,257],[152,237],[163,211],[176,190],[187,180],[198,181],[208,196],[214,222],[215,244],[205,271],[186,297],[155,305],[144,296]],[[144,273],[148,258],[154,238],[165,212],[178,191],[188,182],[197,183],[206,197],[212,223],[213,244],[203,270],[185,295],[156,303],[146,295]],cloth);
 up=layOver(up,A,[[140,280],[142,265],[148,248],[157,228],[167,206],[179,186],[190,175],[196,174],[205,181],[214,203],[216,224],[215,243],[208,262],[205,267],[188,263],[174,266],[159,274],[149,290],[143,291]],.27);
 bind('G03 画左肩袖',up);
 var fore=outlined([[141,276],[146,265],[161,260],[184,260],[207,265],[227,271],[236,279],[237,307],[224,312],[182,312],[163,309],[149,303],[142,294]],[[143,277],[148,267],[162,262],[184,262],[206,267],[226,273],[234,280],[235,305],[223,310],[182,310],[164,307],[150,301],[144,293]],cloth);
 fore=layOver(fore,A,[[141,274],[144,262],[154,258],[168,260],[190,259],[204,263],[222,268],[232,273],[237,280],[227,283],[218,295],[217,307],[225,310],[216,313],[183,312],[163,310],[150,305],[143,299],[141,290]],.36);
 bind('G04 画左卷袖前臂',fore);
 lay('G05 画左搭手',A,[[215,307],[215,300],[218,290],[222,283],[227,279],[235,280],[246,275],[257,271],[269,271],[280,276],[287,284],[293,291],[292,305],[288,311],[280,313],[274,316],[265,315],[255,313],[248,309],[236,313],[225,312],[217,310]],.26);
 // 画右袖口，在近手之下交叠
 var far=outlined([[295,205],[305,176],[315,176],[327,184],[339,203],[352,228],[370,256],[377,272],[376,293],[369,299],[347,302],[305,264]],[[297,205],[307,178],[314,178],[325,185],[337,204],[350,229],[368,257],[375,273],[374,291],[368,297],[348,300],[307,263]],cloth);
 far=layOver(far,A,[[309,177],[315,174],[323,180],[333,192],[343,209],[351,226],[362,243],[374,260],[379,273],[380,282],[368,277],[358,269],[345,266],[326,276],[315,283],[313,235]],.3);
 bind('G06 画右肩袖',far);
 var farFore=outlined([[312,284],[323,269],[340,261],[357,259],[370,262],[377,272],[380,288],[377,302],[369,308],[348,310],[323,307]],[[314,285],[325,270],[341,263],[357,261],[369,264],[375,273],[378,287],[375,301],[368,306],[349,308],[325,305]],cloth);
 farFore=layOver(farFore,A,[[312,276],[321,271],[327,263],[337,257],[350,255],[363,257],[372,262],[379,273],[380,287],[378,298],[374,304],[367,308],[357,310],[346,310],[353,304],[353,295],[345,284],[332,278]],.3);
 bind('G07 画右卷袖前臂',farFore);
 lay('G08 画右垫手',A,[[290,304],[292,294],[300,283],[309,277],[316,275],[326,275],[335,278],[345,282],[352,288],[356,296],[355,304],[349,309],[340,311],[333,312],[326,316],[319,316],[313,317],[306,315],[300,315],[295,312],[291,311]],.3);
 log('arms');
 save('小暑_奶奶与厨房','G05 G04 G03 G08 G07 G09 G01 G02 G06 B01',/^Z/);
 } catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
