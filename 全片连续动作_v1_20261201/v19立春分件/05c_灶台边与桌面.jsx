(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v19立春分件',dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v19立春分件';
 var f=File(w+'/qc/stove.log');f.encoding='UTF-8';f.open('w');f.close();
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
 function stove(n,full){
   start(n);mapName=map.B01.name;bg=map.B01;
   app.activeDocument=src;src.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
   var A=d.layers[0];
   // Restore firebox edges and plaster from the shared wide shot, staying clear of both sleeves.
   bg=flat(bg,cut(A,[[372,218],[471,218],[483,198],[519,198],[519,279],[503,295],[502,323],[427,323],[426,275],[376,268]],.7));
   if (full) {
      bg=flat(bg,cut(A,[[483,199],[533,197],[532,241],[519,255],[503,256],[482,252]],2));
      bg=flat(bg,clone(A,501,261,515,276,499,258,220,142,.5));
      bg=flat(bg,clone(A,499,299,504,320,498,290,520,154,.3));
   }else{
      bg=flat(bg,cut(A,[[728,251],[768,251],[770,324],[711,324],[711,279],[727,279]],.7));
      bg=flat(bg,clone(A,746,257,761,277,684,257,405,100,.4));
      bg=flat(bg,clone(A,748,229,784,256,713,227,100,108,0));
      bg=flat(bg,clone(A,746,256,758,292,691,256,452,100,.38));
      bg=flat(bg,clone(A,728,294,739,323,694,293,403,107,0));
      bg=flat(bg,clone(A,742,294,757,323,738,293,100,107,0));
      bg=flat(bg,clone(A,392,325,439,334,692,324,129,100,.25));
      // Unify the wood grain immediately behind the sprouts and the moving hand.
      bg=flat(bg,clone(A,677,336,752,352,504,335,135,177,.85));
      bg=flat(bg,cut(A,[[505,326],[644,326],[644,337],[624,349],[532,351],[515,359],[492,345]],1.45));
   }
   A.remove();end(n+'补底',bg);
 }
 stove('合手卷饼',false);
 stove('双手咬春',true);
 log('READY');
 } catch(e){log('ERROR '+e+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
