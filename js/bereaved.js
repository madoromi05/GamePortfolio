/*
 * 遺族写真の詳細ページに表示する内容。項目の書き方は lastdrop.js と同じ。
 * 題名・動画・開発環境は data.js の WORKS から読む。ここには書かない。
 */
const DETAIL = {
  workId: "bereaved-photo",

  sections: [
    {
      id: "basic",
      heading: "基本情報",
      rows: [
        {
          heading: "ゲームの流れ",
          body: "カメラを構え、2 種類の幽霊を 100% まで解析し終えたらクリアです。",
          media: [{ clip: "img/bereaved/play.mp4", poster: "img/bereaved/play.webp", label: "カメラを構えて幽霊を解析する場面" }],
          subs: [
            { heading: "こだわった箇所", body: "シェーダーによるホラーゲームの雰囲気作り" },
          ],
        },
      ],
    },

    {
      id: "controls",
      heading: "操作方法",
      table: [
        ["移動", "W A S D"],
        ["視点", "マウス"],
        ["ダッシュ", "Shift"],
        ["解析", "左クリック長押し"],
        ["懐中電灯", "F"],
        ["式神を投げる", "R"],
        ["調べる・拾う", "E"],
        ["メニュー", "Esc"],
      ],
    },

    {
      id: "map",
      heading: "自動マップ生成",
      rows: [
        {
          heading: "毎回異なるレイアウト",
          body: "まず 2D のグリッドを区画に分けて部屋と通路の位置を決め、そのとおりに 3D の部屋と通路を置きます。",
          media: [
            { src: "img/bereaved-map2d.webp", caption: "2D のグリッドの例" },
            { src: "img/bereaved-map3d.webp", caption: "3D のマップの例（上とは別の回の生成結果）" },
          ],
          subs: [
            { heading: "Prim 法", body: "最小全域木で、すべての区画をつなぎます。" },
            { heading: "A*", body: "通路を足して迷路にします。長い直線は曲げ、既にある通路には合流させます。" },
            { heading: "行き止まりの解消", body: "孤立したドアと行き止まりを探し、近くの通路へつなぎます。" },
            { heading: "描画の軽量化", body: "置いた通路のメッシュを、マテリアルごとに結合します。" },
          ],
        },
      ],
    },

    {
      id: "shader",
      heading: "シェーダー",
      rows: [
        {
          heading: "ビデオテープ風",
          body: "色のずれ・走査線・横揺れ・流れる帯を、画面全体に 1 回の描画で掛けています。強さは場面ごとに変えられます。",
          media: [{ clip: "img/bereaved/vhs.mp4", poster: "img/bereaved/vhs.webp", label: "ビデオテープ風と魚眼レンズを掛けた画面" }],
          subs: [
            { heading: "魚眼レンズ", body: "カメラを構えると、画面の端ほど強くゆがみます。" },
            { heading: "砂嵐", body: "幽霊に捕まると、映像が砂嵐に変わります。" },
          ],
        },
        {
          heading: "ガウスぼかし",
          body: "タイトルの写真を、ぼけた状態から少しずつ見せます。",
          media: [{ clip: "img/bereaved/title.mp4", poster: "img/bereaved/title.webp", label: "ぼけた写真が見えてくるタイトル" }],
        },
        {
          heading: "フレネル",
          body: "幽霊の輪郭を浮かび上がらせます。ライトの影響を受けないので、暗い場所でも闇に溶けません。",
          media: [{ clip: "img/bereaved/hand.mp4", poster: "img/bereaved/hand.webp", label: "暗い通路で輪郭が見える幽霊" }],
        },
      ],
    },

    {
      id: "enemy",
      heading: "敵",
      rows: [
        {
          heading: "追跡と先回り",
          body: "NavMesh で追ってきます。手の幽霊は、プレイヤーの進む先を予測して先回りします。",
          media: [{ clip: "img/bereaved/stun.mp4", poster: "img/bereaved/stun.webp", label: "追ってくる幽霊に式神を投げる場面" }],
          subs: [
            { heading: "不自然な引き返しの防止", body: "輪になった通路では、40m 以上の近道になるときだけ引き返します。" },
            { heading: "式神", body: "投げて当てると、幽霊を足止めできます。" },
          ],
        },
      ],
    },

    {
      id: "atmosphere",
      heading: "光と音",
      rows: [
        {
          heading: "懐中電灯",
          body: "点けたままにすると、点滅してから消えます。光の筋に沿って粒子を出し、広い場所でも明かりが見えるようにしました。",
          media: [{ clip: "img/bereaved/light.mp4", poster: "img/bereaved/light.webp", label: "懐中電灯で通路を照らす場面" }],
          subs: [
            { heading: "壁で音がこもる", body: "幽霊との間に壁があると、壁の厚さに合わせて音量を下げ、高い音を削ります。" },
          ],
        },
      ],
    },

    {
      id: "development",
      heading: "開発効率",
      rows: [
        {
          heading: "エディタ拡張",
          steps: [
            ["課題", "部屋の家具を動かすたびに、敵が通れないマスも設定し直す必要があります。"],
            ["工夫", "机などのコライダーを読み取り、敵が通れないマスを自動で設定するエディタ拡張を作りました。"],
            ["結果", "部屋の障害物を、ボタン 1 つで設定できます。"],
          ],
          media: [{ clip: "img/bereaved/editor.mp4", poster: "img/bereaved/editor.webp", label: "机を動かし、敵が通れないマスを設定し直す場面" }],
          subs: [
            { heading: "デバッグ画面", body: "進行・プレイヤー・敵・シーンの状態を、遊びながら確かめられます。" },
          ],
        },
      ],
    },

    {
      id: "trouble",
      heading: "苦労と解決",
      stories: [
        {
          heading: "追ってくる敵が途中で止まる",
          steps: [
            ["課題", "敵がプレイヤーを追う途中で止まり、離れても追ってこなくなることがありました。"],
            ["調べ方", "目的地・経路の長さ・床までの距離を 0.6 秒ごとにログに出し、止まる瞬間の値を比べました。"],
            ["原因", "プレイヤーの位置は床から約 2m 上にあり、床までの距離が 2m をわずかに超えると、経路の計算が毎回失敗していました。"],
            ["解決", "経路を計算する前に、目的地を真下の床へ下ろすようにしました。探す範囲は、壁の向こうの床を選びにくい 3m にしています。"],
          ],
        },
      ],
    },

    {
      id: "technologies",
      heading: "実装技術一覧",
      groups: [
        { heading: "シェーダー", names: ["フレネル", "魚眼レンズ", "ガウスぼかし", "ビデオテープ風", "砂嵐"] },
        { heading: "システム", names: ["自動マップ生成", "Prim 法", "A*", "メッシュ結合", "NavMesh の実行時ベイク", "先回りの追跡", "音の遮蔽", "エディタ拡張", "デバッグ画面"] },
      ],
    },

    {
      id: "libraries",
      heading: "使用ライブラリ一覧",
      table: [
        ["エンジン", "Unity 6（URP）"],
        ["経路探索", "AI Navigation"],
        ["入力", "Input System"],
        ["光の筋", "URP Volumetric Light"],
      ],
    },
  ],
};
