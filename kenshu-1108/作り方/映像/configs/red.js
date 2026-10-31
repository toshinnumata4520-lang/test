window.CFG={
name:'RED',sub:'AIタブレットで進める自立学習',endLine:'事務の時間を、生徒のことをじっくり考える時間に。',
wb:'自分のペースで、一歩ずつ<br><span class="r">今日の目標を決めよう</span>',desk:true,
seats:[{x:560,base:430,s:.56,item:"tablet",top:"#2b3a5c"},{x:720,base:430,s:.56,item:"tablet",top:"#6b4f8a"},{x:880,base:430,s:.56,item:"tablet",top:"#3f6f9e"},{x:1040,base:430,s:.56,item:"tablet",top:"#8a5a44"},{x:600,base:535,s:.7,item:"tablet",top:"#2f6b5a"},{x:780,base:535,s:.7,item:"tablet",top:"#7a3e4e"},{x:960,base:535,s:.7,item:"tablet",top:"#44546a"}],
arrive:[{seat:4,t:18.8},{seat:5,t:42.2}],
sad:[],
clock:[[0,900],[5,920],[24.2,1020],[26,900],[28,900],[63,1080]],
teacher:[[0,196,'desk'],[43,196,'desk'],[44.8,440,'stand'],[49.6,440,'stand'],[50.8,196,'desk'],[57.4,196,'desk'],[59,600,'stand']],
tface:[[10,26,'flat',1]],
chips:[['管理画面を1人ずつ開く',480,110,-3],['昨日どこまで進んだか',560,170,3],['つまずいた問題をさがす',490,230,2],['今日の予定をメモ',580,290,-2],['保護者への連絡',500,350,3]],
bubs:[{who:'t',t0:12.5,t1:16.8,text:'1人目…2人目…まだ半分か…',x:110,y:250,tail:150},{t0:19.4,t1:23.4,text:'先生、今日は何からやればいいですか？',x:420,y:318,tail:120},
 {who:'t',t0:45.2,t1:49.6,text:'ここ、前回むずかしかったところだね。一緒にやってみよう。',x:300,y:220,tail:180}],
caps:[[5,10.5,'タブレットの管理画面を、一人ずつ開いて確認。'],[10.5,17,'誰がどこまで進んだか、どこでつまずいたか……準備だけで時間が過ぎる。'],[17,24.6,'生徒が来ても、まだ準備が終わらない。']],
beats:[
 {d:8,cap:'出社した瞬間に、今日の一覧ができあがっている。',card:{type:'wide',html:`<h3>今日来る生徒 <small>AIが管理画面から自動でまとめました</small></h3>
<div class="grow hd" style="grid-template-columns:80px 90px 120px 1fr 1fr"><span>時刻</span><span>名前</span><span>学年・科目</span><span>今日はここから</span><span>前回つまずいたところ</span></div>
<div class="grow" data-in="0.3" style="grid-template-columns:80px 90px 120px 1fr 1fr"><span>16:00</span><b>Aさん</b><span>中1・数学</span><span>比例と反比例 ③</span><span class="warn">比例の式（3回まちがい）</span></div>
<div class="grow" data-in="0.6" style="grid-template-columns:80px 90px 120px 1fr 1fr"><span>16:30</span><b>Bさん</b><span>中2・英語</span><span>不定詞 ②</span><span>目的を表す使い方</span></div>
<div class="grow" data-in="0.9" style="grid-template-columns:80px 90px 120px 1fr 1fr"><span>17:00</span><b>Cさん</b><span>小5・算数</span><span>小数のわり算</span><span>わる数が小数のとき</span></div>
<div class="grow" data-in="1.2" style="grid-template-columns:80px 90px 120px 1fr 1fr"><span>17:00</span><b>Dさん</b><span>中3・理科</span><span>イオン</span><span>化学式の書き方</span></div>`}},
 {d:7,cap:'前回どこでつまずいたかも、ひと目で。',card:{type:'panel',html:`<h3>Aさん（中1・数学）</h3><div class="box"><b>前回の学習</b>　比例と反比例 ②まで完了</div><div class="box" data-in="0.5"><b>つまずき</b>　<span class="warn">比例の式を3回まちがえた</span></div><div class="tip" data-in="1.1"><b>おすすめの声かけ</b><br>最初の5分で、比例の式を一緒に確認してから始める</div>`}},
 {d:7,cap:'先生は、一覧を見ながら生徒の横へ。',capAt:.4},
 {d:7,say:'Aさんのこの1か月の進み方を見せて。',cap:'事務の時間が、生徒のことをじっくり考える時間に変わる。',card:{type:'phone',html:`<div class="lb">Aさん　この1か月</div><div class="box" style="padding:10px 8px"><svg width="280" height="140" viewBox="0 0 280 140"><line x1="10" y1="125" x2="270" y2="125" stroke="#cfd6da"/><polyline data-draw="0.2" points="20,110 60,100 100,92 140,90 180,74 220,66 260,48" fill="none" stroke="#1f8a7a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1000" stroke-dashoffset="1000"/></svg><div style="font-size:15px;color:#5d6b75;padding-left:6px">進んだ単元の数</div></div><div class="box">つまずきが多い単元：<span class="warn">関数</span></div><div class="tip" data-in="1.4">来週の面談で、関数の復習プランを提案</div>`}},
 {d:6,cap:'これは、すべての部門の先生ができること。',capAt:.4}
]};
