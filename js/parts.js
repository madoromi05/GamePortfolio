/*
 * 作品の紹介に使う部品。ホーム・ゲーム一覧・作品ごとの詳細ページで使う。
 * el() は common.js にある。
 */

const YOUTUBE_EMBED_BASE = "https://www.youtube-nocookie.com/embed/";
const LIGHTBOX_MAX_SCALE = 2;	// 小さい画像を元の大きさの何倍まで広げるか。広げすぎるとぼやける

function productionBadge(production) {	// 個人制作とチーム制作は札の文字で見分ける。色を分けると、琥珀色のほかに意味の決まっていない色が増えるため
  return el("span", { class: "badge", text: production });
}

/* ---------- 作品のカード（表紙・題名・使った技術） ---------- */

function createIndexCard(work, href) {
  return el("a", { class: "index-card", href }, [
    el("img", { src: work.cover, alt: "", loading: "lazy" }),
    el("div", { class: "index-card__body" }, [
      productionBadge(work.production),
      el("strong", { text: work.title }),
      el("span", { text: work.tags.join(" / ") }),
    ]),
  ]);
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

/* ---------- 開発環境・課題と結果・計測の表 ---------- */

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

const lightboxImage = el("img", { class: "lightbox__image", alt: "" });
const lightbox = el("dialog", { class: "lightbox", "aria-label": "画像の拡大表示" }, [
  el("button", { class: "lightbox__close", type: "button", "aria-label": "閉じる", text: "×" }),
  lightboxImage,
]);
document.body.append(lightbox);
lightbox.addEventListener("click", () => lightbox.close());	// 閉じるボタン・画像・余白のどこを押しても閉じる

function openLightbox(thumbnail) {
  lightboxImage.src = thumbnail.src;
  lightboxImage.alt = thumbnail.alt;
  lightboxImage.style.maxWidth = `${thumbnail.naturalWidth * LIGHTBOX_MAX_SCALE}px`;
  lightbox.showModal();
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
