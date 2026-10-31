window.CFG={
name:'アゲート',sub:'たくさんの講師が、一人ひとりを教える個別指導',endLine:'社員の時間を、生徒と講師を見守ることに。',
wb:'質問は えんりょなく！<br><span class="r">今月の振替は 月末まで</span>',desk:true,
seats:[{x:560,base:430,s:.56,item:'paper',top:'#2b3a5c'},{x:660,base:430,s:.56,item:'none',top:'#5f6f7c'},{x:880,base:430,s:.56,item:'paper',top:'#3f6f9e'},{x:980,base:430,s:.56,item:'none',top:'#5f6f7c'},{x:600,base:535,s:.7,item:'paper',top:'#2f6b5a'},{x:720,base:535,s:.7,item:'none',top:'#5f6f7c'},{x:960,base:535,s:.7,item:'paper',top:'#7a3e4e'}],
sad:[],
clock:[[0,900],[5,960],[24.2,1080],[26,960],[28,960],[64.5,1080]],
teacher:[[0,196,'desk'],[58.6,196,'desk'],[60.8,790,'stand']],
tface:[[10,26,'flat',1]],
chips:[['時間割を手で組み直す',480,110,-3],['講師の休み・代講さがし',560,170,3],['授業報告を1件ずつ読む',490,230,2],['気になる生徒をさがす',580,290,-2],['振替の記録',500,350,3],['保護者への連絡',590,410,-3]],
bubs:[{t0:13,t1:16.8,text:'すみません、明日お休みさせてください…',x:640,y:330,tail:120},{who:'t',t0:17.2,t1:21,text:'えっ、代わりの先生を探さなきゃ…',x:120,y:250,tail:150},
 {who:'t',t0:59.2,t1:64.2,text:'最近どう？困ってることない？',x:560,y:250,tail:260}],
caps:[[5,10.5,'講師はたくさん。社員だけでは、全員を見きれない。'],[10.5,17,'時間割の組み直しに代講さがし。授業報告も1件ずつ読む。'],[17,24.6,'気になる生徒がいても、気づくのが遅れてしまう。']],
beats:[
 {d:8,say:'来週の時間割を作って。',badge:'時間割の自動作成：テスト運用中',cap:'時間割は、AIがほぼ自動で組む。決めるのは社員。',card:{type:'panel',html:`<h3>来週の時間割（AIの案） <small>講師の都合と相性から作成</small></h3>
<div class="grow hd" style="grid-template-columns:80px repeat(5,1fr)"><span></span><span>月</span><span>火</span><span>水</span><span>木</span><span>金</span></div>
<div class="grow" style="grid-template-columns:80px repeat(5,1fr);font-size:17px"><b>17:00</b><span data-in="0.2">講師A・Aさん</span><span data-in="0.4">講師B・Bさん</span><span data-in="0.6">講師A・Cさん</span><span data-in="0.8">講師D・Dさん</span><span data-in="1.0">講師B・Eさん</span></div>
<div class="grow" style="grid-template-columns:80px repeat(5,1fr);font-size:17px"><b>18:30</b><span data-in="0.5">講師C・Fさん</span><span data-in="0.7">講師D・Gさん</span><span data-in="0.9">講師E・Hさん</span><span data-in="1.1">講師C・Iさん</span><span data-in="1.3">講師A・Jさん</span></div>
<div class="grow" style="grid-template-columns:80px repeat(5,1fr);font-size:17px"><b>20:00</b><span data-in="0.8">講師E・Kさん</span><span data-in="1.0">講師A・Lさん</span><span data-in="1.2">講師B・Mさん</span><span data-in="1.4">講師D・Nさん</span><span data-in="1.6">講師C・Oさん</span></div>
<div class="btn" data-in="2.2">社員が確認して、確定する</div>`}},
 {d:7,say:'明日の講師Cさんの代わり、誰か探して。',badge:'代講の募集：いま実際に動いています',cap:'講師の休みも、代わりの候補をAIが出してLINEで募集。',card:{type:'phone',html:`<div class="lb">講師への連絡</div><div class="ln me">明日18:30　中2数学の代講を募集しています。入れる方はいますか？<br><small>（同じ科目の担当経験がある講師3人に送信）</small></div><div class="ln you" data-in="1.4"><b>講師D</b><br>入れます！</div><div class="box" data-in="2.4" style="text-align:center"><span class="up">講師Dさんに決まりました</span><br><small>時間割にも反映済み</small></div>`}},
 {d:8,cap:'講師からの報告は、AIが読んで、必要なものだけを社員へ。',card:{type:'panel',html:`<h3>今日の授業報告　24件 <small>AIが全部読みました</small></h3>
<div class="lb" data-in="0.5">社員が見たほうがよい報告　3件</div>
<div class="grow" data-in="0.8" data-hl="1.2" style="grid-template-columns:90px 1fr"><b>Eさん</b><span>宿題が3回続けて出ていない</span></div>
<div class="grow" data-in="1.1" data-hl="1.5" style="grid-template-columns:90px 1fr"><b>Fさん</b><span>授業中に元気がない（講師のメモより）</span></div>
<div class="grow" data-in="1.4" data-hl="1.8" style="grid-template-columns:90px 1fr"><b>Gさん</b><span>英語の小テストが3回続けて下がっている</span></div>
<div class="box" data-in="2.2" style="color:#5d6b75">ほかの21件：問題なし（まとめて確認済み）</div>`}},
 {d:7,say:'Fさんの最近の様子をまとめて。',cap:'気になる生徒に、早めに気づいて手を打てる。',card:{type:'phone',html:`<div class="lb">Fさん　この1か月の授業報告</div><div class="box">10/9　集中して取り組めた</div><div class="box">10/16　宿題を忘れた</div><div class="box">10/23　眠そうだった</div><div class="box">10/30　元気がない</div><div class="tip" data-in="1.2"><b>おすすめ</b><br>今週中に本人と話し、必要なら保護者にも連絡を。</div>`}},
 {d:6.5,cap:'社員は、本当に必要な生徒と講師に時間を使う。',capAt:.4}
]};
