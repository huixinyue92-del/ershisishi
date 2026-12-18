app.exitAfterLaunchAndEval = true;
(function () {
    var AEP = 'D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v27_四处修订.aep';
    var RDIR = 'D:/二十四食/二十四食_BUG修复_v25/ae/render';
    var LOG = 'D:/二十四食/二十四食_BUG修复_v25/ae/v27_build.log';
    var f = File(LOG); f.encoding = 'UTF-8'; f.open('w');
    function log(s) { f.writeln(s); }
    function check(b, msg) { if (!b) throw Error(msg); }
    function fmt(v) { try { return '[' + v.join(' , ') + ']'; } catch (e) { return String(v); } }
    app.beginSuppressDialogs();
    var project = null;
    try {
        project = app.open(File(AEP));
        log('OPENED ' + project.file.name);
        var i, c32966 = null, g26652 = null, main = null;
        for (i = 1; i <= project.numItems; i++) {
            var it = project.item(i);
            if (it instanceof CompItem) {
                if (it.id === 32966) c32966 = it;
                if (it.id === 26652) g26652 = it;
                if (it.name === '二十四食｜v24 完整制作') main = it;
            }
        }
        check(c32966 && g26652 && main, 'missing comps');

        // === Fix A: Dongzhi girl mouth (E14 smile lips kept visible all the time) ===
        var E14 = g26652.layer(13);
        check(E14.name.indexOf('E14') === 0, 'layer13 not E14: ' + E14.name);
        var op = E14.transform.opacity;
        var s = 'E14 opacity BEFORE:';
        for (var k = 1; k <= op.numKeys; k++) s += ' (' + op.keyTime(k).toFixed(2) + '=' + op.keyValue(k) + ')';
        log(s);
        for (var k2 = 1; k2 <= op.numKeys; k2++) op.setValueAtKey(k2, 100);
        s = 'E14 opacity AFTER:';
        for (var k3 = 1; k3 <= op.numKeys; k3++) s += ' (' + op.keyTime(k3).toFixed(2) + '=' + op.keyValue(k3) + ')';
        log(s + ' at6.96=' + op.valueAtTime(6.96, false) + ' at3.0=' + op.valueAtTime(3.0, false));

        // === Fix B: Dashu grandma retracting hand tucks down behind foreground melon ===
        var ctrl = c32966.layer(2);
        check(ctrl.name.indexOf('CTRL 奶奶递瓜') === 0, 'layer2 not CTRL 奶奶递瓜: ' + ctrl.name);
        var pos = ctrl.transform.position, rot = ctrl.transform.rotation;
        var targets = {
            '3.08': { p: [360, 326], r: 8 },
            '3.56': { p: [318, 356], r: 12 },
            '4.08': { p: [300, 354], r: 15 },
            '4.60': { p: [288, 352], r: 17 },
            '5.20': { p: [283, 352], r: 18 },
            '5.56': { p: [283, 352], r: 18 }
        };
        log('CTRL pos keys=' + pos.numKeys + ' rot keys=' + rot.numKeys);
        for (var kk = 1; kk <= pos.numKeys; kk++) {
            var t = pos.keyTime(kk), key = t.toFixed(2), tg = targets[key];
            if (tg) {
                var pv = pos.keyValue(kk);
                var np = (pv.length === 3) ? [tg.p[0], tg.p[1], pv[2]] : [tg.p[0], tg.p[1]];
                pos.setValueAtKey(kk, np);
                rot.setValueAtKey(kk, tg.r);
                log('  key ' + key + ' -> pos ' + fmt(pos.keyValue(kk)) + ' rot ' + rot.keyValue(kk));
            }
        }
        var ss = 'CTRL pos AFTER:';
        for (var k4 = 1; k4 <= pos.numKeys; k4++) ss += ' (' + pos.keyTime(k4).toFixed(2) + '=' + fmt(pos.keyValue(k4)) + '/' + rot.keyValue(k4) + ')';
        log(ss);

        project.save();
        log('SAVED ' + project.file.name);

        while (project.renderQueue.numItems) project.renderQueue.item(1).remove();
        main.resolutionFactor = [1, 1];
        main.workAreaStart = 0; main.workAreaDuration = main.duration;
        function queue(name, t0, dur) {
            var job = project.renderQueue.items.add(main);
            job.timeSpanStart = t0; job.timeSpanDuration = dur;
            var out = job.outputModule(1);
            var a = out.templates, ti;
            for (ti = 0; ti < a.length; ti++) if (/TIFF/.test(a[ti])) { out.applyTemplate(a[ti]); break; }
            check(ti < a.length, 'no TIFF template');
            out.file = File(RDIR + '/' + name + '_[#####].tif');
            log('QUEUE ' + name + ' start=' + t0 + ' dur=' + dur);
            return job;
        }
        var j1 = queue('ds_fix', 83.2, 2.44);    // frames 2080..2140 (61)
        var j2 = queue('dz_fix', 143.8, 3.24);   // frames 3595..3675 (81)
        log('RENDER start');
        project.renderQueue.render();
        log('STATUS ds_fix=' + j1.status + ' dz_fix=' + j2.status);
        log('DONE');
    } catch (e) { log('ERROR ' + e.toString() + ' line ' + e.line); }
    finally { if (project) project.close(CloseOptions.DO_NOT_SAVE_CHANGES); app.endSuppressDialogs(false); f.close(); }
})();