window.CFG={
name:'1年後',pill:'1年後',titleTop:'予想',titleBig:'1年後の講師の一日',sub:'AIが「教える相棒」になった塾',tag:'イメージ映像（予想）　｜　1年後',
endLine:'説明する人から、やる気に火をつける人へ。',
wb:'二次関数　y = x² − 4x + 3<br><span class="r">頂点を求めよう</span>',desk:true,
seats:[{x:560,base:430,s:.56,item:'tablet',top:'#2b3a5c'},{x:720,base:430,s:.56,item:'tablet',top:'#6b4f8a'},{x:880,base:430,s:.56,item:'tablet',top:'#3f6f9e'},{x:1040,base:430,s:.56,item:'tablet',top:'#8a5a44'},{x:600,base:535,s:.7,item:'tablet',top:'#2f6b5a'},{x:780,base:535,s:.7,item:'tablet',top:'#7a3e4e'},{x:960,base:535,s:.7,item:'tablet',top:'#44546a'}],
sadUntil:[[5,65.5]],
clock:[[0,960],[28,960],[36,1020],[77,1110]],
teacher:[[0,196,'desk'],[36,196,'desk'],[38,420,'stand'],[49.6,420,'stand'],[51.2,620,'stand'],[70.4,620,'stand'],[72.4,196,'desk']],
bubs:[{who:'t',t0:53,t1:57.6,text:'ボールを投げたときの形、思い出してみて。',x:300,y:220,tail:340},
 {t0:65.6,t1:68.6,text:'あ、わかった！',x:700,y:318,tail:100},{who:'t',t0:66.6,t1:70.6,text:'できたじゃん！自分で解けたね！',x:300,y:220,tail:340}],
beats:[
 {d:8,cap:'授業の前に、AIが一人ひとりの「今日の作戦メモ」を用意。',card:{type:'panel',html:`<h3>今日の作戦メモ <small>AIが前回までの様子から作成</small></h3>
<div class="box" data-in="0.3"><b>Aさん（中3）</b>　前回、二次関数のグラフで手が止まった。図を描くと伝わりやすい。<br><span class="up">→ まず前回の約束（毎日計算10問）の確認から</span></div>
<div class="box" data-in="0.8"><b>Bさん（中2）</b>　連立方程式は安定。今日は文章題に進める。<br><span class="up">→ 先週の小テスト満点をほめる</span></div>
<div class="box" data-in="1.3"><b>Cさん（中3）</b>　二次関数の頂点で、先週も止まった。たとえ話がよく伝わる。<br><span class="up">→ 今日いちばん時間を使う生徒</span></div>`}},
 {d:7,cap:'生徒がつまずくと、AIは答えではなく「ヒント」を出す。',card:{type:'phone',html:`<div class="lb">Aさんのタブレット</div><div class="box"><b>問題</b><br>y = x² − 4x + 3 の頂点を求めよう</div><div class="ln you" data-in="0.8" style="max-width:100%"><b>AIの相棒</b><br>答えはまだ言わないね。<br>ヒント：( x − □ )² の形にできるかな？</div><div class="box" data-in="2.0" style="font-size:16px;color:#5d6b75">答えは教えず、考える手がかりだけを出す</div>`}},
 {d:7,cap:'先生の手元には、本当に助けが必要な生徒が出てくる。',card:{type:'panel',html:`<h3>いま手が止まっている生徒 <small>AIがリアルタイムで見ています</small></h3>
<div class="grow" data-in="0.3" data-hl="1.0" style="grid-template-columns:90px 1fr 170px"><b>Cさん</b><span>ヒントを3回見ても進んでいない</span><span class="warn" style="justify-self:end">先生の出番</span></div>
<div class="grow" data-in="0.6" style="grid-template-columns:90px 1fr 170px"><b>Aさん</b><span>ヒントを見て、自分で進めた</span><span class="up" style="justify-self:end">見守り</span></div>
<div class="grow" data-in="0.9" style="grid-template-columns:90px 1fr 170px"><b>Bさん</b><span>順調。予定より早い</span><span class="up" style="justify-self:end">見守り</span></div>`}},
 {d:8,cap:'どう教えるかを決めて話すのは、先生。AIはそっと耳打ちするだけ。',capAt:.3,cardAt:.3,card:{type:'phone',html:`<div class="lb">先生へのメモ（Cさん）</div><div class="tip">先週も、頂点を求めるところで止まりました。</div><div class="tip" data-in="0.7">ボールの軌道にたとえて説明した日は、よく理解していました。</div>`}},
 {d:7,say:'別の説明の仕方を、3つ出して。',cap:'伝わらないときは、別の説明の仕方をその場で。',card:{type:'phone',html:`<div class="lb">説明の仕方の案</div><div class="box" data-in="0.2">① グラフを手で描いて、一番低い所を探す</div><div class="box" data-in="0.6">② 表に x と y を並べて、折り返す所を見つける</div><div class="box" data-in="1.0">③ 平方完成を、パズルのように見せる</div><div class="box" data-in="1.6" style="font-size:16px;color:#5d6b75">どれを使うかは、先生が決める</div>`}},
 {d:6,cap:'説明する人から、やる気に火をつける人へ。',capAt:.4},
 {d:6,say:'今日Cさん、最後は自分で解けてた。メモしておいて。',cap:'先生の一言が、次の授業の作戦になる。',card:{type:'phone',html:`<div class="lb">授業のまとめ（下書き）</div><div class="box">Cさん：二次関数の頂点。ボールのたとえで理解し、最後は自分の力で解けた。</div><div class="up" data-in="0.9" style="font-size:17px;text-align:center">次回の作戦メモに反映しました</div><div class="btn" data-in="1.4">保護者への連絡文も作成済み</div>`}}
]};
