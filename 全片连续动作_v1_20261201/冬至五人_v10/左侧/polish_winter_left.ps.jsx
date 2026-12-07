(function(){
 var work='D:/二十四食/全片连续动作_v1_20261201/冬至五人_v10/左侧';
 var psd=File('D:/二十四食/二十四食_全片动作修订_v3_交付/补画源文件/冬至五人_v10/左侧/冬至_奶奶爷爷_分层_v10.psd');
 var log=File(work+'/袖口汤面终审检查.txt'), ol=app.displayDialogs, ou=app.preferences.rulerUnits, d, q;
 log.encoding='UTF-8';log.open('w');
 function rect(b){return [[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];}
 function trim(l,p,s){
   d.activeLayer=l;d.selection.select(p,SelectionType.REPLACE,s,true);
   d.selection.invert();d.selection.clear();d.selection.deselect();return l;
 }
 function cut(n,p,s){
   var l=q.duplicate();l.name=n;l.visible=true;return trim(l,p,s);
 }
 function repair(n,src,dst,outline,feather){
   var l=cut(n,rect(src),.04),b=l.bounds;
   l.resize(100*(dst[2]-dst[0])/(b[2].as('px')-b[0].as('px')),100*(dst[3]-dst[1])/(b[3].as('px')-b[1].as('px')),AnchorPosition.MIDDLECENTER);
   b=l.bounds;l.translate(UnitValue(dst[0]-b[0].as('px'),'px'),UnitValue(dst[1]-b[1].as('px'),'px'));
   return trim(l,outline,feather);
 }
 try{
   app.displayDialogs=DialogModes.NO;app.preferences.rulerUnits=Units.PIXELS;
   d=app.open(psd); var m={};
   for(var i=0;i<d.artLayers.length;i++)m[d.artLayers[i].name.substr(0,3)]=d.artLayers[i];
   q=m.R00;
   var knit=repair('B07 手勺移开后露出的原画棕衣',[247,210,269,233],[173,223,253,291],
    [[187,235],[198,231],[209,227],[222,222],[238,222],[248,228],[252,236],[250,248],[247,258],[239,268],[231,274],[225,282],[218,288],[205,291],[192,287],[181,281],[174,273],[175,259],[179,245]],1.64);
   knit.move(m.B07,ElementPlacement.PLACEBEFORE);m.B07.remove(); m.B07=knit;
   var collar=cut('B11 爷爷前景固定领口',[ [198,179],[209,182],[222,185],[235,186],[249,183],[252,191],[251,200],[248,208],[246,216],[243,222],[238,223],[234,219],[230,216],[227,216],[224,220],[221,217],[217,212],[210,208],[205,201],[201,194] ],.48);
   collar.move(m.B02,ElementPlacement.PLACEBEFORE);m.B11=collar;
   var bowl=repair('B08 爷爷碗内舀走后的琥珀色原画汤面',[266,266,273,273],[245,266,270,276],
      [[246,270],[250,267],[255,266],[263,266],[268,268],[270,272],[266,275],[260,276],[251,275],[247,273]],.66);
   bowl.move(m.B08,ElementPlacement.PLACEBEFORE);m.B08.remove();m.B08=bowl;bowl.visible=false;
   var spot=repair('旧勺把旁的原画棕色补点',[184,283,203,292],[175,287,201,310],
      [[178,292],[185,288],[194,288],[200,293],[200,302],[193,308],[184,309],[178,305],[175,299]],1.4);
   spot.move(m.A07,ElementPlacement.PLACEBEFORE);
   d.activeLayer=spot;var fixed=spot.merge();fixed.name='A07 旧奶奶勺移开后露出的棕衣原纹理';m.A07=fixed;
   d.save();
   log.writeln('SAVED left PSD collar/cuff matte + broth without blue');log.close();log.open('a');
   q.visible=true;
   for(var j=1;j<=5;j++){ m['A0'+j].visible=false; m['B0'+j].visible=false; }
   bowl.visible=true;
   d.saveAs(File(work+'/袖口汤面修补检查.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
 } catch(e){log.writeln('ERROR '+e.message+' '+e.line);}
 finally{if(d)d.close(SaveOptions.DONOTSAVECHANGES);app.displayDialogs=ol;app.preferences.rulerUnits=ou;log.close();}
})();
