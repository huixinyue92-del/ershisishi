(function(){
 var work='D:/二十四食/全片连续动作_v1_20261201/v22小暑分件';
 var root='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var media=root+'/素材/',out=root+'/补画源文件/v22小暑分件',qc=work+'/qc/face';
 var dirs=[work+'/qc',qc,out];
 for(var m=0;m<dirs.length;m++)if(!Folder(dirs[m]).exists)Folder(dirs[m]).create();
 var f=File(qc+'/build.log');f.encoding='UTF-8';f.open('w');f.close();
 function log(t){f.open('a');f.writeln(t);f.close();}
 var oldUnits=app.preferences.rulerUnits,oldDialogs=app.displayDialogs,d,opened=[],parts={};
 function src(name){
    var file=File(media+name);
    for(var i=0;i<app.documents.length;i++){
       var live=app.documents[i];
       try{if(live.fullName.fsName===file.fsName){app.activeDocument=live;return live;}}catch(ignore){}
    }
    var a=app.open(file);opened.push(a);return a;
 }
 function top(l){l.move(d,ElementPlacement.PLACEATBEGINNING);d.activeLayer=l;return l;}
 function box(x,y,X,Y){return [[x,y],[X,y],[X,Y],[x,Y]];}
 function select(p,s){d.selection.select(p,SelectionType.REPLACE,s===undefined?0.32:s,true);}
 function cut(source,p,s){
    d.activeLayer=source;
    var l=top(source.duplicate());l.visible=true;
    select(p,s);d.selection.invert();d.selection.clear();d.selection.deselect();return l;
 }
 function shift(l,x,y){d.activeLayer=l;l.translate(x,y);return l;}
 function flat(a,b){d.activeLayer=b;b.move(a,ElementPlacement.PLACEBEFORE);return b.merge();}
 function ink(points,rgb,soft){
    var l=top(d.artLayers.add()),c=new SolidColor();
    c.rgb.red=rgb[0];c.rgb.green=rgb[1];c.rgb.blue=rgb[2];
    select(points,soft);d.selection.fill(c,ColorBlendMode.NORMAL,100,false);d.selection.deselect();return l;
 }
 function bind(tag,l){l.name=tag;parts[tag.substr(0,3)]=l;return l;}
 function stamp(base,p,dx,dy,soft){return flat(base,shift(cut(A,p,soft),dx,dy));}
 function show(ids){
    var visible=' '+ids+' ';
    for(var id in parts)if(parts.hasOwnProperty(id))parts[id].visible=visible.indexOf(' '+id+' ')>=0;
 }
 function proof(name,ids){
    show(ids);
    d.saveAs(File(qc+'/'+name+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
 }
 try{
    app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
    var original=src('14337_Q4.png');
    d=original.duplicate('小暑_女孩表情',false);
    var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;A.name='Q4';
    var smile=src('14336_Q3.png');
    smile.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
    var B=d.layers[0];B.name='Q3';
    if(+d.width.value!==832||+d.height.value!==467||+smile.width.value!==832||+smile.height.value!==467)throw Error('需要 832 x 467 原画');
    // 面颊和下颌保持原画轮廓。将马尾连同发圈分离到后面一层。
    var face=cut(A,[
      [551.7,125],[551.8,117],[552.6,111],[554,106],[556.1,101],[560.5,93.5],
      [565,87],[571,80.4],[578,73.5],[586,67.7],[595,62.6],[604,59],[612,56.5],
      [621,55.1],[629,54.8],[637,55.2],[645,56.3],[653,58.3],[660,61.2],
      [667,64.7],[675,69.8],[682,75.6],[688,82],[693,89.2],[697.2,97],
      [700.3,105],[702,113],[703.5,124.5],[703.5,128],[701.7,133],[701.4,144.7],
      [702.7,149.5],[701.2,157],[698.6,165.5],[695.5,172.7],[691.5,179.2],[686.2,184.7],
      [684.9,189.9],[681.7,194.1],[677.6,198],[672,201.4],[665,203.8],[659.5,204.1],
      [652.4,202.5],[647,203.1],[637.5,202.7],[630.5,203.1],[624.1,204.4],[617.8,205.3],
      [609,205.5],[601,204.7],[593,203.7],[586.8,202.5],[579.2,199.5],[572.8,195.7],
      [566.5,190.4],[561,184.7],[556.3,177.5],[553.2,170.9],[552,164.7],[552,157],
      [553.1,148.5],[550.3,151.6],[547.5,157.1],[545.9,162.1],[545.3,168.5],[543.9,167.4],
      [543.7,161],[544.3,155.2],[546,149.1],[549.1,142.6],[554.8,132.4],[553.5,122.3]
    ],.24);
    // 用邻近底色恢复两处眼睑和原嘴形下方的皮肤，不动鼻尖和脸颊红晕。
    face=flat(face,ink([[568.8,139],[570,134.3],[576,132.9],[582,134.7],[586.7,139.5],[585,145.9],[581,145],[577,141.8],[570,142.6]],[254,197,133],1.35));
    face=flat(face,ink([[612.6,153],[617,148],[623,147.7],[628.8,150.1],[633.9,157],[631,162.5],[627,161.9],[624,157.8],[613,156.7]],[251,189,123],1.35));
    face=flat(face,ink([[578,161],[584,161],[586,166],[597,168],[603,163],[607,164],[606,169],[602,173],[602,184],[596,185],[595,175.7],[582.3,172.4],[578.7,168]],[253,191,122],1.18));
    // 补齐颈部上方的原画断线。
    face=flat(face,ink([[607.8,203.5],[616,203.3],[623.1,202.4],[631.8,201.2],[630.5,203.1],
      [623.2,204.4],[615.9,205.3],[608.6,205.4]],[73,33,13],.29));
    bind('K01 女孩头部与下颌补线',face);
    var hair=cut(A,[
      [700,131],[703,126.8],[707,126.5],[710.4,128.3],[712.4,131],[713.2,135.3],
      [717.1,136.6],[722.7,139.3],[728.2,144.1],[733.1,150],[738,157.6],[741.3,166.4],
      [744.2,177.5],[745.8,189.7],[746.2,202],[744.8,214.3],[742.7,224.4],
      [739,233.5],[737.8,218.3],[735.2,232.6],[733.2,244.5],[735.8,256.8],
      [738.3,263],[741.6,269.3],[736,268.9],[730.1,266.8],[724,263],[721.2,259.4],
      [721.8,262.4],[717.1,259.7],[711,254.7],[706.8,249.3],[703,241.3],
      [701.7,233.2],[701.4,225.4],[702.4,215.2],[705.8,203.1],[708.7,192.2],
      [710.1,181.6],[710,172.4],[708.8,161.9],[705.5,149.9],[700,150.2]
    ],.24);
    bind('K02 马尾与深色发圈',hair);
    var eyes=flat(shift(cut(B,[[562,149],[564,144],[568,142],[573,144],[574.8,148],[573.9,157],[571.1,162.6],[566,163.6],[562,161]],.46),9,-14),
      shift(cut(B,[[608.4,163.5],[610.3,157],[614.9,153.7],[618.9,155.1],[621.3,160.3],[619.4,170.1],[616.7,174.3],[611.2,174.4],[608.3,171.5]],.46),8,-10));
    bind('K03 睁眼看黄瓜',eyes);
    var lids=flat(cut(A,[[568.8,140],[570,135.3],[576,133.2],[582,134.4],[586.7,139.5],[585,145.9],[581,145],[577,141.8],[570,142.6]],.48),
      cut(A,[[613.6,153],[617,148],[623,147.7],[628.8,150.1],[633.9,157],[631,162.5],[627,161.9],[624,157.8],[613,156.7]],.48));
    bind('K04 双眼闭合',lids);
    bind('K07 嘟嘴咀嚼',cut(A,[[578,161],[584,161],[586,166],[597,168],[603,163],[607,164],[606,169],[602,173],[602,184],[596,185],[595,175.7],[582.3,172.4],[578.7,168]],.54));
    var open=shift(cut(B,[[575.6,174.1],[587.7,177.4],[603.8,178.2],[604.3,185.9],[600.2,196.9],[594,201.2],[588,201.9],[582.2,198.7],[577.7,191.6],[575.7,183.9]],.54),2,-16);
    bind('K08 张口接瓜',open);
    bind('K09 合嘴浅笑',ink([[581.5,165],[582.9,164.7],[584.7,167.4],[587.3,169.6],[591,171.1],[594.7,171.9],[598.7,171.7],[602.2,169.8],[603.4,170.3],[602.7,171.9],[599.1,173.8],[594.5,174],[590.4,173.1],[586.4,171.5],[583.4,169],[581.6,166.8]],[83,36,13],.29));
    A.remove();B.remove();
    var order='K09 K08 K07 K04 K03 K01 K02'.split(' ');
    for(var i=order.length-1;i>=0;i--){
       var part=top(parts[order[i]]);log(part.name+' '+part.bounds.join(' '));
    }
    if(d.artLayers.length!==7)throw Error('表情部件数错误 '+d.artLayers.length);
    var basePose='K01 K02 K04 K07';
    show(basePose);d.activeLayer=parts.K01;
    var opts=new PhotoshopSaveOptions();opts.layers=true;opts.embedColorProfile=true;opts.maximizeCompatibility=true;
    d.saveAs(File(out+'/小暑_女孩表情.psd'),opts,true,Extension.LOWERCASE);
    proof('pose',basePose);proof('open','K01 K02 K03 K08');
    proof('smile','K01 K02 K04 K09');proof('clean','K01 K02');
    log('READY '+d.layers.length);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{
    if(d)d.close(SaveOptions.DONOTSAVECHANGES);
    for(var i=opened.length-1;i>=0;i--)opened[i].close(SaveOptions.DONOTSAVECHANGES);
    app.preferences.rulerUnits=oldUnits;app.displayDialogs=oldDialogs;
 }
})();
