(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v24立秋分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v24立秋分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var f=File(w+'/qc/final.log');f.encoding='UTF-8'; f.open('w');f.close();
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
    function proof(s){d.saveAs(File(w+'/qc/final'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='J01'||names[i]==='J02';proof('BG');
    log('READY '+names.length);
 }
 log('start');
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
 var side=clone(A,85,243,124,275,94,243,222,103,.25);
 side=flat(side,clone(A,84,276,102,352,95,275,438,104,.41));

 var wall=clone(A,67,161,120,229,94,163,200,120,.12);
 side=flat(wall,side);
 side=solid(side,[[132,264],[159,264],[154,356],[130,356]],ink,.46);
 side=solid(side,[[135,267],[156,267],[152,354],[133,354]],[173,96,33],.32);

 side=solid(side,[[100,353],[188,353],[187,357],[100,357]],[99,49,12],.38);
 // 同一条轮廓从肩顶延伸到领口。手和勺下方补回整片花衣。
 var cloth=line([[142,357],[149,297],[168,246],[175,211],[198,193],[222,190],[279,218],[357,268],[363,325],[357,349],[319,350],[263,357]],[[145,355],[152,297],[171,246],[178,212],[201,195],[222,192],[279,220],[355,270],[360,325],[355,347],[317,348],[263,354]],[255,235,210]);
 cloth=solid(cloth,[[149,323],[172,259],[191,217],[227,203],[305,237],[354,281],[359,344],[298,349],[255,354],[146,354]],[255,235,210],.75);
 cloth=flat(cloth,cut(A,[[174,260],[202,220],[216,183],[249,181],[300,200],[358,204],[375,237],[401,275],[432,298],[443,328],[394,350],[378,348],[379,318],[362,301],[345,296],[316,296],[302,286],[298,269],[286,256],[274,249],[264,248],[261,250],[255,248],[241,247],[220,251],[208,251],[184,249],[175,248]],.35));
 cloth=flat(cloth,cut(B,[[308,259],[349,260],[357,290],[365,294],[370,304],[366,313],[359,332],[354,345],[328,346],[307,313]],.9));
 cloth=solid(cloth,[[305,306],[329,337],[328,347],[307,348]],[255,235,210],.68);
 cloth=flower(cloth,316,333);
 cloth=solid(cloth,smooth([[248,239],[258,250],[262,249],[275,239],[259,255]]),ink,.38);
 cloth=solid(cloth,[[299,247],[302,254],[305,278],[305,321],[304,348],[301,349],[303,315],[302,278]],[80,42,19],.47);
 var seeds=[[197,279],[229,268],[262,269],[182,317],[216,305],[250,308],[229,340],[270,338]];
 for(var n=0;n<seeds.length;n++){cloth=flower(cloth,seeds[n][0],seeds[n][1]);}
 cloth=flat(cloth,cut(A,blob(291,250,7.1,8.2,0),.68));
 var btn=cut(A,blob(292,338,8,9,0),.65);btn.translate(0,-44);cloth=flat(cloth,btn);
 cloth=flat(cloth,cut(A,blob(292,338,8,9,0),.65));
 erase(cloth,[[120,174],[214,175],[214,202],[184,237],[141,296],[110,312]],.4);
 side=flat(side,cut(A,[[75,231],[142,230],[123,258],[112,277],[99,284],[75,282]],.2));
 side=flat(side,clone(A,93,235,121,264,95,235,245,100,.18));
 cloth=solid(cloth,[[203,225],[210,223],[217,239],[219,247],[212,250],[209,237]],[255,235,210],.94);
 bind('J01 连肩衣襟与完整门襟',flat(side,cloth));
 // 上臂由肩线向下包到肘部。近领一端用开放边，与衣身共用肩线。
 var sleeve=shape(smooth([[104,316],[109,285],[132,257],[160,221],[194,199],[212,191],[225,202],[219,241],[215,272],[198,303],[170,334],[129,349]]),[255,235,210],.43);
 sleeve=solid(sleeve,smooth([[106,305],[109,279],[129,253],[142,239],[131,256],[111,284]]),ink,.38);
 sleeve=solid(sleeve,smooth([[214,237],[217,259],[213,273],[199,301],[165,338],[148,345],[163,335],[196,300],[211,273],[214,258]]),[105,54,23],.52);
 sleeve=flat(sleeve,cut(A,[[119,267],[133,249],[137,238],[162,209],[192,191],[209,189],[216,191],[223,210],[215,245],[203,263],[184,263],[160,255],[140,256],[124,267]],.22));
 sleeve=flower(sleeve,177,275);sleeve=flower(sleeve,136,284);sleeve=flower(sleeve,153,308);
 bind('J02 顺肩花袖与上臂',sleeve);
 // 清掉头后原画，重接灶台和墙面。
 var back=clone(A,148,8,189,45,135,-1,667,579,.35);
 // 只保留原来灶边和木柄，不把下巴和鬓角截进补底。
 back=flat(back,cut(A,[[378,141],[389,137],[400,118],[409,116],[409,200],[348,203],[350,198],[376,197],[384,186],[383,158],[379,152]],.22));
 back=flat(back,cut(B,[[370,141],[380,141],[380,152],[369,152]],.18));
 back=flat(back,cut(A,[[198,221],[211,195],[233,193],[250,188],[258,196],[272,206],[293,213],[309,216],[322,217],[338,212],[351,209],[359,220],[353,238],[229,236]],.32));
 back=solid(back,[[247,164],[318,177],[315,200],[308,215],[298,225],[294,231],[276,216],[263,203]],[254,180,106],.36);
 back=solid(back,[[252,183],[282,186],[314,202],[309,217],[296,221],[267,206]],[251,161,88],1.4);
 back=solid(back,[[309,213],[326,216],[343,204],[350,206],[337,211],[326,222],[309,221],[306,219]],[255,235,210],.9);
 // 腮下补成连续的衣领、脖颈和墙面。移除底画下颌线。
 back=flat(back,clone(A,144,12,180,43,320,172,112,130,.35));
 back=solid(back,[[302,194],[324,200],[341,208],[352,214],[351,223],[326,226],[299,226]],[255,238,214],.45);
 back=solid(back,[[320,199],[343,207],[355,214],[353,216],[341,210],[321,202]],ink,.39);
 back=solid(back,[[291,201],[309,200],[315,207],[306,220],[296,231],[283,217]],[252,169,92],1.2);
 back=solid(back,[[314,204],[316,206],[310,218],[301,229],[299,228],[307,217]],ink,.44);
 back=solid(back,[[321,206],[324,208],[325,227],[322,226]],ink,.44);
 bind('J03 发髻后墙与灶沿',cut(back,[[159,85],[169,49],[190,23],[230,0],[326,0],[365,13],[383,61],[397,101],[396,134],[390,145],[390,182],[384,195],[376,200],[359,201],[356,210],[353,216],[336,216],[326,224],[309,224],[296,232],[264,206],[247,187],[234,194],[212,194],[190,186],[173,168],[163,148],[154,118]],.42));back.remove();
 // 只取唇线和嘴角，选区上边缘在原鼻尖以下。
 var lip=cut(B,[[289,174],[308,172],[326,169],[335,167],[342,168],[344,180],[337,197],[325,205],[303,207],[293,199]],1.3);
 lip.translate(11,-7);bind('J04 微笑口型（鼻尖以下）',lip);
 save('立秋_肩袖与面部修复','J04 J03 J02 J01',/^J04/);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
