app.exitAfterLaunchAndEval = true;
(function () {
    var AEP = 'D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v27_四处修订.aep';
    var OUTAEP = 'D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v28_片尾署名居中.aep';
    var RDIR = 'D:/二十四食/二十四食_BUG修复_v25/ae/render';
    var LOG = 'D:/二十四食/二十四食_BUG修复_v25/ae/v28_build.log';
    var f = File(LOG); f.encoding = 'UTF-8'; f.open('w');
    function log(s) { f.writeln(s); }
    function check(b, msg) { if (!b) throw Error(msg); }
    app.beginSuppressDialogs();
    var project = null;
    try {
        project = app.open(File(AEP));
        log('OPENED ' + project.file.name);
        var i, c = null, main = null;
        for (i = 1; i <= project.numItems; i++) {
            var it = project.item(i);
            if (it instanceof CompItem) { if (it.id === 7215) c = it; if (it.name === '二十四食｜v24 完整制作') main = it; }
        }
        check(c && main, 'missing comps');
        var L1 = c.layer(1), L2 = c.layer(2), L3 = c.layer(3);
        check(L1.name === '音乐署名' && L2.name === '文化说明正文' && L3.name === '文化说明', 'layer names mismatch: ' + L1.name + '|' + L2.name + '|' + L3.name);
        log('BEFORE L1 en=' + L1.enabled + ' pos=' + L1.transform.position.value.join(',') + ' L2 pos=' + L2.transform.position.value.join(',') + ' L3 pos=' + L3.transform.position.value.join(','));
        var dy = 189;
        L1.enabled = false;
        var p2 = L2.transform.position.value; L2.transform.position.setValue([p2[0], p2[1] + dy, p2[2]]);
        var p3 = L3.transform.position.value; L3.transform.position.setValue([p3[0], p3[1] + dy, p3[2]]);
        log('AFTER  L1 en=' + L1.enabled + ' L2 pos=' + L2.transform.position.value.join(',') + ' L3 pos=' + L3.transform.position.value.join(','));
        project.save(File(OUTAEP));
        log('SAVED ' + project.file.name);

        while (project.renderQueue.numItems) project.renderQueue.item(1).remove();
        main.resolutionFactor = [1, 1];
        main.workAreaStart = 0; main.workAreaDuration = main.duration;
        var job = project.renderQueue.items.add(main);
        job.timeSpanStart = 181.2; job.timeSpanDuration = 5.4;
        var out = job.outputModule(1);
        var a = out.templates, ti = -1;
        for (var t = 0; t < a.length; t++) if (/TIFF/.test(a[t])) { out.applyTemplate(a[t]); ti = t; break; }
        check(ti >= 0, 'no TIFF template');
        out.file = File(RDIR + '/end_fix_[#####].tif');
        log('QUEUE end_fix start=181.2 dur=5.4');
        project.renderQueue.render();
        log('STATUS end_fix=' + job.status);
        log('DONE');
    } catch (e) { log('ERROR ' + e.toString() + ' line ' + e.line); }
    finally { if (project) project.close(CloseOptions.DO_NOT_SAVE_CHANGES); app.endSuppressDialogs(false); f.close(); }
})();
