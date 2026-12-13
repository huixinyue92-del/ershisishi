(function(){
var w='D:/二十四食/全片连续动作_v1_20261201/v18片头分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v18片头分件';
var f=File(w+'/qc/finish.log');f.encoding='UTF-8'; f.open('w');f.close();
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
 var bg=top(map.B01);
 bg=flat(bg,clone(A,740,258,764,325,252,258,204,100,0));
 bg=flat(bg,clone(A,739,254,765,325,497,254,207,100,0));
 map.B01=bg;
 A.remove();B.remove();
 for(i=names.length-1;i>=0;i--){var l=map[names[i]];if(i!==names.length-1)top(l);l.name=order[i];l.visible=!/^(G07|G15|G14|K06|K08)$/.test(names[i]);}
 // Restore stacking order after flattening background patches.
 map.B01.move(d,ElementPlacement.PLACEATEND);
 var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
 d.saveAs(master,opt,true,Extension.LOWERCASE);
 function proof(n){var po=new PNGSaveOptions();d.saveAs(File(w+'/qc/'+n+'.png'),po,true,Extension.LOWERCASE);}
 proof('finalpose');for(i=0;i<names.length;i++){map[names[i]].visible=/^B/.test(names[i]);}
 proof('finalbg');log('DONE '+d.artLayers.length);
}catch(e){log('ERROR '+e+' line='+e.line);}
finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);if(doc1)doc1.close(SaveOptions.DONOTSAVECHANGES);if(doc2)doc2.close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
