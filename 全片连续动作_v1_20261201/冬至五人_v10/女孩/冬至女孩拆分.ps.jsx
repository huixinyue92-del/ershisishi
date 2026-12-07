(function(){
 var root='D:/二十四食',work=root+'/全片连续动作_v1_20261201/冬至五人_v10/女孩',out=root+'/二十四食_全片动作修订_v3_交付/补画源文件/冬至五人_v10/女孩';
 var log=File(work+'/Photoshop女孩验收.txt');log.encoding='UTF-8';log.open('w');
 var old=app.displayDialogs,units=app.preferences.rulerUnits,source,d;
 function sel(v,f){d.selection.select(v,SelectionType.REPLACE,f==null?.3:f,true);}
 function box(x1,y1,x2,y2){return [[x1,y1],[x2,y1],[x2,y2],[x1,y2]];}
 function color(c){var s=new SolidColor();s.rgb.red=c[0];s.rgb.green=c[1];s.rgb.blue=c[2];return s;}
 function layer(n){var a=d.artLayers.add();a.name=n;return a;}
 function trim(a,v,f){d.activeLayer=a;sel(v,f);d.selection.invert();d.selection.clear();d.selection.deselect();return a;}
 function cut(a,n,v,f){var l=a.duplicate();l.visible=true;l.name=n;return trim(l,v,f);}
 function paint(l,v,c,f){d.activeLayer=l;sel(v,f);d.selection.fill(color(c),ColorBlendMode.NORMAL,100,false);d.selection.deselect();return l;}
 function clone(a,n,b,t,v,f){
  var l=cut(a,n,box(b[0],b[1],b[2],b[3]),.08),x=l.bounds;
  l.resize(100*(t[2]-t[0])/(x[2].as('px')-x[0].as('px')),100*(t[3]-t[1])/(x[3].as('px')-x[1].as('px')),AnchorPosition.MIDDLECENTER);
  x=l.bounds;l.translate(UnitValue(t[0]-x[0].as('px'),'px'),UnitValue(t[1]-x[1].as('px'),'px'));
  return trim(l,v,f);
 }
 function stack(arr){for(var i=arr.length-2;i>=0;i--)arr[i].move(arr[i+1],ElementPlacement.PLACEBEFORE);}
 try{
  app.displayDialogs=DialogModes.NO;app.preferences.rulerUnits=Units.PIXELS;
  source=app.open(File(root+'/三分版精修_v6/素材/冬至/冬至_Q2_五人圆桌原画.png'));
  d=source.duplicate('冬至｜女孩持勺分层',false);
  var ref=d.activeLayer;if(ref.isBackgroundLayer)ref.isBackgroundLayer=false;ref.name='R00 原画参考（隐藏）';
  var table=clone(ref,'E07 旧袖外沿后的原桌纹理',[522,313,571,385],[561,306,615,382],
   [[568,335],[571,324],[577,312],[582,306],[591,311],[599,321],[606,337],[612,355],[613,371],[610,377],[592,380],[580,374],[570,366],[566,353]],1.35);
  var sweater=clone(ref,'E09 旧勺柄和手后方的妈妈毛衣',[576,213,623,263],[581,260,648,318],
   [[581,274],[589,264],[597,264],[607,264],[617,268],[624,274],[632,277],[643,283],[647,291],[646,298],[634,305],[626,312],[608,316],[597,315],[586,311],[582,304],[583,294],[582,282]],1.55);
  var tableJoint=clone(ref,'E12 前臂后方的桌沿延续',[535,307,567,340],[576,304,619,344],
   [[577,318],[581,310],[585,307],[590,310],[597,314],[608,315],[615,318],[618,328],[617,340],[604,343],[587,340],[579,337]],1.75);
  var vest=clone(ref,'E11 勺后红衣下缘补画',[652,320,677,340],[634,288,676,323],
   [[649,294],[662,295],[674,298],[675,303],[668,312],[654,318],[646,315],[640,308],[636,303],[638,298]],.95);
  var neck=layer('E13 面颊左下的衣料接合补色');
  paint(neck,[[624,310],[634,305],[641,301],[646,300],[650,303],[649,314],[644,324],[630,325]], [245,207,155],1.15);
  var cheek=clone(ref,'E10 勺和汤圆移开后露出的面颊',[645,246,661,274],[638,273,674,305],
   [[641,276],[649,277],[656,278],[664,277],[672,280],[673,290],[671,297],[666,301],[660,300],[652,297],[646,294],[641,289],[637,284]],.9);
  var ink=layer('E15 面颊下颌短轮廓');
  paint(ink,[[637,277],[641,284],[647,290],[655,295],[662,297],[668,298],[674,298],[672,300],[660,299],[651,296],[645,292],[640,286],[636,280]],[68,43,27],.42);
  var upper=cut(ref,'E01 女孩米色上臂',[ [646,300],[651,302],[650,309],[647,319],[646,329],[645,337],[635,339],[626,340],[617,343],[611,346],[604,354],[593,355],[587,350],[589,337],[596,327],[603,318],[610,314],[615,310],[624,308],[631,304],[638,301] ],.48);
  var fore=cut(ref,'E02 女孩前臂和袖口',[[585,303],[590,303],[595,309],[602,312],[609,312],[614,313],[616,320],[619,328],[620,336],[619,342],[613,347],[608,353],[606,364],[608,371],[603,375],[591,375],[583,372],[577,366],[571,358],[568,348],[568,339],[570,327],[573,317],[577,309],[581,305]],.46);
  var hand=cut(ref,'E03 女孩握勺手掌',[[586,281],[592,275],[599,272],[608,271],[614,273],[619,276],[621,280],[621,284],[619,287],[621,291],[622,296],[620,300],[616,302],[616,306],[613,310],[609,313],[607,317],[609,322],[606,326],[604,329],[598,332],[590,331],[586,328],[583,323],[583,316],[585,307],[583,301],[582,294],[583,287]],.34);
  var spoon=layer('E04 空白釉瓷勺｜勺柄与勺腹一体');
  paint(spoon,[[587,271],[589,267],[594,267],[610,275],[627,284],[639,288],[646,286],[653,285],[660,287],[667,292],[669,296],[668,301],[662,305],[653,306],[644,304],[637,301],[632,296],[621,289],[609,283],[593,275],[589,274]],[105,77,61],.40);
  paint(spoon,[[589,271],[591,269],[595,269],[611,277],[627,286],[639,290],[648,288],[658,288],[665,292],[668,296],[666,300],[660,303],[651,304],[644,302],[637,299],[633,295],[621,287],[609,281],[595,274]],[217,189,161],.4);
  paint(spoon,[[589,271],[593,269],[599,272],[612,278],[626,285],[636,290],[640,293],[643,297],[650,300],[659,299],[665,296],[667,297],[666,300],[660,303],[652,303],[645,301],[637,297],[632,293],[625,288],[610,281],[597,274]],[255,231,198],.43);
  paint(spoon,[[638,293],[642,290],[650,288],[660,289],[666,292],[667,295],[663,298],[656,300],[649,299],[643,297]],[185,154,127],.48);
  paint(spoon,[[642,294],[647,291],[654,291],[659,291],[664,293],[664,296],[658,298],[651,298],[647,296]],[239,208,181],.75);
  var ball=cut(ref,'E05 勺里整颗汤圆',[[641,290],[642,285],[645,281],[650,279],[654,278],[659,279],[664,282],[666,286],[667,292],[665,296],[661,298],[656,299],[649,298],[644,296],[642,294]],.36);
  var rim=cut(ref,'E06 碗口前沿｜盖住探入汤里的勺尖',[[605,353],[608,358],[615,361],[626,365],[639,367],[653,368],[667,367],[680,364],[691,360],[698,355],[699,360],[694,365],[684,369],[670,372],[652,373],[636,372],[620,369],[610,364],[605,360]],.28);
  var soup=layer('E08 舀走一颗后的碗内汤面补画（隐藏）');
  paint(soup,[[643,360],[646,357],[651,356],[657,357],[662,360],[664,364],[660,366],[654,367],[648,366],[644,364]],[241,192,137],1.6);
  paint(soup,[[646,360],[652,358],[658,359],[662,362],[657,364],[651,364],[646,363]],[248,197,139],1.3);
  var smile=clone(ref,'E14 舀汤时的轻微笑嘴（隐藏）',[655,249,666,263],[661,265,679,282],
     [[665,267],[670,265],[675,268],[677,274],[676,279],[672,281],[666,279],[663,275]],1.5);
  paint(smile,[[665,273],[668,275],[671,276],[674,275],[677,273],[675,276],[672,278],[669,277],[667,276]], [138,64,33],.55);
  stack([rim,ball,hand,spoon,fore,upper,smile,soup,ink,cheek,neck,vest,tableJoint,sweater,table,ref]);
  ref.visible=true;smile.visible=false;soup.visible=false;
  var png=new PNGSaveOptions();d.saveAs(File(work+'/女孩默认组装.png'),png,true,Extension.LOWERCASE);
  hand.visible=false;fore.visible=false;upper.visible=false;spoon.visible=false;ball.visible=false;smile.visible=true;
  d.saveAs(File(work+'/女孩露出区验收.png'),png,true,Extension.LOWERCASE);
  hand.visible=true;fore.visible=true;upper.visible=true;spoon.visible=true;ball.visible=true;smile.visible=false;ref.visible=false;
  var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;
  d.saveAs(File(out+'/冬至_女孩_分层_v10.psd'),opt,false,Extension.LOWERCASE);
  for(var i=0;i<d.artLayers.length;i++){
    var l=d.artLayers[i],b=l.bounds;
    log.writeln(l.name+' '+b[0].as('px')+','+b[1].as('px')+','+b[2].as('px')+','+b[3].as('px')+' '+l.visible);
  }
  log.writeln('SAVED PSD 832x467');
 }catch(e){log.writeln('ERROR '+e.message+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);if(source)source.close(SaveOptions.DONOTSAVECHANGES);app.displayDialogs=old;app.preferences.rulerUnits=units;log.close();}
})();
