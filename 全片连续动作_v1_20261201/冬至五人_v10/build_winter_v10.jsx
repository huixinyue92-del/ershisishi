app.exitAfterLaunchAndEval=true;
(function(){
    var root='D:/二十四食', w=root+'/全片连续动作_v1_20261201/冬至五人_v10', dst=root+'/二十四食_全片动作修订_v3_交付';
    var workScripts='C:/Users/Lenovo/.codex/tmp/ae-rain';
    var input=File(dst+'/二十四食_全片动作修订_v9_立秋浇汁Duik_最终.aep');
    var output=File(dst+'/二十四食_全片动作修订_v10_冬至五人Duik_最终.aep');
    var lf=File(w+'/冬至五人绑定检查.txt'), owns=false;
    lf.encoding='UTF-8';lf.open('w');lf.close();
    function log(x){lf.open('a');lf.writeln(x);lf.close();}
    function tr(layer,name){return layer.property('ADBE Transform Group').property(name);}
    function pos(layer){return tr(layer,'ADBE Position');}
    function rot(layer){return tr(layer,'ADBE Rotate Z');}
    function ap(layer){return tr(layer,'ADBE Anchor Point');}
    function alpha(layer){return tr(layer,'ADBE Opacity');}
    function scale(layer){return tr(layer,'ADBE Scale');}
    function origin(l){ap(l).setValue([0,0]);pos(l).setValue([0,0]);return l;}
    function pivot(layer,p){
        var a=ap(layer).value,b=pos(layer).value;
        ap(layer).setValue([a[0]+p[0]-b[0],a[1]+p[1]-b[1]]);
        pos(layer).setValue(p);return layer;
    }
    function add(a,b){return [a[0]+b[0],a[1]+b[1]];}
    function sub(a,b){return [a[0]-b[0],a[1]-b[1]];}
    function length(a){return Math.sqrt(a[0]*a[0]+a[1]*a[1]);}
    function rotate(v,a){
        a=a*Math.PI/180;return [v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];
    }
    function clamp(x){return Math.min(1,Math.max(0,x));}
    function smooth(x){x=clamp(x);return x*x*(3-2*x);}
    function interp(keys,f,index){
        for(var j=1;j<keys.length;j++){
            if(f>keys[j][0])continue;
            var a=keys[j-1],b=keys[j],q=smooth((f-a[0])/(b[0]-a[0]));
            return a[index]+(b[index]-a[index])*q;
        }
        return keys[keys.length-1][index];
    }
    function resolvedComp(c,friend){
        if(!(c instanceof CompItem))return null;
        for(var i=1;i<=c.numLayers;i++)if(c.layer(i).name.indexOf(friend+'01')===0)return c;
        for(var i=1;i<=c.numLayers;i++){var f=resolvedComp(c.layer(i).source,friend);if(f)return f;}
        return null;
    }
    app.beginSuppressDialogs();
    try{
        if(app.project.file&&app.project.file.fsName!==input.fsName)throw Error('Unrelated project is open');
        if(!app.project.file)app.open(input);
        var p=app.project;owns=true;log('OPEN '+p.file.fsName);
        var master=p.itemByID(5492),target=p.itemByID(13052),original=p.itemByID(12678);
        if(master.duration!==190||master.frameRate!==25||target.width!==832||target.height!==467||target.duration!==10)throw Error('Winter timeline changed');
        $.evalFile(File(w+'/../立夏祖孙_v6/duik_16_2_29_runtime.jsx'));
        $.evalFile(File(workScripts+'/winter_cast_v10.jsx'));
        var D=$.global.MZ_DuAEF, cast=$.global.V10_cast;
        if(!D||!D.Duik||!D.Duik.PseudoEffects.TWOLAYER_IK||!cast||cast.length!==5)throw Error('Duik or cast configuration is missing');
        var folder=p.items.addFolder('V10 冬至｜五人错峰舀汤圆');
        var scene=p.items.addComp('冬至｜五人依次舀起汤圆',832,467,1,10,25);scene.parentFolder=folder;
        var plate=origin(scene.layers.add(original));plate.name='原画机位｜圆桌和窗外夜景';plate.locked=true;
        var files=[
            ['中间/冬至_爸爸妈妈_分层_v10.psd','C','D','爸爸与妈妈'],
            ['左侧/冬至_奶奶爷爷_分层_v10.psd','A','B','奶奶与爷爷'],
            ['女孩/冬至_女孩_分层_v10.psd','E','','女孩']
        ];
        var times=[];for(var f=0;f<250;f++)times.push(f/25);
        var comps={};
        for(var i=0;i<files.length;i++){
            var row=files[i],file=File(dst+'/补画源文件/冬至五人_v10/'+row[0]);
            if(!file.exists)throw Error('PSD missing '+row[0]);
            var options=new ImportOptions(file);options.importAs=ImportAsType.COMP_CROPPED_LAYERS;
            var imported=p.importFile(options);imported.parentFolder=folder;
            for(var j=1;j<=2;j++){
                if(!row[j])continue;
                var c=resolvedComp(imported,row[j]);
                if(!c||c.width!==832||c.height!==467)throw Error('Cannot locate PSD scene coordinates '+row[j]);
                comps[row[j]]=c;
            }
            function install(c,name){
                c.parentFolder=folder;c.name='冬至｜'+name+'的逐层原画与 Duik';c.frameRate=25;c.duration=10;c.workAreaDuration=10;
                for(var j=1;j<=c.numLayers;j++){var l=c.layer(j);l.inPoint=0;l.outPoint=10;}
                origin(scene.layers.add(c)).name=name+'｜可编辑原画';
            }
            install(comps[row[1]],row[3]);
            if(row[2]&&comps[row[2]]!==comps[row[1]])install(comps[row[2]],row[2]);
        }
        function makeRig(c,k){
            var m={};
            for(var i=1;i<=c.numLayers;i++){
                var l=c.layer(i);m[l.name.slice(0,3)]=l;
                if(/^[RM]0[0-9]/.test(l.name))l.enabled=false;
            }
            function art(id){var l=m[k.prefix+id];if(!l)throw Error('Missing '+k.prefix+id);return l;}
            function ctl(n,point){
                var l=c.layers.addNull(10);l.name=k.name+'｜'+n;l.guideLayer=true;
                ap(l).setValue([0,0]);pos(l).setValue(point);return l;
            }
            var shoulder=ctl('肩根',k.S), wrist=ctl('Duik 手腕',k.W), grip=ctl('瓷勺转动',k.G), aim=ctl('勺口路径',k.P), goal=ctl('腕关节位置',k.W);
            var upper=pivot(art('01'),k.S), lower=pivot(art('02'),k.E), palm=pivot(art('03'),k.W), spoon=pivot(art('04'),k.G), ball=pivot(art('05'),k.G);
            upper.enabled=true;lower.enabled=true;palm.enabled=true;spoon.enabled=true;ball.enabled=true;
            upper.parent=shoulder;lower.parent=upper;goal.parent=lower;palm.parent=wrist;spoon.parent=grip;ball.parent=grip;
            ball.moveBefore(spoon);
            var rim=m[k.prefix+'06'];
            if(rim){rim.enabled=true;rim.moveBefore(ball);}
            var soup=m[k.prefix+'08'];
            if(soup)soup.enabled=true;
            if(D.Duik.setDuikMarker)D.Duik.setDuikMarker(wrist,k.name,D.Duik.LayerTypes.CONTROLLER);
            D.Duik.Rigging.twoLayerIK(upper,lower,goal,wrist);
            var pe=wrist.property('ADBE Effect Parade').property('Pseudo/DUIK 2layer ik');
            if(!pe)throw Error('Missing Duik IK of '+k.name);
            pe.property(1).setValue(1);pe.property(18).setValue(0);pe.property(19).setValue(0);pe.property(20).setValue(0);
            var palmD=sub(k.G,k.W),spoonD=sub(k.P,k.G), span=[length(sub(k.E,k.S)),length(sub(k.W,k.E))];
            var idleOrigin=[k.P[0],k.P[1]+(k.lowerStart||0)];
            var rows=[
                [0,idleOrigin[0],idleOrigin[1],0],[5,idleOrigin[0]-1.2,idleOrigin[1]-2.1,-3],
                [15,k.T[0]-k.sweep*.48,k.T[1]-2,k.dipAngle*.78],
                [21,k.T[0]-k.sweep*.30,k.T[1]+1.5,k.dipAngle],
                [26,k.T[0]+k.sweep*.44,k.T[1]-1,k.dipAngle*.55],
                [37,k.P[0]+.63*k.rise[0],k.P[1]+.61*k.rise[1]+4.1,-1.2],
                [48,k.P[0]+k.rise[0],k.P[1]+k.rise[1],-2.7],
                [59,k.P[0]+k.rise[0]+.55,k.P[1]+k.rise[1]+1.1,.3]
            ];
            var pp=[],wp=[],gp=[], angles=[], hAngles=[], shoulders=[], appear=[], soupAppear=[];
            var distMin=Infinity,actualDip=Infinity,maxLift=0;
            for(var f=0;f<250;f++){
                var local=f-k.start,time=times[f],spec=Math.max(0,local);
                var idleWeight=1-smooth((local-2)/11)*(1-smooth((local-37)/15));
                var breath=(Math.sin(time*3.3+k.phase)+.28*Math.sin(time*5.2+k.phase*.65))*idleWeight;
                var air=Math.sin(time*2.36+k.phase*1.3)*idleWeight;
                var place=[interp(rows,spec,1)+1.24*air,interp(rows,spec,2)+1.63*breath];
                var angle=interp(rows,spec,3)+1.65*air,ha=angle*k.handFactor;
                var body=[k.S[0]+.55*Math.sin(time*2.9+k.phase),k.S[1]+.62*Math.sin(time*3.17+k.phase)];
                var armDelta=add(rotate(palmD,ha),rotate(spoonD,angle)), desiredW=sub(place,armDelta);
                var ray=sub(desiredW,body), r=length(ray), max=span[0]+span[1]-.55, min=Math.abs(span[0]-span[1])+.55;
                var rr=Math.max(min,Math.min(max,r));
                if(r>.2&&Math.abs(rr-r)>.00001)desiredW=add(body,[ray[0]*rr/r,ray[1]*rr/r]);
                var palmGrip=add(desiredW,rotate(palmD,ha)),actual=add(palmGrip,rotate(spoonD,angle));
                wp.push(desiredW);gp.push(palmGrip);pp.push(actual);angles.push(angle);hAngles.push(ha);shoulders.push(body);
                var emerge=smooth((local-23)/5);appear.push(emerge*100);soupAppear.push(emerge*100);
                if(local>=20&&local<=26)actualDip=Math.min(actualDip,length(sub(actual,k.T)));
                maxLift=Math.max(maxLift,k.T[1]-actual[1]);
                distMin=Math.min(distMin,length(sub(desiredW,body)));
            }
            pos(shoulder).setValuesAtTimes(times,shoulders);
            pos(aim).setValuesAtTimes(times,pp);pos(wrist).setValuesAtTimes(times,wp);pos(grip).setValuesAtTimes(times,gp);
            rot(wrist).setValuesAtTimes(times,hAngles);rot(grip).setValuesAtTimes(times,angles);
            var refA='thisComp.layer("'+aim.name+'")',refW='thisComp.layer("'+wrist.name+'")',refG='thisComp.layer("'+grip.name+'")';
            pos(wrist).expression='var p='+refA+'.transform.position, a=degreesToRadians('+refW+'.transform.rotation), b=degreesToRadians('+refG+'.transform.rotation);'+
                'var hx='+palmD[0]+',hy='+palmD[1]+',sx='+spoonD[0]+',sy='+spoonD[1]+';'+
                '[p[0]-(hx*Math.cos(a)-hy*Math.sin(a))-(sx*Math.cos(b)-sy*Math.sin(b)),p[1]-(hx*Math.sin(a)+hy*Math.cos(a))-(sx*Math.sin(b)+sy*Math.cos(b))];';
            pos(grip).expression='var q='+refW+'.toComp(['+palmD[0]+','+palmD[1]+']);[q[0],q[1]];';
            alpha(ball).setValuesAtTimes(times,appear);if(soup)alpha(soup).setValuesAtTimes(times,soupAppear);
            var rings=c.layers.addShape();rings.name=k.name+'｜汤面在舀起时轻荡';origin(rings);pos(rings).setValue(k.T);
            if(rim)rings.moveAfter(rim);else rings.moveAfter(spoon);
            var vectors=rings.property('ADBE Root Vectors Group');vectors.addProperty('ADBE Vector Shape - Ellipse');vectors.addProperty('ADBE Vector Graphic - Stroke');
            var size=vectors.property(1).property('ADBE Vector Ellipse Size'), stroke=vectors.property(2);
            stroke.property('ADBE Vector Stroke Color').setValue([.96,.88,.76]);stroke.property('ADBE Vector Stroke Width').setValue(.55);
            var sizes=[],op=[];
            for(var f=0;f<250;f++){
                var dt=f-k.start-19,q=clamp(dt/20);
                sizes.push([5+22*q,1.8+6.5*q]);op.push(63*smooth(q/.20)*(1-smooth((q-.40)/.60)));
            }
            size.setValuesAtTimes(times,sizes);alpha(rings).setValuesAtTimes(times,op);
            var verify=ctl('验证手腕',[0,0]);
            pos(verify).expression='var a=thisComp.layer("'+goal.name+'"), b='+refW+';[length(a.toComp(a.anchorPoint),b.toComp(b.anchorPoint)),0]';
            var residual=0;
            for(i=0;i<250;i++)residual=Math.max(residual,pos(verify).valueAtTime(times[i],false)[0]);
            if(rot(upper).expressionError||rot(lower).expressionError||pos(wrist).expressionError||pos(grip).expressionError||residual>.35||actualDip>8||maxLift<17){
                throw Error(k.name+' IK '+residual+' in-bowl distance '+actualDip+' lift '+maxLift+' errors '+rot(upper).expressionError+' '+rot(lower).expressionError+' '+pos(wrist).expressionError+' '+pos(grip).expressionError);
            }
            verify.remove();
            var mark=new MarkerValue(k.name+'下勺');scene.markerProperty.setValueAtTime((k.start+16)/25,mark);
            log(k.name+' Duik wrist '+residual.toFixed(3)+'px, intersects bowl '+actualDip.toFixed(2)+'px, spoon rises '+maxLift.toFixed(1)+'px, dip frame '+(k.start+21));
        }
        for(i=0;i<cast.length;i++)makeRig(comps[cast[i].prefix],cast[i]);
        var steam=0;
        for(i=1;i<=target.numLayers;i++){
            var l=target.layer(i);
            if(l.name.indexOf('碗上轻蒸汽')===0&&l.enabled){steam++;continue;}
            l.enabled=false;
        }
        var inserted=origin(target.layers.add(scene));inserted.name='V10 五人轮流舀起｜原画、五组 Duik 与汤面';
        inserted.moveToEnd();inserted.inPoint=0;inserted.outPoint=10;
        log('Kept '+steam+' original steam overlays');
        var preview=p.items.addComp('冬至｜五人错峰舀汤圆｜141.60秒试听',960,540,1,10,25);preview.parentFolder=folder;
        var parent=origin(preview.layers.add(master));parent.startTime=-141.6;parent.inPoint=0;parent.outPoint=10;scale(parent).setValue([50,50]);
        while(p.renderQueue.numItems)p.renderQueue.item(p.renderQueue.numItems).remove();
        var rq=p.renderQueue.items.add(preview),om=rq.outputModule(1),templates=om.templates,found=false;
        for(i=0;i<templates.length;i++)if(/H\.264/.test(templates[i])){om.applyTemplate(templates[i]);found=true;break;}
        if(!found)throw Error('H.264 preset missing');
        om.file=File(dst+'/预览/冬至_五人错峰舀汤圆_Duik_v10.mp4');
        var rootPath=Folder(dst).fsName.toLowerCase()+'\\', n=0;
        for(i=1;i<=p.numItems;i++){
            var footage=p.item(i);if(!(footage instanceof FootageItem))continue;
            if(footage.footageMissing)throw Error('Missing linked footage '+footage.name);
            var media=footage.file;if(!media)continue;
            if(!media.exists||media.fsName.toLowerCase().indexOf(rootPath)!==0)throw Error('Outside-package footage '+media.fsName);
            n++;
        }
        log('Checked '+n+' file-backed links');p.save(output);log('SAVED '+output.fsName);log('READY');
    }catch(e){log('ERROR '+e.toString()+' '+e.fileName+':'+e.line);}
    finally{if(owns&&app.project.file)app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();

