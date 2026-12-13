(function(){
var w='D:/二十四食/全片连续动作_v1_20261201/v18片头分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v18片头分件';
var f=File(w+'/qc/join.log');f.encoding='UTF-8'; f.open('w');f.close();
function log(t){f.open('a');f.writeln(t);f.close();}
var units=app.preferences.rulerUnits,dialogs=app.displayDialogs, d,doc1,doc2;
try {
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 var master=File(dst+'/片头_祖孙对话与指窗_分层.psd');
 d=app.open(master);var names=[],map={},order=[];
 for(var i=0;i<d.artLayers.length;i++){var obj=d.artLayers[i],id=obj.name.substr(0,3);names.push(id);map[id]=obj;order.push(obj.name);}
 doc1=app.open(File(media+'15925_Q1.png'));doc1.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var A=d.activeLayer;
 doc2=app.open(File(media+'15926_Q2.png'));doc2.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var B=d.activeLayer;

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


 function erase(l,pts,f){d.activeLayer=l;mask(pts,f);d.selection.clear();d.selection.deselect();}

 var cap=top(map.G15);
 var rim=shape([[306,260],[310,265],[315,274],[320,282],[324,290],[325,300],[313,301],[304,284],[301,275]],[69,36,20],.37);
 rim=flat(rim,shape([[304,261],[309,268],[313,275],[318,283],[322,291],[322,298],[312,299],[302,282]],[251,233,208],.58));
 cap=flat(cap,rim);
 cap=flat(cap,cut(A,[[276,221],[282,219],[295,240],[302,253],[312,272],[320,286],[314,289],[300,275],[282,271],[276,266]],.48));
 map.G15=cap;
 var chest=top(map.G01);
 chest=flat(chest,shape([[268,225],[277,222],[280,226],[276,239],[275,261],[270,263],[265,258]],[252,232,203],1.12));
 chest=flat(chest,shape([[276,227],[276,239],[274,254],[273,270],[272,285],[271,279],[272,258],[273,242]],[85,47,26],.35));
 chest=flat(chest,cut(A,[[256,209],[261,200],[269,201],[279,208],[287,220],[285,228],[281,225],[274,223],[271,228],[265,225],[263,227]],.35));
 map.G01=chest;
 var fore=top(map.K10);
 fore=flat(fore,shape([[489,305],[491,298],[496,292],[504,289],[512,288],[510,290],[504,291],[498,294],[494,298],[491,303],[490,309]],[95,55,25],.4));
 map.K10=fore;
 A.remove();B.remove();
 for(i=names.length-1;i>=0;i--){var l=map[names[i]];if(i!==names.length-1)top(l);l.name=order[i];l.visible=!/^(G07|G15|G14|K06|K08)$/.test(names[i]);}
 // Restore stacking order after flattening background patches.
 map.B01.move(d,ElementPlacement.PLACEATEND);
 var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
 d.saveAs(master,opt,true,Extension.LOWERCASE);
 function proof(n){var po=new PNGSaveOptions();d.saveAs(File(w+'/qc/'+n+'.png'),po,true,Extension.LOWERCASE);}
 proof('joinpose');for(i=0;i<names.length;i++){map[names[i]].visible=/^B/.test(names[i]);}
 proof('joinbg');log('DONE '+d.artLayers.length);
}catch(e){log('ERROR '+e+' line='+e.line);}
finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);if(doc1)doc1.close(SaveOptions.DONOTSAVECHANGES);if(doc2)doc2.close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
