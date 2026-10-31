window.CFG={
name:'ジェネシス',sub:'一人ひとりの学習管理をサポートする教室',endLine:'一人ひとりに声をかける時間を、もっと長く。',
wb:'今日の目標を書こう<br><span class="r">定期テストまで あと12日</span>',desk:false,
seats:[{x:500,base:430,s:.56,item:'paper',top:'#2b3a5c'},{x:660,base:430,s:.56,item:'paper',top:'#6b4f8a'},{x:820,base:430,s:.56,item:'paper',top:'#3f6f9e'},{x:980,base:430,s:.56,item:'paper',top:'#8a5a44'},
 {x:420,base:535,s:.7,item:'paper',top:'#2f6b5a'},{x:600,base:535,s:.7,item:'paper',top:'#7a3e4e'},{x:780,base:535,s:.7,item:'paper',top:'#44546a'},{x:960,base:535,s:.7,item:'paper',top:'#5b6b2f'}],
arrive:[{seat:7,t:38.6}],
sad:[0,4,6],
clock:[[0,900],[5,960],[24.2,1080],[26,960],[28,960],[73.5,1080]],
teacher:[[0,180,'stand'],[7,180,'stand'],[9,520,'stand'],[13,300,'stand'],[17,700,'stand'],[21,380,'stand'],[24,560,'stand'],[26.5,200,'stand'],[41,200,'stand'],[43,470,'stand'],[50,420,'stand'],[67.5,420,'stand'],[69.5,640,'stand']],
tface:[[10,26,'flat',1]],
chips:[['今日だれが何時に来る？',880,110,-3],['出欠の入力',960,170,3],['プリント探し・コピー',900,230,2],['約束のメモ',990,290,-2],['次にやることの確認',880,350,3],['保護者への連絡',970,410,-3]],
bubs:[{t0:9,t1:12.5,text:'先生、ここわかりません！',x:560,y:236,tail:120},{t0:12.5,t1:16,text:'次は何をやればいいですか？',x:250,y:318,tail:150},{t0:16,t1:19.5,text:'プリントください！',x:700,y:318,tail:100},{who:'t',t0:18.8,t1:22.4,text:'ちょっと待ってね…！',x:330,y:200,tail:180},
 {who:'t',t0:50.2,t1:53.8,text:'金曜までにワーク20ページ。約束ね！',x:300,y:220,tail:200}],
caps:[[5,10.5,'20〜30人の生徒に、教室長が一人で声をかけて回る。'],[10.5,17,'「今日だれが何時に来る？」「この子は何をやる日？」確認だけで手いっぱい。'],[17,24.6,'プリントを用意する時間も、約束をメモする時間もない。']],
beats:[
 {d:8,cap:'今日だれが何時に来て、何をすればいいかが、ひと目でわかる。',card:{type:'panel',html:`<h3>今日来る生徒 <small>入室すると自動で出席</small></h3>
<div class="grow hd" style="grid-template-columns:80px 90px 130px 1fr 110px"><span>時刻</span><span>名前</span><span>学年・科目</span><span>今日すること</span><span></span></div>
<div class="grow" data-in="0.3" style="grid-template-columns:80px 90px 130px 1fr 110px"><span>16:00</span><b>Aさん</b><span>中2・数学</span><span>連立方程式の続き</span><span class="st" data-on="2.4"></span></div>
<div class="grow" data-in="0.6" style="grid-template-columns:80px 90px 130px 1fr 110px"><span>16:30</span><b>Bさん</b><span>中1・英語</span><span>単語テストの直し</span><span class="st" data-on="3.4"></span></div>
<div class="grow" data-in="0.9" style="grid-template-columns:80px 90px 130px 1fr 110px"><span>17:00</span><b>Cさん</b><span>中3・数学</span><span>二次関数の類題</span><span class="st" data-on="99"></span></div>
<div class="grow" data-in="1.2" style="grid-template-columns:80px 90px 130px 1fr 110px"><span>17:00</span><b>Dさん</b><span>中3・英語</span><span>長文の音読と約束の確認</span><span class="st" data-on="99"></span></div>
<div class="grow" data-in="1.5" style="grid-template-columns:80px 90px 130px 1fr 110px"><span>17:30</span><b>Eさん</b><span>小6・算数</span><span>割合の基本問題</span><span class="st" data-on="99"></span></div>`}},
 {d:7,print:3.0,cap:'生徒が来た瞬間に出席がつき、その子に必要なプリントが出てくる。',capAt:1,card:{type:'sheet',html:`<h5>二次関数　類題（5問）</h5><div class="s">Cさん用　前回のつまずきから作成</div><p>(1) y = 2x² で x = 3 のときの y</p><div class="bar"></div><p>(2) グラフが点(2, 12)を通るときの a</p><div class="bar"></div><p>(3) 変化の割合を求めなさい</p><div class="bar"></div>`},cardAt:3.6},
 {d:7,say:'Bさん、単語がまだ覚えきれてないから、確認テストを出して。',print:2.4,badge:'声で印刷：いま実際に動いています',cap:'まわりながら声をかけるだけで、プリントが出てくる。',card:{type:'sheet',html:`<h5>英単語　確認テスト（20問）</h5><div class="s">Bさん用　覚えきれていない単語だけ</div><p>(1) library　(2) borrow</p><div class="bar"></div><p>(3) important　(4) answer</p><div class="bar"></div><p>(5) station　(6) believe</p><div class="bar"></div>`}},
 {d:4,cap:'生徒と約束をしたら……',capAt:.5},
 {d:6.5,say:'Dさんと約束。金曜までにワーク20ページ。カレンダーに入れて。',cap:'その場で、声でカレンダーへ。',card:{type:'phone',html:`<div class="lb">カレンダー　11月</div><div class="box">5日（水）　英検の申込しめきり</div><div class="box" data-in="0.8" style="outline:3px solid #1f8a7a"><b>7日（金）　Dさんとの約束</b><br>ワーク20ページ → 授業で確認</div><div class="box">8日（土）　保護者面談（Eさん）</div><div class="btn" data-in="1.5">登録しました</div>`}},
 {d:7,say:'前回の面談で、Dさんと何を約束したっけ？',badge:'面談の記録：いま実際に動いています',cap:'前回の約束も、その場で確かめられる。',card:{type:'phone',html:`<div class="lb">Dさん　前回の面談（10月20日）</div><div class="box"><b>話したこと</b><br>部活の大会が終わり、これから受験モード。英語の長文が苦手。</div><div class="box"><b>約束したこと</b><br>毎日、長文を1つ音読する<div class="pl"><span>○</span><span data-on="1.8">△</span><span>×</span></div></div><div class="box" style="font-size:15px;color:#5d6b75">録音から自動で記録されました</div>`}},
 {d:6,cap:'先生は、ずっと生徒のそばに。',capAt:.5}
]};
