/*
 * ゲーム一覧ページ：data.js の WORKS を読み取って画面を組み立てる。
 * 表示の形を変えたいときはこのファイル、文章や作品を変えたいときは data.js を直す。
 * el() と renderProfile() は common.js、作品の紹介の部品は parts.js にある。
 */

/* ---------- 代表作とその他の作品 ---------- */

const FEATURED_LABEL = "代表作";
const OTHER_LABEL = "その他の作品";

function groupLabel(work) {
  return work.featured ? FEATURED_LABEL : OTHER_LABEL;
}

/* ---------- 表紙 ---------- */

function createCover(work) {
  return el("div", { class: "cover" }, [
    el("img", { src: work.cover, alt: `${work.title} のスクリーンショット`, loading: "lazy" }),
  ]);
}

/* ---------- 作品の各パーツ ---------- */

function createLinks(work) {
  const links = el("div", { class: "links" });
  if (work.detailUrl) links.append(el("a", { class: "button button--primary", href: work.detailUrl, "data-layer": "down", text: "詳しい紹介を見る" }));
  if (work.githubUrl) {
    links.append(el("a", { class: `button ${work.detailUrl ? "button--outline" : "button--primary"}`, href: work.githubUrl, target: "_blank", rel: "noopener", text: "GitHub でコードを見る" }));
  } else {
    links.append(el("span", { class: "button button--disabled", text: "コード公開準備中" }));
  }
  return links;
}

function createHighlight(highlight) {
  return el("article", { class: "highlight" }, [
    el("h4", { text: highlight.heading }),
    highlight.body ? el("p", { text: highlight.body }) : null,
    highlight.steps ? createMeta(highlight.steps) : null,
    highlight.list ? el("ul", { class: "highlight__list" }, highlight.list.map((item) => el("li", { text: item }))) : null,
    highlight.metrics ? createMetrics(highlight.metrics) : null,
  ]);
}

/* ---------- 作品1つぶんのセクション ---------- */

function createWorkSection(work, index) {
  const number = String(index + 1).padStart(2, "0");
  const info = el("div", { class: "work__info" }, [
    el("p", { class: "work__number", text: `WORK ${number} / ${groupLabel(work)}` }),
    el("h3", { class: "work__title", text: work.title }),
    el("p", { class: "work__genre" }, [productionBadge(work.production), document.createTextNode(work.genre)]),
    el("p", { class: "work__summary", text: work.summary }),
    createLinks(work),
    createMeta(work.meta),
  ]);

  return el("section", { class: "work", id: work.id, "data-stop": "" }, [
    el("div", { class: "work__main" }, [
      el("div", { class: "work__media" }, [createVideo(work), createCover(work)]),
      info,
    ]),
    el("div", { class: "highlights" }, work.highlights.map(createHighlight)),
    work.note ? el("p", { class: "work__note", text: `※ ${work.note}` }) : null,
    createGallery(work.gallery),
  ]);
}

/* ---------- 作品一覧（ファーストビューの目次） ---------- */

function createIndexGroup(label) {
  const works = WORKS.filter((work) => groupLabel(work) === label);
  return el("div", {}, [
    el("h2", { class: "work-groups__title", text: label }),
    el("div", { class: "work-index" }, works.map((work) => createIndexCard(work, `#${work.id}`))),
  ]);
}

/* ---------- 起動 ---------- */

function render() {
  renderProfile(PROFILE);
  document.getElementById("work-index").append(...[FEATURED_LABEL, OTHER_LABEL].map(createIndexGroup));
  document.getElementById("work-list").append(...WORKS.map(createWorkSection));
}

render();
