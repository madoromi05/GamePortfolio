/*
 * LAST DROP の詳細ページに表示する内容。
 * 題名・動画・開発環境・計測の表は data.js の WORKS から読む。ここには書かない。
 *
 * rows  : 左に絵、右に説明を並べる項目。media は画像（src と、下に出す caption）・短い動画（clip と poster と、読み上げ用の label）・文字の図（text と caption）
 * steps : rows の body の代わりに、課題・工夫・結果を [名前, 内容] で並べる
 * stories: 絵を付けずに、見出しと steps だけで見せる項目
 * subs  : rows の説明の下に、副題として並べる項目
 * table : [名前, 内容] の表
 * groups: 名前だけを、見出しごとの列に分けて並べる
 */
const DETAIL = {
  workId: "lastdrop",

  sections: [
    {
      id: "basic",
      heading: "基本情報",
      rows: [
        {
          heading: "ゲームの流れ",
          body: "街中の箱からガソリンを探し出し、車に給油して脱出すればクリアです。",
          media: [{ clip: "img/lastdrop/play.mp4", poster: "img/lastdrop/play.webp", label: "懐中電灯を頼りに群れを撃つ" }],
          subs: [
            { heading: "こだわった箇所：ゾンビを撃った時の爽快感", body: "1 発ごとに結果が返ってくるようにしました。" },
            { heading: "こだわった箇所：処理の速さ", body: "計測してから直し、前後を数字で比べました。" },
          ],
        },
      ],
    },

    {
      id: "controls",
      heading: "操作方法",
      table: [
        ["移動", "W A S D"],
        ["走る", "Shift"],
        ["撃つ", "左クリック"],
        ["覗く", "右クリック"],
        ["リロード", "R"],
        ["ライト", "T"],
        ["拾う・使う", "E"],
        ["カバン", "Tab"],
        ["一時停止", "Esc"],
        ["パッド", "Xbox 系・DualSense"],
      ],
    },

    {
      id: "ingame",
      heading: "インゲーム",
      rows: [
        {
          heading: "プロシージャルアニメーション",
          body: "弾が当たった部位の骨を、弾の進む向きへ曲げています。アニメーションの上から足すので、どの動きの最中でも反応します。",
          media: [{ clip: "img/lastdrop/flinch.mp4", poster: "img/lastdrop/flinch.webp", label: "撃たれたゾンビの反応" }],
        },
        {
          heading: "部位破壊",
          body: "部位ごとに体力があり、0 になると千切れます。骨を切り口の 1 点へ縮めるので、穴が空かず、専用のモデルも要りません。",
          media: [{ clip: "img/lastdrop/sever.mp4", poster: "img/lastdrop/sever.webp", label: "千切れる腕（枠は当たり判定）" }],
        },
        {
          heading: "脚を失ったゾンビ",
          body: "倒れたまま這って追ってきます。",
          media: [{ clip: "img/lastdrop/crawl.mp4", poster: "img/lastdrop/crawl.webp", label: "脚を撃たれて這い始める" }],
        },
        {
          heading: "弾痕",
          body: "面そのものに色と凹みを書くデカールです。角からはみ出さず、光や影も壁と同じように掛かります。",
          media: [{ clip: "img/lastdrop/bullet-hole.mp4", poster: "img/lastdrop/bullet-hole.webp", label: "連射した後、壁の弾痕を拡大" }],
          subs: [
            { heading: "カメラシェイク", body: "揺らすのは見える絵だけで、弾の向きは揺らしません。手応えを出しても狙いはぶれません。" },
            { heading: "砂ぼこり", body: "16 コマのフリップブックです。奥から順に並べ替えて描きます。" },
          ],
        },
      ],
    },

    {
      id: "graphics",
      heading: "グラフィック",
      rows: [
        {
          heading: "霧に包まれた夜の街",
          body: "霧やトーンマップなどを駆使して作りました。影・霧・SSAO・SSR などは、エディタで 1 つずつオンオフできます。",
          media: [
            { src: "img/lastdrop/post-off.webp", caption: "before：影・霧・SSR を切った画面" },
            { src: "img/lastdrop/post-on.webp", caption: "after：すべて入れた画面" },
          ],
          subs: [
            { heading: "ディファードレンダリング", body: "夜の町はライトが多いため、光の計算を見えている画素に 1 回で済ませます。" },
            { heading: "軽くする工夫", body: "SSAO と SSR は半分の大きさで計算し、SSR はつやのある画素だけ光線を進めます。" },
          ],
        },
      ],
    },

    {
      id: "collision",
      heading: "当たり判定",
      rows: [
        {
          heading: "2D と 3D の使い分け",
          steps: [
            ["課題", "弾は当たった部位を見分ける必要がありますが、移動まで 3D で判定すると重く、動きも安定しにくくなります。"],
            ["工夫", "移動は 2D、弾は 3D に分けました。弾の箱は、モデルの頂点から自動で作ります。"],
            ["結果", "部位ごとのダメージと、軽くて安定した移動を両立できました。"],
          ],
          media: [{ src: "img/lastdrop/hitbox.webp", caption: "橙：弾（3D） / 緑：移動（2D）" }],
          subs: [
            { heading: "すり抜けない移動", body: "SAT と掃引で最初に当たる瞬間を求め、壁に沿って滑らせます。" },
            { heading: "BVH", body: "建物の三角形を絞り、1 本の判定を 44.8µs から 0.8µs にしました（単体テスト）。" },
          ],
        },
      ],
    },

    {
      id: "ai",
      heading: "AI",
      rows: [
        {
          heading: "ナビメッシュ",
          body: "ゾンビは Recast／Detour のナビメッシュで、障害物を回り込んで追ってきます。",
          media: [{ clip: "img/lastdrop/navmesh.mp4", poster: "img/lastdrop/navmesh.webp", label: "ゴミ箱を回り込む（線は道筋）" }],
        },
      ],
    },

    {
      id: "development",
      heading: "開発効率",
      rows: [
        {
          heading: "コンポーネント指向",
          body: "機能を安全に付け外しでき、構造や依存関係が分かりやすいため採用しました。",
          media: [{ src: "img/lastdrop-component.webp", caption: "プレイヤーを組み立てるコード" }],
        },
        {
          heading: "ゲームの中のエディタ",
          body: "町の配置を、ゲームを動かしたまま直せます。保存してビルドボタンを押すと、マップ全体に反映します。",
          media: [{ clip: "img/lastdrop/editor.mp4", poster: "img/lastdrop/editor.webp", label: "街灯を選んで動かす" }],
        },
        {
          heading: "入力の 3 層構造",
          steps: [
            ["課題", "キーボードやパッドの違いをゲーム側で見分けると、入力の処理があちこちに散らばります。"],
            ["工夫", "機器の違いを下の層で吸収し、ゲーム側は「撃つ」などの操作だけを読むようにしました。"],
            ["結果", "どの機器のボタンでも、同じ操作にまとまります。"],
          ],
          media: [{ src: "img/lastdrop/input-update.webp", caption: "全デバイスを更新し、操作ごとに結果を集めるコード" }],
          subs: [
            { heading: "フォーマット層", body: "キーやボタンが押されているか" },
            { heading: "デバイス層", body: "押した瞬間・押している・離した" },
            { heading: "ワーク層", body: "どのボタンを、どの操作にするか" },
          ],
        },
        {
          heading: "シェーダーの再コンパイル",
          body: "デバッグビルドでは、書き換えると起動したまま作り直します。失敗したときは、前のシェーダーのまま動きます。",
          media: [{ src: "img/lastdrop/shader-reload.webp", caption: "ファイルの変更を見て作り直すコード" }],
        },
        {
          heading: ".pak による素材のまとめ",
          body: "配布版は、モデル・画像・音・シェーダーを 1 つのファイルから読みます。単体で取り出しにくいように中身をかき混ぜ、開発中は元のファイルを直接読みます。",
          note: "書籍『ゲームプログラマになる前に覚えておきたい技術』の形式を元にしています。",
          media: [{ text: "LastDrop/\n├─ LastDrop.exe\n├─ LastDrop.pak   素材（約 325MB）\n├─ Resource/UI/cursor.cur\n└─ CREDITS.md", caption: "配布フォルダの中身" }],
        },
      ],
    },

    {
      id: "optimization",
      heading: "最適化",
      rows: [
        {
          heading: "測ってから直す",
          body: "処理ごとの時間をその場で表示し、CSV に記録して前後を比べます。",
          media: [{ src: "img/lastdrop/perf.webp", caption: "処理ごとの時間と CSV の記録" }],
          subs: [
            { heading: "描く回数", body: "建物のインスタンシングと、影 1 枚ごとのカリング。" },
            { heading: "ゾンビの移動判定", body: "4m のますに分け、比べる体を 1,178 から 6 に。" },
            { heading: "描く三角形", body: "簡易的な PVS で 25 万から 10 万に。" },
            { heading: "テクスチャの展開", body: "BC7／BC5 にして 530ms から 22ms に。" },
          ],
        },
      ],
      showMetrics: true,
      note: "Core i7-14700F・GeForce RTX 5070 で計測。減ったのは CPU 側で、GPU は画面全体の処理で決まるためほぼ変わりません。",
    },

    {
      id: "trouble",
      heading: "苦労と解決",
      stories: [
        {
          heading: "自キャラとゾンビが金色に光る",
          steps: [
            ["課題", "自キャラ・銃・ゾンビが、常に薄く金色に光って見えました。"],
            ["原因", "前と同じテクスチャは送り直さない最適化を入れていました。ところが、弾痕を描く前後で GPU 側のテクスチャが外れ、外れたまま次の物を描いていました。表面がつるつるの扱いになり、街灯の光を強く反射していました。"],
            ["解決", "弾痕を描いた後は「送った」という記録を消し、次に描く物のテクスチャを必ず送り直すようにしました。"],
            ["学び", "送る回数を減らすときは、GPU 側で設定が外れるタイミングと、プログラム側の記録をそろえる必要があります。"],
          ],
        },
      ],
    },

    {
      id: "technologies",
      heading: "実装技術一覧",
      groups: [
        { heading: "シェーダー", names: ["ディファードレンダリング", "PBR", "HDR", "法線マップ", "GPU スキニング", "CSM", "PCF", "SSAO", "SSR", "Hi-Z", "TAA", "FXAA", "霧", "ブルーム", "トーンマップ（ACES）", "カラーグレーディング（LUT）", "デカール", "ソフトパーティクル", "フリップブック"] },
        { heading: "システム", names: ["コンポーネント指向", "ステートマシン", "ナビメッシュ", "ルートモーション", "SAT・掃引判定", "BVH", "インスタンシング", "視錐台カリング", "簡易的な PVS", "LOD", "計測と CSV の書き出し", "ゲーム内エディタ", "シェーダー再コンパイル", "入力の 3 層構造", ".pak"] },
      ],
    },

    {
      id: "libraries",
      heading: "使用ライブラリ一覧",
      table: [
        ["描画", "DirectX11"],
        ["経路探索", "Recast／Detour"],
        ["音", "miniaudio"],
        ["エディタ", "Dear ImGui"],
      ],
    },
  ],
};
