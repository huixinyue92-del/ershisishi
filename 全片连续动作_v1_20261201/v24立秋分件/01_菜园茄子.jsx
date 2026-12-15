(function () {
    var base = 'D:/二十四食/二十四食_全片动作修订_v3_交付/';
    var out = base+'补画源文件/v24立秋分件';
    var qc = 'D:/二十四食/全片连续动作_v1_20261201/v24立秋分件/qc/';
    if(!Folder(qc).exists) Folder(qc).create();
    var f=File(qc+'garden.log'); f.encoding='UTF-8'; f.open('w'); f.close();
    function log(t){ f.open('a'); f.writeln(t); f.close(); }
    var units=app.preferences.rulerUnits, dialogs=app.displayDialogs, src,d,own=false, map={};
    try{
        if(!Folder(out).exists) Folder(out).create();
        app.preferences.rulerUnits=Units.PIXELS; app.displayDialogs=DialogModes.NO;
        var file=File(base+'素材/10062_13_立秋.png'),i;
        for(i=0;i<app.documents.length;i++){
            try{if(app.documents[i].fullName.fsName===file.fsName) src=app.documents[i];}catch(ignore){}
        }
        if(!src){src=app.open(file);own=true;}
        app.activeDocument=src; d=src.duplicate('立秋 菜园',true);
        var A=d.activeLayer; if(A.isBackgroundLayer) A.isBackgroundLayer=false;
        // 同一底稿的幼果镜头保留了成熟果实下面的菜畦和枝叶。
        var Q=A.duplicate(); Q.translate(836,0);
        d.crop([838,2,1670,469]);
        if(d.width.as('px')!==832||d.height.as('px')!==467) throw Error('crop');
        A.name='原画'; Q.name='左上原画';
        function top(l){l.move(d,ElementPlacement.PLACEATBEGINNING); d.activeLayer=l; return l;}
        function sel(p,r){ d.selection.select(p,SelectionType.REPLACE,r===undefined?.24:r,true); }
        function rect(x,y,u,v){return [[x,y],[u,y],[u,v],[x,v]];}
        function keep(l,p,r){d.activeLayer=l;sel(p,r);d.selection.invert();d.selection.clear();d.selection.deselect();return l;}
        function cut(s,p,r){return keep(top(s.duplicate()),p,r);}
        function join(a,b){d.activeLayer=b;b.move(a,ElementPlacement.PLACEBEFORE);return b.merge();}
        function paint(a,p,rgb,r){
            var l=d.artLayers.add(),c=new SolidColor(); c.rgb.red=rgb[0];c.rgb.green=rgb[1];c.rgb.blue=rgb[2];
            sel(p,r); d.selection.fill(c,ColorBlendMode.NORMAL,100,false);d.selection.deselect();return join(a,l);
        }
        function sample(s,x,y,u,v,tx,ty,sx,sy,r){
            var l=cut(s,rect(x,y,u,v),r===undefined?.5:r);
            if(sx!==100||sy!==100)l.resize(sx,sy,AnchorPosition.TOPLEFT);
            l.translate(tx-x,ty-y);return l;
        }
        function put(a,s,x,y,u,v,X,Y,sx,sy,r){return join(a,sample(s,x,y,u,v,X,Y,sx,sy,r));}
        function mount(n,l){l.name=n;map[n.substr(0,3)]=l;return l;}
        function replace(a,l,p,r){
            // 扩一像素去掉图形外侧混有旧墨边的像素。
            d.activeLayer=l;sel(p,0);d.selection.expand(1);if(r)d.selection.feather(r);
            d.selection.invert();d.selection.clear();d.selection.deselect();return join(a,l);
        }
        var egg=[[273,51],[281,47],[292,47],[301,49],[311,54],[318,59],[325,65],[331,72],[336,80],[340,88],[345,96],[347,97],[356,99],[365,102],[372,106],[379,114],[384,123],[389,134],[393,138],[398,140],[404,141],[406,144],[406,148],[402,152],[394,153],[400,165],[409,180],[418,194],[433,214],[447,234],[457,249],[466,269],[471,284],[475,299],[477,311],[478.5,327],[478.5,340],[477,354],[475,364],[471,374],[465,384],[461,389],[456,394],[451,397],[444,400],[435,402],[426,402.5],[415,400],[405,397],[394,392],[379,384],[370,379],[358,369],[348,359],[336,344],[326,329],[318,314],[311,299],[306,284],[301,269],[297,252],[294,234],[291,212],[290,193],[290,182],[286,185],[280,186],[274,185],[270,183],[268,179],[269,177],[274,174],[279,168],[282,160],[282,146],[283,138],[286,132],[290,123],[295,117],[302,111],[310,106],[311,99],[310,90],[306,81],[300,72],[293,68],[286,65],[277,65],[273,66]];
        var flower=[[98,94],[101,90],[108,86],[116,81],[126,78],[132,78],[131,67],[133,57],[136,44],[138,40],[142,40],[146,45],[151,51],[158,57],[162,64],[163,69],[171,63],[180,59],[194,56],[198,58],[198,61],[194,70],[191,79],[187,88],[181,94],[186,101],[189,109],[192,124],[192,128],[188,129],[174,126],[166,123],[160,121],[156,132],[150,137],[145,141],[141,145],[136,146],[133,142],[133,133],[130,123],[131,116],[133,110],[122,109],[111,105],[103,100]];
        var leaf=[[0,279],[4,272],[12,265],[18,257],[22,251],[30,243],[39,235],[49,231],[61,227],[77,225],[91,225],[102,227],[113,233],[121,240],[130,251],[143,254],[156,255],[165,253],[173,258],[179,262],[187,268],[188,277],[194,286],[198,293],[202,301],[202,310],[198,319],[192,329],[184,338],[172,346],[163,351],[158,360],[154,372],[149,382],[143,392],[135,399],[120,407],[100,416],[85,426],[71,437],[60,448],[54,458],[50,461],[46,460],[40,450],[33,432],[27,416],[22,405],[14,398],[7,394],[0,391]];
        var cloud=[[583,97],[587,91],[593,88],[601,87],[603,82],[611,77],[618,76],[625,79],[631,71],[640,65],[648,64],[657,66],[664,71],[669,79],[670,85],[678,84],[684,87],[687.5,92],[686,97],[681,101],[671,103],[656,103],[644,104],[635,103],[624,105],[611,105],[602,103],[592,104],[586,102]];
        mount('D06 近景大叶',cut(A,leaf,.18));
        mount('D05 粉色茄花',cut(A,flower,.19));
        mount('D04 成熟紫茄与萼梗',cut(A,egg,.17));
        mount('D01 云朵',cut(A,cloud,.32));
        log('parts');
        // 远树从栅栏后穿过。下沿藏进叶背，上沿顺冠缘抠出，右侧余量藏在藤架后。
        var trees=[[429,182],[434,164],[440,160],[443,152],[448,148],[454,147],[459,149],[461,154],[459,160],[454,167],[456,171],[464,170],[469,173],[472,181],[477,181],[482,177],[490,172],[485,167],[485,163],[489,159],[496,158],[502,160],[504,154],[509,152],[515,154],[519,159],[521,165],[526,167],[531,166],[535,158],[562,161],[565,136],[570,135],[574,128],[579,127],[585,129],[589,134],[590,139],[589,145],[596,142],[603,143],[609,149],[609,154],[606,160],[602,162],[606,166],[611,165],[614,156],[619,152],[626,153],[630,157],[629,164],[635,162],[640,164],[639,170],[643,168],[649,162],[654,162],[664,170],[666,194],[634,204],[584,211],[525,203],[466,199]];
        var t=cut(A,trees,.32);
        // 用相邻树冠内侧的纹理续接被前叶盖住的树丛。
        var bark=sample(A,576,171,618,193,522,165,139,141,.6);
        t=join(t,keep(bark,[[522,167],[537,163],[552,159],[561,153],[568,158],[575,166],[577,193],[522,193]],.5));
        mount('D02 栅栏后远树',t);
        var bg=top(A.duplicate());
        // 补齐前叶下的主干与分叉，向左延伸原画的田间嫩苗。
        var under=top(Q.duplicate()); under.translate(4,3);
        under=join(under,cut(Q,rect(0,218,12,464),.2));
        bg=replace(bg,under,leaf,.65);
        // 花下绿叶、花梗及枝干用原画相邻色块接通。
        under=sample(A,150,136,181,160,94,36,355,498,.28);
        under=put(under,A,55,115,87,141,95,79,143,282,.32);
        var ink=[73,58,13],wood=[140,129,23];
        under=paint(under,[[104,38],[126,36],[131,74],[156,151],[130,153],[116,107]],ink,.33);
        under=paint(under,[[108,38],[122,38],[127,74],[152,152],[134,154],[120,105]],wood,.35);
        under=paint(under,[[121,87],[142,79],[158,87],[159,95],[142,92],[123,98]],ink,.36);
        under=paint(under,[[122,90],[143,82],[155,89],[155,92],[141,89],[124,95]],[125,142,26],.36);
        bg=replace(bg,under,flower,.35);
        log('leaf and flower');
        // 先补天空，再接回弯梗下面的斜枝与远树。
        under=sample(A,580,5,679,56,249,40,247,370,.25);
        under=put(under,A,76,184,103,203,255,151,227,328,.6);
        under=put(under,A,384,118,413,150,347,103,159,273,.7);
        under=put(under,A,422,167,450,184,387,147,200,356,.6);
        under=paint(under,[[256,116],[295,81],[351,48],[375,46],[379,57],[326,85],[258,139]],ink,.33);
        under=paint(under,[[256,120],[297,84],[352,51],[375,49],[376,55],[323,83],[258,134]],[132,127,23],.39);
        under=paint(under,[[263,52],[296,31],[305,37],[275,76],[262,73]],ink,.32);
        under=paint(under,[[262,51],[296,36],[278,62],[267,69]],wood,.39);
        // 续画被果腹遮住的黄绿色叶，叶脉对准两侧可见的边线。
        under=put(under,A,211,283,236,317,256,216,630,372,.28);
        under=put(under,A,268,261,291,287,280,248,358,293,.32);
        under=paint(under,[[262,225],[281,215],[317,205],[358,193],[398,188],[423,190],[458,191],[485,214],[495,295],[462,305],[425,289],[380,270],[344,257],[299,258],[284,251],[262,249]],ink,.4);
        under=paint(under,[[261,229],[282,218],[317,209],[358,197],[398,191],[424,194],[457,194],[482,215],[493,291],[461,301],[425,285],[379,267],[344,253],[298,254],[284,248],[262,246]],[162,187,32],.45);
        under=paint(under,[[268,237],[308,223],[361,211],[407,207],[446,215],[484,231],[494,295],[461,302],[418,286],[345,255],[302,255],[286,248],[268,246]],[92,136,21],.42);
        under=put(under,A,477,239,507,271,361,227,417,183,.8);
        under=paint(under,[[271,236],[332,215],[384,207],[409,207],[435,212],[455,220],[455,223],[431,214],[409,210],[386,210],[332,218],[272,238]],[79,77,12],.45);
        // 取幼果分镜中完整的下部田垄和菜苗，按成熟镜头的叶背走向重新衔接。
        under=join(under,cut(Q,rect(301,335,504,429),.34));
        under=put(under,Q,433,301,483,343,422,287,140,146,.45);
        under=put(under,Q,380,339,463,380,363,299,129,120,.6);
        under=put(under,A,284,302,308,355,306,299,204,171,.55);
        under=paint(under,[[301,288],[331,295],[355,310],[369,331],[375,351],[374,367],[373,381],[360,381],[354,353],[320,311],[301,297]],[76,119,30],.38);
        under=paint(under,[[295,289],[312,291],[339,300],[356,312],[369,330],[376,351],[376,384],[372,384],[372,352],[365,331],[353,315],[337,304],[310,295],[295,293]],[72,68,18],.37);
        bg=replace(bg,under,egg,.41);
        log('egg');
        // 两个天空窗口避开日轮、藤架和前景叶缘，树层下方由前景层遮住。
        var win=[[440,139],[454,131],[471,144],[505,145],[530,151],[539,157],[550,163],[560,168],[564,166],[566,154],[567,126],[572,117],[611,117],[635,142],[650,153],[655,159],[647,164],[641,171],[636,178],[631,189],[623,195],[619,198],[608,198],[603,194],[596,195],[591,200],[590,210],[573,210],[570,196],[561,194],[554,201],[547,209],[534,204],[512,192],[488,185],[471,184],[452,186],[434,188],[420,188],[414,186],[411,176],[418,166],[426,158],[441,157]];
        function erase(l,p,r){d.activeLayer=l;sel(p,r);d.selection.clear();d.selection.deselect();}
        erase(bg,win,.31);
        erase(bg,rect(577,60,693,110),.25);
        mount('D03 菜园主枝和栅栏',bg);
        var sky=top(bg.duplicate());
        sky=put(sky,A,607,5,684,55,391,103,364,246,.32);
        sky=put(sky,A,607,5,684,55,568,55,182,125,.45);
        mount('D00 天空与日轮底色',sky);
        A.remove();Q.remove();
        var ids=['D00','D01','D02','D03','D04','D05','D06'];
        for(i=0;i<ids.length;i++){var l=top(map[ids[i]]);l.visible=true;log(l.name+' '+l.bounds.join(','));}
        if(d.layers.length!==ids.length)throw Error('layer count '+d.layers.length);
        var opt=new PhotoshopSaveOptions();opt.layers=true;opt.embedColorProfile=true;opt.maximizeCompatibility=true;
        d.saveAs(File(out+'/立秋_菜园茄子.psd'),opt,true,Extension.LOWERCASE);
        function proof(n){d.saveAs(File(qc+n+'.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);}
        proof('garden');
        for(i=0;i<ids.length;i++) map[ids[i]].visible=(i===0||i===3);
        proof('gardenBG');log('READY');
    }catch(e){log(e.toString()+' line '+e.line);log('ERROR');}
    finally{
        if(d)d.close(SaveOptions.DONOTSAVECHANGES);
        if(src&&own)src.close(SaveOptions.DONOTSAVECHANGES);
        app.preferences.rulerUnits=units;app.displayDialogs=dialogs;
    }
})();
