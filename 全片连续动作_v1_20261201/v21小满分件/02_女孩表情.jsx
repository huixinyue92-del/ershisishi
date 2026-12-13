(function(){
 var work='D:/二十四食/全片连续动作_v1_20261201/v21小满分件';
 var root='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var media=root+'/素材/',out=root+'/补画源文件/v21小满分件',qc=work+'/qc/face';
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
    var original=src('14088_Q4.png');
    d=original.duplicate('小满_尝苦表情',false);
    var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;A.name='Q4';
    var smile=src('14087_Q3.png');
    smile.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
    var B=d.layers[0];B.name='Q3';
    if(+d.width.value!==832||+d.height.value!==467||+smile.width.value!==832||+smile.height.value!==467)throw Error('需要 832 x 467 原画');
    // 按 Q4 原画的下颌和发际线切开，马尾根部向后延伸到发圈下方。
    var face=cut(A,[
      [527,141],[527,134],[528,128],[529,122],[531,116],[534,109],
      [539,101],[545,92],[551,85],[560,77],[569,71.8],[578,67.7],[586,65],
      [595,62.8],[603,61.7],[613,61.5],[624,62.2],[633,63.4],[642,65.8],
      [651,68.4],[661,73.5],[669,79.5],[676,85.7],[682,93],[687,100.5],
      [691.4,108.6],[695,117.5],[697.4,127.8],[698.4,135],[698.8,147],
      [697.6,157],[696.8,163],[695.5,170.5],[692.5,178.8],[689.4,187.2],
      [684.6,195.3],[680.3,200.5],[678.2,203.2],[678,207.3],[675.5,212.4],
      [672,216.4],[668,220.1],[663,222.6],[658,224.4],[651,225.5],[644,225.0],
      [639.5,226.6],[634.8,228.6],[630,228.8],[627,229],[621.3,231.5],[616,233.1],
      [610.4,234.7],[602.6,236.3],[594,237.1],[586,237.45],[579,237],[573.5,236.1],
      [566,233.5],[559.7,230],[553.5,226.7],[547,222],[540,215.4],[535,209.4],
      [530.6,202.2],[528.2,196],[526.6,189.1],[526.7,182.3],[528.3,174.1],
      [528.2,167.7],[529.6,161.3],[525,166.9],[521.2,172.8],[518.2,180],
      [517,186.7],[516.6,190.8],[515.3,188.6],[515.1,182],[515.3,174.9],[516.7,166.7],
      [519.4,159],[523.8,151.4],[527.8,144.3],[530.8,138.9],[529.4,137.2]
    ],.24);
    // 用相邻的原画肤色逐处补齐表情下方的脸，保留鼻子、红晕和皮肤纹理。
    face=stamp(face,box(571,147,592,174),-26,4,1.25);
    face=stamp(face,box(571,146,594,173),24,17,1.2);
    face=stamp(face,box(550,138,572,147),0,-10,.86);
    face=stamp(face,[[566,145],[572,145],[583,151],[594,153],[594,166],[571,163],[565,158]],31,-9,.96);
    face=stamp(face,box(592,192,627,218),-33,-1,1.38);
    // 原图嘴角皱纹延伸到 x588，第二次用完整的原画肤色消除边缘残线。
    face=stamp(face,box(593,194,611,221),-18,-3,1.05);
    // 下巴原画在发红的颈部有一小段断口，沿两端原线宽度闭合。
    face=flat(face,ink([[597.8,234.65],[603.5,233.96],[608.8,232.91],[614,231.56],[618.5,230.16],[621.8,229.0],
       [620.6,231.36],[614.9,233.47],[609.2,234.78],[604.4,235.74],[600.6,236.21],[598.1,236.34]],[66,34,13],.27));
    bind('K01 女孩头部与下颌补线',face);
    var hair=cut(A,[
       [694.5,133.4],[697.9,130.6],[701,130.1],[704.5,130.3],[707.8,132.7],
       [709.6,136.6],[710,140.7],[714.5,142.5],[720,146.2],[725.7,151.5],
       [730,157.6],[733.4,164.2],[736.8,172.6],[739.7,181.1],[741.1,191.2],
       [742.6,202.1],[742.4,212],[741.1,222.1],[738.8,234.6],[736,244.7],
       [731.8,254.3],[729.7,263],[729.1,270.6],[729.8,279.4],[731.4,285.2],
       [733.2,289.3],[737.3,295.2],[732.2,295.2],[726.5,294.1],[720.1,291.9],
       [715.6,289.2],[712.2,285],[709.9,282.4],[710.7,285.2],[706,282.6],
       [700.8,278.4],[697.8,273.5],[693.8,266.4],[691.3,258.5],[689.8,249],
       [689.8,240],[691,231],[693.4,220.3],[696.5,210.3],[699.6,198.2],
       [701.8,186.3],[702.1,178.2],[701.3,168.9],[699.7,159.1],[694.5,158.1]
    ],.26);
    bind('K02 马尾与深色发圈',hair);
    log('head');
    var eyes=flat(cut(A,[[547,161],[552,153],[561,153],[564,157],[563,167],[559,175],[551,176],[547,172]],.66),
                  cut(A,[[597,177],[602,165],[610,164],[615,169],[613,181],[609,188],[599,189],[596,184]],.66));
    bind('K03 双眼看筷尖',eyes);
    var eyeInk=[39,21,11];
    var lids=flat(
       ink([[547,165.8],[548.2,163.5],[550.6,161.4],[553.2,160.6],[555.9,160.8],[558.8,161.9],[561.5,164.1],[562.2,165.6],[561.1,166.8],[558.9,165.6],[556.2,164.3],[553.4,163.9],[551,164.3],[548.3,166.5]],eyeInk,.29),
       ink([[597.7,175.9],[598.6,173.9],[600.5,172.6],[603.5,172.1],[606.7,172.7],[609.4,174.4],[611,176.9],[611.6,179.6],[610.2,180.3],[608.1,177.8],[605.6,176.3],[603.3,175.7],[600.9,175.8],[598.7,176.9]],eyeInk,.29));
    bind('K04 双眼闭合',lids);
    var brows=flat(cut(A,[[550,129.2],[562,129],[569.4,128.5],[571,132.8],[566,136.2],[550,136]],.53),
                   cut(A,[[596.9,135.3],[605,137.2],[612,142],[618,146.2],[624.5,149],[623.8,156.1],[611.6,153.9],[602,148],[596.5,144.2]],.5));
    bind('K05 尝苦皱眉',brows);
    var relaxed=flat(
       shift(cut(B,[[547.3,140.5],[553,135.2],[562.7,133.3],[569.1,135.8],[569.4,142.2],[556.4,141.2],[548.1,145.5]],.53),1,-5),
       shift(cut(B,[[607,142.3],[615.4,141.4],[623,143.8],[632.8,152.7],[632.7,160],[622.7,155],[617.2,150.3],[608.4,149.1]],.5),-8,-2));
    bind('K06 舒眉',relaxed);
    // 所有脸颊褶线均同嘟嘴一起切换，开口时不会叠在嘴边。
    bind('K07 嘟嘴与鼓腮弧线',cut(A,[[561.8,193.6],[568,193.5],[572,197.1],[580,198.3],[585,191.6],[591,191.6],[591,198.3],[586.6,202.8],[585.8,209.4],[587.2,215.7],[580.8,216],[577,205.9],[569.4,204.4],[561.3,205.1]],.69));
    var open=shift(cut(B,[[569.4,195.5],[581.4,198.4],[593,198.3],[601.9,197.4],[603.6,205.3],[602.7,214.8],[599,221.6],[593.4,225.6],[584.3,225.5],[578.5,221.9],[573.5,215.5],[570.1,206.8]],.75),-9,-7);
    bind('K08 张口接菜',open);
    var closed=ink([[563.9,198.2],[565.2,198],[567,200.4],[569.2,202],[572.3,203.7],[575.3,204.5],[578.6,204.9],[582,204.5],[585,203.4],[588.7,200.8],[589.8,200.9],[589.4,202.7],[586.6,205],[583.4,206.3],[579.5,207.1],[575.1,206.8],[571.8,205.9],[568.2,204.3],[565.7,202.1],[563.9,199.6]],[79,35,12],.34);
    bind('K09 合嘴浅笑',closed);
    A.remove();B.remove();
    var order='K09 K08 K07 K06 K05 K04 K03 K01 K02'.split(' ');
    for(var i=order.length-1;i>=0;i--){
       var part=top(parts[order[i]]);log(part.name+' '+part.bounds.join(' '));
    }
    if(d.artLayers.length!==9)throw Error('表情部件数错误 '+d.artLayers.length);
    var basePose='K01 K02 K03 K05 K07';
    show(basePose);d.activeLayer=parts.K01;
    var opts=new PhotoshopSaveOptions();opts.layers=true;opts.embedColorProfile=true;opts.maximizeCompatibility=true;
    d.saveAs(File(out+'/小满_尝苦表情.psd'),opts,true,Extension.LOWERCASE);
    proof('pose',basePose);proof('open','K01 K02 K03 K06 K08');
    proof('smile','K01 K02 K04 K06 K09');proof('clean','K01 K02');
    log('READY '+d.layers.length);
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{
    if(d)d.close(SaveOptions.DONOTSAVECHANGES);
    for(var i=opened.length-1;i>=0;i--)opened[i].close(SaveOptions.DONOTSAVECHANGES);
    app.preferences.rulerUnits=oldUnits;app.displayDialogs=oldDialogs;
 }
})();
