// 講師研修「裏方はAI、表は先生」の PowerPoint を作る
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const { applyTheme } = require('/root/.claude/skills/synced/d359bc0b-e65e-4acf-9497-e0d96a14abc5_bb693cc6-6b26-41e4-a122-839a1601b9f3/pptx/scripts/apply_theme.js');

const V = path.join(__dirname, '../video');
const OUT = path.join(__dirname, '裏方はAI表は先生_講師研修.pptx');

const THEME = {
  name: '裏方はAI',
  headFontFace: 'Meiryo',
  bodyFontFace: 'Meiryo',
  colors: {
    dk1: '18242C', lt1: 'FFFFFF', dk2: '4A5862', lt2: 'F4F6F5',
    accent1: '1F8A7A', accent2: '7FE0CF', accent3: 'E2B93B', accent4: 'C8504A', accent5: 'DDE3E2', accent6: '176D61',
    hlink: '1F8A7A', folHlink: '176D61',
  },
};
const HEX = { dark: '18242C', light: 'F4F6F5', teal: '1F8A7A', mint: '7FE0CF', body: '4A5862', line: 'DDE3E2', soft: 'BFD8D5', white: 'FFFFFF', sub: '6A7780', tealbg: 'E3F3EF', yellowbg: 'FFF6D6', yellow: '6B5000' };

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = '裏方はAI、表は先生';
const C = pres.SchemeColor;
const W = 13.333, H = 7.5, M = 0.7;

// レイアウト
pres.defineSlideMaster({ title: 'DARK', background: { color: HEX.dark }, objects: [] });
pres.defineSlideMaster({
  title: 'LIGHT', background: { color: HEX.light },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.45, w: W - 2 * M, h: 0.9, fontSize: 32, bold: true, color: C.text1, valign: 'top', align: 'left', margin: 0 }, text: '' } }],
});
pres.defineSlideMaster({
  title: 'VIDEO', background: { color: HEX.dark },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.25, w: W - 2 * M, h: 0.6, fontSize: 24, bold: true, color: C.background2, valign: 'middle', align: 'left', margin: 0 }, text: '' } }],
});
pres.defineSlideMaster({ title: 'FULL', background: { color: '0F1A20' }, objects: [] });

const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const card = (s, x, y, w, h, opt = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.15, fill: { color: opt.fill || HEX.white }, line: opt.line === false ? { type: 'none' } : { color: opt.lineColor || HEX.line, width: opt.lineW || 1.5 }, objectName: opt.name || 'カード' });
const text = (s, t, o) => s.addText(t, Object.assign({ isTextBox: true, margin: 0, color: HEX.dark, fontSize: 16, valign: 'top' }, o));
const videos = []; // 自動再生を入れる映像 { slideIndex, file }

function videoSlide(sectionTitle, title, file, poster, notes, full) {
  const s = pres.addSlide({ masterName: full ? 'FULL' : 'VIDEO', sectionTitle });
  if (!full) s.addText(title, { placeholder: 'title' });
  const box = full ? { x: 0, y: 0, w: W, h: H } : { x: (W - 11.0) / 2, y: 1.0, w: 11.0, h: 11.0 * 9 / 16 };
  s.addMedia(Object.assign({ type: 'video', path: path.join(V, file), cover: b64(path.join(V, poster)) }, box));
  s.addNotes(notes);
  videos.push({ index: pres._slides.length, file });
  return s;
}

// 1 オープニング
pres.addSection({ title: 'オープニング' });
videoSlide('オープニング', '', 'final_opening.mp4', 'poster_opening.png', '司令塔に「本日の研修を始めたいから、スライドを準備して」と話すと、このファイルが全画面で開き、この映像が自動で流れます。終わったらクリックで次へ。', true);

// 2 表紙
pres.addSection({ title: '導入' });
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: '導入' });
  text(s, '講師研修　[研修日]', { x: M, y: 0.7, w: 8, h: 0.5, fontSize: 18, bold: true, color: HEX.mint, charSpacing: 3 });
  text(s, [{ text: '裏方はAI、', options: { breakLine: true } }, { text: '表は先生。', options: { color: HEX.mint } }], { x: M, y: 2.0, w: 11, h: 2.6, fontSize: 60, bold: true, color: HEX.light, lineSpacingMultiple: 1.1 });
  text(s, 'AIに事務を任せると、私たちの仕事はどう変わるのか', { x: M, y: 4.8, w: 11, h: 0.6, fontSize: 22, color: HEX.soft });
  text(s, '発表：竹澤', { x: M, y: 6.5, w: 6, h: 0.4, fontSize: 16, color: HEX.soft });
  s.addNotes('今日は20分だけお時間をください。テーマは「裏方はAI、表は先生」です。AIの話ですが、主役は先生方です。');
}
// 3 結論
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '導入' });
  text(s, '今日お伝えしたいことは、ひとつだけ', { x: M, y: 1.3, w: 10, h: 0.5, fontSize: 18, bold: true, color: HEX.teal });
  text(s, [{ text: '事務は、AIへ。', options: { breakLine: true } }, { text: '先生の時間は、' }, { text: '生徒へ。', options: { color: HEX.teal } }], { x: M, y: 2.1, w: 12, h: 2.6, fontSize: 54, bold: true, lineSpacingMultiple: 1.15 });
  text(s, 'AIは先生の代わりではありません。先生が生徒と向き合う時間をつくる「裏方」です。', { x: M, y: 5.2, w: 11.5, h: 0.9, fontSize: 20, color: HEX.body });
  s.addNotes('結論から言います。事務はAIに任せて、先生の時間は全部、生徒に使いましょうという話です。');
}
// 4 3つの疑問
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '導入' });
  s.addText('「AIがすごいから、何なの？」', { placeholder: 'title' });
  const items = ['先生の仕事が\n取られるのでは？', '生徒ごとのプリントなんて、\n手間が増えるだけでは？', '生徒との関係が\n薄くなるのでは？'];
  const cw = (W - 2 * M - 0.8) / 3;
  items.forEach((t, i) => {
    const x = M + i * (cw + 0.4);
    card(s, x, 1.7, cw, 3.4);
    text(s, String(i + 1), { x: x + 0.4, y: 1.95, w: 1, h: 0.9, fontSize: 40, bold: true, color: HEX.teal });
    text(s, t, { x: x + 0.4, y: 3.0, w: cw - 0.8, h: 1.8, fontSize: 21, bold: true, lineSpacingMultiple: 1.3 });
  });
  text(s, 'どれも、もっともな疑問です。今日はこの3つに、実物を見せながら答えます。', { x: M, y: 5.6, w: 11.9, h: 0.6, fontSize: 20, color: HEX.body });
  s.addNotes('正直、こう思っている方もいると思います。その疑問はもっともです。今日はこの3つに、実際に動いているものを見せながら答えます。');
}

// アンケート（手を挙げてもらい、AIがカメラで数える）
function surveySlide(sectionTitle, no, q, opts, notes) {
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle });
  s.addText(no?`アンケート${no}　${q}`:`アンケート　${q}`, { placeholder: 'title' });
  card(s, M, 1.45, 3.4, 0.55, { fill: HEX.tealbg, line: false });
  text(s, '手を挙げてください', { x: M, y: 1.45, w: 3.4, h: 0.55, fontSize: 16, bold: true, color: '155F54', align: 'center', valign: 'middle' });
  const cw = (W - 2 * M - 0.4) / 2, ch = 1.85;
  opts.forEach((o, i) => {
    const x = M + (i % 2) * (cw + 0.4), y = 2.3 + Math.floor(i / 2) * (ch + 0.3);
    card(s, x, y, cw, ch, { name: `選択肢${i + 1}` });
    s.addShape(pres.shapes.OVAL, { x: x + 0.4, y: y + (ch - 1.0) / 2, w: 1.0, h: 1.0, fill: { color: HEX.teal }, line: { type: 'none' } });
    text(s, String(i + 1), { x: x + 0.4, y: y + (ch - 1.0) / 2, w: 1.0, h: 1.0, fontSize: 36, bold: true, color: HEX.white, align: 'center', valign: 'middle' });
    text(s, o, { x: x + 1.7, y, w: cw - 2.0, h: ch, fontSize: 24, bold: true, valign: 'middle' });
  });
  s.addNotes(notes);
}

// 5〜10 映像
pres.addSection({ title: '映像' });
videoSlide('映像', 'これまで → これから：レオ・アゲート・東進・ジェネシス・RED', 'final_all_depts.mp4', 'poster_common.png', 'まずは「これまで」（約40秒）。生徒が来る前も来てからも、事務に追われている様子。そのあと「これから」を、レオ（集団授業：一人ひとり違う復習プリント、解説動画とQRは実際に動いている）→ アゲート（時間割の自動作成はテスト運用中、代講のLINE募集は実際に動いている、授業報告はAIが選んで社員へ）→ 東進（来た瞬間に受講の積み重ねがグラフで出る。グラフは面談管理で実際に動いている）→ ジェネシス（今日来る生徒の一覧、来た瞬間のプリント、声でカレンダー。声で印刷と面談の記録は実際に動いている）→ RED（出社した瞬間に今日の一覧ができている）の順に、1本続けて流す。全部で約6分。')
// 映像のあとのひと区切り
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '映像' });
  text(s, 'どうですか？', { x: M, y: 0.7, w: 6, h: 0.5, fontSize: 22, bold: true, color: HEX.teal });
  text(s, '自分の働き方が変わるイメージ、できましたか？', { x: M, y: 1.3, w: W - 2 * M, h: 0.9, fontSize: 38, bold: true });
  const pts = [['レオ', '一人ひとり\n違う復習\nプリント'], ['アゲート', '報告はAIが\n選んで届く'], ['東進', '来た瞬間に\n積み重ねが\n見える'], ['ジェネシス', '一覧を見て、\nすぐ声かけ'], ['RED', '出社したら\n一覧が\nできている']];
  const cw = (W - 2 * M - 4 * 0.3) / 5;
  pts.forEach(([n, d], i) => {
    const x = M + i * (cw + 0.3);
    card(s, x, 2.6, cw, 2.3);
    text(s, n, { x: x + 0.25, y: 2.85, w: cw - 0.5, h: 0.45, fontSize: 18, bold: true, color: HEX.teal });
    text(s, d, { x: x + 0.25, y: 3.45, w: cw - 0.5, h: 1.2, fontSize: 17, bold: true, lineSpacingMultiple: 1.3 });
  });
  card(s, M, 5.4, W - 2 * M, 1.1, { fill: HEX.dark, line: false });
  text(s, [{ text: '共通しているのは、' }, { text: '事務はAI、先生は生徒の横へ。', options: { color: HEX.mint } }], { x: M + 0.5, y: 5.4, w: W - 2 * M - 1, h: 1.1, fontSize: 24, bold: true, color: HEX.light, valign: 'middle' });
  s.addNotes('どうですか？自分の働き方が変わるイメージ、できましたか？（少し間をとって、何人かに感想を聞いてもよい）部門ごとに形は違っても、共通しているのは「事務はAI、先生は生徒の横へ」ということです。……ところで、この映像、作るのにどれくらいかかったと思いますか？');
}
surveySlide('映像', '', 'この映像、作るのにかかった時間は？', ['約1週間', '約1日', '約1時間', '約5分'],
  'カメラのことはまだ言わない。「グリフィー、アンケートを集計して」と言うと、画面が集計画面に切り替わる。1番から順に「1番の人、手を挙げてください」と言うだけで、グリフィーが聞き取って自動で数え始める（キーは押さなくてよい。うまく反応しないときは手元で1〜4キー）。挙がった手に合わせてグラフが伸びていく。会場が驚いたところで「実は今、AIがカメラで手の数を数えています」とネタばらし。すぐに「映像は保存していません」と一言添える。続けて「グリフィー、このアンケート結果を印刷して」と話しかけ、結果の紙が出てくるのを見せる。「グリフィー、スライドに戻して」で PowerPoint に戻り、次のスライドで正解を出す。');
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: '映像' });
  text(s, '答え', { x: M, y: 0.55, w: 6, h: 0.45, fontSize: 20, bold: true, color: HEX.mint });
  text(s, [{ text: 'AIの作業は　' }, { text: '約1時間', options: { color: HEX.mint, breakLine: true } }, { text: '私の仕事は　' }, { text: '約5分', options: { color: HEX.mint } }], { x: M, y: 0.95, w: 12, h: 1.65, fontSize: 40, lineSpacingMultiple: 1.15, bold: true, color: HEX.light });
  // 作った時間の記録
  const tl = [['1:01', '最初の映像を\n作り始める'], ['1:49', '6本の映像が\nほぼ完成']];
  tl.forEach(([t, d], i) => {
    const x = M + i * 4.6;
    card(s, x, 2.75, 3.9, 1.6, { fill: '24343D', line: false });
    text(s, t, { x: x + 0.35, y: 2.95, w: 1.6, h: 0.8, fontSize: 36, bold: true, color: HEX.mint });
    text(s, d, { x: x + 1.95, y: 2.95, w: 1.8, h: 1.2, fontSize: 16, color: HEX.light, lineSpacingMultiple: 1.3, valign: 'middle' });
  });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: M + 4.0, y: 3.3, w: 0.5, h: 0.45, fill: { color: HEX.mint }, line: { type: 'none' } });
  text(s, '作業ファイルの記録より', { x: M + 9.3, y: 4.0, w: 3.2, h: 0.35, fontSize: 12, color: HEX.soft });
  card(s, M, 4.6, W - 2 * M, 2.35, { fill: HEX.teal, line: false });
  text(s, 'その間、私がしていたこと', { x: M + 0.45, y: 4.78, w: 8, h: 0.4, fontSize: 16, bold: true, color: 'CDEEE8' });
  const did = ['お風呂で構成を\nダラダラ話す\n言い間違いだらけ', 'お風呂を上がって\n食器を洗う', '洗濯物を\nたたむ', 'スマホで\n映像の出来を見る'];
  const dw = (W - 2 * M - 0.9 - 3 * 0.5) / 4;
  did.forEach((d, i) => {
    const x = M + 0.45 + i * (dw + 0.5);
    s.addShape(pres.shapes.OVAL, { x, y: 5.3, w: 0.45, h: 0.45, fill: { color: HEX.light }, line: { type: 'none' } });
    text(s, String(i + 1), { x, y: 5.3, w: 0.45, h: 0.45, fontSize: 14, bold: true, color: HEX.teal, align: 'center', valign: 'middle' });
    text(s, d, { x: x + 0.55, y: 5.25, w: dw - 0.5, h: 1.05, fontSize: 15, bold: true, color: HEX.light, lineSpacingMultiple: 1.25 });
    if (i < 3) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + dw + 0.08, y: 5.42, w: 0.32, h: 0.24, fill: { color: 'CDEEE8' }, line: { type: 'none' } });
  });
  text(s, 'AIに伝えたのは「何を見せたいか」だけ。台本も、絵も、音楽も、AIが作りました。', { x: M + 0.45, y: 6.4, w: W - 2 * M - 0.9, h: 0.4, fontSize: 15, color: 'E3F3EF' });
  s.addNotes('答えは、AIの作業が約1時間、私の仕事は約5分です。どれか1つが正解というより、どちらも本当です。最初の映像を作り始めたのが1時01分、6本ほぼできたのが1時49分。その間、私はお風呂に入りながら、スライドの構成をダラダラと話していました。言い間違いもたくさんしながらです。お風呂を上がったら食器を洗って、洗濯物をたたんで、またスマホを見たら映像ができていた。AIに伝えたのは「何を見せたいか」だけ。これが「裏方はAI、表は人」ということです。');
}

// 11 AIの部署
pres.addSection({ title: '裏方' });
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '裏方' });
  s.addText('裏方では、AIの「部署」が働いています', { placeholder: 'title' });
  card(s, M, 1.6, 3.4, 4.0, { fill: HEX.dark, line: false });
  text(s, '中心', { x: M + 0.4, y: 2.1, w: 2.6, h: 0.4, fontSize: 16, bold: true, color: HEX.mint });
  text(s, '司令塔', { x: M + 0.4, y: 2.6, w: 2.6, h: 0.8, fontSize: 32, bold: true, color: HEX.light });
  text(s, '声やメッセージで頼まれた仕事を、担当の部署に振り分ける', { x: M + 0.4, y: 3.6, w: 2.6, h: 1.6, fontSize: 16, color: HEX.soft, lineSpacingMultiple: 1.3 });
  const deps = [['時間割', '組み合わせ案・代講の募集・振替の記録'], ['事務', 'タイムカードと給与・月謝・請求書'], ['成績・合格', '成績表の毎朝の更新・英検・定期テスト'], ['会議・面談', '面談の記録・会議資料・ロープレ'], ['事務室', '声で頼む印刷・ファイル探し'], ['動画・SNS', '解説動画・インスタ投稿']];
  const gx = M + 3.8, gw = (W - M - gx - 0.6) / 3, gh = 1.85;
  deps.forEach(([t, d], i) => {
    const x = gx + (i % 3) * (gw + 0.3), y = 1.6 + Math.floor(i / 3) * (gh + 0.3);
    card(s, x, y, gw, gh);
    text(s, t, { x: x + 0.3, y: y + 0.25, w: gw - 0.6, h: 0.5, fontSize: 20, bold: true, color: HEX.teal });
    text(s, d, { x: x + 0.3, y: y + 0.85, w: gw - 0.6, h: 0.9, fontSize: 15, color: HEX.body, lineSpacingMultiple: 1.25 });
  });
  card(s, M, 6.0, W - 2 * M, 0.75, { fill: HEX.tealbg, line: false });
  text(s, '先生一人ひとりに「AI秘書」：LINEで頼むと、司令塔を通って担当の部署へ届く', { x: M + 0.35, y: 6.0, w: W - 2 * M - 0.7, h: 0.75, fontSize: 17, bold: true, color: '155F54', valign: 'middle' });
  s.addNotes('この1か月で、塾の事務をAIの「部署」に分けて任せてきました。先生方一人ひとりにもAI秘書がついていて、LINEで頼めば担当の部署に届きます。');
}
// 12 数字
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '裏方' });
  s.addText('もう、実際に動いています', { placeholder: 'title' });
  const st = [['約1分', 'スマホに「これを印刷して」と話してから、プリンターが動くまで'], ['6分', '会議で出た「先週の数字も並べて」という要望が、画面に反映されるまで'], ['399名', '全員分の請求をAIが確認し、まだ請求していない11名を洗い出した']];
  const cw = (W - 2 * M - 0.8) / 3;
  st.forEach(([n, d], i) => {
    const x = M + i * (cw + 0.4);
    card(s, x, 1.7, cw, 4.2);
    text(s, n, { x: x + 0.4, y: 2.1, w: cw - 0.8, h: 1.3, fontSize: 60, bold: true, color: HEX.teal });
    text(s, d, { x: x + 0.4, y: 3.7, w: cw - 0.8, h: 1.8, fontSize: 18, color: HEX.body, lineSpacingMultiple: 1.35 });
  });
  text(s, '出典：塾内の作業記録（2026年10月）', { x: M, y: 6.6, w: 8, h: 0.35, fontSize: 12, color: HEX.sub });
  s.addNotes('これは未来の話ではありません。印刷は話してから約1分、会議の要望は6分で画面に反映、請求の確認は399名分をAIが見て、漏れていた11名を見つけました。');
}

// 模試の準備中に、声だけで任せたこと（司令塔からの依頼）
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '裏方' });
  s.addText('模試の準備中に、声だけでAIに任せたこと', { placeholder: 'title' });
  card(s, M, 1.35, W - 2 * M, 0.75, { fill: HEX.dark, line: false });
  text(s, [{ text: '手は段ボール、口でAI。', options: { color: HEX.mint, bold: true } }, { text: '　段ボール約10箱の問題冊子を振り分けながら、iPhoneに話しかけるだけ。' }], { x: M + 0.4, y: 1.35, w: W - 2 * M - 0.8, h: 0.75, fontSize: 16, color: HEX.light, valign: 'middle' });
  const lw = 7.25;
  card(s, M, 2.3, lw, 3.95);
  text(s, '声で頼んで済んだこと（10/31〜11/1）', { x: M + 0.3, y: 2.45, w: lw - 0.6, h: 0.4, fontSize: 15, bold: true, color: HEX.teal });
  const done = ['座席表：校舎のフォルダから探して印刷（名前あり・なし・番号表）', '席替えくじの案内：Wordを見つけて印刷', '受験票：東進の支援システムで、部門ごとの画面を氏名順で開く', '東進の担当者からのメールの添付（机上配布資料）を開く', '自己採点表：3学年分の日付を書き換えて印刷', '小学生テストの当日運営マニュアル：1階のプリンターで両面印刷', '「7時半までいません」の貼り紙を作って印刷', '復習会の申込書：日程を書き換えて印刷', 'カレンダー：翌日の予定を追加'];
  s.addText(done.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < done.length - 1 } })), { isTextBox: true, x: M + 0.3, y: 2.9, w: lw - 0.5, h: 3.25, fontSize: 13, color: HEX.dark, paraSpaceAfter: 3, valign: 'top' });
  const rx = M + lw + 0.3, rw = W - M - rx;
  card(s, rx, 2.3, rw, 3.95, { fill: HEX.tealbg, line: false });
  text(s, 'もう一歩：申し込みの登録まで（11/1朝）', { x: rx + 0.3, y: 2.45, w: rw - 0.5, h: 0.4, fontSize: 14, bold: true, color: '155F54' });
  const steps = ['保護者とのLINEの画面を、スクリーンショットで2枚送るだけ', 'AIが学力POSに自動でログイン（保存済みのパスワードを使い、AIは見ない）', '申込管理 → 新規登録', '写真から名前・学年・生年月日などを読み取って入力。科目と性別だけ人に確認', '学校を検索して選び、確定 → 兄弟2人分の申し込みが完了'];
  steps.forEach((t, k) => {
    const y = 2.95 + k * 0.64;
    s.addShape(pres.shapes.OVAL, { x: rx + 0.3, y: y + 0.03, w: 0.34, h: 0.34, fill: { color: HEX.teal }, line: { type: 'none' } });
    text(s, String(k + 1), { x: rx + 0.3, y: y + 0.03, w: 0.34, h: 0.34, fontSize: 11, bold: true, color: HEX.white, align: 'center', valign: 'middle' });
    text(s, t, { x: rx + 0.75, y, w: rw - 1.0, h: 0.6, fontSize: 12, color: HEX.dark, lineSpacingMultiple: 1.15 });
  });
  card(s, M, 6.45, W - 2 * M, 0.7, { fill: HEX.teal, line: false });
  text(s, '探す・開く・直す・刷る・登録する。迷うところだけ人に聞いて、あとは最後までやり切る。', { x: M + 0.4, y: 6.45, w: W - 2 * M - 0.8, h: 0.7, fontSize: 17, bold: true, color: HEX.light, valign: 'middle' });
  s.addNotes('これは、模試の準備をしていたときの実際の話です。段ボール10箱くらいの問題冊子を開けて振り分けながら、手は止めずに、iPhoneに話しかけるだけでした。座席表を探して印刷、自己採点表の日付を直して印刷、貼り紙を作って印刷、カレンダーに予定を入れる。全部、声で頼んだだけです。さらに、保護者とのLINEの画面をスクリーンショットで送るだけで、AIが学力POSにログインして、写真から名前や学年を読み取り、兄弟2人分の申し込みを最後まで登録してくれました。迷うところ（科目と性別）だけ私に聞いて、あとは最後までやり切る。手は段ボール、口でAIです。');
}

// 13 面談管理
pres.addSection({ title: '実物' });
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '実物' });
  s.addText('面談管理：面談の前に、これが開きます', { placeholder: 'title' });
  const x0 = M, y0 = 1.55, w0 = 7.4;
  card(s, x0, y0, w0, 4.9, { line: false, name: '面談資料の見本' });
  text(s, '面談資料　Aさん（中3）', { x: x0 + 0.35, y: y0 + 0.3, w: 4.5, h: 0.45, fontSize: 18, bold: true });
  card(s, x0 + 0.35, y0 + 0.95, w0 - 0.7, 1.15, { fill: HEX.light, line: false });
  text(s, [{ text: '前回の面談（10月12日）・録音から自動で要約', options: { fontSize: 12, color: HEX.sub, bold: true, breakLine: true } }, { text: '部活が忙しく、家での勉強時間が減っている。本人は二次関数を克服したい。', options: { fontSize: 14 } }], { x: x0 + 0.55, y: y0 + 1.05, w: w0 - 1.1, h: 0.95, lineSpacingMultiple: 1.2 });
  card(s, x0 + 0.35, y0 + 2.25, w0 - 0.7, 0.75, { fill: HEX.light, line: false });
  text(s, [{ text: '約束：', options: { bold: true } }, { text: '平日は毎日、計算問題を10問' }], { x: x0 + 0.55, y: y0 + 2.25, w: 4.2, h: 0.75, fontSize: 14, valign: 'middle' });
  ['○', '△', '×'].forEach((m, i) => { const bx = x0 + 4.9 + i * 0.6; s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: y0 + 2.42, w: 0.5, h: 0.42, rectRadius: 0.08, fill: { color: i === 0 ? HEX.teal : 'E3E8E7' }, line: { type: 'none' } }); text(s, m, { x: bx, y: y0 + 2.42, w: 0.5, h: 0.42, fontSize: 14, bold: true, align: 'center', valign: 'middle', color: i === 0 ? HEX.white : HEX.body }); });
  card(s, x0 + 0.35, y0 + 3.15, w0 - 0.7, 1.5, { fill: HEX.light, line: false });
  text(s, 'テストの記録（直近8回）', { x: x0 + 0.55, y: y0 + 3.25, w: 4, h: 0.3, fontSize: 12, bold: true, color: HEX.sub });
  s.addChart(pres.charts.LINE, [{ name: '点数', labels: ['1', '2', '3', '4', '5', '6', '7', '8'], values: [52, 56, 54, 61, 63, 67, 72, 78] }], { x: x0 + 0.45, y: y0 + 3.5, w: w0 - 0.9, h: 1.1, chartColors: [HEX.teal], lineSize: 3, lineDataSymbolSize: 6, showLegend: false, catAxisHidden: true, valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showValue: false });
  const steps = [['1', '面談を録音する', '（iPhoneのボイスメモ）'], ['2', '共有ボタンから', '生徒を選んで送る'], ['3', '文字起こし・要約・約束は', 'AIが自動で記録']];
  steps.forEach(([n, a, b], i) => {
    const y = 1.75 + i * 1.2;
    text(s, n, { x: 8.6, y, w: 0.6, h: 0.8, fontSize: 34, bold: true, color: HEX.teal });
    text(s, [{ text: a, options: { breakLine: true } }, { text: b, options: { color: HEX.body } }], { x: 9.3, y: y + 0.05, w: 3.4, h: 0.9, fontSize: 17, lineSpacingMultiple: 1.25 });
  });
  card(s, 8.6, 5.5, 3.9, 0.55, { fill: HEX.yellowbg, lineColor: 'E2B93B' });
  text(s, 'いま実際に動いています（6部門）', { x: 8.6, y: 5.5, w: 3.9, h: 0.55, fontSize: 14, bold: true, color: HEX.yellow, align: 'center', valign: 'middle' });
  text(s, '画面は試作をもとにした見本です。生徒名・点数は架空です。', { x: M, y: 6.75, w: 9, h: 0.35, fontSize: 12, color: HEX.sub });
  s.addNotes('面談の前にこの画面を開くと、前回の要約、約束、テストの推移が並びます。先生がすることは、録音して、共有ボタンで生徒を選んで送るだけ。（当日はここで実物を開いて見せる）');
}
// 14 面談で変わること
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: '実物' });
  s.background = { color: HEX.teal };
  text(s, [{ text: '面談は', options: { breakLine: true } }, { text: '「前回の約束、どうだった？」', options: { breakLine: true } }, { text: 'から始まる' }], { x: M, y: 0.8, w: 12, h: 3.4, fontSize: 46, bold: true, color: HEX.light, lineSpacingMultiple: 1.2 });
  [['記録を書く時間', 'なし'], ['前回のメモを探す時間', 'なし'], ['先生がすること', '話す・聞く']].forEach(([a, b], i) => {
    const cw = (W - 2 * M - 0.8) / 3, x = M + i * (cw + 0.4);
    card(s, x, 4.6, cw, 1.9, { fill: HEX.tealdark || '176D61', line: false });
    text(s, a, { x: x + 0.4, y: 4.85, w: cw - 0.8, h: 0.4, fontSize: 15, color: 'CDEEE8' });
    text(s, b, { x: x + 0.4, y: 5.35, w: cw - 0.8, h: 0.8, fontSize: 30, bold: true, color: HEX.light });
  });
  s.addNotes('記録を書く時間も、前回のメモを探す時間もなくなります。毎回「前回の約束、どうだった？」から始められる。これが生徒に密着するということです。');
}
// 撮るだけで、データがたまってグラフになる
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '実物' });
  s.addText('撮るだけ、スキャンするだけで、データがたまっていく', { placeholder: 'title' });
  const y0 = 1.6, hh = 3.3;
  // 1 撮る・スキャンする
  card(s, M, y0, 3.3, hh);
  text(s, '先生がすること', { x: M + 0.3, y: y0 + 0.25, w: 2.7, h: 0.35, fontSize: 14, bold: true, color: HEX.teal });
  text(s, '撮る・\nスキャンする', { x: M + 0.3, y: y0 + 0.65, w: 2.7, h: 0.95, fontSize: 22, bold: true, lineSpacingMultiple: 1.2 });
  s.addText(['成績表・通知表', 'テストの答案', 'タイムカード'].map((t, k, a) => ({ text: t, options: { bullet: true, breakLine: k < a.length - 1 } })), { isTextBox: true, x: M + 0.3, y: y0 + 1.75, w: 2.8, h: 1.3, fontSize: 15, color: HEX.body, paraSpaceAfter: 6, valign: 'top' });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: M + 3.45, y: y0 + 1.4, w: 0.5, h: 0.45, fill: { color: '9FB3B0' }, line: { type: 'none' } });
  // 2 AIが読み取る
  const x2 = M + 4.1;
  card(s, x2, y0, 3.0, hh, { fill: HEX.dark, line: false });
  text(s, 'AIがすること', { x: x2 + 0.3, y: y0 + 0.25, w: 2.4, h: 0.35, fontSize: 14, bold: true, color: HEX.mint });
  text(s, '読み取って、\n生徒ごとに記録', { x: x2 + 0.3, y: y0 + 0.65, w: 2.5, h: 0.95, fontSize: 22, bold: true, color: HEX.light, lineSpacingMultiple: 1.2 });
  text(s, '手で入力しなくても、写真から点数や科目を読み取って、その生徒の記録に足していく', { x: x2 + 0.3, y: y0 + 1.75, w: 2.45, h: 1.4, fontSize: 14, color: HEX.soft, lineSpacingMultiple: 1.35 });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: x2 + 3.15, y: y0 + 1.4, w: 0.5, h: 0.45, fill: { color: '9FB3B0' }, line: { type: 'none' } });
  // 3 グラフになる
  const x3 = x2 + 3.8, w3 = W - M - x3;
  card(s, x3, y0, w3, hh);
  text(s, 'たまるほど、見えてくる', { x: x3 + 0.3, y: y0 + 0.25, w: w3 - 0.6, h: 0.35, fontSize: 14, bold: true, color: HEX.teal });
  s.addChart(pres.charts.LINE, [{ name: '点数', labels: ['4月', '5月', '6月', '7月', '9月', '10月', '11月'], values: [58, 61, 60, 66, 70, 74, 79] }], {
    x: x3 + 0.15, y: y0 + 0.65, w: w3 - 0.3, h: hh - 0.8, chartColors: [HEX.teal], lineSize: 3, lineDataSymbolSize: 7, showLegend: false,
    showValue: true, dataLabelPosition: 't', dataLabelFontSize: 11, dataLabelColor: HEX.dark, dataLabelFontFace: '+mn-lt',
    catAxisLabelColor: HEX.body, catAxisLabelFontSize: 11, catAxisLabelFontFace: '+mn-lt', valAxisHidden: true,
    valAxisMinVal: 40, valAxisMaxVal: 90, valGridLine: { color: 'E3E8E7', size: 0.5 }, catGridLine: { style: 'none' },
  });
  // 実際に動いている例
  const ex = [['成績の写真', 'テストや通知表が面談の画面に並ぶ'], ['タイムカードの写真', '給与の集計まで自動で進む']];
  const ew = (W - 2 * M - 0.4) / 2;
  ex.forEach(([a, b], i) => {
    const x = M + i * (ew + 0.4);
    card(s, x, 5.2, ew, 1.1, { fill: HEX.tealbg, line: false });
    text(s, [{ text: a, options: { bold: true, breakLine: true } }, { text: b }], { x: x + 0.3, y: 5.2, w: ew - 2.7, h: 1.1, fontSize: 13, color: '155F54', valign: 'middle', lineSpacingMultiple: 1.25 });
    card(s, x + ew - 2.25, 5.47, 2.0, 0.55, { fill: HEX.yellowbg, lineColor: 'E2B93B' });
    text(s, '実際に動いています', { x: x + ew - 2.25, y: 5.47, w: 2.0, h: 0.55, fontSize: 12, bold: true, color: HEX.yellow, align: 'center', valign: 'middle' });
  });
  text(s, 'グラフは見本です。', { x: M, y: 6.75, w: 6, h: 0.35, fontSize: 12, color: HEX.sub });
  s.addNotes('先生がすることは、撮るか、スキャンするだけです。点数を手で打ち込む必要はありません。AIが読み取って、生徒ごとの記録に足していきます。たまればたまるほど、成績の伸びや、つまずきが見えてきます。成績の写真とタイムカードの写真は、もう実際に動いています。');
}
// 15 時間割
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '実物' });
  s.addText('時間割：案はAI、決めるのは先生', { placeholder: 'title' });
  card(s, M, 1.55, 7.6, 4.9, { line: false, name: '時間割の見本' });
  text(s, '今日の時間割', { x: M + 0.35, y: 1.8, w: 4, h: 0.45, fontSize: 18, bold: true });
  const hdr = { bold: true, color: HEX.sub, fill: { color: HEX.light } };
  const rows = [[{ text: '時間', options: hdr }, { text: '生徒', options: hdr }, { text: '科目', options: hdr }, { text: '講師', options: hdr }],
    ['17:00', 'Aさん', '中3・数学', '講師A'], ['17:00', 'Bさん', '中2・英語', '講師C'],
    [{ text: '18:30', options: { fill: { color: 'FDEEE6' } } }, { text: 'Cさん', options: { fill: { color: 'FDEEE6' } } }, { text: '小6・算数', options: { fill: { color: 'FDEEE6' } } }, { text: '講師E（休み）', options: { fill: { color: 'FDEEE6' }, color: 'B03A33', bold: true } }],
    ['18:30', 'Dさん', '中3・数学', '講師A']];
  s.addTable(rows, { x: M + 0.35, y: 2.4, w: 6.9, colW: [1.2, 1.4, 2.0, 2.3], fontSize: 14, fontFace: 'Meiryo', color: HEX.dark, border: { type: 'solid', color: HEX.line, pt: 1 }, rowH: 0.42 });
  card(s, M + 0.35, 4.85, 6.9, 1.3, { fill: HEX.tealbg, line: false });
  text(s, [{ text: 'AIの案：', options: { bold: true } }, { text: '代わりの講師の候補は講師B・講師D', options: { breakLine: true } }, { text: '（同じ科目の担当経験あり）' }], { x: M + 0.6, y: 4.95, w: 4.6, h: 1.1, fontSize: 14, color: '155F54', valign: 'middle', lineSpacingMultiple: 1.25 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M + 5.35, y: 5.25, w: 1.7, h: 0.5, rectRadius: 0.08, fill: { color: HEX.teal }, line: { type: 'none' } });
  text(s, 'LINEで募集', { x: M + 5.35, y: 5.25, w: 1.7, h: 0.5, fontSize: 14, bold: true, color: HEX.white, align: 'center', valign: 'middle' });
  const pts = [['組み合わせの案', 'はAIが出し、先生が確かめて決める'], ['講師の休み', 'は、代わりの候補を出してLINEで募集'], ['振替・前借り', 'の記録は、取り消しも含めて全部残る']];
  pts.forEach(([a, b], i) => text(s, [{ text: a, options: { bold: true } }, { text: b }], { x: 8.8, y: 1.8 + i * 1.15, w: 3.8, h: 1.0, fontSize: 17, lineSpacingMultiple: 1.3 }));
  card(s, 8.8, 5.4, 2.6, 0.55, { fill: HEX.yellowbg, lineColor: 'E2B93B' });
  text(s, 'テスト運用中', { x: 8.8, y: 5.4, w: 2.6, h: 0.55, fontSize: 14, bold: true, color: HEX.yellow, align: 'center', valign: 'middle' });
  text(s, '画面は試作をもとにした見本です。生徒名・講師名は架空です。', { x: M, y: 6.75, w: 9, h: 0.35, fontSize: 12, color: HEX.sub });
  s.addNotes('誰がどの生徒を担当するか、講師が休んだら誰に頼むか、その案はAIが出します。決めるのは先生です。（当日はここで実物を開いて見せる）');
}
// 16 生徒ごとのプリント
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '実物' });
  s.addText('生徒ごとのプリント：先生の手間は増えません', { placeholder: 'title' });
  const bx = [['すでにある記録', '面談・成績・\n教材の進み', false], ['AIがすること', 'その子の苦手に\n合わせて作る', false], ['先生がすること', '確かめて、\n渡すだけ', true]];
  const cw = 3.4, gap = 0.95;
  bx.forEach(([a, b, dark], i) => {
    const x = M + 0.2 + i * (cw + gap);
    card(s, x, 1.9, cw, 2.9, dark ? { fill: HEX.dark, line: false } : {});
    text(s, a, { x: x + 0.35, y: 2.25, w: cw - 0.7, h: 0.4, fontSize: 15, bold: true, color: dark ? HEX.mint : HEX.teal });
    text(s, b, { x: x + 0.35, y: 2.85, w: cw - 0.7, h: 1.6, fontSize: 24, bold: true, color: dark ? HEX.light : HEX.dark, lineSpacingMultiple: 1.3 });
    if (i < 2) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + cw + 0.18, y: 3.1, w: 0.6, h: 0.5, fill: { color: '9FB3B0' }, line: { type: 'none' } });
  });
  text(s, '「一人ひとりに特別なプリント」は、先生が作るのではありません。浮いた時間で、解いている生徒の横に座ってください。', { x: M, y: 5.2, w: 11.9, h: 0.9, fontSize: 19, color: HEX.body, lineSpacingMultiple: 1.3 });
  text(s, '声で頼む印刷は動いています。話すだけで類題を作る仕組みは、これから作ります。', { x: M, y: 6.75, w: 11, h: 0.35, fontSize: 12, color: HEX.sub });
  s.addNotes('生徒ごとのプリントを作るのは先生ではありません。記録をもとにAIが作ります。先生は中身を確かめて渡すだけ。');
}
// 17 減る仕事・増える仕事
pres.addSection({ title: '表' });
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '表' });
  s.addText('先生の仕事は、こう変わります', { placeholder: 'title' });
  const colw = (W - 2 * M - 0.5) / 2;
  const lists = [['減る仕事（AIへ）', ['出欠や成績の入力・転記', '月謝や請求の確認', '時間割の組み直し・代講探し', 'プリント探しとコピー', '面談記録の清書'], 'E9EDEC', HEX.sub, HEX.body, false],
    ['増える仕事（先生へ）', ['生徒の横に座って教える', '一人ひとりへの声かけ', '様子の変化に気づく', '保護者との面談・相談', '授業の工夫'], HEX.white, HEX.teal, HEX.dark, true]];
  lists.forEach(([h, items, fill, hc, tc, border], i) => {
    const x = M + i * (colw + 0.5);
    card(s, x, 1.6, colw, 4.9, border ? { fill, lineColor: HEX.teal, lineW: 2.5 } : { fill, line: false });
    text(s, h, { x: x + 0.45, y: 1.95, w: colw - 0.9, h: 0.55, fontSize: 22, bold: true, color: hc });
    s.addText(items.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < items.length - 1 } })), { isTextBox: true, x: x + 0.45, y: 2.75, w: colw - 0.9, h: 3.4, fontSize: 18, color: tc, paraSpaceAfter: 10, valign: 'top' });
  });
  s.addNotes('取られるのは事務作業です。その分、生徒の横に座る時間、声をかける時間、保護者と話す時間が増えます。');
}
// 未来：1年後・5年後
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: '表' });
  text(s, 'では、この先は？', { x: M, y: 0.8, w: 8, h: 0.5, fontSize: 22, bold: true, color: HEX.mint });
  text(s, [{ text: 'AIが一人でやり切れる仕事の長さは', options: { breakLine: true } }, { text: 'およそ7か月ごとに2倍', options: { color: HEX.mint } }, { text: 'になってきました' }], { x: M, y: 1.5, w: 12, h: 2.2, fontSize: 40, bold: true, color: HEX.light, lineSpacingMultiple: 1.25 });
  text(s, '出典：METR「長い仕事をこなすAIの能力の測定」（2025年）', { x: M, y: 3.9, w: 11, h: 0.4, fontSize: 14, color: HEX.soft });
  const fw = (W - 2 * M - 0.4) / 2;
  [['1年後', 'AIが「教える相棒」になった塾'], ['5年後', '先生の分身・AI校舎長・スマートグラス']].forEach(([a, b], i) => {
    const x = M + i * (fw + 0.4);
    card(s, x, 4.7, fw, 1.6, { fill: '24343D', line: false });
    text(s, a, { x: x + 0.45, y: 4.95, w: 2.2, h: 0.7, fontSize: 32, bold: true, color: HEX.mint });
    text(s, b, { x: x + 0.45, y: 5.65, w: fw - 0.9, h: 0.5, fontSize: 17, color: HEX.light });
  });
  s.addNotes('ここからは未来の話です。AIが人の手を借りずにやり切れる仕事の長さは、およそ7か月ごとに2倍になってきたという研究があります。この伸び方が続くかは誰にもわかりませんが、もし続いたら、塾はどうなるか。1年後と5年後を、予想として映像にしました。');
}
// 大手を追いかける側から、追い抜く側へ
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '表' });
  s.addText('追いかける側から、追い抜く側へ', { placeholder: 'title' });
  const cw = 5.4, gx = M, y0 = 1.7, h0 = 3.4;
  card(s, gx, y0, cw, h0, { fill: 'E9EDEC', line: false });
  text(s, 'これまで', { x: gx + 0.45, y: y0 + 0.35, w: 4, h: 0.45, fontSize: 18, bold: true, color: HEX.sub });
  text(s, '大手が作ったものを\n取り入れて、追いかける', { x: gx + 0.45, y: y0 + 0.95, w: cw - 0.9, h: 1.2, fontSize: 24, bold: true, color: HEX.body, lineSpacingMultiple: 1.3 });
  text(s, '仕組みを作るには、お金も人も時間も必要。追いつくのは、とても難しかった。', { x: gx + 0.45, y: y0 + 2.25, w: cw - 0.9, h: 0.9, fontSize: 15, color: HEX.body, lineSpacingMultiple: 1.35 });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: gx + cw + 0.2, y: y0 + h0 / 2 - 0.3, w: 0.7, h: 0.6, fill: { color: HEX.teal }, line: { type: 'none' } });
  const x2 = gx + cw + 1.1, w2 = W - M - x2;
  card(s, x2, y0, w2, h0, { fill: HEX.dark, line: false });
  text(s, 'これから', { x: x2 + 0.45, y: y0 + 0.35, w: 4, h: 0.45, fontSize: 18, bold: true, color: HEX.mint });
  text(s, [{ text: 'AIと一緒に、自分たちで作る。', options: { breakLine: true } }, { text: '大手を追い抜く', options: { color: HEX.mint } }, { text: 'チャンス' }], { x: x2 + 0.45, y: y0 + 0.95, w: w2 - 0.9, h: 1.2, fontSize: 24, bold: true, color: HEX.light, lineSpacingMultiple: 1.3 });
  text(s, '現場の声を、その日のうちに形にできる。小さく速く動ける塾が、有利になる。', { x: x2 + 0.45, y: y0 + 2.25, w: w2 - 0.9, h: 0.9, fontSize: 15, color: HEX.soft, lineSpacingMultiple: 1.35 });
  card(s, M, 5.5, W - 2 * M, 1.1, { fill: HEX.tealbg, line: false });
  text(s, [{ text: 'その証拠：', options: { bold: true } }, { text: '面談管理も時間割も今日の映像も、外から買わずに、自分たちでAIと作りました。' }], { x: M + 0.45, y: 5.5, w: W - 2 * M - 0.9, h: 1.1, fontSize: 17, color: '155F54', valign: 'middle' });
  s.addNotes('これまで私たちは、大手が作ったものを取り入れて、追いかけてきました。仕組みを作るにはお金も人も時間もかかるので、追いつくのはとても難しかった。でもAIの登場で、それが変わりました。現場の声をその日のうちに形にできる。大手を一気に追い抜く可能性が出てきたんです。面談管理も時間割も、今日の映像も、外から買ったものではなく、自分たちでAIと作りました。');
}
videoSlide('表', '1年後 → 5年後の塾（予想）', 'final_future_1to5.mp4', 'poster_future1.png', '1年後と5年後の予想を、続けて流す（約2分45秒）。1年後：AIが答えではなくヒントを出し、先生の手元には本当に助けが必要な生徒が出る。どう教えるかを決めて話すのは先生。そのまま5年後へ（ここは分身の竹澤が左の窓で説明する。本人は画面の横で聞いている）：夜は先生の分身が質問に答え、塾の運営はAI校舎長が進める。スマートグラスで生徒の状態が見え、AIが3か月後を予測する。保護者には毎日その子だけの動画が届く。最後の「技術が進むほど、本物の先生に会う価値が上がる」を受けて、次の「AIにはできないこと」へ。');

// 18 AIにできないこと
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: '表' });
  s.addText('AIには、できないこと', { placeholder: 'title' });
  const its = ['顔色の変化に\n気づく', '声をかけて\nやる気を引き出す', '保護者から\n信頼される', '決めて\n責任を持つ'];
  const cw = (W - 2 * M - 0.9) / 4;
  its.forEach((t, i) => {
    const x = M + i * (cw + 0.3);
    card(s, x, 1.6, cw, 2.4);
    s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: 1.9, w: 0.55, h: 0.55, fill: { color: HEX.tealbg }, line: { type: 'none' } });
    text(s, String(i + 1), { x: x + 0.35, y: 1.9, w: 0.55, h: 0.55, fontSize: 16, bold: true, color: HEX.teal, align: 'center', valign: 'middle' });
    text(s, t, { x: x + 0.35, y: 2.65, w: cw - 0.7, h: 1.2, fontSize: 19, bold: true, lineSpacingMultiple: 1.3 });
  });
  card(s, M, 4.4, W - 2 * M, 2.0, { fill: HEX.dark, line: false });
  text(s, '実際にあった話', { x: M + 0.5, y: 4.7, w: 5, h: 0.4, fontSize: 15, bold: true, color: HEX.mint });
  text(s, 'AIが作った解説動画で、予告したクイズが出ないまま次へ進んでいました。\n気づいたのは、先生でした。', { x: M + 0.5, y: 5.2, w: W - 2 * M - 1, h: 1.0, fontSize: 20, color: HEX.light, lineSpacingMultiple: 1.35 });
  s.addNotes('顔色に気づく、声をかける、信頼される、決めて責任を持つ。これはAIにはできません。AIが作った動画の間違いに気づいたのは先生でした。');
}

// 19 まとめ
pres.addSection({ title: 'まとめ' });
// 目指す塾の姿
{
  const s = pres.addSlide({ masterName: 'LIGHT', sectionTitle: 'まとめ' });
  s.addText('目指すのは、超未来型の塾', { placeholder: 'title' });
  card(s, M, 1.45, W - 2 * M, 0.95, { fill: HEX.dark, line: false });
  text(s, [{ text: '今日伝えたかったこと：', options: { color: HEX.mint, bold: true } }, { text: '何ができるかを知らないと、何をなくせるかも思いつかない。だから、まず「できること」を見てもらいました。' }], { x: M + 0.4, y: 1.45, w: W - 2 * M - 0.8, h: 0.95, fontSize: 16, color: HEX.light, valign: 'middle', lineSpacingMultiple: 1.25 });
  const cols = [
    ['生徒がいる時間', 'パソコンに\n向き合わない', '印刷も、予定の登録も、調べものも、全部声で。パソコンがなくても、パソコンの仕事ができる。'],
    ['生徒がいない時間', '事務作業は\nゼロへ', '一人ひとりの情報を調べ、その子にぴったりの教材を準備する。個に特化した準備に使う。'],
    ['本館', '空いた時間を\n学童の子どもたちへ', 'AIに任せて浮いた時間を、学童の子どもたちの対応に充てる。'],
  ];
  const cw = (W - 2 * M - 0.8) / 3;
  cols.forEach(([a, b, c], i) => {
    const x = M + i * (cw + 0.4);
    card(s, x, 2.7, cw, 3.15);
    text(s, a, { x: x + 0.35, y: 2.95, w: cw - 0.7, h: 0.4, fontSize: 15, bold: true, color: HEX.teal });
    text(s, b, { x: x + 0.35, y: 3.4, w: cw - 0.7, h: 1.0, fontSize: 22, bold: true, lineSpacingMultiple: 1.2 });
    text(s, c, { x: x + 0.35, y: 4.5, w: cw - 0.7, h: 1.25, fontSize: 14, color: HEX.body, lineSpacingMultiple: 1.4 });
  });
  card(s, M, 6.1, W - 2 * M, 0.8, { fill: HEX.teal, line: false });
  text(s, 'AIと一緒に、生徒一人ひとりに向き合う、超未来型の塾をつくっていきましょう。', { x: M + 0.4, y: 6.1, w: W - 2 * M - 0.8, h: 0.8, fontSize: 19, bold: true, color: HEX.light, valign: 'middle' });
  s.addNotes('今日この話をしたのは、AIで実際にどんなことができるかを知ってもらいたかったからです。何ができるかを知らないと、どの作業を自動にできるのか、どの作業をなくせるのか、思いつきませんよね。武田さんと一緒に取り組んでみて、そう感じました。思いつかないから、やらないだけ。だから今日は「こんなことができる」を紹介しました。理想は、生徒がいない時間の事務作業を本当にゼロにすることです。生徒がいる時間は、パソコンに向き合わない。印刷も、予定の登録も、全部声でやる。パソコンがなくても、パソコンの仕事ができる状態です。生徒が来ない時間は、ただの事務作業ではなく、一人ひとりの情報を調べて、その子にぴったりの教材を準備するような、個に特化したことに使う。本館では、空いた時間を学童の子どもたちの対応に充てる。そうやって、超未来型の塾をつくっていきたいと思っています。');
}
{
  const s = pres.addSlide({ masterName: 'DARK', sectionTitle: 'まとめ' });
  text(s, [{ text: '裏方は、AI。', options: { breakLine: true } }, { text: '表は、先生。', options: { color: HEX.mint } }], { x: M, y: 1.8, w: 12, h: 3.0, fontSize: 66, bold: true, color: HEX.light, lineSpacingMultiple: 1.15 });
  text(s, '生徒が「この先生に見てほしい」と思える塾に。', { x: M, y: 5.2, w: 12, h: 0.7, fontSize: 24, color: HEX.soft });
  s.addNotes('裏方はAI、表は先生です。生徒が「この先生に見てほしいから頑張る」と思える塾にしていきましょう。質問があれば、どうぞ。');
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  fs.writeFileSync(path.join(__dirname, 'videos.json'), JSON.stringify(videos));
  console.log('wrote', OUT, videos.length, 'videos');
})();
