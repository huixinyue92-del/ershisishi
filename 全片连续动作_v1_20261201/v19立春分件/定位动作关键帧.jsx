// After Effects 2024. Only opens existing comps and selects layers in v19.
(function () {
    var rows = [
        ["片头 · 女孩探身抬手",0,"01 片头｜祖孙对话 · 展开控制器按 U",2,"CTRL 女孩｜抬手手腕 · Duik","位置 15、旋转 15"],
        ["片头 · 奶奶抬手指窗外",0,"01 片头｜祖孙对话 · 展开控制器按 U",1,"CTRL 奶奶｜指窗手腕 · Duik","位置 18、旋转 18"],
        ["立春 · 奶奶松筷",0,"立春 A｜松筷落豆芽",1,"CTRL 奶奶持筷｜Duik","位置 9、旋转 9",31],
        ["立春 · 豆芽落到饼上",0,"立春 A｜松筷落豆芽",6,"P03 豆芽｜松筷后停在饼上","位置 5、旋转 6、缩放 4",35],
        ["立春 · 女孩伸手",0,"立春 B｜伸手扶住饼沿",1,"CTRL 女孩扶边｜Duik","位置 5、旋转 5",16],
        ["立春 · 向前卷饼",0,"立春 C｜祖孙四手卷饼",1,"CTRL 卷边向前推","位置 8、旋转 8",25],
        ["立春 · 奶奶压住饼边",0,"立春 C｜祖孙四手卷饼",2,"CTRL 奶奶近手｜Duik","位置 8、旋转 8",24],
        ["立春 · 奶奶推饼",0,"立春 C｜祖孙四手卷饼",3,"CTRL 奶奶远手｜Duik","位置 8、旋转 8",43],
        ["立春 · 女孩压住饼口",0,"立春 C｜祖孙四手卷饼",4,"CTRL 女孩扶边｜Duik","位置 9、旋转 9",28],
        ["立春 · 女孩卷右边",0,"立春 C｜祖孙四手卷饼",5,"CTRL 女孩近手｜Duik","位置 8、旋转 8",45],
        ["立春 · 双手把春饼送到嘴边",0,"立春 D｜捧饼轻咬与咀嚼",1,"CTRL 双手捧饼到嘴边","位置 10、旋转 10",28],
        ["立春 · 合嘴时出现咬痕",0,"立春 D｜捧饼轻咬与咀嚼",9,"P01 春饼与馅料","蒙版路径 2",35],
        ["立春 · 张口和咬合",0,"立春 D｜捧饼轻咬与咀嚼",16,"F02 张嘴与咬合","缩放 9、不透明度 6",28],
        ["立春 · 轻嚼与微笑",0,"立春 D｜捧饼轻咬与咀嚼",17,"F04 抿嘴轻嚼","位置 9、缩放 10、不透明度 6",48],
        ["雨水 · 手腕带动勺子",17155,"雨水女孩_8秒连续进食_脸颊修订_v2",36,"R02_CTL_腕与手勺_200帧","位置 200、旋转 200"],
        ["雨水 · 闭口咀嚼",17155,"雨水女孩_8秒连续进食_脸颊修订_v2",13,"R02_嘴型_闭口咀嚼_200帧路径","不透明度 200、路径 200"],
        ["惊蛰 · 手托梨",13162,"R03_奶奶完整肩袖托梨_48帧",4,"完整握梨手与梨_同一腕锚不分离","位置 48、旋转 48"],
        ["春分 · 剥笋",13606,"R04_春分_奶奶连续剥笋衣落盘_原生85帧",11,"腕_CTL_手与一片笋衣共用_85帧","位置 85、旋转 85"],
        ["清明 · 揉青团",17473,"动作源_v2_清明揉团",94,"ACT_WRIST","位置 60"],
        ["谷雨 · 翻炒",18690,"动作源_v2_谷雨翻炒",50,"ACT_WRIST","位置 80"],
        ["立夏 · 女孩抬手",25669,"立夏｜祖孙的头、身体、手臂与 Duik",7,"CTRL 女孩｜右手腕","位置 90、旋转 90"],
        ["立夏 · 奶奶抬腕",25669,"立夏｜祖孙的头、身体、手臂与 Duik",9,"CTRL 奶奶｜手腕","位置 90、旋转 90"],
        ["小满 · 采菜",17835,"动作源_v2_小满采菜",65,"ACT_WRIST","位置 45"],
        ["芒种 · 起身重心",25529,"芒种农民｜Duik 四肢和抱麦",15,"CTRL 骨盆｜起身重心","位置 60"],
        ["芒种 · 抱麦束",25529,"芒种农民｜Duik 四肢和抱麦",13,"CTRL 麦束｜双手共用","位置 60、旋转 60"],
        ["芒种 · 奶奶推碗",25778,"芒种｜奶奶推碗，女孩抬手回应",4,"CTRL 奶奶｜推碗手腕","位置 7、旋转 7"],
        ["夏至 · 推磨",25860,"夏至｜奶奶带动石磨、颗粒小麦和落面粉｜Duik",24,"CTRL 上磨盘｜推柄弧线","位置 60、旋转 60"],
        ["夏至 · 提筷挑面",26356,"夏至｜Duik 腕部、筷子与三股面条",4,"CTRL 手腕｜Duik 持筷","位置 90、旋转 90"],
        ["小暑 · 摘瓜",17737,"动作源_v2_小暑扶瓜",45,"ACT_WRIST","位置 55"],
        ["大暑 · 切瓜",26000,"大暑｜西瓜、刀、腕部及 Duik",6,"大暑 CTRL 持刀腕","位置 65、旋转 65"],
        ["大暑 · 递瓜角",28805,"大暑｜瓜角与两只手的可编辑接力",3,"瓜角｜同一块从案板走到两手之间","位置 105、旋转 105"],
        ["立秋 · 浇汁",26432,"立秋｜持勺 Duik、勺内余量与流动蘸料",6,"CTRL 持勺手腕｜Duik","位置 110、旋转 110"],
        ["处暑 · 举藕片",17230,"动作源_v2_处暑举藕",93,"ACT_WRIST","位置 80"],
        ["白露 · 剥龙眼",18792,"动作源_v2_白露按壳",68,"ACT_WRIST","位置 32"],
        ["秋分 · 饭碗落桌与闻香",14839,"R16_秋分_饭碗落桌与小时闻香_原生140帧",3,"原画｜完整坐姿、双手与落稳的新米饭","水平位移 140 × 2 组、垂直位移 140 × 2 组"],
        ["寒露 · 递栗子",18912,"动作源_v2_寒露递栗",69,"ACT_WRIST","位置 81"],
        ["霜降 · 放柿子",18179,"动作源_v2_霜降放柿",57,"ACT_WRIST","位置 54"],
        ["立冬 · 切白菜",26844,"立冬｜持刀 Duik、扶菜手与切入点",3,"CTRL 持刀手腕｜Duik","位置 54、旋转 54"],
        ["小雪 · 品尝糍粑",18059,"动作源_v2_小雪尝糍粑",67,"ACT_WRIST","位置 51"],
        ["大雪 · 吹汤勺",18550,"动作源_v2_大雪吹勺",87,"ACT_WRIST","位置 98"],
        ["冬至 · 奶奶舀汤圆",26590,"冬至｜奶奶与爷爷的逐层原画与 Duik",7,"奶奶｜勺口路径","位置 250"],
        ["冬至 · 女孩舀汤圆",26652,"冬至｜女孩的逐层原画与 Duik",2,"女孩｜勺口路径","位置 250"],
        ["小寒 · 持勺",17619,"动作源_v2_小寒持勺",67,"ACT_WRIST","位置 104"],
        ["大寒 · 拿糕",18287,"动作源_v2_大寒送糕",53,"ACT_WRIST","位置 94"],
        ["片尾 · 托腮",16413,"片尾｜想一想｜小时托腮，想起桌上的春饼",3,"完整原画","水平位移 100 × 2 组、垂直位移 100 × 2 组"],
        ["片尾 · 递饼",27417,"片尾｜托饼、接稳、松手",2,"CTRL｜春饼托手向奶奶落稳","位置 4"]
    ];
    var p = app.project;
    if (!p || !p.file) {alert('请先打开《二十四食》v19 工程。'); return;}
    var dialog = new Window('dialog', '二十四食   /   定位动作关键帧');
    dialog.alignChildren = 'fill';
    var list = dialog.add('listbox', undefined, []);
    list.preferredSize = [490,320];
    for (var i=0;i<rows.length;i++) list.add('item', (i<9?'0':'')+(i+1)+'    '+rows[i][0]);
    var detail = dialog.add('statictext',undefined,'',{multiline:true});
    detail.preferredSize = [490,100];
    var bar = dialog.add('group');
    bar.alignment = 'right';
    bar.add('button',undefined,'取消',{name:'cancel'});
    bar.add('button',undefined,'打开并选中图层',{name:'ok'});
    list.onChange=function () {
        if (!list.selection) return;
        var r=rows[list.selection.index];
        detail.text = r[2]+'\n第 '+r[3]+' 层   '+r[4]+'\n'+r[5]+'\n打开后在时间线按 U 展开关键帧。';
    };
    list.onDoubleClick=function () {if(list.selection) dialog.close(1);};
    list.selection=10;
    list.onChange();
    if (dialog.show()!==1 || !list.selection) return;
    var row=rows[list.selection.index], c=row[1]?p.itemByID(row[1]):null;
    if (!(c instanceof CompItem) || c.name!==row[2]) {
        for (var x=1;x<=p.numItems;x++) {
            var item=p.item(x);
            if (item instanceof CompItem && item.name===row[2]) {c=item;break;}
        }
    }
    if (!(c instanceof CompItem) || c.name!==row[2] || c.numLayers<row[3] || c.layer(row[3]).name!==row[4]) {
        alert('此工程的合成或图层已变化。请按随附索引搜索 '+row[2]); return;
    }
    var l=c.layer(row[3]);
    if (l.locked) {alert('该图层已锁定，请先检查项目版本。');return;}
    c.openInViewer();
    if (l.shy && c.hideShyLayers) c.hideShyLayers=false;
    c.time=row.length>6?row[6]/25:!row[1]?(row[3]===1?89:38)/25:Math.min(c.duration-c.frameDuration,Math.max(0, (l.inPoint+l.outPoint)/2));
    var current=c.selectedLayers;
    for(var j=0;j<current.length;j++) current[j].selected=false;
    l.selected=true;
})();
