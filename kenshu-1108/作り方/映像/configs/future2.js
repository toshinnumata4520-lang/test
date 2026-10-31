window.CFG={
name:'5年後',pill:'5年後',titleTop:'',titleBig:'5年後の塾',sub:'先生の分身・AI校舎長・スマートグラス・未来の予測',tag:'イメージ映像（予想）　｜　5年後',
endLine:'技術が進むほど、本物の先生に会う価値が上がる。',
wb:'今日の目標を決めよう<br><span class="r">期末テストまで あと20日</span>',desk:true,
seats:[{x:560,base:430,s:.56,item:'tablet',top:'#2b3a5c'},{x:720,base:430,s:.56,item:'tablet',top:'#6b4f8a'},{x:880,base:430,s:.56,item:'tablet',top:'#3f6f9e'},{x:1040,base:430,s:.56,item:'tablet',top:'#8a5a44'},{x:600,base:535,s:.7,item:'tablet',top:'#2f6b5a'},{x:780,base:535,s:.7,item:'tablet',top:'#7a3e4e'},{x:960,base:535,s:.7,item:'tablet',top:'#44546a'}],
arrive:[{seat:0,t:44.2},{seat:4,t:45.0},{seat:1,t:45.8},{seat:5,t:46.6},{seat:2,t:47.4},{seat:6,t:48.2},{seat:3,t:49.0}],
sadUntil:[[6,74],[5,59.2]],
teacherHide:[0,36.1],
clock:[[0,1350],[36,1350],[36.1,600],[43,610],[43.1,990],[86,1110]],
teacher:[[0,196,'desk'],[50,196,'desk'],[52,330,'stand'],[59.4,330,'stand'],[62,880,'stand'],[66.4,880,'stand'],[68.4,780,'stand'],[80.2,780,'stand'],[82,560,'stand']],
hud:[52,59.2],
tags:[{seat:0,t0:53.0,t1:59,text:'目標 80% 達成'},{seat:1,t0:53.4,t1:59,text:'約束 ○'},{seat:5,t0:53.8,t1:59,text:'つまずき中',warn:true},{seat:4,t0:54.2,t1:59,text:'集中できている'},{seat:6,t0:54.6,t1:59,text:'元気がない',warn:true},{seat:2,t0:55.0,t1:59,text:'予定より早い'}],
bubs:[{who:'t',t0:69.6,t1:73.6,text:'最近どう？部活、忙しい？',x:420,y:220,tail:300}],
beats:[
 {d:8,cap:'夜、家で勉強していても、先生の「分身」に聞ける。',card:{type:'phone',pos:[470,64],html:`<div class="lb">竹澤先生（分身）　22:30</div><div class="ln me" style="max-width:85%">先生、この問題の頂点の出し方がわかりません</div><div class="ln you" data-in="1.0" style="max-width:95%"><b>竹澤先生（分身）</b><br>お、いいところで止まったね。まず (x − 2)² の形にしてみよう。ここまでできる？</div><div class="ln me" data-in="2.6" style="max-width:85%">できました！</div>`}},
 {d:7,cap:'翌朝。塾の運営は、AIの校舎長がまとめて進めている。',card:{type:'wide',html:`<h3>AI校舎長　今朝の報告 <small>10:00　夜のうちに進めた仕事</small></h3>
<div class="grow" data-in="0.3" style="grid-template-columns:200px 1fr 170px"><b>生徒募集</b><span>冬期講習の広告を出しました（問い合わせ 4件）</span><span class="tg">完了</span></div>
<div class="grow" data-in="0.6" style="grid-template-columns:200px 1fr 170px"><b>体験授業</b><span>予約 3件を受け付け、時間割に入れました</span><span class="tg">完了</span></div>
<div class="grow" data-in="0.9" style="grid-template-columns:200px 1fr 170px"><b>請求</b><span>11月分を送付。未払い 2件には連絡済み</span><span class="tg">完了</span></div>
<div class="grow" data-in="1.2" style="grid-template-columns:200px 1fr 170px"><b>講師の採用</b><span>応募 2件。面接の候補日を3つ提案</span><span class="tg" style="background:#e2b93b;color:#18242c">確認待ち</span></div>
<div class="tip" data-in="1.8"><b>校舎長（人）が決めること</b>　来年度、どんな塾にしたいか</div>`}},
 {d:7,cap:'本物の先生は、分身が受けた質問を見て、授業で直接フォロー。',card:{type:'panel',html:`<h3>昨夜、分身が受けた質問　12件 <small>先生が直接フォローしたほうがよいもの</small></h3>
<div class="grow" data-in="0.3" data-hl="1.0" style="grid-template-columns:90px 1fr 200px"><b>Aさん</b><span>二次関数の頂点（3回質問）</span><span class="up" style="justify-self:end">今日、直接フォロー</span></div>
<div class="grow" data-in="0.6" style="grid-template-columns:90px 1fr 200px"><b>Eさん</b><span>英作文の添削（2回）</span><span class="up" style="justify-self:end">授業で確認</span></div>
<div class="box" data-in="1.0" style="color:#5d6b75">ほかの10件：分身の説明で解決済み</div>`}},
 {d:9,cap:'メガネをかけると、生徒の状態が頭の上に見える。',capAt:1.5},
 {d:8,cap:'問題が起きる前に、AIが「3か月後」を予測して知らせる。',card:{type:'panel',html:`<h3>AIの予測　3か月後 <small>成績・出席・会話の変化から</small></h3>
<div class="box"><b>Gさん（中2）</b>　このままだと、数学が下がる見込み
<svg width="740" height="120" viewBox="0 0 740 120" style="display:block;margin-top:6px"><line x1="0" y1="110" x2="740" y2="110" stroke="#cfd6da"/><polyline points="20,40 140,36 260,44 380,52" fill="none" stroke="#1f8a7a" stroke-width="5" stroke-linecap="round"/><polyline points="380,52 500,66 620,82 720,96" fill="none" stroke="#c8504a" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"/><circle cx="380" cy="52" r="7" fill="#1f8a7a"/></svg></div>
<div class="grow" data-in="0.8" style="grid-template-columns:1fr"><span>サイン：宿題の提出が遅れ気味・授業中の会話が減った</span></div>
<div class="tip" data-in="1.4"><b>おすすめ</b>　今週中に、勉強の話より先に、部活や体調のことを聞いてみる</div>`}},
 {d:6,cap:'先生は、先回りして声をかける。',capAt:.4},
 {d:7,cap:'保護者には毎日、その子だけの30秒の動画が届く。',card:{type:'phone',html:`<div class="lb">保護者のスマホ　21:00</div><div class="box"><b>今日のAさん（30秒）</b></div><div style="height:170px;border-radius:14px;background:#26343d;display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:40px solid #fff;border-top:26px solid transparent;border-bottom:26px solid transparent;margin-left:10px"></div></div><div class="box" data-in="0.8">二次関数の頂点を、自分の力で解けるようになりました。<br><b>— 竹澤より</b></div>`}},
 {d:6,cap:'技術が進むほど、本物の先生に会う時間の価値が上がる。',capAt:.4}
]};
