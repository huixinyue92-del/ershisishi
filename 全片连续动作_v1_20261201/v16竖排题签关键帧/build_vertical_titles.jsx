app.exitAfterLaunchAndEval = true;
(function () {
    var root = 'D:/二十四食';
    var work = root + '/全片连续动作_v1_20261201/v16竖排题签关键帧';
    var delivery = root + '/二十四食_全片动作修订_v3_交付';
    var input = File(delivery + '/二十四食_全片动作修订_v15_节气短标题_最终.aep');
    var output = File(delivery + '/二十四食_全片动作修订_v16_竖排题签关键帧.aep');
    var report = File(work + '/关键帧验收.txt');
    report.encoding = 'UTF-8';
    report.open('w');

    var project, sequence, titleFolder;
    var owns = false;
    var fps = 25;
    var cutMap = [[0, 805, 0], [830, 2445, 25], [2480, 2745, 60], [2770, 4750, 85]];
    var animation = [[0,0], [2,54], [5,100], [42,100], [47,55], [51,0]];

    function log(line) {
        report.writeln(line);
        report.close();
        report.open('a');
    }

    function closeEnough(a, b) { return Math.abs(a - b) < .0001; }
    function frame(time) { return Math.round(time * fps); }
    function time(frameNumber) { return frameNumber / fps; }

    function transform(layer, propertyName) {
        return layer.property('ADBE Transform Group').property(propertyName);
    }

    function findComp(name) {
        for (var i = 1; i <= project.numItems; i++) {
            var item = project.item(i);
            if (item instanceof CompItem && item.name === name) return item;
        }
        throw Error('找不到合成：'+name);
    }

    function copyLayer(layer, destination) {
        var count = destination.numLayers;
        layer.copyToComp(destination);
        if (destination.numLayers !== count + 1) throw Error('复制图层失败：'+layer.name);
        return destination.layer(1);
    }

    function clipRange(layer) {
        var start = frame(layer.inPoint), end = frame(layer.outPoint), match = null;
        for (var i = 0; i < cutMap.length; i++) {
            var span = cutMap[i];
            var left = Math.max(start, span[0]), right = Math.min(end, span[1]);
            if (right <= left) continue;
            if (match !== null) throw Error('预期在节气边界裁剪：'+layer.name);
            match = [left - span[2], right - span[2], span[2]];
        }
        if (!match) throw Error('合成范围不明：'+layer.name);
        return match;
    }

    function audioLayout(comp) {
        var rows = [];
        for (var i = 1; i <= comp.numLayers; i++) {
            var layer = comp.layer(i);
            if (!(layer.source instanceof FootageItem) || !layer.hasAudio || !layer.audioEnabled) continue;
            var levels = layer.property('ADBE Audio Group').property('ADBE Audio Levels');
            var value = [layer.name, layer.source.id, layer.inPoint, layer.outPoint, layer.startTime, layer.stretch, levels.valueAtTime(0, false)];
            for (var k = 1; k <= levels.numKeys; k++) value.push(levels.keyTime(k), levels.keyValue(k));
            rows.push(value.join(' / '));
        }
        return rows;
    }

    function addPictureLayers(original) {
        var clips = [], terms = [];
        for (var index = original.numLayers; index >= 1; index--) {
            var old = original.layer(index);
            if (!old.enabled || !(old.source instanceof CompItem)) continue;
            if (old.threeDLayer || old.parent || old.timeRemapEnabled || old.stretch !== 100 || old.hasAudio) {
                throw Error('画面层需要保留原有依赖：'+old.name);
            }
            var interval = clipRange(old);
            var layer = copyLayer(old, sequence);
            layer.startTime = old.startTime - time(interval[2]);
            layer.inPoint = time(interval[0]);
            layer.outPoint = time(interval[1]);
            layer.label = 13;
            clips.push({ start:interval[0], end:interval[1], name:layer.name });
            var match = /^TERM_(\d{2})｜([^｜]+)｜(.+)$/.exec(old.name);
            if (match) {
                var n = parseInt(match[1], 10);
                terms[n] = { index:n, term:match[2], food:match[3], layer:layer, start:interval[0], end:interval[1] };
                layer.name = '分镜｜'+match[2];
            }
        }
        clips.sort(function(a,b){return a.start-b.start;});
        var cursor = 0;
        for (var c = 0; c < clips.length; c++) {
            if (clips[c].start !== cursor) throw Error('画面有重叠或空帧：'+clips[c].name);
            cursor = clips[c].end;
        }
        if (clips.length !== 29 || cursor !== 4665) throw Error('画面图层数量或时长异常：'+clips.length+' / '+cursor);
        log('主合成直接引用 '+clips.length+' 个原生分镜、片头及片尾合成，4665 帧连续。');
        return terms;
    }

    function originalVertical(section) {
        var legacy = null, current = 0;
        for (var i = 1; i <= section.numLayers; i++) {
            var layer = section.layer(i);
            if (layer.source instanceof CompItem && /^文字原生｜竖排_/.test(layer.source.name)) legacy = layer;
            if (layer.name.indexOf('V15｜入场题签｜') === 0 && layer.enabled) {
                layer.enabled = false;
                current++;
            }
        }
        if (!legacy || legacy.enabled || current !== 1) throw Error('旧题签层级有变化：'+section.name);
        return legacy;
    }

    function nativeTextArt(source, term) {
        var art = source.duplicate();
        art.parentFolder = titleFolder;
        art.name = '题签字层｜'+term.term;
        art.duration = time(52);
        var editable = 0, words = [], changed = 0;
        for (var i = 1; i <= art.numLayers; i++) {
            var glyph = art.layer(i);
            var group = glyph.property('ADBE Text Properties');
            var text = group && group.property('ADBE Text Document');
            if (!text || glyph.parent || text.numKeys || text.expressionEnabled) throw Error('预期可编辑的原竖排字层：'+art.name);
            var type = /^(.*)｜第([1-9])字$/.exec(glyph.name);
            if (!type) throw Error('字图层未按顺序命名：'+glyph.name);
            var ordinal = parseInt(type[2], 10) - 1;
            if (term.index === 9 && type[1] === '青梅') glyph.enabled = false;
            if (term.index === 10 && type[1] === '夏至面') {
                var doc = text.value;
                doc.text = '新麦面'.charAt(ordinal);
                text.setValue(doc);
                glyph.name = '新麦面｜第'+(ordinal+1)+'字';
                changed++;
            }
            glyph.outPoint = art.duration;
            if (!glyph.enabled) continue;
            editable++;
            words.push(glyph.name);
        }
        if (editable < 2 || (term.index === 9 && editable !== 2) || (term.index === 10 && changed !== 3)) {
            throw Error('题签文字不完整：'+art.name+' '+words.join('、'));
        }
        return {comp:art, digits:editable};
    }

    function verifySectionIsUntransformed(term) {
        var layer = term.layer;
        var scale = transform(layer, 'ADBE Scale'), p = transform(layer, 'ADBE Position');
        var a = transform(layer, 'ADBE Anchor Point'), rotate = transform(layer, 'ADBE Rotate Z');
        if (scale.numKeys || p.numKeys || a.numKeys || rotate.numKeys ||
            scale.expressionEnabled || p.expressionEnabled || a.expressionEnabled || rotate.expressionEnabled ||
            !closeEnough(scale.value[0], 100) || !closeEnough(scale.value[1], 100) ||
            !closeEnough(p.value[0], a.value[0]) || !closeEnough(p.value[1], a.value[1]) ||
            !closeEnough(rotate.value, 0)) throw Error('题签坐标需要换算：'+term.term);
    }

    function titleLayer(term) {
        verifySectionIsUntransformed(term);
        var legacy = originalVertical(term.layer.source);
        var art = nativeTextArt(legacy.source, term);
        var title = copyLayer(legacy, sequence);
        title.startTime = time(term.start);
        title.inPoint = time(term.start);
        title.outPoint = time(term.start + 52);
        title.replaceSource(art.comp, false);
        title.enabled = true;
        title.label = 9;
        title.name = '题签 '+('0'+term.index).slice(-2)+'｜'+term.term;
        title.comment = '选中图层按 U 展开 6 枚不透明度关键帧；双击图层查看可编辑的竖排文字。';
        var alpha = transform(title, 'ADBE Opacity');
        if (alpha.expressionEnabled) throw Error('原题签不透明度含有表达式：'+title.name);
        for (var old = alpha.numKeys; old >= 1; old--) alpha.removeKey(old);
        for (var i = 0; i < animation.length; i++) {
            alpha.setValueAtTime(time(term.start + animation[i][0]), animation[i][1]);
        }
        var pairs = [];
        if (alpha.numKeys !== animation.length || frame(title.outPoint) !== term.start + 52) throw Error('关键帧未写入：'+title.name);
        for (var key = 1; key <= alpha.numKeys; key++) {
            alpha.setInterpolationTypeAtKey(key, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            if (frame(alpha.keyTime(key)) !== term.start + animation[key-1][0] || !closeEnough(alpha.keyValue(key),animation[key-1][1])) {
                throw Error('关键帧值不符：'+title.name+' #'+key+' 为 '+frame(alpha.keyTime(key))+' / '+alpha.keyValue(key));
            }
            pairs.push(alpha.keyTime(key).toFixed(2)+'s='+alpha.keyValue(key).toFixed(0)+'%');
        }
        log(title.name+'｜'+art.digits+' 个原生字层｜'+pairs.join('，'));
        return title;
    }

    function inspectSources() {
        var visited = {}, total = 0, keys = 0, proof = [];
        var videoExtension = /\.(mp4|mov|m4v|avi|mxf|webm|mkv|mpg|mpeg|wmv)$/i;
        function walk(comp) {
            if (visited[comp.id]) return;
            visited[comp.id] = true;
            total++;
            for (var layerNum = 1; layerNum <= comp.numLayers; layerNum++) {
                var layer = comp.layer(layerNum);
                if (!layer.enabled) continue;
                var media = layer.source;
                if (media instanceof CompItem) walk(media);
                if (media instanceof FootageItem && media.file && videoExtension.test(media.file.name)) {
                    throw Error('主合成存在视频画面素材：'+media.file.fsName);
                }
                if (/^CTRL｜小时持饼腕部$|^.+｜勺口路径$|^CTRL 持刀手腕｜Duik$/.test(layer.name)) {
                    var count = transform(layer, 'ADBE Position').numKeys;
                    if (count > 0) { keys += count; proof.push(layer.name+'='+count); }
                }
            }
        }
        walk(sequence);
        if (keys === 0) throw Error('没有找到原有角色控制器关键帧');
        log('活动画面：'+total+' 个原生嵌套合成，0 个外部视频片段。');
        log('原有角色控制器抽核：'+proof.join('，'));
        var inventory = File(work+'/媒体路径.txt');
        inventory.encoding = 'UTF-8';inventory.open('w');
        var prefix = Folder(delivery).fsName+'\\', files = {};
        for (var i = 1; i <= project.numItems; i++) {
            var item = project.item(i);
            if (!(item instanceof FootageItem)) continue;
            if (item.footageMissing) throw Error('素材脱链：'+item.name);
            if (!item.file) continue;
            var path = item.file.fsName;
            if (videoExtension.test(path)) throw Error('工程素材箱存在视频附件：'+path);
            if (path.toLowerCase().indexOf(prefix.toLowerCase()) !== 0) throw Error('外部素材：'+path);
            files[path.substring(prefix.length)] = true;
        }
        for (var name in files) if (files.hasOwnProperty(name)) inventory.writeln(name);
        inventory.close();
    }

    app.beginSuppressDialogs();
    try {
        if (app.project.file) throw Error('请使用独立 AE 实例运行制作脚本');
        project = app.open(input);
        owns = true;
        var original = project.itemByID(5492);
        var previous = findComp('二十四食｜v15 完整审片');
        if (!(original instanceof CompItem) || frame(original.duration) !== 4750 || frame(previous.duration) !== 4665 ||
            previous.frameRate !== fps || previous.width !== 1920 || previous.height !== 1080) {
            throw Error('工程尺寸或时长不符合当前制作版本');
        }
        var audioBefore = audioLayout(previous);
        titleFolder = project.items.addFolder('v16｜24 个竖排题签的可编辑字层');
        sequence = previous.duplicate();
        sequence.name = '二十四食｜v16 完整制作';
        var removed = 0;
        for (var i = sequence.numLayers; i >= 1; i--) {
            var nested = sequence.layer(i);
            if (nested.source === original && /^画面剪辑｜原时间 /.test(nested.name)) { nested.remove(); removed++; }
        }
        if (removed !== 4) throw Error('现有原生剪辑结构不符：'+removed);
        var terms = addPictureLayers(original), first = null;
        for (var number = 24; number >= 1; number--) {
            if (!terms[number]) throw Error('节气分镜缺失：'+number);
            first = titleLayer(terms[number]);
        }
        var audioAfter = audioLayout(sequence);
        if (audioBefore.length !== 58 || audioBefore.join('\n') !== audioAfter.join('\n')) throw Error('音轨位置或关键帧发生变化：'+audioBefore.length);
        log('24 个竖排题签位于主时间线，合计 144 枚原生不透明度关键帧。');
        log('58 条原音频图层沿用 v15 的对齐和音量关键帧。');
        inspectSources();
        while (project.renderQueue.numItems) project.renderQueue.item(1).remove();
        for (var index = 1; index <= sequence.numLayers; index++) sequence.layer(index).selected = false;
        sequence.time = time(215);
        sequence.openInViewer();
        first.selected = true;
        transform(first, 'ADBE Opacity').selected = true;
        project.save(output);
        log('READY '+output.fsName);
    } catch (error) {
        log('ERROR '+error.toString()+' line '+error.line);
    } finally {
        if (owns) app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        app.endSuppressDialogs(false);
        report.close();
    }
})();
