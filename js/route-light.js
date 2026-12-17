/*
 * 道の線と灯り：今読んでいる区切りを決めて、data-route の印を付ける。
 *   passed  … 灯りが通り過ぎた区切り。そこから次の点までの線を埋める
 *   current … 今読んでいる区切り。明るくする
 * 区切りは data-route-root の中の data-stop。data-stop="start" は道の始まりで、灯りは点けない。
 * data-route-map の中の「#区切りの id」へのリンク（目次）にも、同じ印を写す。
 * 見た目は style.css の「道の線と街灯」が持ち、ここは印を付けるだけにする。
 * 今の場所は、マウスや指が乗った区切りを先に使い、無ければスクロールの位置で決める
 */

const READING_LINE = 0.4;	// 画面の上から 4 割の高さを「今読んでいる高さ」とする
const BOTTOM_TOLERANCE = 2;	// ページの一番下に着いたとみなす残りの px。小数の丸めで 0 にならないことがあるため

function findScrolledStop(stops, firstDestination) {	// スクロールの位置から、今読んでいる区切りの番号を決める
  const root = document.documentElement;
  if (window.scrollY + window.innerHeight >= root.scrollHeight - BOTTOM_TOLERANCE) return stops.length - 1;	// 最後の区切りは、読む高さまで上がりきらないことがあるため
  const readingY = window.innerHeight * READING_LINE;
  return Math.max(firstDestination, stops.findLastIndex((stop) => stop.getBoundingClientRect().top <= readingY));
}

function setRouteMark(element, mark) {
  if (!element) return;	// 目次に載っていない区切りもある
  if (mark) element.dataset.route = mark;
  else delete element.dataset.route;
}

function markRoute(stops, current, mapLinks) {
  stops.forEach((stop, index) => {
    const mark = index < current ? "passed" : index === current ? "current" : null;
    setRouteMark(stop, mark);
    setRouteMark(mapLinks.get(stop.id), mark);
  });
}

function waitLampOn() {	// 見出しの街灯が点ききるのを待つ。街灯の無いページと、動きを減らす設定で動きが無いときは、すぐに進む
  const lamp = document.querySelector("[data-lamp]");
  if (!lamp) return Promise.resolve();
  return Promise.allSettled(lamp.getAnimations().map((animation) => animation.finished));
}

async function startRouteLight() {
  const root = document.querySelector("[data-route-root]");
  if (!root) return;
  const stops = [...root.querySelectorAll("[data-stop]")];
  const firstDestination = stops.filter((stop) => stop.dataset.stop === "start").length;
  const mapLinks = new Map([...document.querySelectorAll("[data-route-map] a[href^='#']")].map((link) => [link.hash.slice(1), link]));
  let pointed = null;	// マウスや指が乗っている区切りの番号。null ならスクロールの位置で決める
  let frame = 0;	// 予約した描き直しの番号。0 なら予約していない

  const update = () => {
    frame = 0;
    markRoute(stops, pointed ?? findScrolledStop(stops, firstDestination), mapLinks);
  };
  const requestUpdate = () => {
    if (!frame) frame = requestAnimationFrame(update);	// スクロール中も測るのは 1 コマに 1 回だけ
  };
  const point = (index) => {
    pointed = index;
    requestUpdate();
  };

  await waitLampOn();

  stops.forEach((stop, index) => {
    if (index < firstDestination) return;
    stop.addEventListener("pointerenter", () => point(index));
    stop.addEventListener("focusin", () => point(index));
  });
  root.addEventListener("pointerleave", () => point(null));	// 区切りの間の隙間を通るたびに灯りが戻らないよう、道全体から出たときだけスクロールの位置に戻す
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) point(null);
  });
  window.addEventListener("scroll", requestUpdate, { passive: true });
  new ResizeObserver(requestUpdate).observe(root);	// 画像や記事が読み込まれて区切りの高さが変わったときも測り直す
  update();
}

startRouteLight();
