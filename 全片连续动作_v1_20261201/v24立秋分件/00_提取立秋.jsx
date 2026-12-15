app.exitAfterLaunchAndEval=true;
(function(){
 var dir='D:/二十四食/全片连续动作_v1_20261201/v24立秋分件/qc/',f=File(dir+'survey.log');if(!Folder(dir).exists)Folder(dir).create();f.encoding='UTF-8';f.open('w');f.close();
 function log(s){f.open('a');f.writeln(s);f.close();}
 function ft(t){return Math.round(t*25)}
 function tx(l,key){return l.property('ADBE Transform Group').property('ADBE '+key);}
 var seen={},p,own=false,master;

 function vec(l,key,frame){var p=tx(l,key); var v=p.valueAtTime(frame/25,false);return v instanceof Array?v.join(','):v.toString();}
 function dump(c){
 if(seen[c.id])return;seen[c.id]=true;
 log('COMP '+c.id+' '+c.name+' '+c.numLayers+' '+c.width+'x'+c.height+' '+ft(c.duration));
 for(var i=1;i<=c.numLayers;i++){var l=c.layer(i),s=l.source;if(!l.enabled)continue;
 var fx=l.property('ADBE Effect Parade');if(fx&&fx.property('ADBE Displacement Map'))log('MOVE '+c.id+' '+l.name);if(!s){log(i+' '+l.name+' vector');continue;}
 log(i+' '+l.name+' '+ft(l.startTime)+' '+ft(l.inPoint)+' '+ft(l.outPoint)+' src '+s.id+' '+s.name+' '+(s.file?decodeURI(s.file.name):'')+' '+vec(l,'Position',0)+' '+vec(l,'Anchor Point',0)+' parent '+(l.parent?l.parent.index:0)+' rot '+vec(l,'Rotate Z',0)+' sc '+vec(l,'Scale',0));
 if(s instanceof CompItem)dump(s);}
 }
 app.beginSuppressDialogs();
 try{if(app.project.file||app.project.numItems)throw Error('busy');p=app.open(File('D:/二十四食/二十四食_全片动作修订_v3_交付/二十四食_全片动作修订_v23_大暑分件.aep'));own=true;
 for(var i=1;i<=p.numItems;i++)if(p.item(i).name==='二十四食｜v23 完整制作')master=p.item(i);
 var m=master.layer('分镜｜立秋'),main=m.source;log('MASTER '+m.index+' '+ft(m.inPoint)+' '+ft(m.outPoint));dump(main);
 for(var t=0;t<ft(main.duration);t+=20)main.saveFrameToPng(t/25,File(dir+'before'+t+'.png'));
 while(p.renderQueue.numItems)p.renderQueue.item(1).remove();
 p.reduceProject([main]);p.save(File(dir+'source.aep'));log('READY');
 }catch(e){log('ERROR '+e.toString()+' '+e.line);}
 finally{if(own)p.close(CloseOptions.DO_NOT_SAVE_CHANGES);app.endSuppressDialogs(false);}
})();
