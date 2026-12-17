/*
 * ホーム：data.js の WORKS・SKILLS と、data/stats.json（GitHub Actions が週1回作る）を読んで画面を組み立てる
 * 作品のカード・最適化の表・技術の行は読み込んですぐに作る。スキルの動き（module）が後から動くので、
 * その前にカードが揃っていれば、浮き上がる・写真が少し拡大する反応がそのまま付く
 * AtCoder のグラフは外部ライブラリを使わず、SVG を直接組み立てて描く
 * el() / svgEl() / renderProfile() は common.js、createMetrics() は parts.js にある
 */

const STATS_URL = "data/stats.json";
const FIRST_SCREEN_WORKS = 2;	// 作品の区切りの 1 画面目に置くカードの数。残りは 2 画面目
const HIGHLIGHT_WORK_ID = "lastdrop";	// 最適化の表を出す作品
const PERIOD_LABEL = "期間";	// WORKS の meta のうち、カードに出す期間の項目名
const FOOTER_LISTS = { "個人制作": "footer-solo", "チーム制作": "footer-team" };	// フッターの列は制作の形で分ける

// 表紙は 1280px の元画像と、スマホと小さなカード用の 640px 版（ファイル名の末尾が -640）を持つ
const COVER_WIDTH = 1280;
const COVER_HEIGHT = 720;
const COVER_SMALL_WIDTH = 640;
const WORK_CARD_SIZES = "(min-width: 640px) 50vw, 100vw";	// 作品のカードはタブレットから 2 列
const MENU_CARD_SIZES = "300px";	// ナビの作品カードはどの幅でも 4 列
const ICON_SIZE = 32;

/* ---------- 作品 ---------- */

// 詳細ページの無い作品は、一覧ページのその作品の位置へ飛ばす
function workUrl(work) {
  return work.detailUrl ?? `games.html#${work.id}`;
}

// loading は src より先に付ける。src が先だと、遅らせる前に読み込みが始まる
function createCoverImage(work, alt, sizes) {
  const small = work.cover.replace(/\.webp$/, `-${COVER_SMALL_WIDTH}.webp`);
  return el("img", {
    class: "frame__img", loading: "lazy", width: COVER_WIDTH, height: COVER_HEIGHT, alt, sizes,
    srcset: `${small} ${COVER_SMALL_WIDTH}w, ${work.cover} ${COVER_WIDTH}w`, src: work.cover,
    "data-source": "client", "data-subject": `${work.title} のゲーム画面`,	// 本人の作品の画面で、借りた写真ではない
  });
}

// 「約5か月（2026年7月〜11月）」の括弧の前だけを使う。カードの 1 行に収めるため
function shortPeriod(work) {
  const period = work.meta.find(([label]) => label === PERIOD_LABEL)?.[1] ?? "";
  return period.split("（")[0];
}

function createWorkCard(work) {
  return el("article", { class: "card card--row work-card span-6" }, [
    el("div", { class: "t-label", text: `${work.production}・${shortPeriod(work)}` }),	// p にすると、カードの説明文と同じ 2 行ぶんの高さを取ってしまう
    el("h3", {}, [el("a", { href: workUrl(work), text: work.title })]),
    el("p", {}, [document.createTextNode(work.genre), el("br"), document.createTextNode(work.tags.join(" / "))]),
    el("div", { class: "panel panel--flush" }, [
      createCoverImage(work, `${work.title} のタイトル画面`, WORK_CARD_SIZES),
    ]),
  ]);
}

function renderWorks(works) {
  document.getElementById("works-first").append(...works.slice(0, FIRST_SCREEN_WORKS).map(createWorkCard));
  document.getElementById("works-rest").append(...works.slice(FIRST_SCREEN_WORKS).map(createWorkCard));
}

// ナビの「作品一覧」に重ねて開く、作品の絵のカード
function createMenuCard(work) {
  return el("a", { class: "menu-card span-3", href: workUrl(work) }, [
    el("div", { class: "panel" }, [createCoverImage(work, "", MENU_CARD_SIZES)]),
    el("span", { class: "t-card", text: work.title }),
    el("span", { class: "t-small muted", text: work.genre }),
  ]);
}

function renderWorkLinks(works) {
  document.getElementById("nav-works").append(...works.map(createMenuCard));
  for (const work of works) {
    document.getElementById(FOOTER_LISTS[work.production]).append(el("li", {}, [el("a", { href: workUrl(work), text: work.title })]));
  }
}

/* ---------- 最適化の表と使える技術 ---------- */

function renderMeasure(works) {
  const work = works.find((candidate) => candidate.id === HIGHLIGHT_WORK_ID);
  const metrics = work.highlights.find((highlight) => highlight.metrics).metrics;
  document.getElementById("measure-table").append(createMetrics(metrics));
}

// アイコンは名前の行に入れ、説明の文を列の左の線から始める
function createSkillRow(skill) {
  return el("li", {}, [
    el("h3", { class: "rows__name" }, [
      el("span", { class: "ic-tile ic-tile--32" }, [
        el("img", { class: `ic${skill.iconInk ? " ic-ink" : ""}`, loading: "lazy", width: ICON_SIZE, height: ICON_SIZE, src: skill.icon, alt: "" }),
      ]),
      document.createTextNode(skill.name),
    ]),
    el("p", { text: skill.body }),
  ]);
}

function renderSkills(skills) {
  document.getElementById("skills-list").append(...skills.map(createSkillRow));
}

/* ---------- AtCoder のレート ---------- */

// AtCoder の色の段（下限のレート）
const RATING_COLORS = [
  { min: 0, color: "#808080" },
  { min: 400, color: "#804000" },
  { min: 800, color: "#008000" },
  { min: 1200, color: "#00c0c0" },
  { min: 1600, color: "#0000ff" },
  { min: 2000, color: "#c0c000" },
  { min: 2400, color: "#ff8000" },
  { min: 2800, color: "#ff0000" },
];
const RATING_STEP = 400;
const CHART_HEIGHT = 240;	// 幅と高さは置く枠に合わせ、文字を縮めずに描く。枠に高さが無いときはこの高さ
const CHART_PADDING = { top: 12, right: 16, bottom: 28, left: 44 };
const POINT_RADIUS = 4;

function ratingColor(rating) {
  return RATING_COLORS.findLast((band) => rating >= band.min).color;
}

function createRatingChart(contests, chartWidth, chartHeight) {
  const plotWidth = chartWidth - CHART_PADDING.left - CHART_PADDING.right;
  const plotHeight = chartHeight - CHART_PADDING.top - CHART_PADDING.bottom;
  const maxRating = Math.max(...contests.map((c) => c.rating));
  const yMax = (Math.floor(maxRating / RATING_STEP) + 1) * RATING_STEP;	// 最高レートの 1 つ上の段まで描く

  const times = contests.map((c) => new Date(c.date).getTime());
  const tMin = Math.min(...times);
  const tSpan = Math.max(...times) - tMin || 1;	// 1 回だけのときに 0 で割らないように

  const xOf = (time) => CHART_PADDING.left + ((time - tMin) / tSpan) * plotWidth;
  const yOf = (rating) => CHART_PADDING.top + plotHeight - (rating / yMax) * plotHeight;

  const svg = svgEl("svg", { viewBox: `0 0 ${chartWidth} ${chartHeight}`, class: "rating__svg", role: "img", "aria-label": "AtCoder のレートの推移" });

  // 背景の色の帯と、400 ごとの目盛り
  for (const band of RATING_COLORS.filter((b) => b.min < yMax)) {
    const top = yOf(Math.min(band.min + RATING_STEP, yMax));
    svg.append(svgEl("rect", { x: CHART_PADDING.left, y: top, width: plotWidth, height: yOf(band.min) - top, fill: band.color, class: "rating__band" }));
    svg.append(svgEl("text", { x: CHART_PADDING.left - 6, y: yOf(band.min) + 4, class: "chart-label", "text-anchor": "end", text: band.min }));
  }

  // 最初と最後の日付
  const first = contests[0];
  const last = contests[contests.length - 1];
  svg.append(svgEl("text", { x: CHART_PADDING.left, y: chartHeight - 8, class: "chart-label", text: first.date }));
  svg.append(svgEl("text", { x: CHART_PADDING.left + plotWidth, y: chartHeight - 8, class: "chart-label", "text-anchor": "end", text: last.date }));

  // 折れ線と、コンテストごとの点（点の色はその時のレートの色）
  const points = contests.map((c, i) => `${xOf(times[i])},${yOf(c.rating)}`).join(" ");
  svg.append(svgEl("polyline", { points, class: "rating__line" }));
  contests.forEach((c, i) => {
    svg.append(
      svgEl("circle", { cx: xOf(times[i]), cy: yOf(c.rating), r: POINT_RADIUS, fill: ratingColor(c.rating), class: "rating__point" }, [
        svgEl("title", { text: `${c.date} ${c.name}：${c.rating}` }),
      ])
    );
  });
  return svg;
}

function createRatingStats(contests) {
  const current = contests[contests.length - 1].rating;
  const highest = Math.max(...contests.map((c) => c.rating));
  // 色はレートの横の小さな印で示す（濃い緑などは暗い背景の上の文字だと読みにくいため）
  const item = (label, value, color) =>
    el("div", {}, [
      el("dt", { text: label }),
      el("dd", {}, [color ? el("span", { class: "rating-stats__swatch", style: `background: ${color}` }) : null, document.createTextNode(value)]),
    ]);
  return el("dl", { class: "rating-stats" }, [
    item("現在のレート", current, ratingColor(current)),
    item("最高レート", highest, ratingColor(highest)),
    item("Rated の参加回数", `${contests.length} 回`),
  ]);
}

function showEmpty(container, message) {
  container.replaceChildren(el("p", { class: "panel-empty", text: message }));
}

function renderAtCoder(atcoder) {
  const container = document.getElementById("atcoder-chart");
  if (!atcoder || atcoder.contests.length === 0) return showEmpty(container, "まだ Rated のコンテストに参加していません。");
  document.getElementById("atcoder-stats").replaceChildren(createRatingStats(atcoder.contests));
  container.replaceChildren(createRatingChart(atcoder.contests, container.clientWidth, Math.max(CHART_HEIGHT, container.clientHeight)));
}

/* ---------- ブログの新しい記事 ---------- */

function renderBlog(blog) {
  const list = document.getElementById("blog-posts");
  list.classList.add("posts");
  if (!blog || blog.posts.length === 0) return showEmpty(list, "記事がまだありません。");
  list.replaceChildren(
    ...blog.posts.map((post) =>
      el("li", {}, [
        el("a", { class: "rows__name", href: post.url, target: "_blank", rel: "noopener", text: post.title }),
        el("time", { class: "rows__value", datetime: post.date, text: post.date.replaceAll("-", ".") }),
      ])
    )
  );
}

/* ---------- 起動 ---------- */

async function loadStats() {
  // ファイルを直接ダブルクリックで開くと（file://）、ブラウザが fetch を止める
  // 確認するときは VS Code の Live Server などで開く
  const response = await fetch(STATS_URL, { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function render() {
  renderProfile(PROFILE);
  renderWorks(WORKS);
  renderWorkLinks(WORKS);
  renderMeasure(WORKS);
  renderSkills(SKILLS);
  try {
    const stats = await loadStats();
    renderBlog(stats.blog);
    await document.fonts.ready;	// 記事の行の高さは書体で変わるので、届いてからグラフを残りの高さで描く
    renderAtCoder(stats.atcoder);
  } catch (error) {
    console.error(error);
    for (const id of ["atcoder-chart", "blog-posts"]) {
      showEmpty(document.getElementById(id), "データを読み込めませんでした。");
    }
  }
}

render();
