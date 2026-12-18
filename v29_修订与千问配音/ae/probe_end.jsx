app.exitAfterLaunchAndEval = true;
(function () {
    var AEP = 'D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v27_四处修订.aep';
    var LOG = 'D:/二十四食/二十四食_BUG修复_v25/ae/probe_end.log';
    var f = File(LOG); f.encoding = 'UTF-8'; f.open('w');
    function log(s) { f.writeln(s); }
    app.beginSuppressDialogs();
    var project = null;
    try {
        project = app.open(File(AEP));
        var i, j, main = null, comps = [];
        for (i = 1; i <= project.numItems; i++) {
            var it = project.item(i);
            if (it instanceof CompItem) { comps.push(it); if (it.name === '二十四食｜v24 完整制作') main = it; }
        }
        log('MAIN layers=' + main.numLayers + ' dur=' + main.duration + ' w=' + main.width + ' h=' + main.height);
        for (j = 1; j <= main.numLayers; j++) {
            var L = main.layer(j);
            var outT = L.outPoint, inT = L.inPoint;
            if (outT < 170 && inT < 170) continue;
            var s = 'L' + j + ' [' + L.name + '] in=' + inT.toFixed(2) + ' out=' + outT.toFixed(2) + ' en=' + L.enabled;
            try { s += ' pos=' + L.transform.position.value.join(',') + ' op=' + L.transform.opacity.value + ' sc=' + L.transform.scale.value.join(','); } catch (e1) {}
            try { if (L.source) s += ' src=' + L.source.id + ' (' + L.source.name + ')'; } catch (e2) {}
            try { if (L.source instanceof TextLayer) s += ' TEXT="' + L.source.text.sourceText.value.toString() + '"'; } catch (e3) {}
            log(s);
        }
        // find text layers mentioning keywords across all comps
        var kws = ['节气', 'Easy', '遗产', '双手', '二十四食', 'MacLeod', 'CC BY'];
        for (i = 0; i < comps.length; i++) {
            var c = comps[i];
            for (j = 1; j <= c.numLayers; j++) {
                var ly = c.layer(j);
                try {
                    if (ly.source instanceof TextLayer) {
                        var tx = ly.source.text.sourceText.value.toString();
                        for (var k = 0; k < kws.length; k++) {
                            if (tx.indexOf(kws[k]) >= 0) {
                                var st = ly.source.text.sourceText;
                                var doc = st.value;
                                log('TEXTFOUND comp=' + c.id + ' (' + c.name + ') layer=' + j + ' [' + ly.name + '] in=' + c.layer(j).inPoint + ' out=' + c.layer(j).outPoint + ' text="' + tx.replace(/\r/g, '\\n') + '" font=' + doc.font + ' size=' + doc.fontSize + ' just=' + doc.justification + ' pos=' + ly.transform.position.value.join(',') + ' anchor=' + ly.transform.anchorPoint.value.join(','));
                                break;
                            }
                        }
                    }
                } catch (e4) {}
            }
        }
        log('DONE');
    } catch (e) { log('ERROR ' + e.toString() + ' line ' + e.line); }
    finally { if (project) project.close(CloseOptions.DO_NOT_SAVE_CHANGES); app.endSuppressDialogs(false); f.close(); }
})();
