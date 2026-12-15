(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v24立秋分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v24立秋分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var f=File(w+'/qc/arm.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'14451_Q4.png');d=src.duplicate('立秋分件',false);
 var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
 A.name='原稿';
 function part(doc,id){
    app.activeDocument=doc;
    for(var i=0;i<doc.artLayers.length;i++)if(doc.artLayers[i].name.substr(0,3)===id){
       doc.artLayers[i].duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
       var l=d.layers[0];l.visible=true;return l;
    }throw Error(id+' missing');
 }
 var kitchen=openAsset(media+'14450_Q3.png');kitchen.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var B=d.layers[0];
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
    function proof(s){d.saveAs(File(w+'/qc/arm'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='N01'||names[i]==='N02';proof('BG');
    log('READY '+names.length);
 }
 log('start');
 // 撤掉原碗和筷子，沿木纹补桌面，在左侧重新放回筷子。
 var wood=clone(A,535,390,803,467,34,364,100,138,1.4);
 var sticks=cut(A,[[171,373],[178,369],[184,371],[190,369],[196,373],[253,451],[254,461],[241,466],[230,466],[217,449],[182,398]],.52);
 sticks.translate(-125,0);
 wood=flat(wood,sticks);bind('N01 移碗后的桌面和筷子',wood);
 var shadow=shape(blob(126,453,52,13,0),[93,35,7],1.4,48);
 var bowl=cut(A,[[71,401],[74,394],[83,386],[96,380],[110,376],[132,374],[151,377],[171,384],[181,393],[184,402],[181,415],[174,431],[164,444],[154,451],[151,458],[143,461],[128,463],[108,461],[101,457],[99,452],[88,444],[80,432],[74,416]],.35);
 bind('N02 青花蘸料碗与投影',flat(shadow,bowl));
 function smooth(poly){
   var out=[];
   for(var n=0;n<poly.length;n++){
      var u=poly[(n+poly.length-1)%poly.length],v=poly[n],z=poly[(n+1)%poly.length];
      for(var j=0;j<5;j++){var a=j/5,b=1-a;
          out.push([b*b*(u[0]+v[0])/2+2*b*a*v[0]+a*a*(v[0]+z[0])/2,b*b*(u[1]+v[1])/2+2*b*a*v[1]+a*a*(v[1]+z[1])/2]);}
   }return out;
 }
 function line(poly,mid,col){return outlined(smooth(poly),smooth(mid),col);}
 function flower(bg,x,y){
   var l=cut(A,blob(178,227,7.5,8.6,0),.52);l.translate(x-178,y-227);return flat(bg,l);
 }
 // 肩峰到肘心。肩部内侧不加整圈描边，避免与衣身重叠出第二个肩头。
 var cap=line([[87,291],[109,253],[131,219],[146,206],[169,201],[193,210],[204,231],[195,264],[154,330],[141,344],[108,351],[85,335],[81,311]],[[89,292],[111,254],[133,220],[148,208],[169,203],[191,211],[202,231],[193,263],[152,329],[140,342],[108,349],[87,334],[83,311]],[255,235,210]);
 cap=solid(cap,smooth([[155,212],[175,199],[190,205],[205,216],[210,234],[201,253],[195,261],[187,262],[157,247]]),[255,235,210],.98);
 cap=solid(cap,smooth([[113,270],[130,258],[148,260],[163,271],[146,264],[128,263]]),[226,171,116],.53);
 cap=flower(cap,155,226);cap=flower(cap,182,242);cap=flower(cap,132,250);cap=flower(cap,164,267);cap=flower(cap,117,281);cap=flower(cap,141,299);
 bind('N03 奶奶圆肩和上臂',cap);
 // 肘心 (119,315)，水平投影下的腕心 (219,315)。皮肤延伸进袖口，腕缘收圆。
 var skin=line([[122,313],[130,282],[161,283],[193,287],[217,291],[228,296],[231,312],[226,338],[207,339],[184,342],[154,347],[127,346]],[[124,313],[132,284],[161,285],[193,289],[217,293],[227,298],[229,312],[224,336],[207,337],[184,340],[154,345],[128,344]],[255,187,120]);
 skin=solid(skin,smooth([[132,298],[148,336],[168,340],[215,334],[222,333],[220,336],[152,345],[129,344]]),[243,155,81],.68);
 skin=solid(skin,smooth([[142,299],[167,289],[199,294],[214,296],[178,296]]),[255,198,136],1.18);
 bind('N04 腕部与袖内前臂',skin);
 var el=line([[90,288],[106,276],[135,272],[153,275],[163,284],[159,289],[154,290],[147,303],[146,323],[153,341],[162,344],[151,353],[126,357],[103,354],[85,344],[79,327],[79,307]],[[92,289],[107,278],[135,274],[152,277],[161,284],[158,287],[153,288],[145,302],[144,324],[151,343],[158,344],[150,351],[126,355],[104,352],[87,342],[81,326],[81,308]],[255,235,210]);
 el=solid(el,smooth([[107,347],[99,340],[117,349],[142,351],[154,344],[149,351],[126,356]]),[245,215,178],.64);
 el=solid(el,smooth([[138,276],[123,284],[116,301],[116,319],[120,338],[130,354],[124,351],[115,336],[113,314],[115,296],[121,284]]),[125,75,38],.36);
 el=flower(el,99,306);el=flower(el,102,336);
 bind('N05 圆肘和翻起的袖口',el);
 // 整只手重新描外轮廓，沿用原画指节和握勺明暗；腕口内侧留开，与前臂交叠。
 var palm=smooth([[206,269],[220,266.4],[226,259.2],[236,252.1],[241,249.5],[248,249.1],[258,250],[267,251.7],[273,253.5],[281,259.2],[288,266.3],[293,275],[294,282.4],[292,286.3],[287,288.5],[280.7,287.9],[285,295],[282.7,301.8],[277.4,305.5],[274.3,305.5],[272,310.4],[268,313.2],[262,313.6],[260,318.3],[254,321.5],[245,322.2],[234,321.1],[224,317.3],[213,321.1],[207,323],[203,310],[203,286]]);
 var hand=cut(A,palm,.3);
 hand=erase(hand,[[196,260],[208,261],[208,270],[205,286],[208,310],[213,320],[213,327],[196,329]],.45);
 bind('N06 握勺手背与指节',hand);
 // 延续衣襟到第二颗扣子，补好勺柄和手掌挪开时露出的衣料
 var lapel=shape([[243,249],[270,249],[291,255],[301,265],[305,281],[311,306],[321,347],[303,350],[271,350],[250,323]],[255,235,209],.81);
 lapel=flat(lapel,clone(A,300,258,350,294,303,282,102,124,.66));
 lapel=solid(lapel,[[301,286],[352,287],[352,305],[354,328],[360,348],[302,346]],[255,234,208],1.3);
 lapel=solid(lapel,[[352,284],[354,281],[356,347],[352,347]],[115,66,30],.64);
 lapel=solid(lapel,[[299,252],[301,259],[302,275],[304,305],[303,348],[300,349],[301,314],[299,276]],[84,42,21],.44);
 lapel=flat(lapel,cut(A,blob(291,251,7.6,8,0),1.19));
 lapel=flat(lapel,cut(A,blob(292,338,9,10,0),.77));
 var button=cut(A,blob(292,338,9,10,0),.68);button.translate(-1,-44);lapel=flat(lapel,button);
 lapel=flower(lapel,258,269);lapel=flower(lapel,268,304);lapel=flower(lapel,325,311);lapel=flower(lapel,342,283);lapel=flower(lapel,340,339);
 lapel=flat(lapel,cut(A,[[298,227],[302,231],[316,238],[326,224],[331,230],[328,249],[323,254],[309,247],[303,241],[299,241]],.34));
 bind('N07 衣襟和扣子',lapel);
 var rear=clone(A,146,8,180,48,341,81,195,149,.3);

 bind('N08 发髻后补墙',cut(rear,[[346,86],[392,85],[392,118],[379,130],[375,141],[347,137]],.5));rear.remove();
 save('立秋_手臂与餐具','N06 N05 N04 N03 N07 N08 N02 N01',/^$/);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
