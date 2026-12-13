(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v19立春分件',dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v19立春分件';
 var f=File(w+'/qc/refine.log');f.encoding='UTF-8';f.open('w');f.close();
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
   d.save(); d.saveAs(File(w+'/qc/'+n+'Refined.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
   log(n+' '+d.layers.length);d.close(SaveOptions.DONOTSAVECHANGES);d=null;
 }
 var mapName,bg,B;

 function repaint(id,poly,color,soft){
    var old=map[id],n=old.name;
    var layer=solid(old,poly,color,soft);layer.name=n;map[id]=layer;
 }
 start('双手咬春');mapName=map.B01.name;bg=map.B01;
 var src=openAsset('D:/二十四食/二十四食_全片动作修订_v3_交付/素材/16079_Q4.png');src.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
 var A=d.layers[0];bg=flat(bg,cut(A,[[739,242],[832,242],[832,342],[734,342],[734,300]],.35));
 bg=flat(bg,clone(A,742,256,759,324,698,256,258,100,0));
 bg=flat(bg,clone(A,751,169,809,212,500,215,114,98,0));
 bg=flat(bg,clone(A,743,257,757,322,490,257,430,100,0));
 bg=flat(bg,clone(A,451,257,490,324,463,257,96,100,0));
 bg=flat(bg,clone(A,357,326,450,334,418,325,352,100,.24));
 A.remove();
 erase(map.K01,[[535,211],[544,220],[553,227],[564,233],[577,237],[590,239],[602,239],[615,238],[616,253],[531,254]],.28);
 repaint('K01',[[543,216],[551,222],[561,228],[576,233],[587,235],[599,236],[607,236],[606,239],[585,239],[571,236],[556,230],[546,223]],[254,188,127],.72);
 repaint('K01',[[540,215],[547,221],[556,227],[565,232],[575,235],[589,237.7],[603,238.4],[616,237],[612,239.1],[604,240.4],[588,240],[575,237.5],[564,234],[554,229],[546,223]],ink,.23);
 // Redraw a simple armhole under the rotating sleeve.
 repaint('K05',[[616,254],[633,243],[648,246],[656,255],[650,266],[636,286],[614,295],[604,284]],[187,53,20],.64);
 erase(map.K12,[[597,231],[663,232],[663,258],[653,255],[645,254],[637,257],[630,263],[623,272],[617,283],[612,299],[594,301]],.3);
 repaint('K12',[[613,296],[616,280],[621,270],[628,261],[637,254],[645,252],[652,253],[658,258],[657,261],[649,255],[641,255],[632,260],[625,268],[620,278],[617,293]],ink,.29);
 repaint('K12',[[617,293],[620,279],[626,268],[633,261],[642,255],[649,256],[656,262],[651,269],[645,281],[634,291]],[253,232,189],.74);
 repaint('K10',[[493,298],[501,297],[510,297],[518,291],[525,290],[525,308],[520,318],[508,320],[490,318]],cream,.65);
 end('bite',bg);
 start('合手卷饼');mapName=map.B01.name;bg=map.B01;
 bg=solid(bg,[[215,311],[262,309],[271,307],[275,323],[205,323]],[253,234,207],.59);
 bg=solid(bg,[[206,321],[277,321],[276,324],[204,324]],ink,.4);
 bg=flat(bg,clone(bg,397,325,445,338,542,352,144,100,.57));
 bg=flat(bg,clone(bg,414,325,453,336,476,364,146,100,.43));
 repaint('G04',[[307,262],[319,269],[328,279],[331,290],[328,300],[317,310],[307,307],[302,275]],[254,235,206],.65);
 repaint('G04',[[309,255],[318,265],[326,275],[331,283],[333,293],[330,293],[328,284],[324,277],[317,269],[309,260]],ink,.45);
 repaint('G05',[[273,307],[277,298],[285,290],[296,288],[295,300],[296,321],[287,326],[277,322]],[254,235,206],.75);
 end('wrap',bg);
 log('READY');
 } catch(e){log('ERROR '+e+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
