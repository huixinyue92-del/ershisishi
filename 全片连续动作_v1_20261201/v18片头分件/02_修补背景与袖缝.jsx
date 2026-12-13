(function(){
var w='D:/二十四食/全片连续动作_v1_20261201/v18片头分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v18片头分件';
var f=File(w+'/qc/fix.log');f.encoding='UTF-8'; f.open('w');f.close();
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

 var bg=top(map.B01);
 var win=cut(A,box(405,0,819,141),0);
 win=flat(win,clone(A,442,107,523,140,523,107,230,100,0));
 win=flat(win,clone(A,653,79,705,97,587,90,141,100,0));
 win=flat(win,clone(A,552,69,584,89,549,87,106,100,0));
 // Continue the mullion all the way to the original sill.
 win=flat(win,clone(A,565,69,584,91,565,85,100,110,0));
 bg=flat(bg,win);
 bg=flat(bg,cut(B,[[273,299],[304,290],[342,284],[497,282],[496,322],[481,324],[475,353],[384,349],[319,362],[267,351]],.85));
 bg=flat(bg,clone(A,737,248,765,325,498,249,262,99,0));
 bg=flat(bg,clone(A,744,252,765,327,675,252,323,100,0));
 bg=flat(bg,clone(A,54,227,98,252,163,227,105,100,0));
 bg=flat(bg,clone(A,52,225,94,254,268,225,72,103,0));
 bg=flat(bg,clone(A,63,247,78,276,75,247,1525,100,0));
 bg=flat(bg,cut(B,[[269,298],[289,292],[321,292],[328,323],[323,333],[267,331]],.5));
 bg=flat(bg,clone(A,461,289,483,325,482,289,79,100,0));
 map.B01=bg;
 log('wall ready');
 // Smooth the shared elbow with a plain fabric underlap, retaining the original printed sleeve.
 var gu=top(map.G04);
 gu=flat(gu,shape([[279,219],[290,214],[317,226],[329,237],[331,252],[324,271],[310,279],[285,282],[271,271],[279,254]],[251,231,203],.78));
 map.G04=gu;
 var gf=top(map.G05);
 gf=flat(gf,shape([[285,240],[295,226],[302,217],[322,203],[331,220],[337,234],[327,258],[309,270],[292,269],[283,255]],[254,236,210],1.7));
 gf=flat(gf,cut(B,[[295,232],[301,224],[322,203],[330,206],[345,229],[336,249],[323,263],[300,269],[294,260]],1.5));map.G05=gf;
 A.remove();B.remove();
 for(i=names.length-1;i>=0;i--){var l=map[names[i]];if(i!==names.length-1)top(l);l.name=order[i];l.visible=!/^(G07|G14|K06|K08)$/.test(names[i]);}
 // Restore stacking order after flattening background patches.
 map.B01.move(d,ElementPlacement.PLACEATEND);
 var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
 d.saveAs(master,opt,true,Extension.LOWERCASE);
 function proof(n){var po=new PNGSaveOptions();d.saveAs(File(w+'/qc/'+n+'.png'),po,true,Extension.LOWERCASE);}
 proof('fixpose');for(i=0;i<names.length;i++){map[names[i]].visible=/^B/.test(names[i]);}
 proof('fixbg');log('DONE '+d.artLayers.length);
}catch(e){log('ERROR '+e+' line='+e.line);}
finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);if(doc1)doc1.close(SaveOptions.DONOTSAVECHANGES);if(doc2)doc2.close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
