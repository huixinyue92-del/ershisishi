(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v23大暑分件';
 var root='D:/二十四食/二十四食_全片动作修订_v3_交付/';
 var dst=root+'补画源文件/v23大暑分件',qc=w+'/qc/wedge';
 if(!Folder(dst).exists)Folder(dst).create();
 if(!Folder(qc).exists)Folder(qc).create();
 var f=File(qc+'/build.log');f.encoding='UTF-8';f.open('w');f.close();
 function log(s){f.open('a');f.writeln(s);f.close();}
 var units=app.preferences.rulerUnits,dialogs=app.displayDialogs,docs=[],d;
 try{
    app.preferences.rulerUnits=Units.PIXELS;app.displayDialogs=DialogModes.NO;
    function openAsset(file){var doc=app.open(File(root+'素材/'+file));docs.push(doc);return doc;}
    var src=openAsset('16220_Q3.png');d=src.duplicate('大暑瓜角',false);
    var A=d.activeLayer;if(A.isBackgroundLayer)A.isBackgroundLayer=false;
    A.name='递瓜';
    var next=openAsset('16221_Q4.png');next.activeLayer.duplicate(d,ElementPlacement.PLACEATBEGINNING);
    app.activeDocument=d;var B=d.layers[0];B.name='咬后';
    function top(l){l.move(d,ElementPlacement.PLACEATBEGINNING);d.activeLayer=l;return l;}
    function mask(p,s){d.selection.select(p,SelectionType.REPLACE,s===undefined?.25:s,true);}
    function erase(l,p,s){d.activeLayer=l;mask(p,s);d.selection.clear();d.selection.deselect();return l;}
    function cut(l,p,s){
       d.activeLayer=l;var a=top(l.duplicate());a.visible=true;
       mask(p,s);d.selection.invert();d.selection.clear();d.selection.deselect();return a;
    }
    function shape(points,col,soft,opacity){
       var l=top(d.artLayers.add()),c=new SolidColor();
       c.rgb.red=col[0];c.rgb.green=col[1];c.rgb.blue=col[2];
       mask(points,soft);d.selection.fill(c,ColorBlendMode.NORMAL,opacity||100,false);d.selection.deselect();return l;
    }
    function flat(a,b){d.activeLayer=b;b.move(a,ElementPlacement.PLACEBEFORE);return b.merge();}
    function solid(a,p,c,s){return flat(a,shape(p,c,s));}
    function ellipse(x,y,rx,ry){
       var a=[];for(var i=0;i<48;i++){var t=i*Math.PI/24;a.push([x+rx*Math.cos(t),y+ry*Math.sin(t)]);}return a;
    }
    log('start');
    // 案板前排瓜角没有被指头遮住。沿着它的墨线内侧取样，放大并转到递瓜的角度。
    var board=cut(A,[[427.7,361.3],[429.2,361.3],[447,392],[458,411],[464.9,427.4],[458,431.6],[448,435.3],[437,437.6],[427,438.2],[419,437.9],[408,435.3],[398,430.9],[390.3,424.5],[395.5,413.7],[407,395.3]],.22);
    board.resize(121.8,109.5,AnchorPosition.MIDDLECENTER);board.rotate(4,AnchorPosition.MIDDLECENTER);
    var q=board.bounds;board.translate(486.8-(q[0].as('px')+q[2].as('px'))/2,227.1-(q[1].as('px')+q[3].as('px'))/2);
    var ink=[59,25,10];
    var outer=[[490.7,183.5],[492,182.5],[494,182.5],[495.4,183.8],[513,215],[530.8,248],[535.2,260.7],[534.7,262.1],[524,266.8],[512,270.1],[501,271.7],[488,271.8],[476,270.2],[463,266.7],[451,261.6],[439,252.7],[438.3,251],[445.7,238.5],[463,216.8]];
    var inner=[[491.8,184.8],[493.5,184.3],[511.5,215.7],[529,248.8],[533,260.5],[523.4,265],[511,268.5],[500.7,269.8],[488.5,269.9],[476.4,268.2],[463.6,264.7],[452,260],[440.5,251.1],[447.3,239.3],[464.4,218]];
    var whole=shape(outer,ink,.28);
    whole=solid(whole,inner,[76,106,4],.32);
    whole=solid(whole,[[491.8,184.8],[493.5,184.3],[511.5,215.7],[529,248.8],[529.5,251.1],[516,256],[503,258.3],[489,258.6],[473,256],[457,251],[445.2,243.7],[447.5,239.3],[464.4,218]],[255,225,145],.27);
    whole=solid(whole,[[491.8,184.8],[493.5,184.3],[511.5,215.7],[525.3,242.2],[515,247.4],[503,250.9],[488,251.1],[474,248.4],[460.7,243.1],[450,236],[464.4,218]],[245,60,26],.29);
    whole=flat(whole,board);
    // 保留 Q3 的瓜瓤、三粒西瓜籽和明暗，不复制两侧手指与旧瓜皮轮廓。
    var flesh=cut(A,[[492.7,185],[493.4,185],[508,211.6],[524.5,242.3],[518.4,245],[515.1,248.5],[514.1,255],[502.6,257.4],[486.9,257.2],[470.9,254.7],[458.7,250],[461,244.4],[459,239.1],[454,236.3],[466,219.7]],.55);
    whole=flat(whole,flesh);
    // 顶角向下延伸约 7 像素。切换咬口时下方瓜皮和握点始终不变。
    var cap=cut(whole,[[461,174],[521,174],[521,222],[461,222]],.21);
    // 用咬后原画的无籽瓜瓤盖住随顶角一起咬去的瓜籽。
    var fill=cut(B,[[563,264],[579,264],[579,285],[563,285]],1.05);
    fill.translate(-80,-63);whole=flat(whole,fill);
    var arc=[[479.1,197.6],[481.4,199.1],[482.5,202.5],[485.2,205.1],[488.1,206.3],[491.2,205.5],[492.8,209],[495.6,211.2],[499,212.5],[502,212.4],[505.5,210.8],[507.8,208.2],[510.3,209.1]];
    var rim=[[510.6,211.6],[508.7,210.5],[506.6,212.9],[503.1,214.4],[498.1,214.6],[494.5,213.2],[491.7,210.7],[490.1,208.1],[486.3,208.2],[482.8,206],[480.5,202.4],[478.4,200.1]];
    whole=erase(whole,arc.concat([[524,218],[526,165],[460,165],[461,201]]),.16);
    whole=solid(whole,[[480.1,201.2],[482.9,203.8],[487,206.9],[490.7,206.9],[495.1,211.8],[501.8,213.1],[507.2,210.4],[509.5,212.2],[505.8,215.6],[500.1,216.6],[495.8,215],[489.3,209.5],[485.3,209.6],[482,206.4]],[255,142,96],.78);
    whole=solid(whole,arc.concat(rim),ink,.33);
    whole=solid(whole,[[482.2,206.5],[485.7,208.5],[489.8,208.8],[492.9,213.5],[489.3,210.2],[485.1,209.8]],[255,189,141],.4);
    var shadow=shape(ellipse(490,271,41,5),[104,46,9],2.7,43);
    A.remove();B.remove();
    whole.name='F01 西瓜与咬痕';cap.name='F02 咬下的顶角';shadow.name='F03 案板接触影';
    top(shadow);top(whole);top(cap);
    if(d.layers.length!==3)throw Error('图层数量不符 '+d.layers.length);
    for(var i=0;i<3;i++)log(d.layers[i].name+' '+d.layers[i].bounds.join(' '));
    var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
    d.saveAs(File(dst+'/大暑_西瓜与咬口.psd'),opt,true,Extension.LOWERCASE);
    function proof(n){d.saveAs(File(qc+'/'+n+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
    proof('Pose');shadow.visible=false;proof('Whole');cap.visible=false;proof('Bite');
    log('READY 3');
 }catch(e){log('ERROR '+e.toString()+' line '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);for(var j=docs.length-1;j>=0;j--)docs[j].close(SaveOptions.DONOTSAVECHANGES);app.preferences.rulerUnits=units;app.displayDialogs=dialogs;}
})();
