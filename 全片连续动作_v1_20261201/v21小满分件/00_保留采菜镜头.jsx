app.exitAfterLaunchAndEval=true;
(function(){
 var dir='D:/二十四食/全片连续动作_v1_20261201/v21小满分件/qc/',f=File(dir+'survey.log');if(!Folder(dir).exists)Folder(dir).create();f.encoding='UTF-8';f.open('w');f.close();
 function log(s){f.open('a');f.writeln(s);f.close();}
 function ft(t){return Math.round(t*25)}
 function tx(l,key){return l.property('ADBE Transform Group').property('ADBE '+key);}
 var seen={},p,own=false,master;

 function vec(l,key,frame){var p=tx(l,key); var v=p.valueAtTime(frame/25,false);return v instanceof Array?v.join(','):v.toString();}
 function dump(c){
  log(c.id+' '+c.name+' '+c.numLayers);
  for(var i=1;i<=c.numLayers;i++){
    var l=c.layer(i);if(!l.enabled)continue;
    log(i+' '+l.name+' par '+(l.parent?l.parent.index:0)+' anchor '+vec(l,'Anchor Point',0)+' pos '+vec(l,'Position',0)+' r '+vec(l,'Rotate Z',0)+' s '+vec(l,'Scale',0));
  }
 }
 app.beginSuppressDialogs();
 try{if(app.project.file||app.project.numItems)throw Error('busy');p=app.open(File('D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v20_雨水分件.aep'));own=true;

 var main=p.itemByID(14155),tasting=p.itemByID(14119);dump(main);dump(tasting);
 if(main.layer(1).source.id!==14119||main.layer(2).source.id!==14089)throw Error('源镜头不匹配');
 for(var t=0;t<90;t+=30)tasting.saveFrameToPng(t/25,File(dir+'before'+t+'.png'));
 main.saveFrameToPng(44/25,File(dir+'garden.png'));
 while(p.renderQueue.numItems)p.renderQueue.item(1).remove();
 p.reduceProject([main]);p.save(File(dir+'source.aep'));log('READY');
 }catch(e){log('ERROR '+e.toString()+' '+e.line);}
 finally{if(own)p.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
