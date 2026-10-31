window.CFG={
name:'東進',sub:'高校生の映像授業。受講と学習の記録が、すべて残る',endLine:'一人ひとりの積み重ねを、一緒に喜べる先生に。',
wb:'共通テストまで あと77日<br><span class="r">今週の目標：受講5コマ</span>',desk:true,
seats:[{x:560,base:430,s:.56,item:"pc",top:"#2b3a5c"},{x:720,base:430,s:.56,item:"pc",top:"#6b4f8a"},{x:880,base:430,s:.56,item:"pc",top:"#3f6f9e"},{x:1040,base:430,s:.56,item:"pc",top:"#8a5a44"},{x:600,base:535,s:.7,item:"pc",top:"#2f6b5a"},{x:780,base:535,s:.7,item:"pc",top:"#7a3e4e"},{x:960,base:535,s:.7,item:"pc",top:"#44546a"}],
arrive:[{seat:5,t:18.6},{seat:6,t:30.4}],
sad:[],
clock:[[0,960],[5,980],[24.2,1080],[26,1000],[28,1000],[62,1110]],
teacher:[[0,196,'desk'],[42.2,196,'desk'],[44,590,'stand'],[49.4,590,'stand'],[50.8,196,'desk'],[56.2,196,'desk'],[58,610,'stand']],
tface:[[10,26,'flat',1]],
chips:[['受講の進み具合を確認',480,110,-3],['高速基礎マスターの記録',560,170,3],['学力POSを1人ずつ開く',490,230,2],['模試の結果を探す',580,290,-2],['面談の準備',500,350,3]],
bubs:[{t0:19.2,t1:22.6,text:'こんにちは！',x:640,y:318,tail:120},{who:'t',t0:20.4,t1:24.4,text:'ちょっと待ってね、記録を見るから…',x:110,y:250,tail:150},
 {who:'t',t0:39.4,t1:43,text:'先週6コマも受けたんだね！すごいじゃん！',x:330,y:220,tail:300},
 {who:'t',t0:46,t1:50.4,text:'大会どうだった？今週の予定、一緒に立て直そうか。',x:330,y:220,tail:300}],
caps:[[5,10.5,'生徒が来ても、受講の記録を一人ずつ開いて確認。'],[10.5,17,'高速基礎マスター、模試の結果……画面を行ったり来たり。'],[17,24.6,'声をかけるまでに、時間がかかってしまう。']],
beats:[
 {d:8,badge:'学習履歴のグラフ：いま実際に動いています',cap:'生徒が来た瞬間に、これまでの積み重ねがグラフで出る。',capAt:1,cardAt:2.6,card:{type:'phone',html:`<div class="lb">Hさん（高2）　来校しました</div><div class="box" style="padding:10px 8px"><div style="font-size:15px;color:#5d6b75;font-weight:700;padding-left:6px">週ごとの受講コマ数</div>
<svg width="280" height="150" viewBox="0 0 280 150"><line x1="10" y1="130" x2="270" y2="130" stroke="#cfd6da"/>
<g fill="#9fd3c9"><rect x="18" y="98" width="22" height="32"/><rect x="50" y="88" width="22" height="42"/><rect x="82" y="104" width="22" height="26"/><rect x="114" y="82" width="22" height="48"/><rect x="146" y="76" width="22" height="54"/><rect x="178" y="88" width="22" height="42"/><rect x="210" y="70" width="22" height="60"/></g><rect x="242" y="40" width="22" height="90" fill="#1f8a7a"/>
<text x="253" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#1f8a7a">6</text></svg></div>
<div class="box">先週：受講6コマ（<span class="up">自己ベスト</span>）<br>高速基礎マスター：英単語 1200語まで完了</div>`}},
 {d:6.5,cap:'どんな声をかければいいかが、すぐにわかる。',capAt:.3,card:{type:'phone',html:`<div class="lb">Hさん　声かけのヒント</div><div class="tip">先週は自己ベストの6コマ。<br>まずは、そこをほめる。</div><div class="tip" data-in="0.8">英単語は1200語まで完了。<br>次は1400語を目標に。</div>`},cardAt:.2},
 {d:7.5,cap:'がんばれていない週も、責めずに寄りそえる。',capAt:.3,card:{type:'phone',html:`<div class="lb">Iさん（高3）</div><div class="box" style="padding:10px 8px"><div style="font-size:15px;color:#5d6b75;font-weight:700;padding-left:6px">週ごとの受講コマ数</div>
<svg width="280" height="150" viewBox="0 0 280 150"><line x1="10" y1="130" x2="270" y2="130" stroke="#cfd6da"/>
<g fill="#9fd3c9"><rect x="18" y="70" width="22" height="60"/><rect x="50" y="76" width="22" height="54"/><rect x="82" y="64" width="22" height="66"/><rect x="114" y="70" width="22" height="60"/><rect x="146" y="82" width="22" height="48"/><rect x="178" y="98" width="22" height="32"/><rect x="210" y="116" width="22" height="14"/></g><rect x="242" y="128" width="22" height="2" fill="#c8504a"/>
<text x="253" y="120" text-anchor="middle" font-size="16" font-weight="700" fill="#c8504a">0</text></svg></div>
<div class="box">今週：受講0コマ<br>高速基礎マスターも止まっている</div><div class="tip" data-in="0.8">前回の面談より：部活の最後の大会が今週末</div>`},cardAt:.2},
 {d:6.5,say:'Hさんの次の面談、来週の火曜17時に入れて。',cap:'面談の予定も、声でカレンダーへ。',card:{type:'phone',html:`<div class="lb">カレンダー　11月</div><div class="box">8日（土）　全国統一高校生テスト</div><div class="box" data-in="0.8" style="outline:3px solid #1f8a7a"><b>11日（火）17:00　Hさん 面談</b><br>受講ペースと単語の目標を確認</div><div class="btn" data-in="1.5">登録しました</div>`}},
 {d:5.5,cap:'先生は、一人ひとりの積み重ねを一緒に喜ぶ人に。',capAt:.4}
]};
