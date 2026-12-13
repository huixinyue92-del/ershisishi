app.exitAfterLaunchAndEval = true;
(function () {
    var delivery = 'D:/二十四食/二十四食_全片动作修订_v3_交付';
    var work = 'D:/二十四食/全片连续动作_v1_20261201/v18片头分件';
    var source = File(delivery + '/二十四食_全片动作修订_v17_竖题与旁白.aep');
    var target = File(delivery + '/二十四食_全片动作修订_v18_片头分件.aep');
    var masterName = '二十四食｜v18 完整制作';
    var fps = 25;
    var project, master, folder, ownsProject = false;
    var log = File(work + '/关键帧验收.txt');
    log.encoding = 'UTF-8';
    log.open('w');
    function report(line) {
        log.writeln(line);
        log.close();
        log.open('a');
    }

    // Local frame in, exclusive out, center on 1920x1080, reversed ink, action.
    var cues = [
        ['立春', 72, 123, 157, 234, false, '祖孙合手卷饼'],
        ['雨水', 29, 74, 210, 209, false, '馄饨落锅后、蒸汽升起'],
        ['惊蛰', 45, 100, 584, 264, true, '梨伞撑开'],
        ['春分', 8, 60, 620, 470, true, '竹笋从地面探出'],
        ['清明', 12, 58, 1745, 455, false, '祖孙一起揉青团'],
        ['谷雨', 59, 116, 134, 176, false, '锅里的蛋饼翻动'],
        ['立夏', 7, 55, 1792, 443, false, '祖孙剥蚕豆，豆子入碗'],
        ['小满', 52, 106, 162, 317, false, '小时尝到苦味'],
        ['芒种', 10, 57, 1398, 469, false, '麦束抱离地面'],
        ['夏至', 75, 135, 1803, 420, false, '筷子挑起第一缕面'],
        ['小暑', 6, 53, 1615, 858, false, '藤架上摘瓜'],
        ['大暑', 46, 98, 949, 198, true, '切开的瓜瓤朝向镜头'],
        ['立秋', 80, 140, 199, 431, false, '勺沿淌下酱汁'],
        ['处暑', 9, 58, 1702, 829, true, '藕节从泥下显出'],
        ['白露', 3, 49, 1716, 435, false, '露珠沿着叶尖滑下'],
        ['秋分', 28, 88, 1750, 435, false, '米饭落桌，小时俯身闻香'],
        ['寒露', 85, 146, 1787, 431, false, '奶奶把栗子递入掌心'],
        ['霜降', 10, 63, 1396, 584, false, '柿子在枝头轻晃'],
        ['立冬', 8, 52, 152, 229, false, '抬刀后落在案板上'],
        ['小雪', 7, 56, 328, 296, false, '祖孙身旁的木杵交替落下'],
        ['大雪', 14, 60, 1213, 538, false, '汤勺靠近碗口'],
        ['冬至', 28, 87, 1510, 168, true, '奶奶舀起第一勺汤圆'],
        ['小寒', 31, 78, 334, 481, false, '奶奶掀开菜饭锅'],
        ['大寒', 23, 80, 461, 273, false, '笼盖抬起，白汽散开']
    ];
    var rigName='01 片头｜祖孙对话 · 展开控制器按 U';
    var openName='OPEN｜片头：今天吃什么';
    var rigFile=File(delivery+'/片头_祖孙对话_独立绑定_v18.aep');
    function require(ok,msg){ if(!ok) throw Error(msg); }
    function frame(t){ return Math.round(t*fps); }
    function tr(l,name){ return l.property('ADBE Transform Group').property('ADBE '+name); }
    function findMaster(name){
        for (var i=1; i<=project.numItems; i++){
            var item=project.item(i);
            if(item instanceof CompItem && item.name===name)return item;
        }
        throw Error('缺少 '+name);
    }
    function verify(data) {
        var seen = {}, comps = 0, controllers = [], visited = 0;
        var video = /\.(mp4|m4v|webm|mov|avi|mpg|mpeg|mxf|mkv|wmv)$/i;
        function walk(comp) {
            if (seen[comp.id]) return;
            seen[comp.id] = true;
            comps++;
            for (var i=1; i<=comp.numLayers; i++) {
                var layer = comp.layer(i);
                if (!layer.enabled) continue;
                var s = layer.source;
                if (s instanceof CompItem) walk(s);
                require(!/^字幕｜/.test(layer.name), '旧字幕仍可见 ' + layer.name);
                if (/勺口路径$|^CTRL 持刀手腕｜Duik$|^CTRL｜小时持饼腕部$/.test(layer.name)) {
                    var n=tr(layer,'Position').numKeys;
                    if (n) controllers.push(layer.name+' '+n);
                }
            }
        }
        walk(master);
        var prefix = Folder(delivery).fsName+'\\', files = {};
        for (var i=1; i<=project.numItems; i++) {
            var item=project.item(i);
            if (!(item instanceof FootageItem)) continue;
            require(!item.footageMissing, '离线素材 '+item.name);
            if (!item.file) continue;
            require(item.file.exists && (!item.hasVideo || item.mainSource.isStill), '移动或离线画面 '+item.name);
            var path=item.file.fsName;
            require(!video.test(path) && path.indexOf(prefix)===0, '媒体路径异常 '+path);
            files[path.substring(prefix.length)] = true;
        }
        var manifest=File(work+'/媒体路径.txt');
        manifest.encoding='UTF-8';
        manifest.open('w');
        for (var pathName in files) if(files.hasOwnProperty(pathName)) {
            manifest.writeln(pathName);
            visited++;
        }
        manifest.close();
        require(visited===331, '媒体数量异常 '+visited);
        var titles=0, captions=0, picture=[], sound=0, voice=[], last=0, glyphs=0;
        for (var j=1; j<=master.numLayers; j++) {
            var l=master.layer(j);
            if (l.hasAudio && l.audioEnabled) sound++;
            if (/^人声｜/.test(l.name)) {
                var id=l.name.split('｜')[1];
                require(Math.abs(l.startTime-data.captions[id].start)<.001, '重开音轨位置异常 '+id);
                voice.push([l.inPoint,l.outPoint,id]);
            }
            if (/^题签 /.test(l.name)) {
                require(tr(l,'Position').numKeys===2 && tr(l,'Opacity').numKeys===6, l.name+' 关键帧异常');
                require(frame(l.outPoint-l.inPoint)===frame(l.source.duration), '源时长异常 '+l.name);
                var expected=cues[titles], pos=tr(l,'Position').keyValue(2);
                var origin=frame(master.layer('分镜｜'+expected[0]).inPoint);
                require(l.name.split('｜')[1]===expected[0] && frame(l.inPoint)===origin+expected[1] &&
                    frame(l.outPoint)===origin+expected[2] && pos[0]===expected[3] && pos[1]===expected[4],
                    '题签时间或位置异常 '+l.name);
                titles++;
                for (var g=1; g<=l.source.numLayers; g++) {
                    var glyph=l.source.layer(g);
                    require(glyph instanceof TextLayer && glyph.enabled && tr(glyph,'Opacity').numKeys===2, glyph.name);
                    glyphs++;
                }
            } else if (/^字幕 /.test(l.name)) {
                require(l instanceof TextLayer && tr(l,'Opacity').numKeys===4, '非原生字幕 '+l.name);
                require(frame(l.inPoint)>=last, '重开字幕位置异常 '+l.name);
                last=frame(l.outPoint);
                captions++;
            } else if (l.source instanceof CompItem && l.enabled) {
                picture.push([frame(l.inPoint),frame(l.outPoint)]);
            }
        }
        picture.sort(function(a,b){return a[0]-b[0];});
        voice.sort(function(a,b){return a[0]-b[0];});
        var cursor=0;
        for (var n=0; n<picture.length; n++) {
            require(picture[n][0]===cursor,'镜头不连续 '+n);
            cursor=picture[n][1];
        }
        for (var v=1; v<voice.length; v++) require(voice[v][0]>=voice[v-1][1]-.001,'声音重叠 '+voice[v][2]);
        require(titles===24 && captions===64 && sound===58 && controllers.length>=7 &&
                picture.length===29 && cursor===4665 && voice.length===51, '交付复核异常 '+[titles,captions,sound,controllers.length,picture.length,cursor,voice.length].join(','));
        report('重开核验通过。主时间线 24 组竖题共 '+glyphs+' 个字层，192 枚位置和不透明度关键帧。');
        report('64 个原生单行字幕层，256 枚不透明度关键帧。58 条音轨，51 条配音依次播放。');
        report(comps+' 个启用的合成，29 个分镜及片头片尾，4665 帧。'+visited+' 个链接文件，视频片段 0，离线 0。');
        report('原生控制器抽核  '+controllers.join('，'));
    }
    function inspectRig(c) {
        var parts=0, ik=0, keys=0, exp=0, rows=[];
        for(var i=1;i<=c.numLayers;i++){
            var l=c.layer(i), fx=l.property('ADBE Effect Parade');
            require(!fx || !fx.property('ADBE Displacement Map'), '旧位移 '+l.name);
            if(fx && fx.property('Pseudo/DUIK 2layer ik')) ik++;
            if (l.source && l.source.file) {
                require(l.source.mainSource.isStill && /\.psd$/i.test(l.source.file.fsName), '分件来源 '+l.name);
                parts++;
            }
            var props=['Position','Rotate Z','Scale','Opacity'], cols=[];
            for (var a=0; a<4; a++){
                var prop=tr(l,props[a]);
                if(prop.expressionEnabled){
                    exp++;
                    for(var b=0;b<=150;b+=25) prop.valueAtTime(b/25,false);
                    require(!prop.expressionError,'表达式错误 '+l.name+' '+prop.expressionError);
                }
                if(prop.numKeys){cols.push(['位置','旋转','缩放','不透明度'][a]+' '+prop.numKeys);keys+=prop.numKeys;}
            }
            if(cols.length)rows.push(i+'   '+l.name+'   '+cols.join('，'));
        }
        require(ik===2 && parts===32 && keys>=440 && exp===10,'分件或绑定异常 '+[parts,ik,keys,exp].join(','));
        require(c.layer(1).name==='CTRL 奶奶｜指窗手腕 · Duik' && c.layer(2).name==='CTRL 女孩｜抬手手腕 · Duik','控制器图层顺序异常');
        require(tr(c.layer('G03 奶奶头部｜下颌轮廓固定'),'Scale').numKeys===0 && tr(c.layer('K03 女孩头部｜不缩放面颊'),'Scale').numKeys===0,'头部缩放');
        report('片头动作合成  '+c.name+'   ID '+c.id);
        report(parts+' 个 PSD 部件，'+ik+' 组 Duik 双层 IK，'+keys+' 枚变换关键帧，'+exp+' 个变换表达式。');
        report(rows.join('\n'));
    }
    function openShot(c){
        master.openInViewer();master.time=89/25;
        c.openInViewer();c.time=89/25;
        for (var i=1;i<=c.numLayers;i++)c.layer(i).selected=(i<=2);
        tr(c.layer(1),'Position').selected=true;
    }
    function queueProof(){
        var dir=work+'/qc/master', f=Folder(dir);
        if(!f.exists)f.create();
        var clip=project.items.addComp('验收片头',1920,1080,1,8,25);
        var l=clip.layers.add(master);l.outPoint=8;
        var picture=project.renderQueue.items.add(clip).outputModule(1), presets=picture.templates;
        for(var t=0;t<presets.length;t++)if(/TIFF/.test(presets[t])){picture.applyTemplate(presets[t]);break;}
        require(t<presets.length,'TIFF preset');
        picture.file=File(dir+'/open_[#####].tif');
        var sound=project.renderQueue.items.add(clip).outputModule(1);
        sound.applyTemplate('AIFF 48kHz'); sound.file=File(dir+'/mix.aif');
        project.save(File(work+'/qc/verify.aep'));
    }

    app.beginSuppressDialogs();
    try {
        require(!app.project.file && !app.project.numItems,'请在独立实例中运行');
        project=app.open(source); ownsProject=true;
        var old=findMaster('二十四食｜v17 完整制作'), data={captions:{}};
        for(var j=1;j<=old.numLayers;j++){
            var x=old.layer(j);
            if(/^人声｜/.test(x.name))data.captions[x.name.split('｜')[1]]={start:x.startTime};
        }
        master=old.duplicate();master.name=masterName;
        require(frame(master.duration)===4665 && master.frameRate===fps && master.width===1920 && master.height===1080,'源工程规格异常');
        var op=master.layer(openName);
        require(frame(op.inPoint)===0 && frame(op.outPoint)===200 && op.source.id===30859,'片头引用异常');
        var wrapper=op.source.duplicate(), base=wrapper.layer(6);
        require(base.enabled && base.source.id===15929,'旧分镜异常');
        var block=base.source.duplicate();
        require(block.numLayers===4 && block.layer(1) instanceof TextLayer,'片名图层异常');
        var options=new ImportOptions(rigFile);
        options.importAs=ImportAsType.PROJECT;
        var bundle=project.importFile(options);
        var rig=findMaster(rigName);
        report('已载入独立手臂绑定与 PS 部件。');
        if(bundle instanceof FolderItem){
            bundle.name='00 v18｜片头制作';
            wrapper.parentFolder=bundle;block.parentFolder=bundle;rig.parentFolder=bundle;
        }
        block.name='v18｜祖孙动作与四字片名';wrapper.name='v18｜片头画面';
        block.layer(4).remove(); block.layer(3).remove();
        var anim=block.layers.add(rig);anim.moveToEnd();anim.outPoint=160/fps;
        tr(anim,'Scale').setValue([100.65,100.65]);
        base.replaceSource(block,false);base.name='进入片头｜祖孙与片名';
        for(var i=5;i>=1;i--){require(!wrapper.layer(i).enabled,'历史层仍启用');wrapper.layer(i).locked=false;wrapper.layer(i).remove();}
        op.replaceSource(wrapper,false);
        require(frame(op.outPoint)===200 && op.enabled,'覆盖时长');
        while(project.renderQueue.numItems) project.renderQueue.item(1).remove();
        for(i=1;i<=master.numLayers;i++)master.layer(i).selected=false;
        op.selected=true;openShot(rig);
        project.save(target);report('全片工程已另存，开始重开验收。');
        project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        project=app.open(target);master=findMaster(masterName);
        var child=master.layer(openName).source.layer(1).source;
        require(child.numLayers===3 && child.layer(1) instanceof TextLayer && child.layer(3).enabled && child.layer(3).source.name===rigName,'动作合成未接入');
        inspectRig(child.layer(3).source);
        verify(data);
        report('READY '+target.fsName);
        queueProof();
    }catch(e){ report('ERROR '+e.toString()+' line '+e.line); }
    finally{
        if(ownsProject)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        app.endSuppressDialogs(false);log.close();
    }
})();
