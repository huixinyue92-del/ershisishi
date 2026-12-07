(function(){
    app.exitAfterLaunchAndEval=false;
    var root='D:/\u4e8c\u5341\u56db\u98df/\u5168\u7247\u8fde\u7eed\u52a8\u4f5c_v1_20261201';
    var delivery='D:/\u4e8c\u5341\u56db\u98df/\u4e8c\u5341\u56db\u98df_\u5168\u7247\u52a8\u4f5c\u4fee\u8ba2_v3_\u4ea4\u4ed8';
    var logFile=File(root+'/\u68c0\u67e5/\u4ea4\u4ed8\u4e0e\u6e32\u67d3_v3.txt');
    logFile.encoding='UTF-8';logFile.open('w');logFile.close();
    function log(s){logFile.open('a');logFile.writeln(s);logFile.close();}
    function makeDir(path){var d=Folder(path);if(!d.exists&&!d.create())throw Error('Create directory '+path);return d;}
    function place(l){var t=l.property('ADBE Transform Group');t.property('ADBE Anchor Point').setValue([0,0]);t.property('ADBE Position').setValue([0,0]);return t;}
    function shape(v){
        var s=new Shape(),ins=[],outs=[];
        for(var i=0;i<v.length;i++){ins.push([0,0]);outs.push([0,0]);}
        s.vertices=v;s.inTangents=ins;s.outTangents=outs;s.closed=true;return s;
    }
    try{
        app.beginSuppressDialogs();
        var p=app.project;
        var sourceFile=File(root+'/\u4e8c\u5341\u56db\u98df_\u5168\u7247\u8fde\u7eed\u52a8\u4f5c_v3.aep');
        if(!p||!p.file||p.file.fsName!==sourceFile.fsName){if(p&&p.numItems)p.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.open(sourceFile);p=app.project;}
        function id(n){for(var i=1;i<=p.numItems;i++)if(p.item(i).id===n)return p.item(i);throw Error('Missing ID '+n);}
        function named(n){for(var i=1;i<=p.numItems;i++)if(p.item(i) instanceof CompItem&&p.item(i).name===n)return p.item(i);return null;}
        function seam(term,polygons,amp){
            var c=named('\u52a8\u4f5c\u6e90_v2_'+term),l=c.layers.add(c.layer(c.numLayers).source);
            l.name='\u56fa\u5b9a\u63a5\u89e6\u8fb9\u7f18\uff5c\u539f\u753b\u7ebf\u7a3f';place(l);
            var masks=l.property('ADBE Mask Parade');
            for(var i=0;i<polygons.length;i++){var m=masks.addProperty('ADBE Mask Atom');m.property('ADBE Mask Shape').setValue(shape(polygons[i]));m.property('ADBE Mask Feather').setValue([1.2,1.2]);}
            var wp=c.layer('ACT_WRIST').property('ADBE Transform Group').property('ADBE Position');
            var rp=c.layer('ACT_FORE').property('ADBE Transform Group').property('ADBE Rotate Z');
            var v=wp.keyValue(1);
            for(var i=1;i<=wp.numKeys;i++){
                var k=wp.keyValue(i);wp.setValueAtKey(i,[v[0]+(k[0]-v[0])*amp,v[1]+(k[1]-v[1])*amp]);
                rp.setValueAtKey(i,rp.keyValue(i)*amp);
            }
        }
        if(!p.projectRevisedForDelivery){
            var c=named('\u52a8\u4f5c\u6e90_v2_\u767d\u9732\u6309\u58f3');
            if(!c.layer('\u56fa\u5b9a\u63a5\u89e6\u8fb9\u7f18\uff5c\u539f\u753b\u7ebf\u7a3f')){
                seam('\u767d\u9732\u6309\u58f3',[[[193,311],[220,306],[245,299],[272,288],[289,282],[297,286],[294,299],[283,310],[263,321],[237,331],[211,336],[193,330]],[[255,218],[296,216],[318,228],[317,248],[310,254],[296,250],[277,248],[260,253]]],.23);
                seam('\u8c37\u96e8\u7ffb\u7092',[[[148,269],[163,274],[170,284],[175,294],[176,305],[171,321],[158,329],[150,326],[147,311],[150,298]]],.72);
            }
        }
        var master=id(5492);master.name='\u4e8c\u5341\u56db\u98df_\u5168\u7247\u52a8\u4f5c\u4fee\u8ba2_03\u520610\u79d2_v3';
        var preview=named('\u5168\u7247\u9884\u89c8_960x540');if(!preview){preview=p.items.addComp('\u5168\u7247\u9884\u89c8_960x540',960,540,1,190,25);place(preview.layers.add(master)).property('ADBE Scale').setValue([50,50]);}
        var reel=named('\u8fde\u7eed\u52a8\u4f5c\u63a5\u5165_\u9010\u955c\u68c0\u67e5');
        if(!reel){throw Error('Missing scene review composition');}
        var evenReview=named('\u9010\u955c\u68c0\u67e5_832x468');if(!evenReview){evenReview=p.items.addComp('\u9010\u955c\u68c0\u67e5_832x468',832,468,1,reel.duration,25);place(evenReview.layers.add(reel)).property('ADBE Scale').setValue([100,468/reel.height*100]);}
        while(p.renderQueue.numItems>0)p.renderQueue.item(p.renderQueue.numItems).remove();
        p.save(sourceFile);log('SOURCE_SAVED '+p.numItems);
        var d=makeDir(delivery),assets=makeDir(delivery+'/\u7d20\u6750'),paints=makeDir(delivery+'/\u8865\u753b\u6e90\u6587\u4ef6'),videos=makeDir(delivery+'/\u9884\u89c8');
        var srcPaints=Folder(root+'/\u8865\u753b\u6e90\u6587\u4ef6').getFiles();
        for(var i=0;i<srcPaints.length;i++)if(srcPaints[i] instanceof File){
            var from=srcPaints[i],to=File(paints.fsName+'/'+decodeURI(from.name));
            if(!to.exists&&!from.copy(to))throw Error('Copy paint '+from.fsName);
        }
        var qa=makeDir(delivery+'/\u68c0\u67e5\u5e27');
        id(14757).saveFrameToPng(0,File(qa.fsName+'/\u767d\u9732\u6309\u58f3.png'));
        id(13980).saveFrameToPng(36/25,File(qa.fsName+'/\u8c37\u96e8\u7ffb\u7092.png'));
        master.saveFrameToPng(22.84,File(qa.fsName+'/\u96e8\u6c34\u5973\u5b69_\u603b\u7247.png'));
        var missing=0;
        for(var i=1;i<=p.numItems;i++){var it=p.item(i);if(it instanceof FootageItem && it.footageMissing)missing++;}
        if(missing){log('BEFORE_REDUCE_MISSING '+missing);p.reduceProject([master,preview,evenReview]);}
        var manifest=File(delivery+'/\u7d20\u6750\u6e05\u5355.tsv');manifest.encoding='UTF-8';if(!manifest.open('w'))throw Error('Open manifest');
        manifest.writeln('ID\t\u5de5\u7a0b\u7d20\u6750\u540d\t\u5305\u5185\u8def\u5f84\t\u900f\u660e\u5ea6\u89e3\u91ca');
        var paths={},physical=0,itemCount=0;
        for(var i=1;i<=p.numItems;i++){
            var it=p.item(i);
            if(!(it instanceof FootageItem))continue;
            if(it.footageMissing){log('MISSING '+it.id+' '+it.name+' '+it.mainSource.missingFootagePath);continue;}
            var f=it.file;if(!f)continue;
            if(!f.exists)throw Error('Missing source '+f.fsName);
            var key=f.fsName.toLowerCase(),rel=paths[key];
            if(!rel){
                var name=decodeURI(f.name);
                rel=key.indexOf('/\u8865\u753b\u6e90\u6587\u4ef6/')>=0||key.indexOf('\\\u8865\u753b\u6e90\u6587\u4ef6\\')>=0?'\u8865\u753b\u6e90\u6587\u4ef6/'+name:'\u7d20\u6750/'+it.id+'_'+name;
                var dest=File(delivery+'/'+rel);
                if(!dest.exists&&!f.copy(dest))throw Error('Copy '+f.fsName);
                paths[key]=rel;physical++;
            }
            var prevName=it.name,source=it.mainSource,hasAlpha=source.hasAlpha;
            var mode=hasAlpha?source.alphaMode:null,inv=hasAlpha?source.invertAlpha:null;
            var premul=hasAlpha&&mode===AlphaMode.PREMULTIPLIED?source.premulColor:null;
            it.replace(File(delivery+'/'+rel));it.name=prevName;
            if(hasAlpha){
                if(it.mainSource.alphaMode!==mode)it.mainSource.alphaMode=mode;
                if(premul)it.mainSource.premulColor=premul;
                if(it.mainSource.invertAlpha!==inv)it.mainSource.invertAlpha=inv;
                if(it.mainSource.alphaMode!==mode)throw Error('Changed alpha mode '+it.id);
            }
            if(it.useProxy)it.useProxy=false;
            manifest.writeln(it.id+'\t'+prevName+'\t'+rel+'\t'+mode);
            itemCount++;
        }
        manifest.close();
        missing=0;for(var i=1;i<=p.numItems;i++)if(p.item(i) instanceof FootageItem&&p.item(i).footageMissing)missing++;
        if(missing)throw Error('Collected project missing '+missing);
        var output=File(delivery+'/\u4e8c\u5341\u56db\u98df_\u5168\u7247\u52a8\u4f5c\u4fee\u8ba2_v3.aep');
        p.save(output);log('PACKAGE_SAVED items='+p.numItems+' footage='+itemCount+' files='+physical+' missing=0 duration='+master.duration+' fps='+master.frameRate+' size='+master.width+'x'+master.height);
        var tasks=[[evenReview,'\u8fde\u7eed\u52a8\u4f5c\u9010\u955c\u9884\u89c8.mp4'],[preview,'\u4e8c\u5341\u56db\u98df_\u5168\u7247\u9884\u89c8.mp4']];
        for(var i=0;i<tasks.length;i++){
            var job=p.renderQueue.items.add(tasks[i][0]),om=job.outputModule(1),templates=om.templates,chosen=null;
            for(var j=0;j<templates.length;j++)if(/H\.264/.test(templates[j])){chosen=templates[j];break;}
            if(!chosen)throw Error('No H264 template');
            om.applyTemplate(chosen);
            job.timeSpanStart=0;
            job.timeSpanDuration=Math.round(tasks[i][0].duration*25)/25;
            om.file=File(videos.fsName+'/'+tasks[i][1]);
            log('QUEUE '+i+' '+tasks[i][0].duration+' '+chosen);
        }
        p.save(output);log('RENDER_BEGIN');
        p.renderQueue.render();
        for(var i=1;i<=p.renderQueue.numItems;i++)log('RENDER_STATUS '+i+' '+p.renderQueue.item(i).status);
        log('RENDER_DONE');
    }catch(e){log('ERROR '+e.message+' LINE '+e.line);}
    finally{app.endSuppressDialogs(false);}
})();