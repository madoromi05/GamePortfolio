/*
 * 作品の詳細ページ：DETAIL（作品ごとの js）を読み取って画面を組み立てる。
 * 題名・動画・開発環境・計測の表は data.js の WORKS を使い、2か所に同じ内容を書かない。
 * el() と renderProfile() は common.js、作品の紹介の部品は parts.js にある。
 */

const CLIP_VISIBLE_RATIO = 0.4;	// 動画がこの割合だけ見えたら再生を始める

/* ---------- 画像と短い動画 ---------- */

// 見えている間だけ再生する。動きを減らす設定の人には自動で再生しない
const prefersStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clipWatcher = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) target.play().catch(() => {});	// 自動再生を断られたら、最初の絵と再生ボタンのまま残す
    else target.pause();
  }
}, { threshold: CLIP_VISIBLE_RATIO });

function createClip(media) {
  const clip = el("video", { src: media.clip, poster: media.poster, "aria-label": media.label, preload: "none", loop: "", playsinline: "", controls: "" });
  clip.muted = true;
  if (!prefersStill) clipWatcher.observe(clip);
  return clip;
}

function createFigureContent(media) {
  if (media.clip) return createClip(media);
  if (media.text) return el("pre", { class: "figure__text", text: media.text });
  return createGalleryItem({ src: media.src, alt: media.caption, whole: true });
}

function createFigure(media) {
  return el("figure", { class: "figure" }, [createFigureContent(media), media.caption ? el("figcaption", { text: media.caption }) : null]);
}

/* ---------- 説明 ---------- */

function createSub(sub) {
  return el("div", { class: "detail__sub" }, [el("h4", { text: sub.heading }), el("p", { text: sub.body })]);
}

// 読み上げとスマホでは見出しが先になるよう、HTML は説明 → 絵の順に書き、PC では CSS で絵を左に置く
function createRow(row) {
  return el("article", { class: "detail__row" }, [
    el("div", { class: "detail__text" }, [
      el("h3", { text: row.heading }),
      row.body ? el("p", { text: row.body }) : null,
      row.steps ? createMeta(row.steps) : null,
      row.note ? el("p", { class: "work__note", text: `※ ${row.note}` }) : null,
      ...(row.subs ?? []).map(createSub),
    ]),
    el("div", { class: "detail__media" }, row.media.map(createFigure)),
  ]);
}

function createStory(story) {
  return el("article", { class: "detail__story" }, [el("h3", { text: story.heading }), createMeta(story.steps)]);
}

function createGroups(groups) {
  return el("div", { class: "detail__groups" }, groups.map((group) =>
    el("div", {}, [el("h3", { text: group.heading }), el("ul", {}, group.names.map((name) => el("li", { text: name })))])
  ));
}

function createSection(work, section) {
  return el("section", { class: "detail__section", id: section.id, "aria-labelledby": `${section.id}-heading`, "data-stop": "" }, [
    el("h2", { class: "section__heading", id: `${section.id}-heading`, text: section.heading }),
    ...(section.rows ?? []).map(createRow),
    ...(section.stories ?? []).map(createStory),
    section.showMetrics ? createMetrics(work.highlights.find((highlight) => highlight.metrics).metrics) : null,
    section.table ? createMeta(section.table) : null,
    section.groups ? createGroups(section.groups) : null,
    section.note ? el("p", { class: "work__note", text: `※ ${section.note}` }) : null,
  ]);
}

/* ---------- 目次と見出し ---------- */

function createContents(sections) {
  return el("nav", { class: "detail__contents", "aria-label": "目次", "data-route-map": "" }, [
    el("p", { text: "目次" }),
    el("ul", {}, sections.map((section) => el("li", {}, [el("a", { href: `#${section.id}`, text: section.heading })]))),
  ]);
}

function createHeader(work) {
  return el("header", { class: "detail__header" }, [
    el("a", { class: "panel__link", href: `games.html#${work.id}`, "data-layer": "up", text: "← 制作したゲーム一覧" }),
    el("div", { class: "detail__row" }, [
      el("div", { class: "detail__text" }, [
        el("h1", { class: "work__title", text: work.title }),
        el("p", { class: "work__genre" }, [productionBadge(work.production), document.createTextNode(work.genre)]),
        createMeta(work.meta),
      ]),
      el("div", { class: "detail__media" }, [createVideo(work)]),
    ]),
  ]);
}

function createFooterLinks(work) {
  return el("div", { class: "links" }, [
    el("a", { class: "button button--primary", href: work.githubUrl, target: "_blank", rel: "noopener", text: "GitHub でコードを見る" }),
    el("a", { class: "button button--outline", href: `games.html#${work.id}`, "data-layer": "up", text: "一覧へ戻る" }),
  ]);
}

/* ---------- 起動 ---------- */

function render() {
  renderProfile(PROFILE);
  const work = WORKS.find((candidate) => candidate.id === DETAIL.workId);
  document.getElementById("detail").append(
    createHeader(work),
    createContents(DETAIL.sections),
    el("div", { class: "detail__body", "data-route-root": "" }, [...DETAIL.sections.map((section) => createSection(work, section)), createFooterLinks(work)])
  );
  // 目次の先はこのファイルが作るので、#付きで開かれた場合はここで移動し直す
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

render();
