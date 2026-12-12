function reviseSeasonTitles(ctx) {
    var project = ctx.project;
    var frameRate = 25;
    var crop = { left: 1560, top: 550, right: 1920, bottom: 1080 };
    var sections = [];
    var visits = {};
    var master = ctx.master;
    var result = [];
    var oldUnion = null;
    var newUnion = null;

    function walk(comp) {
        if (!(comp instanceof CompItem) || visits[comp.id]) return;
        visits[comp.id] = true;
        var match = /^(?:V\d+_)?TERM_(\d{2})｜([^｜]+)｜(.+)$/.exec(comp.name);
        if (match) {
            var number = parseInt(match[1], 10);
            if (sections[number]) throw Error('Duplicate active title section: ' + match[2]);
            sections[number] = { comp:comp, term:match[2], food:match[3] };
            return;
        }
        for (var i = 1; i <= comp.numLayers; i++) {
            var layer = comp.layer(i);
            if (layer.enabled && layer.source instanceof CompItem) walk(layer.source);
        }
    }

    function transform(layer, name) {
        return layer.property('ADBE Transform Group').property(name);
    }

    function legacyTitle(layer) {
        return layer.name === '可编辑节气与吃食' || /^侧题｜/.test(layer.name) ||
            layer.name === '节气' || layer.name === '吃食' ||
            (layer.source instanceof CompItem && /^文字原生｜竖排_/.test(layer.source.name));
    }

    function bounds(layer) {
        var positionProperty = transform(layer, 'ADBE Position');
        var anchorProperty = transform(layer, 'ADBE Anchor Point');
        var scaleProperty = transform(layer, 'ADBE Scale');
        var rotationProperty = transform(layer, 'ADBE Rotate Z');
        if (layer.parent || layer.threeDLayer || positionProperty.numKeys || anchorProperty.numKeys || scaleProperty.numKeys ||
            rotationProperty.numKeys || Math.abs(rotationProperty.value) > .001 || positionProperty.expressionEnabled ||
            anchorProperty.expressionEnabled || scaleProperty.expressionEnabled || rotationProperty.expressionEnabled) {
            throw Error('Unexpected title geometry: ' + layer.containingComp.name + ' / ' + layer.name);
        }
        var at = positionProperty.value;
        var anchor = anchorProperty.value;
        var scale = scaleProperty.value;
        var rect = layer.source instanceof CompItem ?
            { left:0, top:0, width:layer.source.width, height:layer.source.height } :
            layer.sourceRectAtTime(0, false);
        var x = at[0] + (rect.left - anchor[0]) * scale[0] / 100;
        var y = at[1] + (rect.top - anchor[1]) * scale[1] / 100;
        return [x, y, x + rect.width * scale[0] / 100, y + rect.height * scale[1] / 100];
    }

    function enclose(previous, next) {
        if (!previous) return next;
        return [Math.min(previous[0], next[0]), Math.min(previous[1], next[1]),
            Math.max(previous[2], next[2]), Math.max(previous[3], next[3])];
    }

    function assertPatch(b, label, padding) {
        if (b[0] - padding < crop.left || b[1] - padding < crop.top ||
            b[2] + padding > crop.right || b[3] + padding > crop.bottom) {
            throw Error('Title falls outside export patch: ' + label + ' ' + b.join(','));
        }
    }

    function addLine(group, value, kind, font, size, y, tracking) {
        var layer = group.layers.addText(value);
        layer.name = kind + '｜' + value;
        var text = layer.property('ADBE Text Properties').property('ADBE Text Document');
        var doc = text.value;
        doc.font = font;
        doc.fontSize = size;
        doc.tracking = tracking;
        doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        doc.applyFill = true;
        doc.fillColor = kind === '节气' ? [.988, .941, .835] : [.991, .949, .862];
        doc.applyStroke = true;
        doc.strokeColor = [.28, .149, .085];
        doc.strokeWidth = kind === '节气' ? 3.6 : 3.0;
        doc.strokeOverFill = false;
        text.setValue(doc);
        if (text.value.font !== font) throw Error('Expected title font is unavailable: ' + font);
        transform(layer, 'ADBE Anchor Point').setValue([0, 0]);
        transform(layer, 'ADBE Position').setValue([130, y]);
        layer.inPoint = 0;
        layer.outPoint = group.duration;
    }

    function entrance(section, food, number) {
        var scene = section.comp;
        var displayFrames = 52;
        var group = project.items.addComp('节气题签｜' + section.term, 260, 150, 1, displayFrames / frameRate, frameRate);
        group.parentFolder = ctx.folder;
        addLine(group, section.term, '节气', 'STXinwei', 62, food ? 67 : 89, 46);
        if (food) addLine(group, food, '菜名', 'KaiTi', 40, 114, 25);

        var title = scene.layers.add(group);
        title.name = 'V15｜入场题签｜' + section.term + (food ? ' · ' + food : '');
        title.startTime = 0;
        title.inPoint = 0;
        title.outPoint = displayFrames / frameRate;
        transform(title, 'ADBE Anchor Point').setValue([130, 75]);
        transform(title, 'ADBE Position').setValue([1740, 740]);
        var opacity = transform(title, 'ADBE Opacity');
        opacity.setValuesAtTimes([0, 2 / frameRate, 5 / frameRate, 42 / frameRate, 47 / frameRate, 51 / frameRate], [0, 54, 100, 100, 55, 0]);
        var extent = bounds(title);
        assertPatch(extent, title.name, 2);
        newUnion = enclose(newUnion, extent);
        return { index:number, id:scene.id, name:section.term, dish:food, frameCount:displayFrames };
    }

    walk(master);
    for (var number = 1; number <= 24; number++) {
        var section = sections[number];
        if (!section || section.comp.width !== 1920 || section.comp.height !== 1080 ||
            Math.abs(section.comp.frameRate - frameRate) > .001) {
            throw Error('Missing active HD term section ' + number);
        }
        var candidates = [];
        for (var i = 1; i <= section.comp.numLayers; i++) {
            var l = section.comp.layer(i);
            if (legacyTitle(l) && l.enabled) candidates.push(l);
        }
        if (!candidates.length) throw Error('No active old title in ' + section.comp.name);
        for (i = 0; i < candidates.length; i++) {
            var old = candidates[i];
            var footprint = bounds(old);
            assertPatch(footprint, section.term, 2);
            oldUnion = enclose(oldUnion, footprint);
            old.enabled = false;
        }
        var food = number === 9 ? '' : section.food;
        if (number === 10 && food === '夏至面') food = '新麦面';
        result.push(entrance(section, food, number));
        if (ctx.log) ctx.log('标题B ' + number + ' ' + section.term + (food ? '｜' + food : '') + ' / 52f');
    }
    if (ctx.log) ctx.log('TITLE_B PATCH old=' + oldUnion.join(',') + ' new=' + newUnion.join(',') + ' HD (divide by 2 for preview)');
    return { sections:result, oldBounds:oldUnion, newBounds:newUnion, patchBounds:[crop.left, crop.top, crop.right, crop.bottom] };
}
