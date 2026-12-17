/*
 * 作品の紹介に使う部品。ゲーム一覧と作品ごとの詳細ページの両方で使う。
 * el() は common.js にある。
 */

const YOUTUBE_EMBED_BASE = "https://www.youtube-nocookie.com/embed/";
const LIGHTBOX_MAX_SCALE = 2;	// 小さい画像を元の大きさの何倍まで広げるか。広げすぎるとぼやける

// 個人制作とチーム制作は、札の文字で分かるので色では分けない
function productionBadge(production) {
  return el("span", { class: "badge", text: production });
}

/* ---------- 動画（YouTube のプレーヤーをそのまま置く。再生ボタンも YouTube の物） ---------- */

function createVideo(work) {
  if (!work.youtubeId) return null;

  return el("div", { class: "video" }, [
    el("iframe", {
      src: `${YOUTUBE_EMBED_BASE}${work.youtubeId}?rel=0`,
      title: `${work.title} プレイ動画`,
      loading: "lazy",	// 画面に近づくまで読み込まない
      referrerpolicy: "strict-origin-when-cross-origin",	// 参照元が届かないと YouTube が再生を断る
      allow: "encrypted-media; picture-in-picture; fullscreen",
      allowfullscreen: "",
    }),
  ]);
}

/* ---------- 開発環境と計測の表 ---------- */

function createMeta(meta) {
  const list = el("dl", { class: "meta" });
  for (const [label, value] of meta) {
    list.append(el("div", {}, [el("dt", { text: label }), el("dd", { text: value })]));
  }
  return list;
}

function createMetrics(rows) {
  const head = el("tr", {}, ["項目", "最適化前", "最適化後", "変化"].map((label) => el("th", { scope: "col", text: label })));
  const body = rows.map(([label, before, after, change]) =>
    el("tr", {}, [
      el("th", { scope: "row", text: label }),
      el("td", { text: before }),
      el("td", { class: "metrics__after", text: after }),
      el("td", { class: "metrics__change", text: change }),
    ])
  );
  return el("table", { class: "metrics" }, [el("thead", {}, [head]), el("tbody", {}, body)]);
}

/* ---------- スクリーンショットの拡大表示 ---------- */

let lightbox = null;	// 初めて拡大するときに作る。拡大の無いホームでも表の部品を使えるように、読み込んだだけでは作らない

function getLightbox() {
  if (lightbox) return lightbox;
  lightbox = el("dialog", { class: "lightbox", "aria-label": "画像の拡大表示" }, [
    el("button", { class: "lightbox__close", type: "button", "aria-label": "閉じる", text: "×" }),
    el("img", { class: "lightbox__image", alt: "" }),
  ]);
  document.body.append(lightbox);
  lightbox.addEventListener("click", () => lightbox.close());	// 閉じるボタン・画像・余白のどこを押しても閉じる
  return lightbox;
}

function openLightbox(thumbnail) {
  const box = getLightbox();
  const image = box.querySelector(".lightbox__image");
  image.src = thumbnail.src;
  image.alt = thumbnail.alt;
  image.style.maxWidth = `${thumbnail.naturalWidth * LIGHTBOX_MAX_SCALE}px`;
  box.showModal();
}

function createGalleryItem(image) {
  const thumbnail = el("img", { class: image.whole ? "gallery__whole" : "", src: image.src, alt: image.alt, loading: "lazy" });
  const button = el("button", { class: "gallery__item", type: "button", "aria-label": `${image.alt}（拡大する）` }, [thumbnail]);
  button.addEventListener("click", () => openLightbox(thumbnail));
  return button;
}

function createGallery(images) {
  if (images.length === 0) return null;
  return el("div", { class: "gallery" }, images.map(createGalleryItem));
}
