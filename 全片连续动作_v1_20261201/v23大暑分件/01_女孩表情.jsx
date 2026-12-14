(function(){
 var work='D:/二十四食/全片连续动作_v1_20261201/v23大暑分件';
 var root='D:/二十四食/二十四食_全片动作修订_v3_交付';
 var media=root+'/素材/',out=root+'/补画源文件/v23大暑分件',qc=work+'/qc/face';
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
    var original=src('16221_Q4.png');
    d=original.duplicate('大暑_女孩表情',false);
    var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;A.name='Q4';
    var smile=src('16220_Q3.png');
    smile.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);app.activeDocument=d;
    var B=d.layers[0];B.name='Q3';
    if(+d.width.value!==832||+d.height.value!==467||+smile.width.value!==832||+smile.height.value!==467)throw Error('需要 832 x 467 原画');
    // 整块保留脸颊和头发。发圈连同马尾置后，便于头部倾斜时单独追随。
    var face=cut(A,[
      [552.7,142.3],[555.2,134.8],[559.5,125.9],[565.3,115.9],[571.1,108.2],[578.1,101.5],
      [585.6,96],[594.5,90.7],[603,87.3],[612,84.4],[621,82.8],[631,82],[641.5,82.5],
      [651.9,83.8],[663.5,87.1],[674.5,91.9],[683.4,97.1],[691,103.2],[698.3,110.3],
      [704.6,117.7],[709.6,126.5],[713.6,135.3],[716.3,144],[717.6,151.3],
      [716.2,155.6],[715.2,162],[715.3,173.8],[716.2,179.3],[715.8,184.4],
      [713.7,191.8],[711.1,198.9],[707.3,206.6],[703.1,213.6],[700,217.1],
      [698.6,223.9],[695.9,228.4],[691.2,232.8],[684.1,236.7],[679,240.5],
      [673.7,241],[667.4,241],[661,239.8],[654.8,238.2],[649.7,237.6],[643,240.3],
      [635,242.1],[626,243.6],[616,244.3],[608.2,243.9],[599.4,242.2],[591.7,240.4],
      [585.4,237.7],[577.5,233.6],[570.4,228.6],[563.1,222.6],[557.6,216.5],
      [553.7,210.9],[550.7,204.9],[548.2,197.4],[547.3,191],[547.7,184.2],
      [549.3,177.7],[546.7,178.8],[543.6,183.3],[541.2,188.7],[540.1,193.1],
      [539.2,191.6],[539.2,185.5],[540.4,180.5],[542.3,174.4],[545.8,167],[550.3,158.6],
      [554.8,150],[557.8,140.2]
    ],.23);
    // 眼、嘴单独描取。补底不经过鼻尖和腮红边缘。
    var left=[[568.2,164.6],[571.4,160],[576,158.7],[581.2,160.4],[585.8,165.2],[586,171],[582,170.5],[578,167.4],[573.9,168.1],[568.4,168.5]];
    var right=[[613.8,180.9],[617,177.2],[623.2,176.3],[630,178.8],[634.6,184.1],[635.5,191.8],[629.2,192.1],[626.5,187.2],[622.4,184.4],[614.8,185.3]];
    var mouth=[[578.4,190.5],[583.6,190.6],[584.8,195.4],[588.6,198.2],[592.9,198.2],[596.4,193.4],[599.2,194.6],[597.8,198.6],[595,203.2],[595.8,211.9],[590.9,212.5],[589.1,204.6],[584,202.2],[582.5,200.7],[580.1,201.2],[577.7,199.4]];
    face=flat(face,ink(left,[253,191,126],1.12));
    face=flat(face,ink(right,[253,188,125],1.15));
    face=flat(face,ink(mouth,[254,189,123],1.18));
    face=flat(face,ink([[607.3,241.9],[615,242.2],[622,241.9],[628.5,241.2],[636,239.6],[641.1,238.8],[641,240.2],[635.5,242.2],[628,243.4],[619,244.3],[608.5,243.9]],[71,30,12],.28));
    bind('K01 女孩头部与下颌补线',face);
    var hair=cut(A,[
      [713,155.5],[716.3,151.2],[720.1,150.3],[723.4,151.5],[726.1,155.2],[727.3,159.3],
      [732.5,161.7],[738.1,165.5],[741.8,169.6],[747.1,176.2],[752.4,185.6],
      [756.7,196.6],[758.9,208.7],[759.9,219.2],[759.1,230.4],[757.6,241.3],[754.1,249.1],
      [750.9,256.2],[743.7,269.8],[740.6,280.2],[741.4,291.5],[743.5,297.3],[749.3,303.4],
      [744.9,304.7],[739.6,304.1],[734.1,300.9],[730.7,298],[725.6,295.6],[721.7,291.2],
      [717,282.7],[714.5,276.3],[712.1,266.7],[711.5,257.9],[712.4,247.9],[714.6,235.8],
      [718.8,224.6],[721.7,213.5],[723.3,201.8],[723.3,191.6],[721.4,183.7],
      [721.2,179.1],[715,178.7],[711.9,174]
    ],.24);
    bind('K02 马尾与深色发圈',hair);
    var eyes=flat(shift(cut(B,[[565.5,168],[569,162],[574,160.6],[577.5,164.3],[578,172.6],[573.9,183],[569,185],[565.2,182.8],[564,177]],.47),6,-7),
       shift(cut(B,[[611.3,183.2],[615.4,177.6],[620.5,177],[624.6,180.8],[624.2,191.8],[621.4,197.3],[616.4,199.7],[611.9,198.2],[610.5,192.1]],.46),7,-5));
    bind('K03 睁眼看西瓜',eyes);
    bind('K04 双眼闭合',flat(cut(A,left,.47),cut(A,right,.47)));
    bind('K07 嘟嘴咀嚼',cut(A,mouth,.54));
    var open=shift(cut(B,[[577.3,198.4],[585.4,201.8],[594.6,204.1],[608.7,204.2],[608.6,212.7],[605.4,220.7],[600.5,226.2],[593.8,228.6],[586.2,226.1],[580.9,219.7],[577.1,208.4]],.52),-4,-13);
    bind('K08 张口接瓜',open);
    bind('K09 合嘴浅笑',ink([[577,194.4],[578.5,194.2],[580.8,197.2],[583.7,199.2],[587,200.5],[591.6,201.5],[595.5,201.3],[599.9,199.3],[601.1,199.6],[600.3,201.3],[596.1,203.4],[591.3,203.8],[586.4,202.7],[582.7,201],[579.8,198.8],[577.6,196.3]],[79,33,11],.29));
    A.remove();B.remove();
    var order='K09 K08 K07 K04 K03 K01 K02'.split(' ');
    for(var i=order.length-1;i>=0;i--){
       var part=top(parts[order[i]]);log(part.name+' '+part.bounds.join(' '));
    }
    if(d.artLayers.length!==7)throw Error('表情部件数错误 '+d.artLayers.length);
    var basePose='K01 K02 K04 K07';
    show(basePose);d.activeLayer=parts.K01;
    var opts=new PhotoshopSaveOptions();opts.layers=true;opts.embedColorProfile=true;opts.maximizeCompatibility=true;
    d.saveAs(File(out+'/大暑_女孩表情.psd'),opts,true,Extension.LOWERCASE);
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
