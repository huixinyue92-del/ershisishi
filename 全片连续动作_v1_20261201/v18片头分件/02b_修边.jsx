(function(){
var w='D:/二十四食/全片连续动作_v1_20261201/v18片头分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v18片头分件';
var f=File(w+'/qc/seam.log');f.encoding='UTF-8'; f.open('w');f.close();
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
 if(map.G15)throw Error('Already patched');
 var bg=top(map.B01);
 bg=flat(bg,clone(A,441,124,511,149,521,124,252,100,0));
 bg=flat(bg,clone(A,550,69,597,90,550,86,100,92,0));
 bg=flat(bg,clone(A,441,105,522,124,518,105,215,100,0));
 bg=flat(bg,clone(A,47,181,86,221,180,214,100,100,.55));
 bg=flat(bg,clone(A,66,179,97,217,268,212,100,100,.4));
 bg=flat(bg,clone(A,302,228,326,261,300,228,100,100,.2));
 bg=flat(bg,clone(A,64,259,80,304,257,259,253,146,.4));
 map.B01=bg;log('BG');
 var gu=top(map.G04);
 erase(gu,[[269,251],[284,264],[299,270],[308,270],[326,260],[343,239],[350,298],[268,298]],.6);
 var cap=cut(A,[[253,200],[266,200],[281,211],[293,229],[301,246],[314,269],[318,287],[292,291],[266,282],[255,264]],.32);
 var at=0;while(names[at]!=='B03' && at<names.length)at++;
 names.splice(at,0,'G15');order.splice(at,0,'G15 奶奶落臂时的肩袖');map.G15=cap;
 map.G14.translate(0,4);
 var vest=top(map.K01);
 erase(vest,[[519,228],[555,225],[557,241],[543,248],[531,267],[515,277]],.48);
 vest=flat(vest,clone(A,561,282,581,321,532,292,159,84,.65));
 vest=flat(vest,shape([[530,287],[533,296],[532,325],[529,325]],[90,39,22],.45));
 map.K01=vest;
 var arm=top(map.K09);
 erase(arm,[[484,296],[496,296],[509,299],[527,299],[552,296],[558,330],[481,330]],.4);
 var kid=top(map.K03);
 kid=flat(kid,shape(blob(566,230,17.3,16.7,-.08),[254,183,110],1.48));
 map.K03=kid;
 map.K08.remove();
 map.K08=shape([[554,223],[557,225],[561,228],[566,230],[571,230.6],[576,229.5],[580,227.4],[578,230.2],[574,232.1],[569,232.8],[563.5,231.8],[559,229.5],[556,226.8]],[101,43,21],.12);
 log('clothes');
 A.remove();B.remove();
 for(i=names.length-1;i>=0;i--){var l=map[names[i]];if(i!==names.length-1)top(l);l.name=order[i];l.visible=!/^(G07|G14|K06|K08)$/.test(names[i]);}
 // Restore stacking order after flattening background patches.
 map.B01.move(d,ElementPlacement.PLACEATEND);
 var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
 d.saveAs(master,opt,true,Extension.LOWERCASE);
 function proof(n){var po=new PNGSaveOptions();d.saveAs(File(w+'/qc/'+n+'.png'),po,true,Extension.LOWERCASE);}
 proof('seampose');for(i=0;i<names.length;i++){map[names[i]].visible=/^B/.test(names[i]);}
 proof('seambg');log('DONE '+d.artLayers.length);
}catch(e){log('ERROR '+e+' line='+e.line);}
finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);if(doc1)doc1.close(SaveOptions.DONOTSAVECHANGES);if(doc2)doc2.close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
