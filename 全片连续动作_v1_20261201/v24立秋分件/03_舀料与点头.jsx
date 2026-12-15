(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v24立秋分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v24立秋分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var f=File(w+'/qc/scoop.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'14451_Q4.png');d=src.duplicate('立秋分件',false);
 var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
 A.name='原稿';
 function part(doc,id){
    app.activeDocument=doc;
    for(var i=0;i<doc.artLayers.length;i++)if(doc.artLayers[i].name.substr(0,3)===id){
       doc.artLayers[i].duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
       var l=d.layers[0];l.visible=true;return l;
    }throw Error(id+' missing');
 }
 var kitchen=openAsset(media+'14450_Q3.png');kitchen.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var B=d.layers[0];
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
    function proof(s){d.saveAs(File(w+'/qc/scoop'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='H01'||names[i]==='H02';proof('BG');
    log('READY '+names.length);
 }
 log('start');
 // 舀料时露出的椅背和衣身。每块补片保持在原画坐标系中。
 var side=clone(A,85,245,111,267,98,243,278,105,.25);
 side=flat(side,clone(A,83,269,103,352,98,265,392,108,.41));

 var wall=clone(A,67,161,120,229,94,163,169,123,.12);
 side=flat(wall,side);
 side=solid(side,[[132,264],[159,264],[154,356],[130,356]],ink,.46);
 side=solid(side,[[135,267],[156,267],[152,354],[133,354]],[173,96,33],.32);

 side=solid(side,[[100,353],[188,353],[187,357],[100,357]],[99,49,12],.38);
 var coat=outlined([[137,357],[145,313],[147,263],[152,232],[164,216],[178,207],[199,197],[220,195],[240,238],[283,242],[302,285],[304,347],[265,357]],[[140,354],[147,313],[150,262],[155,232],[166,217],[180,209],[200,199],[219,197],[238,240],[280,245],[299,286],[301,345],[264,354]],[255,235,209]);
 var cloth=shape([[150,253],[235,249],[289,269],[293,349],[149,350]],[255,233,205],.8);
 var plants=[[166,278],[201,270],[236,284],[278,282],[183,307],[219,312],[259,309],[161,335],[198,338],[237,340],[277,335]];
 for(var pi=0;pi<plants.length;pi++){
   var pat=pi%2?cut(A,blob(315,282,7.7,8.1,.04),.51):cut(A,blob(335,257,7.6,8.2,.03),.46);
   pat.translate(plants[pi][0]-(pi%2?315:335),plants[pi][1]-(pi%2?282:257));
   cloth=flat(cloth,pat);
 }
 coat=flat(coat,cloth);
 coat=solid(coat,[[164,263],[168,276],[164,301],[157,324],[153,327],[159,305],[165,279]],[215,154,97],.57);
 coat=flat(coat,cut(A,[[154,231],[181,204],[217,192],[236,194],[247,228],[259,245],[209,258],[180,252],[155,257]],.5));
 coat=flat(coat,cut(A,[[250,240],[284,230],[298,237],[300,265],[284,259],[272,251],[266,249],[255,249]],.33));
 coat=solid(coat,[[247,248],[258,249],[270,250],[281,257],[289,263],[299,266],[299,282],[252,272]],[255,235,208],.98);
 coat=flat(coat,cut(A,blob(291,251,6.3,7.8,0),.56));
 coat=solid(coat,[[297,247],[300,264],[302,305],[302,347],[299,348],[299,302],[297,264],[295,247]],[90,47,21],.55);
 coat=flat(coat,cut(A,[[278,323],[302,324],[303,351],[280,353]],.35));
 var shirt=flat(side,coat);
 bind('H01 舀料时的花衣与椅背',shirt);
 var back=clone(A,149,8,193,46,129,0,625,558,.5);
 back=flat(back,clone(A,145,9,179,59,350,8,139,218,.44));
 back=flat(back,clone(A,391,112,419,195,357,107,120,113,.23));
 back=flat(back,clone(A,143,13,180,58,146,94,295,205,.4));
 back=flat(back,cut(A,[[198,199],[231,183],[252,177],[350,207],[349,229],[281,241],[212,228]],.2));
 back=solid(back,[[249,174],[313,177],[307,217],[295,233],[260,205]],[253,176,100],.32);
 bind('H02 发髻后墙面与颈侧',cut(back,[[150,85],[171,50],[189,24],[232,2],[250,0],[301,0],[333,0],[356,13],[377,34],[381,71],[393,92],[389,127],[380,142],[382,165],[374,186],[355,202],[332,214],[299,217],[293,227],[257,205],[241,189],[221,193],[199,187],[181,170],[166,137],[159,111]],.5));back.remove();
 var head=lay('H03 奶奶点头与白发',A,[[161,115],[164,98],[172,85],[169,74],[174,58],[185,46],[199,37],[205,36],[215,26],[231,15],[252,6],[275,2],[294,2],[311,6],[326,14],[337,23],[351,27],[363,39],[374,60],[378,83],[386,95],[390,111],[386,121],[379,129],[374,132],[374,145],[378,155],[377,173],[369,190],[353,205],[334,216],[314,219],[298,216],[284,213],[266,205],[253,195],[246,187],[236,193],[220,194],[205,188],[198,183],[186,179],[175,168],[171,156],[163,143],[159,129]],.3);
 var lip=lay('H04 奶奶合嘴微笑',B,[[294,166],[306,158],[329,159],[349,155],[353,165],[351,183],[341,194],[315,202],[302,197],[296,188]],1.6);
 var clean=clone(A,322,307,347,315,320,316,213,346,.41);
 var empty=cut(clean,[[320,324],[329,319],[346,318],[359,323],[370,328],[369,336],[361,341],[343,340],[326,333]],.7);clean.remove();
 bind('H05 空勺内壁',empty);
 var rim=lay('H06 青花碗前沿',A,[[72,397],[79,408],[90,417],[106,421],[126,423],[149,422],[165,419],[176,411],[182,397],[180,413],[174,432],[163,443],[153,450],[151,456],[138,462],[113,462],[102,457],[101,452],[90,445],[80,430],[73,410]],.33);
 var surface=lay('H07 碗中蘸料浮面',A,[[84,413],[101,409],[119,410],[131,413],[151,414],[170,410],[174,419],[156,426],[120,426],[96,422],[86,419]],.52);
 var shine=shape([[100,411],[108,407],[119,406],[123,406],[112,409],[107,411],[105,414],[111,417],[117,418],[111,419],[103,416]],[255,224,140],.47,91);
 shine=flat(shine,shape([[147,408],[153,410],[158,413],[155,416],[150,417],[153,414],[153,412]],[255,241,197],.44,96));bind('H08 舀起时的波纹',shine);
 var joiner=shape(blob(217,291,22,21,-.12),[255,184,114],.55);bind('H09 腕口重叠',joiner);
 // 补齐弯肘时会转入画面的后袖面、肘尖与袖筒轮廓
 function floret(bg,x,y){
   var piece=cut(A,blob(178,227,7.4,8.2,0),.43);
   piece.translate(x-178,y-227);return flat(bg,piece);
 }
 var upper=outlined([[88,291],[125,230],[138,218],[151,210],[164,208],[177,208],[189,213],[198,220],[202,230],[202,243],[198,260],[178,293],[156,333],[146,345],[131,352],[114,353],[98,348],[86,337],[81,321],[82,305]],[[90,292],[127,231],[139,220],[152,212],[165,210],[177,210],[188,215],[196,222],[200,231],[200,242],[196,259],[176,292],[154,332],[145,343],[130,350],[114,351],[99,346],[88,336],[83,321],[84,306]],[254,234,208]);
 upper=solid(upper,[[97,285],[106,272],[116,265],[125,264],[112,269],[106,274]],[220,162,111],.46);
 upper=flat(upper,cut(A,[[135,257],[150,235],[170,217],[182,214],[193,222],[196,240],[192,260],[170,258],[150,251]],1));
 upper=floret(upper,129,262);upper=floret(upper,170,278);upper=floret(upper,120,294);upper=floret(upper,148,299);upper=floret(upper,185,222);
 bind('H10 立秋花袖与圆肘',upper);
 var fore=outlined([[86,302],[92,290],[100,281],[112,274],[125,270],[144,267],[156,268],[167,272],[175,280],[181,302],[184,319],[181,334],[173,346],[157,354],[132,355],[113,353],[100,347],[90,336],[85,321]],[[88,302],[94,291],[102,282],[113,276],[125,272],[144,269],[155,270],[165,274],[173,281],[179,302],[182,319],[179,333],[171,344],[156,352],[132,353],[114,351],[101,345],[92,335],[87,320]],[254,234,207]);
 fore=floret(fore,104,323);fore=floret(fore,116,291);
 var cuff=cut(A,[[118,318],[123,298],[133,285],[147,275],[161,270],[173,268],[187,274],[207,268],[220,267],[228,274],[229,298],[223,311],[197,322],[184,331],[175,344],[165,351],[147,355],[132,351],[120,343]],.28);
 fore=flat(fore,cuff);
 fore=solid(fore,[[151,279],[164,272],[178,269],[188,273],[209,268],[216,269],[190,275],[178,272],[163,275]],[74,36,17],.38);
 fore=solid(fore,[[172,335],[206,318],[219,312],[225,312],[207,321],[175,338]],[78,37,16],.36);
 bind('H11 立秋前臂和卷袖',fore);
 save('立秋_舀料与点头','H11 H10 H06 H08 H07 H05 H09 H04 H03 H02 H01',/^H0[4589]/);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
