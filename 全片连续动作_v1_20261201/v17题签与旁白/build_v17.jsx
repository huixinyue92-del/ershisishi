app.exitAfterLaunchAndEval = true;
(function () {
    var delivery = 'D:/二十四食/二十四食_全片动作修订_v3_交付';
    var work = 'D:/二十四食/全片连续动作_v1_20261201/v17题签与旁白';
    var source = File(delivery + '/二十四食_全片动作修订_v16_竖排题签关键帧.aep');
    var target = File(delivery + '/二十四食_全片动作修订_v17_竖题与旁白.aep');
    var masterName = '二十四食｜v17 完整制作';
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
    // First and last sustained speech in the linked WAV, in hundredths of a second.
    var speech = {
        OP01_0: [17, 161],
        OP02_0: [20, 250],
        JQ01A_0: [18, 142],
        JQ01B_0: [19, 215],
        JQ02A_0: [19, 109],
        JQ02C_0: [18, 279],
        JQ03B_0: [18, 264],
        JQ04A_0: [19, 165],
        JQ04B_0: [19, 233],
        JQ05A_0: [19, 141],
        JQ05B_0: [19, 274],
        JQ06A_0: [19, 122],
        JQ06B_0: [20, 193],
        JQ07A_0: [18, 170],
        JQ07B_0: [18, 218],
        JQ08A_0: [20, 140],
        JQ08B_0: [20, 204],
        JQ09A_0: [18, 142],
        JQ09B_0: [18, 278],
        JQ10A_0: [19, 137],
        JQ10B_0: [19, 273],
        JQ11A_0: [19, 151],
        JQ11B_0: [19, 225],
        JQ12A_0: [19, 129],
        JQ12B_0: [19, 197],
        JQ13A_0: [19, 151],
        JQ13B_0: [18, 303],
        JQ14A_0: [20, 255],
        JQ15A_0: [19, 126],
        JQ15B_0: [20, 265],
        JQ16B_0: [19, 357],
        JQ17A_0: [22, 202],
        JQ17B_0: [20, 232],
        JQ18A_0: [19, 214],
        JQ18B_0: [19, 220],
        JQ19A_0: [20, 119],
        JQ19B_0: [19, 334],
        JQ20A_0: [16, 143],
        JQ20B_0: [19, 234],
        JQ21A_0: [19, 156],
        JQ21B_0: [19, 298],
        JQ22A_0: [19, 179],
        JQ22B_0: [19, 323],
        JQ23A_0: [18, 228],
        JQ23B_0: [18, 320],
        JQ24A_0: [19, 245],
        JQ24B_0: [20, 278],
        END01_0: [18, 267],
        END02_0: [17, 190],
        END02_1: [21, 249],
        END03_0: [19, 522]
    };
    // Break only at a spoken pause with time to read both clauses.
    var breaks = {
        JQ02C_0: [122], JQ05B_0: [156], JQ09B_0: [119], JQ10B_0: [157],
        JQ16B_0: [152], JQ19B_0: [130], JQ21B_0: [145], JQ22B_0: [172],
        JQ23B_0: [149], JQ24B_0: [165], END01_0: [150], END03_0: [143, 315]
    };

    function frame(t) { return Math.round(t * fps); }
    function tr(layer, prop) { return layer.property('ADBE Transform Group').property('ADBE ' + prop); }
    function docProp(layer) { return layer.property('ADBE Text Properties').property('ADBE Text Document'); }
    function clearKeys(prop) {
        for (var i = prop.numKeys; i > 0; --i) prop.removeKey(i);
    }
    function require(ok, msg) { if (!ok) throw Error(msg); }
    function findMaster(name) {
        for (var i = 1; i <= project.numItems; i++) {
            var item = project.item(i);
            if (item instanceof CompItem && item.name === name) return item;
        }
        throw Error(name + ' missing');
    }

    function alphaKeys(layer, frames, values) {
        var opacity = tr(layer, 'Opacity');
        clearKeys(opacity);
        for (var i = 0; i < frames.length; i++) {
            opacity.setValueAtTime(frames[i] / fps, values[i]);
            opacity.setInterpolationTypeAtKey(i + 1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
        }
    }
    function setText(layer, font, size, fill, edge, width, tracking) {
        var prop = docProp(layer), d = prop.value;
        d.font = font;
        d.fontSize = size;
        d.justification = ParagraphJustification.CENTER_JUSTIFY;
        d.tracking = tracking;
        d.applyFill = true;
        d.fillColor = fill;
        d.applyStroke = width > 0;
        if (width > 0) {
            d.strokeColor = edge;
            d.strokeWidth = width;
            d.strokeOverFill = false;
        }
        prop.setValue(d);
        require(prop.value.font === font, '缺字体 ' + font);
    }
    function center(layer, x, y) {
        var r = layer.sourceRectAtTime(layer.inPoint, false);
        tr(layer, 'Anchor Point').setValue([r.left + r.width / 2, r.top + r.height / 2]);
        tr(layer, 'Position').setValue([x,y]);
        return r;
    }
    function softShadow(layer) {
        var effect = layer.property('ADBE Effect Parade').addProperty('ADBE Drop Shadow');
        effect.property(1).setValue([.095, .042, .021, 1]);
        effect.property(2).setValue(150);
        effect.property(3).setValue(180);
        effect.property(4).setValue(2.2);
        effect.property(5).setValue(6);
    }
    var ink = [.226, .111, .058], cream = [1, .9686, .88], edge = [.154, .075, .043];

    function makeTitle(index, chapter, layer) {
        var cue = cues[index], term = cue[0], dish = chapter.source.name.split('｜').pop();
        if (term === '芒种') dish = '';
        if (term === '夏至') dish = '新麦面';
        var start = frame(chapter.inPoint) + cue[1], end = frame(chapter.inPoint) + cue[2];
        require(end <= frame(chapter.outPoint) && end - start >= 38, term + ' 超出镜头');
        var duration = (end - start) / fps;
        var art = project.items.addComp('竖题｜' + term + (dish ? ' · ' + dish : ''), 240, 300, 1, duration, fps);
        art.parentFolder = folder;
        var light = cue[5], compact = /立夏|寒露|谷雨/.test(term);
        function column(word, main) {
            var gap = main ? 84 : 53;
            var x = main ? (dish ? 151 : 120) : 74;
            var first = main ? 105 : 150 - gap * (word.length - 1) / 2 + 8;
            for (var i = word.length - 1; i >= 0; --i) {
                var glyph = art.layers.addText(word.charAt(i));
                glyph.name = word + '｜第' + (i + 1) + '字';
                setText(glyph, main ? 'STXinwei' : 'KaiTi', main ? 85 : 50,
                        light ? cream : ink, light ? edge : cream, light ? 4.6 : 2.1, 0);
                center(glyph, x, first + i * gap);
                if (light) softShadow(glyph);
                var delay = main ? i * 2 : 4 + i;
                alphaKeys(glyph, [delay, delay + 6], [0, 100]);
            }
        }
        column(dish, false);
        column(term, true);
        layer.replaceSource(art, false);
        layer.startTime = start / fps;
        layer.inPoint = start / fps;
        layer.outPoint = end / fps;
        layer.label = 9;
        layer.comment = cue[6] + '。按 U 查看进出关键帧，双击调整节气和菜名。';
        tr(layer, 'Anchor Point').setValue([120,150]);
        var scale = compact ? 91 : 100;
        tr(layer, 'Scale').setValue([scale,scale]);
        var at = tr(layer, 'Position');
        at.setValueAtTime(start / fps, [cue[3], cue[4]-8]);
        at.setValueAtTime((start + 11) / fps, [cue[3], cue[4]]);
        at.setTemporalEaseAtKey(2, [new KeyframeEase(0, 70)], [new KeyframeEase(0, 33)]);
        alphaKeys(layer, [start,start+3,start+8,end-10,end-5,end-1], [0,55,100,100,56,0]);
        report(layer.name + ' ' + dish + '  ' + layer.inPoint.toFixed(2) + '–' + layer.outPoint.toFixed(2)
            + '  ' + cue[6] + '  [' + cue[3] + ', ' + cue[4] + ']');
    }

    // Preserve all nested artwork, Duik controllers and the archived edit.
    // Each copy shares its art only, so the new captions can live on the main timeline.
    function gather() {
        var data = {titles:[], captions:{}, voices:{}, terms:{}, music:null, card:0};
        for (var i = 1; i <= master.numLayers; i++) {
            var l = master.layer(i);
            if (/^题签 /.test(l.name)) data.titles.push(l);
            if (/^人声｜/.test(l.name)) data.voices[l.name.split('｜')[1]] = l;
            if (/^配乐｜/.test(l.name)) data.music = l;
            if (/^END_THEME/.test(l.name)) {
                data.captions.END03_0 = {start:l.startTime + .24, limit:l.outPoint,
                    text:'跟着节气吃饭，把时令端上餐桌，把手艺传给下一双手。'};
                data.card = frame(l.startTime) + 64;
            }
            if (!/^(分镜｜|OPEN｜|END_HANDOFF｜|END_REFLECT｜)/.test(l.name)) continue;
            if (/^分镜｜/.test(l.name)) data.terms[l.name.substring(3)] = l;
            var nested = l.source.duplicate();
            nested.parentFolder = folder;
            nested.name = 'v17｜' + l.source.name.replace(/^V5_/, '').replace(/ \d+$/, '');
            var n = 0;
            for (var j = nested.numLayers; j >= 1; j--) {
                var sub = nested.layer(j);
                if (!sub.enabled || !/^字幕｜/.test(sub.name)) continue;
                var id = sub.name.split('｜')[1];
                require(!data.captions[id], '重复字幕 ' + id);
                data.captions[id] = {start:l.startTime + sub.inPoint, limit:l.outPoint, text:docProp(sub).value.text};
                sub.enabled = false;
                n++;
            }
            require(n > 0, '无字幕 ' + nested.name);
            l.replaceSource(nested, false);
        }
        require(data.titles.length === 24 && data.music && data.card, '版本结构不符');
        return data;
    }

    function captionText(line, parts) {
        var sentence = line.replace(/[，。]$/, '').replace(/‘/g,'“').replace(/’/g,'”');
        if (parts === 1) return [sentence];
        if (parts === 3) return sentence.split('，');
        var comma = sentence.indexOf('原来，') === 0 ? sentence.lastIndexOf('，') : sentence.indexOf('，');
        require(comma > 0, '分句异常 ' + line);
        return [sentence.substring(0,comma), sentence.substring(comma + 1)];
    }
    function addCaption(id, text, start, end, card) {
        var layer = master.layers.addText(text);
        layer.name = '字幕 ' + id + '｜' + text;
        layer.label = 14;
        layer.startTime = start / fps;
        layer.inPoint = start / fps;
        layer.outPoint = end / fps;
        var paper = start >= card;
        setText(layer, 'MicrosoftYaHei', 46, paper ? ink : cream, edge, paper ? 0 : 5, 22);
        var rect = center(layer, 960, 1000);
        if (!paper) softShadow(layer);
        require(rect.width < 1480 && rect.height < 64 && end - start >= 24, '阅读范围异常 ' + text);
        var f = [start, start + 3, end - 4, end - 1];
        var v = [0,100,100,0];
        // Keep the same baseline and a continuous caption across the closing paper cut.
        if (start < card && end > card) {
            var prop = docProp(layer), white = prop.value;
            prop.setValueAtTime(start / fps, white);
            var brown = prop.value;
            brown.fillColor = ink;
            brown.applyStroke = false;
            prop.setValueAtTime(card / fps, brown);
            var shade = layer.property('ADBE Effect Parade').property(1).property(2);
            shade.setValueAtTime((card-1)/fps, 150);
            shade.setValueAtTime(card/fps, 0);
        }
        alphaKeys(layer, f, v);
        return layer;
    }
    function alignVoice(data) {
        var count = 0, moved = 0, lines = [], intervals = [], keys = [];
        for (var id in data.voices) {
            if (!data.voices.hasOwnProperty(id)) continue;
            var audio = data.voices[id], cue = data.captions[id], range = speech[id];
            require(cue && range && audio.audioEnabled && audio.stretch === 100 &&
                audio.source.name === id+'.wav' && Math.abs(audio.inPoint-audio.startTime)<.001, '音轨异常 ' + id);
            var start = frame(cue.start)/fps, changed = Math.abs(audio.startTime-start) > .001;
            if (changed) moved++;
            if (id === 'OP01_0') {
                var oldFade = audio.property('ADBE Audio Group').property('ADBE Audio Levels');
                clearKeys(oldFade);
                oldFade.setValue([0,0]);
            }
            audio.startTime = start;
            require(Math.abs(audio.inPoint-start)<.001 &&
                Math.abs(audio.outPoint-start-audio.source.duration)<.001, '人声长度异常 ' + id);
            var first = Math.floor((start+range[0]/100)*fps+.0001)-2;
            var last = Math.min(frame(cue.limit), Math.ceil((start+range[1]/100)*fps-.0001)+7);
            var cuts = breaks[id] || [], phrases = captionText(cue.text, cuts.length + 1);
            require(phrases.length === cuts.length+1, '断句数量异常 ' + id);
            var prev = first;
            for (var i = 0; i < phrases.length; i++) {
                var stop = i < cuts.length ? frame(start + cuts[i]/100) : last;
                lines.push({id:id+(cuts.length ? '.'+(i+1) : ''), value:phrases[i], start:prev, end:stop});
                prev = stop;
            }
            intervals.push({start:start, end:audio.outPoint});
            keys.push([id, start.toFixed(2), (start+range[0]/100).toFixed(2),
                (start+range[1]/100).toFixed(2), phrases.join('  /  ')].join('  '));
            count++;
        }
        require(count === 51, '配音数量异常 ' + count);
        report('原速配音 ' + count + ' 条，根据分镜调整 ' + moved + ' 条的位置。');
        lines.sort(function(a,b){return a.start-b.start;});
        for (var j = lines.length-1; j>=0; j--) {
            var line = lines[j];
            require(j===0 || lines[j-1].end<=line.start,'字幕重叠 '+line.id);
            addCaption(line.id, line.value, line.start, line.end, data.card);
        }
        report('单行字幕 ' + lines.length + ' 条。下表依次为素材起点、开口、收声及断句。');
        for (var k=0; k<keys.length; k++) report(keys[k]);
        intervals.sort(function(a,b){return a.start-b.start;});
        return intervals;
    }

    function alignMusic(bed, voices) {
        var gain = bed.property('ADBE Audio Group').property('ADBE Audio Levels');
        var blocks = [];
        for (var i=0; i<voices.length; i++) {
            var v = voices[i], prev = blocks[blocks.length-1];
            if (prev && v.start-prev.end<.65) prev.end = v.end;
            else blocks.push({start:v.start,end:v.end});
        }
        bed.outPoint = master.duration;
        clearKeys(gain);
        function point(t, db) { gain.setValueAtTime(t,[db,db]); }
        point(0,-48);
        for (var j=0; j<blocks.length; j++) {
            var b=blocks[j];
            if (j>0) point(b.start-.14,-2);
            point(b.start,-5);
            point(b.end+.04,-5);
            point(b.end+.35,-2);
        }
        point(master.duration-1.28,-2);
        point(master.duration-1/fps,-80);
        report('配乐按人声段落调整音量，片尾淡出。音量关键帧 ' + gain.numKeys + ' 枚。');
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

    function prepareReview() {
        // Queue a sparse set of stills and the audio mix only in a disposable project.
        var checks = [], directory = work + '/check';
        var qaDir=Folder(directory);
        if (!qaDir.exists) qaDir.create();
        for (var i=1; i<=master.numLayers; i++) {
            var layer=master.layer(i), a=frame(layer.inPoint), b=frame(layer.outPoint);
            if (/^题签 /.test(layer.name)) {
                checks.push([Math.floor((a+b)/2),layer.name]);
            } else if (/^字幕 /.test(layer.name)) {
                checks.push([Math.floor((a+b)/2),layer.name]);
            }
        }
        var extra=[211,271,420,544,1729,1742,1766,2238,2254,3466,3481,3496,3513,3523,3557,4416,4433,4434,4470,4540];
        for(var j=0;j<extra.length;j++) checks.push([extra[j],'抽查']);
        var guide=File(directory+'/qc.tsv');
        guide.encoding='UTF-8';
        guide.open('w');
        var sheet=project.items.addComp('验收抽帧',960,540,1,checks.length/fps,fps);
        var sampler=sheet.layers.add(master);
        sampler.audioEnabled=false;
        tr(sampler,'Scale').setValue([50,50]);
        sampler.timeRemapEnabled=true;
        var clock=sampler.property('ADBE Time Remapping');
        for(var k=0;k<checks.length;k++) {
            clock.setValueAtTime(k/fps,checks[k][0]/fps);
            clock.setInterpolationTypeAtKey(k+1,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);
            guide.writeln(k+'\t'+checks[k].join('\t'));
        }
        guide.close();
        var picture=project.renderQueue.items.add(sheet).outputModule(1);
        var presets=picture.templates;
        for(var t=0;t<presets.length;t++) if(/TIFF/.test(presets[t])) { picture.applyTemplate(presets[t]); break; }
        require(t<presets.length, 'TIFF preset missing');
        picture.file=File(directory+'/sample_[#####].tif');
        var audio=project.renderQueue.items.add(master).outputModule(1);
        audio.applyTemplate('AIFF 48kHz');
        audio.file=File(directory+'/mix.aif');
        project.save(File(directory+'/verification.aep'));
    }

    app.beginSuppressDialogs();
    try {
        require(!app.project.file,'请在独立的 AE 实例运行');
        project=app.open(source);
        ownsProject=true;
        master=findMaster('二十四食｜v16 完整制作').duplicate();
        require(master.frameRate===fps && frame(master.duration)===4665 && master.width===1920 && master.height===1080,'v16 规格不符');
        master.name=masterName;
        folder=project.items.addFolder('v17｜竖题字层与原生分镜');
        var data=gather();
        for (var i=0; i<cues.length; i++) {
            var name=cues[i][0], layer=data.titles[i];
            require(layer.name.split('｜')[1]===name && data.terms[name], '分镜顺序异常 '+name);
            makeTitle(i,data.terms[name],layer);
        }
        var intervals=alignVoice(data);
        alignMusic(data.music,intervals);
        for (var j=data.titles.length-1;j>=0;j--) data.titles[j].moveToBeginning();
        while(project.renderQueue.numItems) project.renderQueue.item(1).remove();
        for(var k=1;k<=master.numLayers;k++) master.layer(k).selected=false;
        master.openInViewer();
        master.time=139.92;
        data.titles[21].selected=true;
        tr(data.titles[21],'Opacity').selected=true;
        project.save(target);
        report('工程写入完成，正在重开复核');
        project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        project=app.open(target);
        master=findMaster(masterName);
        verify(data);
        report('READY '+target.fsName);
        prepareReview();
    } catch(e) {
        report('ERROR '+e.toString()+' line '+e.line);
    } finally {
        if(ownsProject) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        app.endSuppressDialogs(false);
        log.close();
    }
})();
