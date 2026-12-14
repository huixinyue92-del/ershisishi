(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v23大暑分件', media='D:/二十四食/二十四食_全片动作修订_v3_交付/素材/', dst='D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/v23大暑分件';
 if(!Folder(dst).exists)Folder(dst).create();
 var f=File(w+'/qc/body.log');f.encoding='UTF-8'; f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var units=app.preferences.rulerUnits, dialogs=app.displayDialogs,d,docs=[],map={};
 try{
 app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
 function openAsset(n){var obj=app.open(File(n));docs.push(obj);return obj;}
 var src=openAsset(media+'16221_Q4.png');d=src.duplicate('大暑分件',false);
 var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
 A.name='原稿';
 function part(doc,id){
    app.activeDocument=doc;
    for(var i=0;i<doc.artLayers.length;i++)if(doc.artLayers[i].name.substr(0,3)===id){
       doc.artLayers[i].duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
       var l=d.layers[0];l.visible=true;return l;
    }throw Error(id+' missing');
 }
 var kitchen=openAsset(media+'16218_Q1.png');kitchen.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;var B=d.layers[0];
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
    function proof(s){d.saveAs(File(w+'/qc/body'+s+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');for(i=0;i<names.length;i++)map[names[i]].visible=names[i]==='B02';proof('BG');
    log('READY '+names.length);
 }
 log('start');
 // 烟灶与窗格沿用厨房原画，补齐女孩双臂和马尾后面的木椅。
 var bg=cut(A,box(492,0,832,347),0);
 function place(x,y,X,Y,u,v,sx,sy,r){bg=flat(bg,clone(A,x,y,X,Y,u,v,sx,sy,r));}
 place(461,74,539,109,541,74,112,104,.32);
 place(477,71,548,109,618,71,134,104,.28);
 place(565,9,583,64,565,55,100,100,.25);
 place(449,109,527,134,528,109,241,100,0);
 place(743,53,816,109,613,53,118,100,.4);
 place(460,63,527,109,536,63,92,100,.4);
 bg=flat(bg,cut(A,[[490,1],[828,1],[828,67],[742,67],[721,69],[703,87],[674,84],[649,79],[602,77],[579,86],[559,95],[526,106],[490,107]],.27));
 for(var j=0;j<=4;j++){
    for(var k=0;k<3;k++)place(774,145,827,224,514+j*52,132+k*72,105,96,.83);
 }
 place(777,151,827,222,502,166,47,140,.35);
 place(773,145,826,229,494,242,92,125,.26);
 bg=flat(bg,cut(A,box(490,139,500,247),.7));
 // 重画完整椅背，露出的两端保留木头边线。
 var chair=outlined([[491,346],[491,269],[493,261],[499,257],[512,257],[515,260],[578,252],[681,251],[759,258],[764,256],[776,258],[784,267],[783,292],[780,346],[752,346],[756,317],[735,315],[732,346],[707,346],[710,313],[550,313],[553,346],[531,346],[528,316],[518,318],[521,346]],[[493,346],[493,270],[495,263],[500,259],[511,259],[514,262],[578,254],[681,253],[759,260],[764,258],[775,260],[782,268],[781,292],[778,346],[754,346],[758,315],[733,313],[730,346],[709,346],[712,311],[548,311],[551,346],[533,346],[530,314],[516,316],[519,346]],[181,91,30]);
 chair=solid(chair,[[514,262],[517,289],[518,314],[521,313],[519,268],[554,261],[557,259],[518,263]], [131,62,16],.64);
 chair=solid(chair,[[755,315],[760,265],[761,261],[757,260],[753,302],[706,297],[707,300],[754,304]],[130,61,16],.39);
 chair=solid(chair,[[496,266],[501,262],[511,262],[510,264],[500,265],[496,271]],[224,140,60],.72);
 chair=solid(chair,[[522,267],[595,257],[716,259],[755,264],[756,266],[672,262],[601,262],[522,270]],[204,112,41],1.1);
 bg=flat(bg,chair);

 bg=flat(bg,clone(A,733,348,823,360,492,346,296,126,.34));
 bg=flat(bg,clone(A,792,304,827,340,496,310,46,99,.25));
 bg=flat(bg,cut(A,box(783,151,832,347),.24));
 bind('B02 女孩身后的窗与椅背',bg);
 // 取走最前面的瓜角，复原案板、后排瓜角与接触影。
 var block=clone(A,406,348,439,356,394,348,224,432,.42);
 block=flat(block,clone(B,209,379,238,442,389,376,290,113,.43));
 block=flat(block,cut(A,[[362,348],[387,343],[394,352],[398,367],[395,388],[388,406],[378,416],[360,421]],.22));
 block=flat(block,cut(A,[[444,398],[472,353],[479,344],[487,351],[508,387],[507,416],[477,428],[468,425],[462,416],[455,406]],.2));
 block=solid(block,[[444,397],[451,390],[461,406],[470,411],[479,412],[477,426],[438,420]],[54,74,3],.54);
 block=solid(block,[[443,397],[450,387],[463,387],[469,409],[446,406]],[227,56,24],.43);
 block=solid(block,[[441,402],[458,407],[474,408],[480,407],[478,414],[450,412],[439,407]],[252,218,100],.46);
 block=solid(block,[[441,402],[444,399],[441,409],[458,413],[457,422],[435,417]],[79,118,12],.67);
 block=solid(block,[[435,418],[455,422],[476,424],[483,423],[482,425],[466,426],[449,424],[433,420],[438,407],[451,385],[455,382],[440,407]],ink,.45);
 block=flat(block,clone(A,470,433,548,445,383,434,125,112,.43));
 block=flat(block,cut(A,[[319,326],[344,326],[375,331],[399,348],[397,354],[393,372],[380,378],[350,367],[322,358]],.14));
 block=flat(block,clone(A,62,175,78,218,98,211,121,110,.55));
 block=flat(block,cut(A,[[267,337],[295,325],[317,324],[345,326],[383,339],[399,353],[397,380],[392,398],[378,415],[369,424],[362,426],[385,436],[399,446],[399,452],[356,452],[337,409],[275,394]],.27));
 block=flat(block,clone(A,400,310,443,325,290,313,133,80,.19));
 block=flat(block,clone(A,402,291,447,324,294,305,104,58,.21));
 block=flat(block,cut(A,[[261,342],[287,327],[305,326],[335,326],[365,332],[383,342],[391,349],[396,364],[367,369],[328,359]],.2));
 block=flat(block,clone(A,470,434,533,443,387,411,45,233,.45));
 block=flat(block,cut(A,[[269,354],[356,348],[395,362],[393,383],[387,397],[377,412],[359,426],[374,431],[387,438],[397,447],[397,450],[342,449],[346,422],[267,397]],.21));
 block=flat(block,clone(A,419,287,473,313,292,310,107,60,.27));
 block=flat(block,cut(A,[[279,339],[294,330],[314,327],[334,327],[354,330],[373,339],[347,355],[304,359]],.36));
 block=flat(block,clone(A,470,429,545,446,388,414,47,120,.49));

 block=flat(block,cut(A,[[334,420],[359,423],[380,433],[397,445],[398,450],[354,451],[312,449]],.21));
 block=flat(block,cut(A,[[61,254],[88,249],[108,246],[104,266],[92,287],[82,290],[61,289]],.51));
 bind('B03 取瓜后露出的木案板',block);
 // 红背心、衣领与颈部，给放下瓜角后留出衣襟。
 var vest=outlined([[558,347],[555,279],[572,248],[594,237],[638,234],[668,246],[688,260],[695,310],[705,347]],[[560,345],[557,280],[574,250],[595,239],[638,236],[667,248],[686,261],[693,310],[703,345]],red);
 vest=flat(vest,clone(B,588,280,651,309,566,267,164,267,.64));
 vest=flat(vest,cut(A,[[603,242],[624,241],[647,232],[669,245],[673,251],[653,271],[637,267],[625,270],[615,259]],.36));
 vest=solid(vest,[[591,232],[595,209],[646,213],[646,239],[629,258],[613,263]], [252,176,109],.35);
 vest=solid(vest,[[591,233],[605,240],[623,241],[645,235],[628,247],[611,248],[598,244]],[236,135,75],.68);
 vest=flat(vest,cut(A,[[596,246],[615,249],[637,246],[658,234],[656,246],[627,275],[613,276]],.38));
 vest=solid(vest,[[592,236],[597,244],[618,267],[645,238],[650,233],[652,234],[619,272],[599,249]],ink,.29);
 vest=solid(vest,[[647,252],[673,256],[687,269],[676,316],[648,310]],red,.41);
 vest=solid(vest,[[558,323],[557,301],[563,268],[570,254],[580,248],[593,243],[599,252],[589,267],[583,289],[579,308]],red,.32);
 vest=solid(vest,[[615,282],[641,271],[651,276],[670,293],[670,315],[636,316]],red,1.55);
 vest=solid(vest,[[656,241],[679,252],[691,268],[694,302],[680,324],[660,309],[668,270]],red,.8);
 vest=solid(vest,[[550,345],[551,278],[563,257],[574,248],[586,244],[577,265],[575,315],[574,345]],[187,47,15],.35);
 vest=solid(vest,[[548,345],[550,278],[562,257],[575,247],[587,243],[588,245],[576,249],[564,258],[552,280],[550,345]],ink,.45);
 vest=solid(vest,[[657,283],[683,272],[692,282],[703,344],[667,344]],red,.53);
 bind('K10 背心与领口',vest);
 var up=outlined([[511,301],[525,282],[549,259],[565,249],[575,246],[583,250],[588,259],[585,274],[565,312],[551,325],[528,328],[515,320]],[[513,301],[527,283],[550,261],[566,251],[575,248],[582,252],[586,260],[583,274],[563,311],[550,323],[529,326],[517,319]],cream);
 up=solid(up,[[525,294],[545,274],[567,269],[556,274],[544,280]],[232,177,116],.6);
 bind('K11 画左上臂',up);
 var lo=outlined([[512,302],[513,273],[517,258],[524,250],[536,248],[549,250],[555,257],[559,285],[559,306],[556,315],[548,324],[535,328],[522,324],[515,316]],[[514,302],[515,274],[519,259],[525,252],[536,250],[548,252],[553,258],[557,286],[557,305],[554,314],[546,322],[535,326],[523,322],[517,315]],cream);
 lo=solid(lo,[[515,270],[516,257],[527,252],[549,253],[555,265],[550,274],[539,280],[526,278]], [249,214,167],.61);
 lo=solid(lo,[[519,264],[527,275],[536,277],[544,275],[553,265],[548,276],[537,280],[527,278]],ink,.53);
 lo=solid(lo,[[552,274],[555,283],[552,294],[552,279]],[215,148,88],.59);
 lo=solid(lo,[[519,309],[531,317],[544,316],[535,320],[525,317]],[246,206,159],.76);
 bind('K12 画左前臂',lo);
 lay('K13 托住瓜皮的手',A,[[508,305],[510,293],[516,286],[524,282],[534,282],[543,286],[547,291],[546,296],[548,300],[547,306],[548,311],[546,316],[544,321],[540,326],[537,332],[532,335],[522,335],[515,331],[510,323]],.18);
 var right=outlined([[654,292],[657,273],[663,261],[670,254],[677,254],[688,262],[700,285],[711,310],[714,333],[705,349],[694,356],[674,356],[659,341]],[[656,292],[659,274],[665,262],[671,256],[676,256],[686,263],[698,286],[709,311],[712,332],[703,348],[693,354],[675,354],[661,340]],cream);
 right=flat(right,cut(A,[[667,298],[667,277],[673,266],[677,263],[684,272],[693,289],[692,298],[682,301],[670,298]],.61));
 right=solid(right,[[658,297],[659,278],[664,265],[670,257],[675,257],[686,267],[697,292],[700,304],[689,300],[679,297]],cream,1.03);
 bind('K14 画右上臂',right);
 var lower=outlined([[617,342],[622,311],[633,302],[643,299],[676,308],[697,313],[710,324],[712,336],[705,349],[696,356],[645,356],[633,351]],[[619,341],[624,312],[634,304],[643,301],[675,310],[696,315],[708,325],[710,336],[703,348],[695,354],[646,354],[635,349]],cream);
 lower=flat(lower,cut(A,[[641,303],[663,304],[680,308],[698,317],[710,331],[707,345],[701,354],[644,356],[630,349],[627,342],[641,336],[649,319]],.47));
 lower=solid(lower,[[637,300],[655,312],[651,325],[642,341],[628,346],[620,338],[630,342],[642,337],[651,319],[649,312]],[143,82,42],.51);
 lower=solid(lower,[[636,305],[642,302],[658,307],[674,311],[688,314],[689,321],[660,316],[648,318]],[253,230,194],.8);
 bind('K15 画右前臂',lower);
 lay('K16 接瓜手',A,[[596,308],[598,302],[598,295],[603,290],[611,286],[622,286],[634,290],[643,297],[648,307],[649,319],[646,331],[641,339],[634,343],[627,341],[622,336],[615,334],[607,332],[602,328],[601,324],[597,320],[598,315]],.17);
 save('大暑_女孩接瓜','K13 K16 K12 K15 K14 K11 K10 B03 B02',/^Z/);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var m=docs.length-1;m>=0;m--)docs[m].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
