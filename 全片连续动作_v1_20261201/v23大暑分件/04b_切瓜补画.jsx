(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v23大暑分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v23大暑分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var f=File(w+'/qc/cut.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'16218_Q1.png');d=src.duplicate('大暑分件',false);
 var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
 A.name='原稿';
 function part(doc,id){
    app.activeDocument=doc;
    for(var i=0;i<doc.artLayers.length;i++)if(doc.artLayers[i].name.substr(0,3)===id){
       doc.artLayers[i].duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
       var l=d.layers[0];l.visible=true;return l;
    }throw Error(id+' missing');
 }
 var kitchen=openAsset(media+'16219_Q2.png');kitchen.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var B=d.layers[0];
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
    function proof(s){d.saveAs(File(w+'/qc/cut'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='C01';proof('BG');
    log('READY '+names.length);
 }
 log('start');
 var prev=openAsset(dst+'/../三镜重做_v7/大暑/大暑_奶奶切西瓜分层_v7.psd');app.activeDocument=d;
 // 旧补底上方被遮挡的衣衫、灶墙
 var base=clone(A,405,243,486,272,276,235,178,396,.54);
 base=flat(base,clone(A,394,235,490,263,301,240,111,381,.45));
 base=flat(base,clone(A,404,232,489,259,303,244,124,363,.74));
 base=flat(base,cut(A,[[311,226],[390,226],[410,232],[410,243],[359,243],[332,249]],.6));
 base=flat(base,clone(B,172,226,224,297,173,250,102,135,.95));
 base=flat(base,clone(B,230,243,273,330,232,257,116,103,.74));
 base=flat(base,clone(B,232,247,271,294,240,288,101,120,.75));
 base=flat(base,cut(B,[[191,253],[205,241],[249,240],[269,248],[277,287],[273,297],[257,307],[195,301]],.8));
 base=solid(base,[[276,253],[281,274],[282,298],[280,330],[280,348],[275,348]],cream,1);
 base=solid(base,[[281,249],[285,272],[284,315],[281,346],[280,345],[282,296]],ink,.59);
 base=flat(base,clone(A,403,241,467,269,283,290,117,200,.42));
 base=flat(base,clone(A,395,249,468,273,282,260,183,257,.51));
 base=flat(base,clone(A,398,248,484,272,291,295,128,210,.56));
 base=flat(base,clone(A,442,348,533,372,271,346,121,108,.27));
 base=flat(base,clone(A,243,211,266,274,239,245,113,147,1.42));
 base=flat(base,clone(A,268,220,274,270,267,251,194,188,.56));
 bind('C01 手腕离开后的碎花衫与灶墙',base);
 var melon=part(prev,'M01');
 melon=flat(melon,clone(A,254,366,283,414,246,337,54,60,.4));
 melon=solid(melon,[[244,337],[251,326],[269,335],[274,345],[265,352],[247,354],[242,357]],[128,162,9],.93);
 melon=solid(melon,[[248,332],[254,333],[260,339],[252,336],[248,341],[245,353],[243,352]],[64,101,5],.67);
 var contour=[[242,357],[245,338],[252,323],[262,310],[275,298],[290,288],[310,281],[331,277],[358,277],[378,282],[398,290],[418,304],[434,323],[444,344],[448,366],[446,384],[440,402],[428,419],[410,432],[385,442],[359,446],[329,446],[301,442],[280,434],[259,418],[248,400],[243,381]];
 var trimmed=cut(melon,contour,.23);melon.remove();
 trimmed=solid(trimmed,[[242,357],[244,338],[251,323],[261,310],[275,298],[262,313],[254,325],[247,339],[244,357],[244,376],[241,373]],ink,.39);
 var left=cut(trimmed,box(237,270,345,451),0),right=cut(trimmed,box(345,270,451,451),0);
 bind('C02 去除旧手影的整瓜',trimmed);bind('C03 左半瓜皮',left);bind('C04 右半瓜皮',right);
 var fingers=cut(A,[[329,270],[335,262],[345,255],[355,250],[369,248],[383,251],[396,259],[405,268],[411,280],[411,292],[407,297],[400,298],[395,295],[387,297],[378,294],[371,294],[364,291],[359,283],[355,273],[355,280],[348,284],[339,280],[330,280]],.15);
 bind('C05 扶瓜手与指缝',fingers);
 var flesh=cut(B,[[224,343],[228,330],[236,320],[254,310],[277,301],[304,295],[332,295],[355,299],[379,307],[396,320],[407,339],[408,352],[400,385],[388,412],[371,428],[346,437],[319,441],[293,439],[272,432],[253,421],[242,404],[232,380]],.25);
 var partR=cut(B,[[408,365],[411,349],[422,337],[443,325],[471,317],[498,313],[522,316],[547,323],[568,331],[583,345],[584,359],[577,369],[560,380],[538,388],[514,394],[483,397],[451,393],[431,387],[416,380]],.51);
 partR.resize(103,116,AnchorPosition.TOPLEFT);partR.translate(-183,-17);
 var redPatch=cut(partR,[[315,294],[395,289],[414,330],[402,348],[380,338],[349,325]],1.3);partR.remove();
 flesh=flat(flesh,redPatch);
 bind('C06 左半西瓜切面',flesh);
 save('大暑_切瓜补画','C05 C06 C04 C03 C02 C01',/^C0[346]/);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
