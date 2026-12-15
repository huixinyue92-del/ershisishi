app.exitAfterLaunchAndEval=true;
(function(){
 var w='D:/二十四食/全片连续动作_v1_20261201/v24立秋分件',dir=w+'/qc/complete',d=Folder(dir);if(!d.exists)d.create();
 var f=File(dir+'/render.log');f.encoding='UTF-8';f.open('w');f.close();
 function log(msg){f.open('a');f.writeln(new Date().toString()+'  '+msg);f.close();}
 function check(b,msg){if(!b)throw Error(msg);}
 var project=null;
 app.beginSuppressDialogs();
 try{
   check(!app.project.file&&!app.project.numItems,'请使用独立实例');
   log('OPEN v24');project=app.open(File('D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v24_立秋分件.aep'));
   var c=null,i;
   for(i=1;i<=project.numItems;i++){
     var item=project.item(i);
     if(item instanceof CompItem&&item.name==='二十四食｜v24 完整制作')c=item;
     if(item instanceof FootageItem&&item.file)check(!item.footageMissing&&item.file.exists,'素材离线 '+item.name);
   }
   check(c&&c.width===1920&&c.height===1080&&c.frameRate===25&&Math.round(c.duration*25)===4665,'主合成');
   check(c.layer('分镜｜立秋').source.layer(1).source.layer(1).source.layer(8).name==='CTRL 手肘｜肩下弧线','立秋手臂版本');
   while(project.renderQueue.numItems)project.renderQueue.item(1).remove();
   c.resolutionFactor=[1,1];c.workAreaStart=0;c.workAreaDuration=c.duration;
   function output(mode){
     var job=project.renderQueue.items.add(c);job.timeSpanStart=0;job.timeSpanDuration=c.duration;
     var out=job.outputModule(1);
     if(mode==='audio'){out.applyTemplate('AIFF 48kHz');out.file=File(dir+'/mix.aif');}
     else{
       var a=out.templates,ti;
       for(ti=0;ti<a.length;ti++)if(/TIFF/.test(a[ti])){out.applyTemplate(a[ti]);break;}
       check(ti<a.length,'no TIFF template');
       out.file=File(dir+'/master_[#####].tif');
     }
     log('QUEUE '+mode+' '+job.timeSpanStart+' '+job.timeSpanDuration);
     return job;
   }
   var sound=output('audio'),picture=output('picture');
   log('RENDER 4665 frames');project.renderQueue.render();
   check(sound.status===RQItemStatus.DONE&&picture.status===RQItemStatus.DONE,'中断 '+sound.status+' '+picture.status);
   log('DONE');
 }catch(e){log('ERROR '+e.toString()+' '+e.line);}
 finally{if(project)project.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
