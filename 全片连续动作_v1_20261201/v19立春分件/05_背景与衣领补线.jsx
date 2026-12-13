(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v19立春分件',dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v19立春分件';
 var f=File(w+'/qc/paint.log');f.encoding='UTF-8';f.open('w');f.close();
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

 var k=openAsset('D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v18片头分件/片头_祖孙对话与指窗_分层.psd');
 function start(n){
   d=app.open(File(dst+'/立春_'+n+'.psd'));map={};
   for(var i=0;i<d.artLayers.length;i++){var l=d.artLayers[i];map[l.name.substr(0,3)]=l;}
 }
 function end(n,b){
   b.name=mapName;b.move(d,ElementPlacement.PLACEATEND);
   d.save(); d.saveAs(File(w+'/qc/'+n+'Clean.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
   log(n+' '+d.layers.length);d.close(SaveOptions.DONOTSAVECHANGES);d=null;
 }
 var mapName,bg,B;
 start('合手卷饼');mapName=map.B01.name;bg=map.B01;
 B=part(k,'B01');bg=flat(bg,cut(B,box(424,0,832,142),.25));B.remove();
 bg=flat(bg,clone(bg,17,336,49,358,480,361,177,75,.43));
 bg=flat(bg,clone(bg,411,363,434,381,472,366,64,55,.45));
 end('wrap',bg);
 start('伸手扶饼');mapName=map.B01.name;bg=map.B01;
 bg=flat(bg,clone(bg,426,324,457,334,493,324,207,100,.4));
 bg=flat(bg,clone(bg,563,317,582,330,537,317,74,100,.3));
 end('reach',bg);
 start('双手咬春');mapName=map.B01.name;bg=map.B01;
 bg=flat(bg,clone(bg,515,215,544,249,499,222,115,100,.3));
 bg=flat(bg,clone(bg,397,323,456,341,465,323,350,100,0));
 bg=flat(bg,clone(bg,541,268,589,321,627,268,125,100,.3));
 var vest=map.K05, name=vest.name;
 vest=solid(vest,[[574,235],[600,236],[611,238],[603,247],[584,250],[573,245]],[251,175,100],.43);
 vest=solid(vest,[[637,244],[648,246],[655,254],[650,264],[637,278],[620,298],[610,292],[615,269],[622,256]],[181,50,19],.48);
 vest.name=name;
 end('bite',bg);
 start('夹菜落饼');mapName=map.B01.name;bg=map.B01;
 B=part(k,'B01');bg=flat(bg,cut(B,box(424,0,832,142),.2));B.remove();
 bg=flat(bg,clone(bg,80,269,104,278,64,271,186,100,.25));
 end('sprout',bg); log('READY');
 } catch(e){log('ERROR '+e+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
