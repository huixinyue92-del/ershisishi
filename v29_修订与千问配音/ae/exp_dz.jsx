app.exitAfterLaunchAndEval = true;
(function () {
    var AEP = 'D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v25_片头食指与秋分缓推.aep';
    var RD = 'D:/二十四食/二十四食_BUG修复_v25/ae/render';
    var LOG = 'D:/二十四食/二十四食_BUG修复_v25/ae/exp_dz.log';
    var f = File(LOG); f.encoding = 'UTF-8'; f.open('w');
    function log(s) { f.writeln(s); }
    app.beginSuppressDialogs();
    var project = null;
    try {
        project = app.open(File(AEP));
        var i, c52 = null, g = null;
        for (i = 1; i <= project.numItems; i++) { var it = project.item(i); if (it instanceof CompItem) { if (it.id === 13052) c52 = it; if (it.id === 26652) g = it; } }
        // opacity key values of girl comp layer 13
        var E = g.layer(13);
        var op = E.property('ADBE Transform Group').property('ADBE Opacity');
        var s = 'E14 opacity keys=' + op.numKeys;
        for (var k = 1; k <= op.numKeys; k++) s += ' (' + op.keyTime(k).toFixed(3) + '=' + op.keyValue(k) + ')';
        log(s);
        // also print layer 15,16 opacity keys
        for (var li = 15; li <= 16; li++) { var Lq = g.layer(li); var oq = Lq.property('ADBE Transform Group').property('ADBE Opacity'); log('L' + li + ' ' + Lq.name + ' opacity keys=' + oq.numKeys + ' val=' + oq.value + ' enabled=' + Lq.enabled); }
        function render(comp, t, name) {
            while (project.renderQueue.numItems) project.renderQueue.item(1).remove();
            var job = project.renderQueue.items.add(comp);
            job.timeSpanStart = t; job.timeSpanDuration = 0.04;
            var out = job.outputModule(1);
            var a = out.templates, ti;
            for (ti = 0; ti < a.length; ti++) if (/TIFF/.test(a[ti])) { out.applyTemplate(a[ti]); break; }
            out.file = File(RD + '/' + name + '.tif');
            project.renderQueue.render();
            log('RENDER ' + name + ' t=' + t + ' status=' + job.status);
        }
        render(c52, 6.96, 'dz_base_696');
        render(c52, 5.0, 'dz_base_500');
        // now zero E14 opacity
        for (var kk = 1; kk <= op.numKeys; kk++) op.setValueAtKey(kk, 0);
        log('E14 opacity now ' + op.value + ' at 6.96: ' + op.valueAtTime(6.96, false));
        render(c52, 6.96, 'dz_noE14_696');
        render(c52, 5.0, 'dz_noE14_500');
        log('DONE');
    } catch (e) { log('ERROR ' + e.toString() + ' line ' + e.line); }
    finally { if (project) project.close(CloseOptions.DO_NOT_SAVE_CHANGES); app.endSuppressDialogs(false); f.close(); }
})();