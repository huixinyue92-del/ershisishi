(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v19立春分件',dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v19立春分件';
 var f=File(w+'/qc/plate.log');f.encoding='UTF-8';f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits,dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}

 function part(doc,id){
    app.activeDocument=doc;
    for(var i=0;i<doc.artLayers.length;i++)if(doc.artLayers[i].name.substr(0,3)===id){
       doc.artLayers[i].duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
       var l=d.layers[0];l.visible=true;return l;
    }throw Error(id+' missing');
 }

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

 function start(n){
   d=app.open(File(dst+'/立春_'+n+'.psd'));map={};
   for(var i=0;i<d.artLayers.length;i++){var l=d.artLayers[i];map[l.name.substr(0,3)]=l;}
 }
 function end(n,b){
   b.name=mapName;b.move(d,ElementPlacement.PLACEATEND);
   d.save(); d.saveAs(File(w+'/qc/'+n+'Refined.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
   log(n+' '+d.layers.length);d.close(SaveOptions.DONOTSAVECHANGES);d=null;
 }
 var mapName,bg,B;

 function repaint(id,poly,color,soft){
    var old=map[id],n=old.name;
    var layer=solid(old,poly,color,soft);layer.name=n;map[id]=layer;
 }
 var src=openAsset('D:/二十四食/二十四食_全片动作修订_v3_交付/素材/16076_Q1.png');

 function plate(n,wide){
   start(n);mapName=map.B01.name;bg=map.B01;
   app.activeDocument=src;src.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
   var A=d.layers[0];
   if(wide) {
       bg=flat(bg,clone(A,727,326,802,347,687,325,100,100,.55));
       bg=flat(bg,clone(A,435,325,563,346,433,325,110,100,.45));
       bg=flat(bg,clone(A,671,338,763,354,456,343,127,148,1.15));
       var p=cut(A,[[418,336],[437,341],[460,350],[474,360],[479,370],[480,378],[478,387],[475,394],[465,396],[453,386],[450,379],[441,367],[430,359],[418,353]],.42);
       p.resize(110,100,AnchorPosition.TOPLEFT);p.translate(25,6);
       bg=flat(bg,p);
   }else{
       var q=cut(A,[[386,332],[403,335],[421,338],[443,345],[458,352],[462,359],[463,363],[447,371],[438,367],[427,359],[415,354],[404,350],[391,347]],.4);
       q.translate(1,1);bg=flat(bg,q);
   }
   A.remove();end(n+'盘沿',bg);
 }
 plate('合手卷饼',true);
 plate('伸手扶饼',false);
 log('READY');
 } catch(e){log('ERROR '+e+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
