app.exitAfterLaunchAndEval=true;
(function () {
    var root='D:/二十四食', work=root+'/全片连续动作_v1_20261201/v15节气短标题';
    var delivery=root+'/二十四食_全片动作修订_v3_交付';
    var old=File(delivery+'/二十四食_全片动作修订_v14_立春脸型_最终.aep');
    var out=File(delivery+'/二十四食_全片动作修订_v15_节气短标题_最终.aep');
    var render=File(work+'/v15标题区域渲染.aep');
    var report=File(work+'/assembly.log');report.encoding='UTF-8';report.open('w');
    var rate=25, owned=false, project, folder;
    var roi=[762,258,198,282];
    function log(s){report.writeln(s);report.close();report.open('a');}
    function transform(l,prop){return l.property('ADBE Transform Group').property(prop);}
    function findComp(name){
        for(var i=1;i<=project.numItems;i++){
            var item=project.item(i);
            if(item instanceof CompItem&&item.name===name)return item;
        }
        throw Error('Missing composition '+name);
    }
    function addPreview(master,name,begin,end,crop){
        var c=project.items.addComp(name,crop[2],crop[3],1,(end-begin)/rate,rate);
        c.parentFolder=folder;
        var l=c.layers.add(master);
        l.startTime=-begin/rate;l.inPoint=0;l.outPoint=c.duration;l.audioEnabled=false;
        transform(l,'ADBE Anchor Point').setValue([0,0]);
        transform(l,'ADBE Position').setValue([-crop[0],-crop[1]]);
        transform(l,'ADBE Scale').setValue([50,50]);
        return c;
    }
    function queue(comp,filename){
        var om=project.renderQueue.items.add(comp).outputModule(1), templates=om.templates;
        for(var i=0;i<templates.length;i++){
            if(!/H\.264/.test(templates[i]))continue;
            om.applyTemplate(templates[i]);om.file=File(work+'/'+filename);return;
        }
        throw Error('Could not select the H.264 Output Module');
    }
    app.beginSuppressDialogs();
    try {
        if(app.project.file)throw Error('Start a separate AE instance to preserve the open project');
        project=app.open(old);owned=true;
        var master=project.itemByID(5492), sequence=findComp('二十四食｜v14 完整审片');
        if(!(master instanceof CompItem)||master.width!==1920||sequence.width!==1920||sequence.frameRate!==rate||Math.round(sequence.duration*rate)!==4665){
            throw Error('Unexpected v14 master timing or canvas');
        }
        folder=project.items.addFolder('v15｜节气入场短标题');
        reviseSeasonTitles({project:project,master:master,sequence:sequence,folder:folder,root:root,delivery:delivery,work:work,log:log,roi:roi});
        sequence.name='二十四食｜v15 完整审片';
        var manifest=File(work+'/媒体路径.txt');manifest.encoding='UTF-8';manifest.open('w');
        var prefix=Folder(delivery).fsName+'\\', paths={};
        for(var i=1;i<=project.numItems;i++){
            var item=project.item(i);
            if(!(item instanceof FootageItem))continue;
            if(item.footageMissing)throw Error('Missing footage '+item.name);
            if(!item.file)continue;
            var name=item.file.fsName;
            if(name.toLowerCase().indexOf(prefix.toLowerCase())!==0)throw Error('External media: '+name);
            paths[name.substring(prefix.length)]=true;
        }
        for(var path in paths)if(paths.hasOwnProperty(path))manifest.writeln(path);
        manifest.close();
        while(project.renderQueue.numItems)project.renderQueue.item(1).remove();
        sequence.openInViewer();sequence.time=8.6;
        project.save(out);
        queue(addPreview(sequence,'验收｜立春标题早出早退',200,265,[0,0,960,540]),'QC_立春.mp4');
        queue(addPreview(sequence,'验收｜冬至标题早出早退',3455,3520,[0,0,960,540]),'QC_冬至.mp4');
        var edges=[200,1235,2420,3455,4070];
        for(i=0;i<edges.length-1;i++){
            queue(addPreview(sequence,'右侧标题区｜第 '+(i+1)+' 段',edges[i],edges[i+1],roi),'title_patch_'+(i+1)+'.mp4');
        }
        project.save(render);
        log('READY '+out.fsName+' / '+edges.join(','));
    } catch(e){log('ERROR '+e.toString()+' line '+e.line+' file '+e.fileName);}
    finally {
        if(owned)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        app.endSuppressDialogs(false);report.close();
    }
})();
