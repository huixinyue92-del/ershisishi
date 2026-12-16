/* After Effects 2026 + Duik Angela 17.1.x */
(function () {
    var here = File($.fileName).parent;
    var fps = 25;
    var width = 836;
    var height = 470;
    var duik = File(Folder.appPackage.fsName + "/Scripts/ScriptUI Panels/Duik Rigging.jsx");
    if (!duik.exists) {
        duik = File("D:/AE/Jewel/Adobe After Effects 2026/Support Files/Scripts/ScriptUI Panels/Duik Rigging.jsx");
    }
    function require(ok, message) { if (!ok) throw new Error(message); }
    function t(layer) { return layer.property("ADBE Transform Group"); }
    function position(layer) { return t(layer).property("ADBE Position"); }
    function rotation(layer) { return t(layer).property("ADBE Rotate Z"); }
    function anchor(layer) { return t(layer).property("ADBE Anchor Point"); }
    function opacity(layer) { return t(layer).property("ADBE Opacity"); }
    function dist(a,b) { var x=a[0]-b[0], y=a[1]-b[1]; return Math.sqrt(x*x+y*y); }
    function translate(a,b) { return [a[0]+b[0],a[1]+b[1]]; }
    function moveAround(point,pivot,row) {
        var a = row[3] * Math.PI / 180;
        var dx=point[0]-pivot[0],dy=point[1]-pivot[1];
        return [pivot[0]+dx*Math.cos(a)-dy*Math.sin(a)+row[1],
                pivot[1]+dx*Math.sin(a)+dy*Math.cos(a)+row[2]];
    }
    function findLayer(comp, name) {
        for (var i=1;i<=comp.numLayers;i++) {
            var l=comp.layer(i);
            if (l.name===name || l.name.indexOf(name + "/")===0 || l.name.indexOf(name + ".psd")===0) return l;
        }
        throw new Error("找不到 PSD 图层 " + name + " / " + comp.name);
    }
    function pivot(layer, point) {
        var p=position(layer).value, a=anchor(layer).value;
        anchor(layer).setValue([a[0]+point[0]-p[0], a[1]+point[1]-p[1]]);
        position(layer).setValue(point);
    }
    function nullAt(comp, name, point) {
        var ctl=comp.layers.addNull(comp.duration);
        ctl.name=name;
        ctl.guideLayer=true;
        anchor(ctl).setValue([0,0]);
        position(ctl).setValue(point);
        return ctl;
    }
    function moveLayer(layer, rows, points) {
        var times=[], positions=[], angles=[];
        for(var i=0;i<rows.length;i++){
            times.push(rows[i][0]); positions.push(points[i]); angles.push(rows[i][3]);
        }
        var p=position(layer), r=rotation(layer);
        p.setValuesAtTimes(times,positions);
        r.setValuesAtTimes(times,angles);
        for (var j=1;j<=times.length;j++) {
            p.setInterpolationTypeAtKey(j,KeyframeInterpolationType.BEZIER,KeyframeInterpolationType.BEZIER);
            p.setTemporalEaseAtKey(j,[new KeyframeEase(0,33.33)],[new KeyframeEase(0,33.33)]);
            if (j>1 && j<times.length && dist(positions[j-2],positions[j-1])>0.05 && dist(positions[j-1],positions[j])>0.05)
                p.setSpatialTangentsAtKey(j,[0,0],[0,0]);
            r.setTemporalEaseAtKey(j,[new KeyframeEase(0,40)],[new KeyframeEase(0,40)]);
        }
    }
    function marker(comp,time,name){ comp.markerProperty.setValueAtTime(time,new MarkerValue(name)); }
    function openRuntime(plugin) {
        require(plugin.exists, "找不到 Duik Rigging.jsx，请核对 Duik Angela 安装路径。");
        plugin.encoding="UTF-8";
        require(plugin.open("r"), "读不到 Duik Angela 的脚本。");
        var src=plugin.read(); plugin.close();
        var cut=src.lastIndexOf("// Init everything");
        require(cut>0 && src.indexOf("Duik.Constraint.twoLayerIK = function")>=0,
            "需要兼容的 Duik Angela 17.1.x。");
        return eval(src.substring(0,cut) +
            "\nDuAEF.init(scriptName,scriptVersion,companyName);\n" +
            "DuAEF.enterRunTime();\nreturn {duik:Duik,version:scriptVersion};\n})(this);");
    }
    function assetFile(name){ return File(here.fsName+"/素材/"+name+".png"); }
    function importFile(file, importType, folder){
        require(file.exists, "缺少素材 " + file.fsName);
        var options=new ImportOptions(file);
        require(options.canImportAs(importType), "AE 无法以指定方式导入 " + file.name);
        options.importAs=importType;
        var item=app.project.importFile(options); item.parentFolder=folder; return item;
    }
    function addOrigin(comp,item) {
        var l=comp.layers.add(item);
        anchor(l).setValue([0,0]); position(l).setValue([0,0]);
        return l;
    }


function log(s){$.writeln(s);}
try{
app.beginSuppressDialogs();
require(!app.project || (app.project.numItems===0 && !app.project.dirty),"请先保存现有项目，然后新建空白工程运行本脚本。");
var root=here.fsName+"/",out=File(root+"立冬_三镜原生修订.aep");
require(!out.exists,"原生工程已存在，请先将该文件改名以免覆盖。");
if(!app.project)app.newProject();
var rt=openRuntime(duik),D=rt.duik;
log("Duik "+rt.version);
var master=app.project.items.addComp("立冬｜四镜连放",836,470,1,8,25);
var data=[["01_立冬_切白菜", [166, 218], [114, 270], [168, 283], "", [[0.0, 2.28426, -7.70791, 0], [0.24, 0.4208, -1.89249, 0], [0.55, 0.0, 0.0, 0], [0.96, 2.35249, -8.6749, 0], [1.36, 0.0, 0.0, 0], [1.48, 0.4208, -1.89249, 0]]], ["02_立冬_祖孙包饺子", [90, 260], [146, 307], [267, 345], "", [[0.0, 1.82294, -6.38473, 0], [0.44, 2.85148, -10.69045, 0], [0.8, 0.95326, -3.18043, 0], [1.0, 0.0, 0.0, 0], [1.2, 0.64476, -2.11753, 0], [1.44, 2.356, -8.5331, 0]]], ["03_立冬_端饺子", [206, 301], [178, 343], [179, 381], "", [[0.0, -11.6083, -10.7081, 0], [0.72, -10.4921, -9.34485, 0], [1.24, -6.22552, -4.89725, 0], [1.88, -1.30544, -0.90023, 0], [2.2, 0.0, 0.0, 0], [2.68, 0.0, 0.0, 0]]], ["04_立冬_尝饺子", [570, 215], [522, 255], [545, 209], "", [[0.0, 18.16715, 14.79246, 0], [0.24, 16.11299, 12.76579, 0], [0.64, 8.33804, 5.81514, 0], [0.92, 2.37593, 1.26677, 0], [1.36, 0.0, 0.0, 0], [1.76, 0.0, 0.0, 0], [2.24, 4.62705, 3.01125, 0]]]];
var start=0;
for(var i=0;i<4;i++){
var s=data[i],folder=app.project.items.addFolder(s[0]),c=importFile(File(root+s[0]+".psd"),ImportAsType.COMP_CROPPED_LAYERS,folder);
var dur=[1.52,1.48,2.72,2.28][i];c.frameRate=25;c.duration=dur;c.openInViewer();
for(var j=1;j<=c.numLayers;j++){c.layer(j).enabled=false;c.layer(j).outPoint=dur;}
var bg=addOrigin(c,importFile(File(root+"修订素材/"+s[0]+"_补底.png"),ImportAsType.FOOTAGE,folder));bg.moveToEnd();bg.outPoint=dur;
var u=addOrigin(c,importFile(File(root+"修订素材/"+s[0]+"_上臂.png"),ImportAsType.FOOTAGE,folder)),l=addOrigin(c,importFile(File(root+"修订素材/"+s[0]+"_手袖与道具.png"),ImportAsType.FOOTAGE,folder));u.moveToBeginning();
u.enabled=l.enabled=true;
pivot(u,s[1]);pivot(l,s[2]);l.parent=u;
var ctrl=nullAt(c,"Duik IK｜手腕轨迹",s[3]),goal=nullAt(c,"腕关节",s[3]);goal.parent=l;goal.enabled=false;
if(s[4]){var prop=findLayer(c,s[4]);prop.enabled=true;prop.parent=l;}
D.Constraint.twoLayerIK(u,l,goal,ctrl,false);
var fx=ctrl.property("ADBE Effect Parade").property(1),ps=D.PseudoEffect.TWO_LAYER_IK;
require(fx.matchName===ps.matchName,"IK");
fx.property(ps.props["IK / FK"].index).setValue(1);
fx.property(ps.props["Stretch"]["Auto-Stretch"].index).setValue(0);
var pts=[];for(j=0;j<s[5].length;j++)pts.push([s[3][0]+s[5][j][1],s[3][1]+s[5][j][2]]);
moveLayer(ctrl,s[5],pts);
var ml=master.layers.add(c);ml.startTime=start;ml.outPoint=start+dur;marker(master,start,s[0]);start+=dur;
for(j=0;j<Math.round(dur*25);j++){var r=rotation(u).valueAtTime(j/25,false),q=rotation(l).valueAtTime(j/25,false);require(rotation(u).expressionEnabled&&rotation(l).expressionEnabled&&!rotation(u).expressionError&&!rotation(l).expressionError,"expression");if(j%12===0)log(i+" "+j+" "+r+" "+q);}
}
master.openInViewer();app.project.save(out);log("saved");
}catch(e){alert(e.toString()+" 行 "+e.line);}
app.endSuppressDialogs(false);
})();

