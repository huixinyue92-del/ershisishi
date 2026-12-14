(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v23大暑分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v23大暑分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var f=File(w+'/qc/clean.log');f.encoding='UTF-8'; f.open('w');f.close();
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
 var prev=openAsset(dst+'/大暑_切瓜补画.psd');app.activeDocument=d;
 var patchLayer=part(prev,'C01');
 var bg=clone(A,31,181,82,258,40,198,166,189,.28);
 bg=flat(bg,clone(A,37,172,68,247,87,208,181,185,.46));
 bg=flat(bg,clone(B,34,272,45,340,34,265,165,122,.28));
 bg=solid(bg,[[43,263],[89,257],[130,255],[126,314],[46,322]], [117,53,14],.4);
 bg=solid(bg,[[45,265],[89,259],[128,257],[124,312],[46,320]],[174,86,22],.4);
 bg=solid(bg,[[48,267],[106,259],[115,259],[114,262],[52,269]],[214,121,45],.44);
 bg=solid(bg,[[60,309],[77,307],[82,347],[65,347]],[120,60,14],.5);
 bg=solid(bg,[[63,313],[75,311],[80,347],[67,347]],[176,88,25],.4);
 var shirt=outlined([[83,348],[89,320],[98,300],[114,274],[143,246],[183,242],[200,271],[196,347]],[[85,346],[91,321],[100,301],[116,275],[144,248],[181,244],[198,272],[194,345]],[255,235,211]);
 shirt=flat(shirt,clone(B,157,222,192,294,131,258,191,123,.54));
 shirt=flat(shirt,clone(B,151,278,183,304,110,295,114,159,.69));
 shirt=flat(shirt,clone(A,99,321,138,343,98,320,166,118,.51));
 shirt=flat(shirt,clone(A,172,195,196,232,155,294,123,127,1.04));
 shirt=solid(shirt,[[104,301],[114,287],[123,281],[117,287],[107,302]], [226,173,107],.83);
 bg=flat(bg,shirt);
 bg=flat(bg,clone(A,447,223,489,346,302,221,259,102,.38));
 bg=flat(bg,clone(A,446,239,487,344,294,240,274,103,.29));
 bg=flat(bg,clone(A,453,347,488,365,294,346,322,112,.3));
 bind('C07 肘部后方与灶台补画',bg);
 var psd=prev;app.activeDocument=d;bg.name='C07 肘部后方与灶台补画';bg.duplicate(psd,ElementPlacement.PLACEATBEGINNING);
 app.activeDocument=psd;
 psd.layers[0].move(psd,ElementPlacement.PLACEATEND);
 var opt=new PhotoshopSaveOptions();opt.layers=true;opt.maximizeCompatibility=true;
 psd.saveAs(File(dst+'/大暑_切瓜补画.psd'),opt,true,Extension.LOWERCASE);
 app.activeDocument=d;A.visible=false;B.visible=false;patchLayer.visible=false;
 d.saveAs(File(w+'/qc/cover.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
 log('READY '+psd.layers.length);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
