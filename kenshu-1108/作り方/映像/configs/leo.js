window.CFG={
name:'レオ',sub:'クラスで一斉に学ぶ集団授業',endLine:'クラス全員に、一人ひとりに合った復習を。',
wb:'統一テスト　返却日<br><span class="r">今日は 復習プリントを解く日</span>',desk:false,
seats:[{x:500,base:430,s:.56,item:'paper',top:'#2b3a5c'},{x:660,base:430,s:.56,item:'paper',top:'#6b4f8a'},{x:820,base:430,s:.56,item:'paper',top:'#3f6f9e'},{x:980,base:430,s:.56,item:'paper',top:'#8a5a44'},{x:420,base:535,s:.7,item:'paper',top:'#2f6b5a'},{x:600,base:535,s:.7,item:'paper',top:'#7a3e4e'},{x:780,base:535,s:.7,item:'paper',top:'#44546a'},{x:960,base:535,s:.7,item:'paper',top:'#5b6b2f'}],
sad:[1,5,6],
clock:[[0,1080],[5,1100],[24.2,1170],[26,1110],[28,1110],[63,1200]],
teacher:[[0,170,'stand'],[24,170,'stand'],[26.5,170,'stand'],[50.5,170,'stand'],[52.4,440,'stand'],[56.6,440,'stand'],[57.2,170,'stand']],
tface:[[8,26,'flat',1]],
chips:[['テストの採点・集計',880,110,-3],['間違い直しプリント作り',950,170,3],['全員分のコピー',890,230,2],['解説の準備',990,290,-2],['欠席した生徒への対応',880,350,3]],
bubs:[{who:'t',t0:14,t1:18,text:'じゃあ全員、同じ復習プリントね。',x:120,y:200,tail:150},{t0:18.5,t1:22.5,text:'そこ、全部できたんですけど…',x:520,y:236,tail:150},
 {who:'t',t0:52.8,t1:56.6,text:'ここ、一緒に考えてみようか。',x:330,y:220,tail:200}],
caps:[[5,10.5,'集団授業では、一人ひとりの間違いまで手が回らない。'],[10.5,17,'テストの採点や集計、プリント作りに追われる。'],[17,24.6,'全員に同じ復習プリントを配るしかなかった。']],
beats:[
 {d:8,say:'統一テストの復習プリント、全員分印刷して。',print:[2.4,3.5,4.6,5.7,6.8],cap:'テストを返す日に、一人ひとり違う復習プリントを一斉に配れる。',card:{type:'panel',html:`<h3>統一テスト　復習プリント <small>一人ひとり別の問題</small></h3>
<div class="grow" data-in="0.2" style="grid-template-columns:100px 1fr 150px"><b>Aさん</b><span>間違えた問題から7問</span><span class="tg" data-in="0.9">印刷しました</span></div>
<div class="grow" data-in="0.5" style="grid-template-columns:100px 1fr 150px"><b>Bさん</b><span>間違えた問題から5問</span><span class="tg" data-in="1.9">印刷しました</span></div>
<div class="grow" data-in="0.8" style="grid-template-columns:100px 1fr 150px"><b>Cさん</b><span>間違えた問題から9問</span><span class="tg" data-in="2.9">印刷しました</span></div>
<div class="grow" data-in="1.1" style="grid-template-columns:100px 1fr 150px"><b>Dさん</b><span>間違えた問題から4問</span><span class="tg" data-in="3.9">印刷しました</span></div>
<div class="box" data-in="1.4" style="color:#5d6b75">クラス全員分を、同じ時間で</div>`}},
 {d:8,cap:'みんなが解けたのに間違えた問題から、順番に。',card:{type:'sheet',html:`<h5>統一テスト　復習プリント</h5><div class="s">Aさん用　正答率の高い順</div><p data-in="0.4">① 大問2(3)　正答率85%　<b>解説QR</b></p><div class="bar"></div><p data-in="0.8">② 大問1(5)　正答率78%　<b>解説QR</b></p><div class="bar"></div><p data-in="1.2">③ 大問4(2)　正答率62%　<b>解説QR</b></p><div class="bar"></div>`}},
 {d:7,badge:'解説動画とQR：いま実際に動いています',cap:'1問ごとに、解説授業の動画つき。',card:{type:'phone',html:`<div class="lb">解説授業</div><div style="height:180px;border-radius:14px;background:#26343d;display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:44px solid #fff;border-top:28px solid transparent;border-bottom:28px solid transparent;margin-left:10px"></div></div><div class="box"><b>大問2(3)　解説授業</b><br>3分20秒</div><div class="box" style="font-size:16px;color:#5d6b75">解き終わったら、プリントのQRを読みこんで見る</div>`}},
 {d:6,cap:'先生は、手が止まっている生徒のところへ。',capAt:.4},
 {d:6,say:'今日のクラスの様子を、保護者向けにまとめて。',cap:'保護者への報告の下書きもAIが。送る前に、先生が確認。',card:{type:'phone',html:`<div class="lb">保護者へのお知らせ（下書き）</div><div class="box" style="min-height:250px;white-space:pre-wrap" data-type="0.2">本日は統一テストの返却と、一人ひとりの間違いに合わせた復習を行いました。

正答率の高い問題から順に解き直し、解説動画で確認しています。</div><div class="btn">先生が確認してから送信</div>`}}
]};
