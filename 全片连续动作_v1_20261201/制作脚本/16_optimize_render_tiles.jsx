(function(){
    var outputDir='D:/\u4e8c\u5341\u56db\u98df/\u5168\u7247\u8fde\u7eed\u52a8\u4f5c_v1_20261201/\u68c0\u67e5/\u5bfc\u51fa\u4f18\u5316';
    var delivery='D:/\u4e8c\u5341\u56db\u98df/\u4e8c\u5341\u56db\u98df_\u5168\u7247\u52a8\u4f5c\u4fee\u8ba2_v3_\u4ea4\u4ed8';
    var bundled=File(delivery+'/\u4e8c\u5341\u56db\u98df_\u5168\u7247\u52a8\u4f5c\u4fee\u8ba2_v3.aep');
    var logFile=File(outputDir+'/tile_optimize.log');
    logFile.encoding='UTF-8';
    logFile.open('w');
    logFile.close();
    function log(text){
        logFile.open('a');
        logFile.writeln(new Date().getTime()+' '+text);
        logFile.close();
    }
    function transform(layer){return layer.property('ADBE Transform Group');}
    function localPlace(layer,x,y){
        var group=transform(layer);
        group.property('ADBE Anchor Point').setValue([0,0]);
        group.property('ADBE Position').setValue([x,y]);
    }
    function barycentric(points,x,y){
        var u=[points[1][0]-points[0][0],points[1][1]-points[0][1]];
        var v=[points[2][0]-points[0][0],points[2][1]-points[0][1]];
        var dx=x-points[0][0],dy=y-points[0][1],det=u[0]*v[1]-u[1]*v[0];
        if(!det)throw Error('Degenerate triangle');
        return [(dx*v[1]-dy*v[0])/det,(dy*u[0]-dx*u[1])/det];
    }
    function same(a,b){return Math.abs(a-b)<.0001;}
    function userSourceSafe(project){
        return !project||project.numItems===0||(project.file&&project.file.fsName===bundled.fsName);
    }
    app.exitAfterLaunchAndEval=false;
    try{
        log('START');
        app.beginSuppressDialogs();
        if(!userSourceSafe(app.project))throw Error('Another project is open');
        if(!app.project.file)app.open(bundled);
        var project=app.project,rigs=[];
        for(var i=1;i<=project.numItems;i++){
            var c=project.item(i);
            if(c instanceof CompItem&&c.name.indexOf('\u52a8\u4f5c\u6e90_v2_')===0)rigs.push(c);
        }
        if(rigs.length!==18)throw Error('Expected 18 rigs, got '+rigs.length);
        var stage=project.items.addFolder('Render-only crop tiles');
        var n=0;
        for(var j=0;j<rigs.length;j++){
            var rig=rigs[j],tiles={};
            for(var i=1;i<=rig.numLayers;i++){
                var layer=rig.layer(i);
                if(layer.name.indexOf('\u539f\u753b\u8499\u76ae_')!==0)continue;
                var effects=layer.property('ADBE Effect Parade'),pin=effects.property('ADBE Corner Pin');
                if(!pin)throw Error('Missing corner pin in '+layer.name);
                var mask=layer.property('ADBE Mask Parade').property(1);
                var maskPath=mask.property('ADBE Mask Shape'),sh=maskPath.value,points=sh.vertices;
                if(points.length!==3)throw Error('Unexpected mask '+layer.name);
                var tr=transform(layer),an=tr.property('ADBE Anchor Point').value,position=tr.property('ADBE Position').value,scale=tr.property('ADBE Scale').value;
                if(layer.parent||layer.threeDLayer||!same(an[0],0)||!same(an[1],0)||!same(position[0],0)||!same(position[1],0)||!same(scale[0],100)||!same(scale[1],100))throw Error('Unexpected render transform '+layer.name);
                var source=layer.source;
                var ox=Math.max(0,Math.floor(Math.min(points[0][0],points[1][0],points[2][0]))-4);
                var oy=Math.max(0,Math.floor(Math.min(points[0][1],points[1][1],points[2][1]))-4);
                var ow=Math.min(source.width,Math.ceil(Math.max(points[0][0],points[1][0],points[2][0]))+4)-ox;
                var oh=Math.min(source.height,Math.ceil(Math.max(points[0][1],points[1][1],points[2][1]))+4)-oy;
                var key=source.id+'_'+ox+'_'+oy+'_'+ow+'_'+oh;
                var tile=tiles[key];
                if(!tile){
                    tile=project.items.addComp('TILE_'+key,ow,oh,source.pixelAspect,rig.duration,rig.frameRate);
                    tile.parentFolder=stage;
                    localPlace(tile.layers.add(source),-ox,-oy);
                    tiles[key]=tile;
                }
                var expression=pin.property(1).expression;
                var stop=expression.lastIndexOf(';[a[0]');
                if(stop<0)throw Error('Unexpected expression '+rig.name+' '+layer.name);
                var header=expression.slice(0,stop+1);
                layer.replaceSource(tile,false);
                localPlace(layer,ox,oy);
                var local=[];
                for(var k=0;k<points.length;k++)local.push([points[k][0]-ox,points[k][1]-oy]);
                sh.vertices=local;
                maskPath.setValue(sh);
                var corners=[[ox,oy],[ox+ow,oy],[ox,oy+oh],[ox+ow,oy+oh]];
                for(var k=0;k<corners.length;k++){
                    var a=barycentric(points,corners[k][0],corners[k][1]);
                    pin.property(k+1).expression=header+'[a[0]+('+a[0]+')*(b[0]-a[0])+('+a[1]+')*(c[0]-a[0])-('+ox+'),a[1]+('+a[0]+')*(b[1]-a[1])+('+a[1]+')*(c[1]-a[1])-('+oy+')];';
                }
                n++;
            }
            log('RIG '+rig.name+' TOTAL '+n);
        }
        if(n<900)throw Error('Too few triangle layers '+n);
        for(var i=1;i<=project.numItems;i++){
            var c=project.item(i);
            if(c.id===16222||c.id===14645||c.id===14757){
                var t=c.id===16222?29/25:c.id===14645?36/25:14/25;
                c.saveFrameToPng(t,File(outputDir+'/'+c.id+'.png'));
                log('PROBE '+c.id);
            }
        }
        var q=project.renderQueue;
        if(q.numItems!==2)throw Error('Unexpected render queue');
        q.item(1).render=false;
        q.item(2).outputModule(1).file=File(outputDir+'/fast_full.mp4');
        project.save(File(delivery+'/\u4e8c\u5341\u56db\u98df_\u52a0\u901f\u5bfc\u51fa\u7f13\u5b58.aep'));
        log('OPTIMIZED '+n);
    }catch(e){log('ERROR '+e.message+' LINE '+e.line);}
    finally{
        app.endSuppressDialogs(false);
        if(app.project&&app.project.file&&app.project.file.name.indexOf('%E4%BA%8C')>=0){
            var name=decodeURI(app.project.file.name);
            if(name.indexOf('\u52a0\u901f\u5bfc\u51fa\u7f13\u5b58')>=0)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
        }
        if(app.project&&app.project.numItems===0)app.quit();
    }
})();