(function(){
    var home='D:/二十四食', w=home+'/全片连续动作_v1_20261201/冬至五人_v10/中间', assets=home+'/二十四食_全片动作修订_v3_交付/补画源文件/冬至五人_v10/中间';
    var target=File(assets+'/冬至_爸爸妈妈_分层_v10.psd');
    var f=File(w+'/中间两人遮挡修复.txt'), d, old=app.displayDialogs, units=app.preferences.rulerUnits;
    f.encoding='UTF-8';f.open('w');
    function sel(coords,s){d.selection.select(coords,SelectionType.REPLACE,s,true);}
    function rect(c){return [[c[0],c[1]],[c[2],c[1]],[c[2],c[3]],[c[0],c[3]]];}
    function trim(l,p,s){d.activeLayer=l;sel(p,s);d.selection.invert();d.selection.clear();d.selection.deselect();return l;}
    function take(q,n,p,s){var l=q.duplicate();l.name=n;l.visible=true;return trim(l,p,s);}
    function patch(q,n,src,dst,outline,soft){
        var l=take(q,n,rect(src),.05),b=l.bounds;
        l.resize(100*(dst[2]-dst[0])/(b[2].as('px')-b[0].as('px')),100*(dst[3]-dst[1])/(b[3].as('px')-b[1].as('px')),AnchorPosition.MIDDLECENTER);
        b=l.bounds;l.translate(UnitValue(dst[0]-b[0].as('px'),'px'),UnitValue(dst[1]-b[1].as('px'),'px'));return trim(l,outline,soft);
    }
    function join(patch,base,clip){
        var n=base.name;patch.move(base,ElementPlacement.PLACEBEFORE);if(clip)patch.grouped=true;
        d.activeLayer=patch;var l=patch.merge();l.name=n;return l;
    }
    function verify(names){for(var j=0;j<names.length;j++){if(!m[names[j]])throw Error('Missing '+names[j]);}}
    try {
        app.displayDialogs=DialogModes.NO;app.preferences.rulerUnits=Units.PIXELS;
        d=app.open(target);
        var m={};
        for(var i=0;i<d.artLayers.length;i++){var l=d.artLayers[i];m[l.name.substring(0,3)]=l;}
        verify(['C07','D07','C01','D01','C02','D02','M00']);
        var q=m.M00;
        // Cover both the entire old grip silhouette and the small ceramic cap at eleven o'clock.
        var fatherBack=patch(q,'干净袖料与蓝毛衣胸前纹理',[406,206,433,245],[320,203,382,270],
          [[333,207],[345,206],[355,209],[363,212],[369,216],[376,222],[379,228],[375,239],[371,249],[364,256],[354,262],[345,266],[335,264],[327,257],[325,246],[326,234],[329,220]],1.45);
        m.C07=join(fatherBack,m.C07,false);
        var fatherLower=patch(q,'肘部背后只保留蓝色衣料',[406,217,434,247],[302,250,357,293],
          [[310,275],[317,259],[333,254],[344,255],[348,264],[346,276],[341,285],[331,288],[319,292],[311,291],[307,285]],1.5);
        m.C07=join(fatherLower,m.C07,false);
        // These sleeve tiles stay inside the corresponding cropped arms. The native PSD transparency clips each correction.
        var fatherArm=patch(q,'上臂纹理擦除旧手色',[315,205,333,230],[324,213,347,268],
          [[329,214],[340,216],[344,224],[344,240],[339,253],[337,263],[326,265],[324,254],[325,237],[326,223]],1.0);
        m.C01=join(fatherArm,m.C01,true);
        var fatherFore=patch(q,'前臂内缘擦除旧手色',[313,218,329,240],[320,230,354,267],
          [[330,233],[342,234],[352,241],[353,252],[352,262],[346,267],[333,266],[328,260],[328,246]],.94);
        m.C02=join(fatherFore,m.C02,true);
        var motherBack=patch(q,'粉色毛衣盖住旧握勺轮廓',[551,216,580,248],[471,211,552,275],
          [[485,218],[496,218],[505,223],[514,228],[525,234],[528,239],[525,246],[518,251],[513,259],[508,268],[500,271],[488,271],[481,266],[475,258],[474,245],[476,230]],1.48);
        m.D07=join(motherBack,m.D07,false);
        var motherLower=patch(q,'椅边与粉衣肘后去掉陶碗误色',[551,215,579,250],[460,251,505,293],
          [[469,253],[481,254],[492,255],[497,263],[496,274],[488,283],[479,290],[471,292],[464,288],[461,281],[461,274],[464,264]],1.5);
        m.D07=join(motherLower,m.D07,false);
        var motherArm=patch(q,'上臂内缘去掉旧手与旧勺',[550,215,571,250],[472,215,519,279],
          [[484,217],[502,219],[509,224],[512,231],[507,242],[502,251],[498,264],[493,275],[484,278],[474,270],[472,257],[477,240]],1.08);
        m.D01=join(motherArm,m.D01,true);
        var motherFore=patch(q,'前臂内缘只留粉色袖口',[549,221,566,246],[473,226,508,275],
          [[481,230],[497,229],[507,236],[507,250],[504,266],[498,273],[487,273],[479,269],[477,257],[477,242]],.95);
        m.D02=join(motherFore,m.D02,true);
        var opts=new PhotoshopSaveOptions();opts.layers=true;opts.embedColorProfile=true;d.saveAs(target,opts,false,Extension.LOWERCASE);
        f.writeln('SAVED native PSD C/D 01 02 07; original shape frames and localized transparency retained');
        var disabled=['C01','C02','C03','C04','C05','D01','D02','D03','D04','D05'];
        for(var j=0;j<disabled.length;j++)m[disabled[j]].visible=false;
        q.visible=true;
        d.saveAs(File(w+'/净底二审.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
        for(j=0;j<disabled.length;j++)m[disabled[j]].visible=true;
        d.saveAs(File(w+'/组合二审.png'),new PNGSaveOptions(),true,Extension.LOWERCASE);
    } catch(e){f.writeln('ERROR '+e.message+' LINE '+e.line);}
    finally {if(d)d.close(SaveOptions.DONOTSAVECHANGES);app.displayDialogs=old;app.preferences.rulerUnits=units;f.close();}
})();
