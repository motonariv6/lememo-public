---
layout: lememo
title: Le’memo（ルメモ）｜恋愛・営業・接客に。会話メモと顧客管理
description: 好きなもの、何気ない会話、次の約束。人ごとに記録して、会う前に振り返れるiPhone・iPad用のメモアプリ。お相手も顧客もゲストも、何人でも無料で登録できます。
stories: [{"id":"private","mode":"プライベート","title":"「覚えててくれたんだ」が嬉しい","copy":"クラゲの展示が好きなケン。次は夜の水族館に誘ってみよう。ふとした会話を、次の約束につなげられます。","anchor":"profile","link":"好きなものを記録する"},{"id":"business","mode":"ビジネス","title":"記憶を、気配りに","copy":"佐藤社長の奥さまは栗の和菓子がお好き。会食で聞いた一言が、次の手土産を選ぶヒントになります。","anchor":"business","link":"会食を振り返る"},{"id":"cast","mode":"キャストサイド","title":"いつもの一杯を、覚えてる","copy":"ハイボールは濃いめ、レモンは少しだけ。ゲストの好みと前回の話を、お迎えする前にひと目で確認できます。","anchor":"guest","link":"ゲストの好みを残す"}]
features: [{"image":"PrivateDetail","name":"プロフィール・メモ","copy":"好きなものと、次に話したいことを一緒に。"},{"image":"SpringEvents","name":"誕生日・予定","copy":"誕生日とケーキの予約を同じカレンダーで。"},{"image":"Firms","name":"ビジネス詳細分析","copy":"会社別の接待回数と利用店舗を確認。Standard・Executive 対象"},{"image":"Map","name":"来店ヒートマップ","copy":"来店が多い曜日や時間帯をひと目で。Executive 対象"},{"image":"BackupP","name":"暗号化バックアップ","copy":"端末に保存した記録を、機種変更の前に保管。"}]
permalink: /ja/app/
---

<section class="hero">
<img class="art" src="../../assets/lememo/hero.webp" alt="" fetchpriority="high" width="1817" height="866">
<div class="wrap"><div class="intro">
<div class="eyebrow">Le’memo <i></i> for iPhone &amp; iPad</div>
<h1>たくさんの出会いを、<br><em>深いつながりへ</em></h1>
<p>好きなもの、何気ない会話、次の約束。<br>ルメモは、大切な人との記憶をひとりずつ整理し、<br class="wide">会う前に振り返れるメモアプリです。</p>
<div class="actions"><a class="cta" href="https://apps.apple.com/jp/app/id6816705545">App Storeで見る <span aria-hidden="true">↗</span></a><a class="line" href="../guide/">使い方を見る →</a></div>
<small>アカウント登録不要　·　何人でも無料で登録</small>
</div></div>
</section>
<section class="wrap section" id="stories">
<div class="eyebrow">01 <i></i> Stories</div>
<h2>あなたに合わせた、3つの使い方</h2>
<div class="stories">
{% for item in page.stories %}
<article id="{{ item.id }}">
<img loading="lazy" src="../../assets/lememo/{{ item.id }}.webp" width="730" height="673" alt="">
<b>{{ item.mode }}</b>
<h3>{{ item.title }}</h3>
<p>{{ item.copy }}</p>
<a class="line" href="../guide/#{{ item.anchor }}">{{ item.link }} →</a>
</article>
{% endfor %}
</div>
</section>
<section class="tint" id="features"><div class="wrap section feature">
<div><div class="eyebrow">02 <i></i> Features</div>
<h2>次に会う前に、ひと目で</h2>
<p>機能を選ぶと、実際の画面を確認できます。</p>
<div class="choices">
{% for feature in page.features %}
<button data-shot="{{ feature.image }}" aria-pressed="{% if forloop.first %}true{% else %}false{% endif %}" aria-controls="demo">{{ feature.name }}<span>{{ feature.copy }}</span></button>
{% endfor %}
</div></div>
<div id="demo"><a href="../../assets/lememo/PrivateDetail.webp" target="_blank" rel="noopener"><img src="../../assets/lememo/PrivateDetail.webp" width="720" height="1565" loading="lazy" alt="プロフィール・メモの画面"><small>画面を拡大 ↗</small></a></div>
</div></section>
<section class="wrap section" id="plans">
<div class="eyebrow">03 <i></i> Plans</div>
<h2>ゲストも顧客も、何人でも無料</h2>
<p>すべてのプランで、登録人数に上限はありません。</p>
<dl class="plans">
<dt>Base <small>無料</small></dt><dd>人物の登録、会話メモ、お気に入りや予定の管理を始められます。</dd>
<dt>Standard <small>有料</small></dt><dd>プライベートとビジネスの詳細分析で、お出かけの傾向や会社別の接待実績を振り返れます。</dd>
<dt>Executive <small>有料</small></dt><dd>Standardの機能に加えて、ゲストの来店や売上を記録し、来店周期や曜日・時間帯の傾向を確認できます。</dd>
</dl>
<small>分析画面はiOS版1.3の例です。最新の料金と契約条件はアプリ内の購入画面でご確認ください。</small>
</section>
<section class="end"><div class="wrap">
<div class="eyebrow">iOS 1.3 <i></i> Tutorial</div>
<h2>まずは、あなたの大切な人から</h2>
<p>サンプルを見ながら、登録やお気に入りを体験できます。<br>すでにお使いの方は「設定」からどうぞ。</p>
<div class="actions"><a class="cta" href="../guide/#start">チュートリアルの使い方 →</a><a class="line" href="../guide/#backup">機種変更とバックアップ →</a></div>
</div></section>
