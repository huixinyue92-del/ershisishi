app.exitAfterLaunchAndEval = true;
(function () {
    var delivery = 'D:/二十四食/二十四食_全片动作修订_v3_交付';
    var work = 'D:/二十四食/全片连续动作_v1_20261201/v20雨水分件';
    var source = File(delivery + '/二十四食_全片动作修订_v19_立春分件.aep');
    var target = File(delivery + '/二十四食_全片动作修订_v20_雨水分件.aep');
    var masterName = '二十四食｜v20 完整制作';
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
    var rainName='03 雨水｜奶奶倾勺下馄饨',grainName='07 谷雨｜提起香椿沥水';
    var rigFile=File(work+'/qc/bind.aep');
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
                if (/勺口路径$|^CTRL 持刀手腕｜Duik$|^CTRL 双手捧饼到嘴边$/.test(layer.name)) {
                    var n=tr(layer,'Position').numKeys;
                    if (n) controllers.push(layer.name+' '+n);
                }
            }
        }
        walk(master);
        // Confirm that every shortcut in the navigation panel leads to an active layer.
        var locators = [
            [0,"01 片头｜祖孙对话 · 展开控制器按 U",2,"CTRL 女孩｜抬手手腕 · Duik"],
            [0,"01 片头｜祖孙对话 · 展开控制器按 U",1,"CTRL 奶奶｜指窗手腕 · Duik"],
            [0,"立春 A｜松筷落豆芽",1,"CTRL 奶奶持筷｜Duik"],
            [0,"立春 A｜松筷落豆芽",6,"P03 豆芽｜松筷后停在饼上"],
            [0,"立春 B｜伸手扶住饼沿",1,"CTRL 女孩扶边｜Duik"],
            [0,"立春 C｜祖孙四手卷饼",1,"CTRL 卷边向前推"],
            [0,"立春 C｜祖孙四手卷饼",2,"CTRL 奶奶近手｜Duik"],
            [0,"立春 C｜祖孙四手卷饼",3,"CTRL 奶奶远手｜Duik"],
            [0,"立春 C｜祖孙四手卷饼",4,"CTRL 女孩扶边｜Duik"],
            [0,"立春 C｜祖孙四手卷饼",5,"CTRL 女孩近手｜Duik"],
            [0,"立春 D｜捧饼轻咬与咀嚼",1,"CTRL 双手捧饼到嘴边"],
            [0,"立春 D｜捧饼轻咬与咀嚼",9,"P01 春饼与馅料"],
            [0,"立春 D｜捧饼轻咬与咀嚼",16,"F02 张嘴与咬合"],
            [0,"立春 D｜捧饼轻咬与咀嚼",17,"F04 抿嘴轻嚼"],
            [0,"03 雨水｜奶奶倾勺下馄饨",1,"CTRL 奶奶持汤勺｜Duik"],
            [0,"03 雨水｜奶奶倾勺下馄饨",2,"CTRL 奶奶扶锅｜Duik"],
            [0,"03 雨水｜奶奶倾勺下馄饨",22,"G01 奶奶头部与发髻"],
            [0,"03 雨水｜奶奶倾勺下馄饨",17,"F01 荠菜馄饨左"],
            [0,"03 雨水｜奶奶倾勺下馄饨",16,"F02 荠菜馄饨右"],
            [0,"03 雨水｜汤面近景",1,"汤面缓推｜入水后的两只馄饨"],
            [0,"03 雨水｜馄饨浮起",10,"F01 荠菜馄饨左"],
            [0,"03 雨水｜馄饨浮起",9,"F02 荠菜馄饨右"],
            [17155,"雨水女孩_8秒连续进食_脸颊修订_v2",36,"R02_CTL_腕与手勺_200帧"],
            [17155,"雨水女孩_8秒连续进食_脸颊修订_v2",13,"R02_嘴型_闭口咀嚼_200帧路径"],
            [13162,"R03_奶奶完整肩袖托梨_48帧",4,"完整握梨手与梨_同一腕锚不分离"],
            [13606,"R04_春分_奶奶连续剥笋衣落盘_原生85帧",11,"腕_CTL_手与一片笋衣共用_85帧"],
            [17473,"动作源_v2_清明揉团",94,"ACT_WRIST"],
            [0,"07 谷雨｜提起香椿沥水",1,"CTRL 奶奶提漏勺｜Duik"],
            [0,"07 谷雨｜提起香椿沥水",19,"水滴 2｜离开漏孔"],
            [0,"07 谷雨｜提起香椿沥水",25,"K01 小时看向漏勺"],
            [0,"07 谷雨｜提起香椿沥水",32,"P02 香椿嫩芽"],
            [18690,"动作源_v2_谷雨翻炒",50,"ACT_WRIST"],
            [25669,"立夏｜祖孙的头、身体、手臂与 Duik",7,"CTRL 女孩｜右手腕"],
            [25669,"立夏｜祖孙的头、身体、手臂与 Duik",9,"CTRL 奶奶｜手腕"],
            [17835,"动作源_v2_小满采菜",65,"ACT_WRIST"],
            [25529,"芒种农民｜Duik 四肢和抱麦",15,"CTRL 骨盆｜起身重心"],
            [25529,"芒种农民｜Duik 四肢和抱麦",13,"CTRL 麦束｜双手共用"],
            [25778,"芒种｜奶奶推碗，女孩抬手回应",4,"CTRL 奶奶｜推碗手腕"],
            [25860,"夏至｜奶奶带动石磨、颗粒小麦和落面粉｜Duik",24,"CTRL 上磨盘｜推柄弧线"],
            [26356,"夏至｜Duik 腕部、筷子与三股面条",4,"CTRL 手腕｜Duik 持筷"],
            [17737,"动作源_v2_小暑扶瓜",45,"ACT_WRIST"],
            [26000,"大暑｜西瓜、刀、腕部及 Duik",6,"大暑 CTRL 持刀腕"],
            [28805,"大暑｜瓜角与两只手的可编辑接力",3,"瓜角｜同一块从案板走到两手之间"],
            [26432,"立秋｜持勺 Duik、勺内余量与流动蘸料",6,"CTRL 持勺手腕｜Duik"],
            [17230,"动作源_v2_处暑举藕",93,"ACT_WRIST"],
            [18792,"动作源_v2_白露按壳",68,"ACT_WRIST"],
            [14839,"R16_秋分_饭碗落桌与小时闻香_原生140帧",3,"原画｜完整坐姿、双手与落稳的新米饭"],
            [18912,"动作源_v2_寒露递栗",69,"ACT_WRIST"],
            [18179,"动作源_v2_霜降放柿",57,"ACT_WRIST"],
            [26844,"立冬｜持刀 Duik、扶菜手与切入点",3,"CTRL 持刀手腕｜Duik"],
            [18059,"动作源_v2_小雪尝糍粑",67,"ACT_WRIST"],
            [18550,"动作源_v2_大雪吹勺",87,"ACT_WRIST"],
            [26590,"冬至｜奶奶与爷爷的逐层原画与 Duik",7,"奶奶｜勺口路径"],
            [26652,"冬至｜女孩的逐层原画与 Duik",2,"女孩｜勺口路径"],
            [17619,"动作源_v2_小寒持勺",67,"ACT_WRIST"],
            [18287,"动作源_v2_大寒送糕",53,"ACT_WRIST"],
            [16413,"片尾｜想一想｜小时托腮，想起桌上的春饼",3,"完整原画"],
            [27417,"片尾｜托饼、接稳、松手",2,"CTRL｜春饼托手向奶奶落稳"]
        ];
        var passed=0;
        for (var a=0; a<locators.length; a++) {
            var r=locators[a], c=r[0]?project.itemByID(r[0]):null;
            if (!(c instanceof CompItem) || c.name!==r[1]) c=findMaster(r[1]);
            if (!seen[c.id] || c.numLayers<r[2] || c.layer(r[2]).name!==r[3] || c.layer(r[2]).locked) {
                report('请复核定位 '+(a+1)+' '+r[1]+' '+r[3]);
            } else passed++;
        }
        report('动作入口核验 '+passed+' / '+locators.length+'。');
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
        require(visited===337, '媒体数量异常 '+visited);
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
        var parts=0, ik=0, keys=0, exp=0, rows=[], psdParts={};
        for(var i=1;i<=c.numLayers;i++){
            var l=c.layer(i), fx=l.property('ADBE Effect Parade');
            require(!fx || !fx.property('ADBE Displacement Map'), '旧位移 '+l.name);
            if(fx && fx.property('Pseudo/DUIK 2layer ik')) ik++;
            if (l.source && l.source.file) {
                require(l.source.mainSource.isStill && /\.psd$/i.test(l.source.file.fsName), '分件来源 '+l.name);
                if(!psdParts[l.source.id])parts++;
                psdParts[l.source.id]=true;
            }
            var props=['Position','Rotate Z','Scale','Opacity'], cols=[];
            for (var a=0; a<4; a++){
                var prop=tr(l,props[a]);
                if(prop.expressionEnabled){
                    exp++;
                    for(var b=0;b<frame(c.duration);b++) prop.valueAtTime(b/25,false);
                    require(!prop.expressionError,'表达式错误 '+l.name+' '+prop.expressionError);
                }
                if(prop.numKeys){cols.push(['位置','旋转','缩放','不透明度'][a]+' '+prop.numKeys);keys+=prop.numKeys;}
            }
            if(cols.length)rows.push(i+'   '+l.name+'   '+cols.join('，'));
        }
        report(c.name+' ID '+c.id+'  '+parts+' 个分件，'+ik+' 组 IK，'+keys+' 枚变换关键帧\n'+rows.join('\n'));
        return [parts,ik,keys,exp];
    }
    function connect(term,srcId,partIndex,sequenceId,shotIndex,oldID,rig,bundle){
        var l=master.layer('分镜｜'+term);
        require(l.enabled&&l.source.id===srcId,'分镜引用 '+term);
        var wrap=l.source.duplicate();wrap.name='v20｜'+term+'画面';wrap.parentFolder=bundle;
        var root=wrap.layer(partIndex);
        require(root.enabled&&root.source.id===sequenceId,'原生动作 '+term);
        var seq=root.source.duplicate();seq.name='v20｜'+term+'连续动作';seq.parentFolder=bundle;
        var action=seq.layer(shotIndex);
        require(action.source.id===oldID&&frame(action.outPoint-action.inPoint)===frame(rig.duration),'时长 '+term);
        require(rig.width===action.source.width&&rig.height===action.source.height,'画布 '+term);
        action.replaceSource(rig,false);action.name=rig.name;
        if(term==='雨水'){
            require(seq.layer(2).source.id===10004,'原锅内近景');
            var close=findMaster('03 雨水｜汤面近景');
            seq.layer(2).replaceSource(close,false);seq.layer(2).name=close.name;
        }
        root.replaceSource(seq,false);root.name='进入'+term+'｜角色与道具分层';
        for(var j=partIndex-1;j>=1;j--){require(!wrap.layer(j).enabled,'旧题签被启用');wrap.layer(j).locked=false;wrap.layer(j).remove();}
        l.replaceSource(wrap,false);
        report(term+' 接入 '+rig.name+' '+frame(l.inPoint)+' 至 '+frame(l.outPoint)+' 帧（不含结束帧）');
    }
    function proof(name,start,duration){
        var dir=work+'/qc/'+name, f=Folder(dir);
        if(!f.exists)f.create();
        var clip=project.items.addComp('验收 '+name,1920,1080,1,duration,25);
        var l=clip.layers.add(master);l.startTime=-start;l.inPoint=0;l.outPoint=duration;
        var picture=project.renderQueue.items.add(clip).outputModule(1), presets=picture.templates;
        for(var t=0;t<presets.length;t++)if(/TIFF/.test(presets[t])){picture.applyTemplate(presets[t]);break;}
        require(t<presets.length,'TIFF preset');
        picture.file=File(dir+'/open_[#####].tif');
        var sound=project.renderQueue.items.add(clip).outputModule(1);
        sound.applyTemplate('AIFF 48kHz');sound.file=File(dir+'/mix.aif');
    }
    app.beginSuppressDialogs();
    try{
        require(!app.project.file&&!app.project.numItems,'请在独立实例中运行');
        project=app.open(source);ownsProject=true;
        var old=findMaster('二十四食｜v19 完整制作'), data={captions:{}};
        for(var i=1;i<=old.numLayers;i++){
            var x=old.layer(i);
            if(/^人声｜/.test(x.name))data.captions[x.name.split('｜')[1]]={start:x.startTime};
        }
        master=old.duplicate();master.name=masterName;
        require(frame(master.duration)===4665&&master.frameRate===25&&master.width===1920&&master.height===1080,'全片规格');
        var opt=new ImportOptions(rigFile);opt.importAs=ImportAsType.PROJECT;
        var bundle=project.importFile(opt);bundle.name='02 v20｜雨水与谷雨';
        var rain=findMaster(rainName),grain=findMaster(grainName);
        connect('雨水',30824,5,12589,3,9861,rain,bundle);
        connect('谷雨',30749,7,14013,2,13928,grain,bundle);
        while(project.renderQueue.numItems)project.renderQueue.item(1).remove();
        master.openInViewer();master.time=438/25;
        for(i=1;i<=master.numLayers;i++)master.layer(i).selected=false;
        master.layer('分镜｜雨水').selected=true;
        grain.openInViewer();grain.time=23/25;
        rain.openInViewer();rain.time=38/25;rain.layer(1).selected=true;tr(rain.layer(1),'Position').selected=true;
        project.save(target);report('全片工程已另存，开始重开验收。');
        project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        project=app.open(target);master=findMaster(masterName);
        var a=master.layer('分镜｜雨水').source.layer(1).source,b=master.layer('分镜｜谷雨').source.layer(1).source;
        require(a.layer(1).source.id===17155&&a.layer(2).source.name==='03 雨水｜汤面近景'&&b.layer(1).source.id===13980,'原分镜未保留');
        require(frame(a.layer(1).inPoint)===100&&frame(a.layer(1).outPoint)===300&&frame(b.layer(1).inPoint)===50,'切点');
        var girl=a.layer(1).source;
        require(girl.numLayers===44&&tr(girl.layer(36),'Position').numKeys===200&&tr(girl.layer(13),'Opacity').numKeys===200,'女孩绑定');
        require(a.layer(3).source.name===rainName&&b.layer(2).source.name===grainName,'新动作层');
        var r=inspectRig(a.layer(3).source),g=inspectRig(b.layer(2).source);
        require(r[0]===16&&g[0]===12&&r[1]===2&&g[1]===1&&r[2]+g[2]===1085&&r[3]+g[3]===15,'分件或绑定异常 '+r.join(',')+' '+g.join(','));
        report('两个动作合成使用 28 个 PSD 分件、3 组 Duik 双层 IK、1085 个变换关键帧（含沿用的特效）、15 个变换表达式。');
        var shot=a.layer(2).source,broth=shot.layer(1).source;
        var rk=inspectRig(broth),cameraKeys=tr(shot.layer(1),'Position').numKeys+tr(shot.layer(1),'Scale').numKeys;
        require(cameraKeys===6&&frame(shot.duration)===25&&tr(broth.layer(9),'Position').numKeys===7,'汤面动作');
        for(var id=9;id<=10;id++){
            var start=tr(broth.layer(id),'Position').valueAtTime(0,false);
            var last=tr(a.layer(3).source.layer(id+7),'Position').valueAtTime(74/25,false);
            require(Math.abs(start[0]-last[0])<.001&&Math.abs(start[1]-last[1])<.001,'馄饨位置断开');
        }
        report('汤面近景 25 帧。两只馄饨的位置均接续上镜末帧。构图 6 个变换关键帧，锅内合成 '+rk[2]+' 个变换关键帧。');
        report('女孩 44 层进食合成及谷雨后 80 帧保持原引用。');
        verify(data);
        report('READY '+target.fsName);
        try{proof('rainFinal',16,12);proof('grainFinal',44.2,5.2);project.renderQueue.render();}
        catch(e){var err=File(work+'/qc/renderError.log');err.open('w');err.writeln(e.toString()+' '+e.line);err.close();}
    }catch(e){report('ERROR '+e.toString()+' line '+e.line);}
    finally{
        if(ownsProject)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        app.endSuppressDialogs(false);log.close();
    }
})();
