/*
 * サイトに表示する内容をすべてここに集める。
 * 作品の追加・修正・YouTube ID の差し替えは、このファイルだけを書き換えればよい。
 * 表示の仕組み（common.js・home.js・games.js）と内容（このファイル）を分けておくと、
 * 文章を直すたびに表示側のコードに触れずに済む。
 */

const PROFILE = {
  // 公開サイトなので、氏名・学校・連絡先は載せない。
  // 応募書類（ES・履歴書）にこのサイトの URL を書けば、本人との結び付けは書類側でできる。
  handle: "madoromi",
  role: "ゲームプログラマー",
  tools: "C++、DirectX11、Unity",
  strengths: "チームワーク、説明力、作品愛",
  githubUrl: "https://github.com/madoromi05",
  atcoderUrl: "https://atcoder.jp/users/madoromi05",
  blogUrl: "https://madoromi-game.hatenablog.com/",
};

/*
 * youtubeId : 限定公開動画の ID（https://youtu.be/XXXXXXXXXXX の XXXXXXXXXXX 部分）。
 *             空文字の作品は、動画の枠を出さずに表紙だけを表示する
 * githubUrl : 空文字のあいだは「コード公開準備中」と表示する。
 * detailUrl : 作品の詳細ページ。無い作品は書かなくてよい
 * featured  : true の作品を代表作として先に見せる。ホームからも詳細ページへ直接リンクするので、detailUrl が要る
 * highlights の steps : 課題・工夫・結果を [名前, 内容] で並べる。body の代わりに書く
 * gallery の whole : true の画像は、端を切らずに全体を見せる（コードや表の画像用）
 */
const WORKS = [
  {
    id: "lastdrop",
    title: "LAST DROP",
    genre: "3D FPS シューティングゲーム",
    production: "個人制作",
    summary: "銃の質感、撃ったときの手応え、そしてプログラムの解決速度にこだわって作りました。描画エンジンは DirectX11 で自作しています。",
    youtubeId: "IBb1jICvCXg",
    githubUrl: "https://github.com/madoromi05/LastDrop",
    detailUrl: "lastdrop.html",
    featured: true,
    cover: "img/lastdrop-cover.webp",
    meta: [
      ["担当", "すべて（個人制作）"],
      ["言語", "C++"],
      ["ライブラリ", "DirectX11"],
      ["ツール", "Git / Sourcetree"],
      ["期間", "約5か月（2026年7月〜11月）"],
      ["制作人数", "1人"],
    ],
    tags: ["C++", "DirectX11", "自作エンジン"],
    highlights: [
      {
        heading: "コンポーネント指向",
        body: "機能を安全に付け外しでき、構造や依存関係が分かりやすいように、コンポーネント指向を採用しました。",
      },
      {
        heading: "グラフィック",
        body: "霧の町を表現するために、ポストプロセス、街灯、水たまりの質感にこだわりました。",
        list: ["ディファードレンダリング", "PBR", "HDR", "GPU スキニング", "CSM", "SSAO", "SSR", "TAA", "LUT"],
      },
      {
        heading: "最適化",
        steps: [
          ["課題", "どの処理が重いのか、直した効果があったのかは、見た目だけでは判断できません。"],
          ["工夫", "処理ごとの時間を測って CSV に書き出すコードを作り、前後を数字で比べながら直しました。"],
          ["結果", "描画命令を 88%、CPU の処理時間を 61% 減らしました。"],
        ],
        list: ["インスタンシング", "視錐台カリング", "簡易的な PVS", "背面カリング", "LOD", "BVH", "メッシュ統合", "Hi-Z"],
        metrics: [
          ["描画命令の回数", "494 回", "60 回", "-88%"],
          ["CPU の処理時間", "1.19 ms", "0.47 ms", "-61%"],
          ["ゾンビの更新（CPU）", "0.46 ms", "0.18 ms", "-61%"],
          ["影の描画（GPU）", "0.16 ms", "0.08 ms", "-50%"],
          ["フレームレート", "648 fps", "711 fps", "+10%"],
        ],
      },
    ],
    gallery: [
      { src: "img/lastdrop-play.webp", alt: "LAST DROP のプレイ画面。夜の路地で銃を構えている" },
      { src: "img/lastdrop-fog.webp", alt: "LAST DROP の霧の町並みと街灯" },
      { src: "img/lastdrop-component.webp", alt: "プレイヤーにコンポーネントを1つずつ付けて組み立てる C++ のコード", whole: true },
    ],
  },
  {
    id: "bereaved-photo",
    title: "遺族写真",
    genre: "一人称ホラーゲーム",
    production: "チーム制作",
    summary: "A* を使ったランダムマップ生成の仕組みと、それを目で確かめるための可視化コードを作りました。光と音の表現にもこだわっています。",
    youtubeId: "okQ6hXWPYLM",
    githubUrl: "https://github.com/madoromi05/BereavedPhoto",
    detailUrl: "bereaved.html",
    featured: true,
    cover: "img/bereaved-cover.webp",
    meta: [
      ["担当", "プログラミング全般"],
      ["エンジン", "Unity"],
      ["ツール", "Git / Sourcetree"],
      ["期間", "約3か月（2026年5月〜7月）"],
      ["制作人数", "デザイナー2名・プログラマー1名"],
    ],
    tags: ["Unity", "C#", "HLSL", "手続き型生成"],
    highlights: [
      {
        heading: "自動マップ生成",
        steps: [
          ["課題", "部屋と通路をランダムに置くだけでは、たどり着けない部屋や行き止まりができてしまいます。"],
          ["工夫", "2D のグリッドの上で、Prim 法ですべての区画をつなぎ、A* で通路を足してから、3D の部屋と通路を置きます。"],
          ["結果", "すべての区画がつながったまま、遊ぶたびに違う迷路になります。"],
        ],
      },
      {
        heading: "シェーダー",
        body: "ホラーの雰囲気を出すために、HLSL でシェーダーを作りました。",
        list: ["フレネル", "魚眼レンズ", "ガウスぼかし", "ビデオテープ風", "砂嵐"],
      },
    ],
    gallery: [
      { src: "img/bereaved-map3d.webp", alt: "自動生成されたマップを 3D で可視化した画面" },
      { src: "img/bereaved-map2d.webp", alt: "自動生成されたマップの 2D グリッド" },
      { src: "img/bereaved-play.webp", alt: "懐中電灯で暗い部屋を照らすプレイ画面" },
    ],
  },
  {
    id: "flipdash",
    title: "フリップダッシュ",
    genre: "マルチプレイ 2D アクションゲーム（1〜4人）",
    production: "個人制作",
    summary: "初めて C++（DXライブラリ）で作った作品です。マルチプレイを自分で作ってみたいと考え、C#（.NET）で UDP サーバーを作り、リアルタイムで同期して遊べる仕組みを作りました。",
    youtubeId: "TJyoTQmTmrM",
    githubUrl: "https://github.com/madoromi05/2026_Dxlib_FlipDash",
    cover: "img/flipdash-cover.webp",
    meta: [
      ["担当", "すべて（個人制作）"],
      ["言語", "C++ / C#（サーバー）"],
      ["ライブラリ", "DXライブラリ"],
      ["ツール", "Git / Sourcetree"],
      ["期間", "約3か月（2025年1月〜3月）"],
      ["制作人数", "1人"],
    ],
    tags: ["C++", "DXライブラリ", "C# / .NET", "UDP"],
    highlights: [
      {
        heading: "通信量を減らす工夫",
        steps: [
          ["課題", "プレイヤーと敵の座標や状態、マップの形を毎フレームすべて送ると、通信量が多くなりすぎます。"],
          ["工夫", "マップは乱数の seed だけを配り、それぞれの端末で同じ形を作ります。プレイヤーと敵は、前のフレームから変わったときだけ送ります。"],
          ["結果", "送る量と回数を絞れました。受け取った側で補間するので、ほかのプレイヤーも滑らかに動いて見えます。"],
        ],
      },
    ],
    note: "GitHub の Releases から遊べますが、セキュリティ上の理由でマルチプレイは無効にしています。",
    gallery: [
      { src: "img/flipdash-packet.webp", alt: "サーバーとやり取りするパケットの種類を並べた C++ の列挙型 PacketType", whole: true },
    ],
  },
  {
    id: "bleakcage",
    title: "BleakCage",
    genre: "スキルカード選択式のターン制 RPG",
    production: "チーム制作",
    summary: "初めてのチーム制作です。難易度を調整するツールや、拡張しやすく仕様変更に強い設計を意識しました。",
    youtubeId: "",
    githubUrl: "https://github.com/madoromi05/BleakCage",
    cover: "img/bleakcage-cover.webp",
    meta: [
      ["担当", "サウンド・UI・敵の戦闘関連以外のプログラム"],
      ["エンジン", "Unity"],
      ["ライブラリ", "DOTween"],
      ["ツール", "Git / Sourcetree"],
      ["期間", "約6か月（2025年6月〜12月）"],
      ["制作人数", "プランナー1名・デザイナー4名・サウンド2名・プログラマー2名"],
    ],
    tags: ["Unity", "C#", "デザインパターン", "エディタ拡張"],
    highlights: [
      {
        heading: "コマンドパターン",
        steps: [
          ["課題", "カードの効果を増やすたびに既存の処理を書き換えると、動いていた効果まで壊しやすくなります。"],
          ["工夫", "呼び出す側と実行する側を分け、効果ごとに ICommand を実装したクラスにしました。"],
          ["結果", "既存のコマンドを変えずに効果を足せます。デバッグもしやすくなり、効果を試しながら開発できました。"],
        ],
      },
      {
        heading: "ゲームデータ調整ツール",
        steps: [
          ["課題", "チームは Excel でカードのデータを書いていたため、エンジニア以外のメンバーも値を調整・確認できる仕組みが必要でした。"],
          ["工夫", "CSV を Unity エディタに置くだけで、ScriptableObject アセットの作成・更新・フォルダ整理を自動で行うエディタ拡張を作りました。"],
          ["結果", "カードのマスターデータを CSV でまとめて管理し、エンジニア以外のメンバーも値を調整・確認できます。"],
        ],
      },
    ],
    gallery: [
      { src: "img/bleakcage-battle.webp", alt: "BleakCage の戦闘画面" },
      { src: "img/bleakcage-carddata.webp", alt: "カードの名前・属性・攻撃回数・命中率などを並べたマスターデータの表", whole: true },
      { src: "img/bleakcage-command.webp", alt: "攻撃が当たるたびにダメージ計算・HP の減算・状態異常の付与を行う AttackCommand の C# のコード", whole: true },
    ],
  },
];
