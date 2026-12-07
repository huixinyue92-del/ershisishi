(function(){
 var root='D:/二十四食',work=root+'/全片连续动作_v1_20261201/冬至五人_v10/女孩',dest=root+'/二十四食_全片动作修订_v3_交付/补画源文件/冬至五人_v10/女孩';
 var lf=File(work+'/女孩肩口修整.txt');lf.encoding='UTF-8';lf.open('w');
 var ou=app.preferences.rulerUnits,od=app.displayDialogs,d;
 function sel(v,f){d.selection.select(v,SelectionType.REPLACE,f,true);}
 function box(x1,y1,x2,y2){return [[x1,y1],[x2,y1],[x2,y2],[x1,y2]];}
 function trim(l,v,f){d.activeLayer=l;sel(v,f);d.selection.invert();d.selection.clear();d.selection.deselect();return l;}
 function cut(src,n,v,f){var l=src.duplicate();l.name=n;l.visible=true;trim(l,v,f);return l;}
 function donor(src,n,b,t,v,f){
  var l=cut(src,n,box(b[0],b[1],b[2],b[3]),.1),a=l.bounds;
  l.resize(100*(t[2]-t[0])/(a[2].as('px')-a[0].as('px')),100*(t[3]-t[1])/(a[3].as('px')-a[1].as('px')),AnchorPosition.MIDDLECENTER);
  a=l.bounds;l.translate(UnitValue(t[0]-a[0].as('px'),'px'),UnitValue(t[1]-a[1].as('px'),'px'));
  return trim(l,v,f);
 }
 try{
  app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
  var io=File(dest+'/冬至_女孩_分层_v10.psd');d=app.open(io);
  var m={};for(var i=0;i<d.artLayers.length;i++)m[d.artLayers[i].name.substr(0,3)]=d.artLayers[i];
  var original=m.R00;
  var base=donor(original,'E13 旧肩片后露出的原桌纹理',[539,311,568,355],[611,296,654,347],
    [[618,307],[630,303],[638,299],[648,302],[650,313],[648,326],[646,338],[641,345],[631,345],[619,342],[613,337],[613,325],[614,315]],1.3);
  base.move(m.E13,ElementPlacement.PLACEBEFORE);m.E13.remove();
  var sweater=donor(original,'E16 母亲衣袖在女孩肩根后的边缘',[601,262,630,273],[614,293,650,320],
    [[617,303],[626,299],[634,295],[642,293],[648,296],[647,302],[643,310],[637,314],[629,317],[619,320],[615,315]],1.16);
  sweater.move(base,ElementPlacement.PLACEBEFORE);
  var piping=donor(original,'E17 固定的红背心与肩口交界',[659,323,675,342],[643,301,664,340],
    [[649,303],[660,302],[663,308],[663,328],[658,341],[648,339],[644,335],[645,323],[646,314]],.78);
  piping.move(sweater,ElementPlacement.PLACEBEFORE);
  var cap=donor(original,'E18 圆弧肩根补画',[627,318,643,337],[635,305,651,339],
    [[647,305],[649,307],[649,312],[648,319],[647,329],[645,336],[642,339],[639,337],[637,332],[637,324],[638,316],[641,309],[643,307]],1);
  cap.move(piping,ElementPlacement.PLACEBEFORE);
  trim(m.E01,[[642,305],[647,305],[649,307],[649,313],[648,320],[646,329],[645,337],[635,339],[626,340],[617,343],[611,346],[604,354],[593,355],[587,350],[589,337],[596,327],[603,318],[610,314],[615,310],[624,308],[632,306]],.55);
  var table=donor(original,'E19 碗左侧露出原木纹',[554,344,566,362],[597,342,611,364],
    [[602,344],[609,344],[611,347],[607,351],[606,355],[605,360],[601,361],[598,358],[598,350]],.85);
  table.move(cap,ElementPlacement.PLACEBEFORE);
  var opts=new PhotoshopSaveOptions();opts.layers=true;opts.embedColorProfile=true;
  d.saveAs(io,opts,false,Extension.LOWERCASE);
  lf.writeln('SAVED final PSD with revised E01 / E13 / E16-19 and stable existing layer IDs.');
  original.visible=true;m.E01.visible=false;m.E02.visible=false;m.E03.visible=false;m.E04.visible=false;m.E05.visible=false;
  d.saveAs(File(work+'/女孩露出区域二审.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
 }catch(e){lf.writeln('ERROR '+e.message+' '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=ou;app.displayDialogs=od;lf.close();}
})();
