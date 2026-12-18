app.exitAfterLaunchAndEval = true;
(function () {
    var AEP = 'D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v27_四处修订.aep';
    var LOG = 'D:/二十四食/二十四食_BUG修复_v25/ae/probe_end2.log';
    var f = File(LOG); f.encoding = 'UTF-8'; f.open('w');
    function log(s) { f.writeln(s); }
    app.beginSuppressDialogs();
    var project = null;
    try {
        project = app.open(File(AEP));
        var i, c = null;
        for (i = 1; i <= project.numItems; i++) { var it = project.item(i); if (it instanceof CompItem && it.id === 7215) c = it; }
        log('COMP ' + c.name + ' dur=' + c.duration + ' w=' + c.width + ' h=' + c.height + ' layers=' + c.numLayers);
        var j;
        for (j = 1; j <= c.numLayers; j++) {
            var L = c.layer(j);
            var s = 'L' + j + ' [' + L.name + '] in=' + L.inPoint + ' out=' + L.outPoint + ' en=' + L.enabled + ' type=' + L.matchName;
            var p = null, sc = null, an = null;
            try { p = L.transform.position.value; s += ' pos=' + p.join(','); } catch (e1) {}
            try { sc = L.transform.scale.value; s += ' sc=' + sc.join(','); } catch (e2) {}
            try { an = L.transform.anchorPoint.value; s += ' anchor=' + an.join(','); } catch (e3) {}
            try { s += ' op=' + L.transform.opacity.value; } catch (e4) {}
            try { if (L.source) s += ' src=' + L.source.id + ' (' + L.source.name + ')'; } catch (e5) {}
            try { var r = L.sourceRectAtTime(183, false); s += ' rect=[' + r.left.toFixed(1) + ',' + r.top.toFixed(1) + ',' + r.width.toFixed(1) + ',' + r.height.toFixed(1) + ']'; } catch (e6) {}
            try { var nk = 0; var tr = L.property('ADBE Transform Group'); for (var q = 1; q <= tr.numProperties; q++) { var pp = tr.property(q); if (pp.propertyType === PropertyType.PROPERTY && pp.numKeys > 0) s += ' ' + pp.matchName + 'Keys=' + pp.numKeys; } } catch (e7) {}
            log(s);
        }
        // also check parent comp chain? dump shape contents briefly if shape layer
        for (j = 1; j <= c.numLayers; j++) {
            var L2 = c.layer(j);
            if (L2.matchName === 'ADBE Vector Layer') {
                try {
                    var cont = L2.property('ADBE Root Vectors Group');
                    log('  shape layer L' + j + ' groups=' + cont.numProperties + ' first=' + (cont.numProperties ? cont.property(1).name : ''));
                    // bounding box via sourceRectAtTime already logged
                } catch (e8) {}
            }
        }
        log('DONE');
    } catch (e) { log('ERROR ' + e.toString() + ' line ' + e.line); }
    finally { if (project) project.close(CloseOptions.DO_NOT_SAVE_CHANGES); app.endSuppressDialogs(false); f.close(); }
})();
