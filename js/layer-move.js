/*
 * 階層の行き来の動き。ホーム → ゲーム一覧 → 作品の詳細 の順に 1 段ずつ深くなる。
 *   data-layer="down" のリンク … 本文を奥へ倒してから移る。移った先では本文が下から出てくる
 *   data-layer="up" のリンク   … 本文を手前へ起こしてから移る。移った先では本文が上から下りてくる
 * 今どの階層にいて、どちらへ動いたかを、角度と出てくる向きの違いで分からせるため。
 * 動き方は style.css の「階層の行き来」が持ち、ここは印を付けて動きの終わりを待つだけにする。
 * 移った先の印は絵が出る前に付けないと、一度出た本文が消えてから動き直すので、このファイルは <head> で読む
 */

const LAYER_ARRIVE_KEY = "layer-arrive";	// 移る前のページが、移った先へ向きを渡す sessionStorage の名前
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function markArrival() {	// 前のページが残した向きを読み、本文をその向きから出す
  const direction = sessionStorage.getItem(LAYER_ARRIVE_KEY);
  sessionStorage.removeItem(LAYER_ARRIVE_KEY);
  if (!direction || reducedMotion.matches) return;

  const root = document.documentElement;
  root.dataset.arriving = direction;
  const clear = (event) => {	// 出きったら印を外す。残すと、戻るボタンで離れる動きの印を外したときに、出てくる動きがもう一度始まる
    if (!event.target.matches("main")) return;	// 街灯の瞬きなど、ほかの動きの終わりは見送る
    delete root.dataset.arriving;
    document.removeEventListener("animationend", clear);
  };
  document.addEventListener("animationend", clear);
}

function isPlainClick(event) {	// 修飾キー付きや中ボタンは新しいタブで開く押し方なので、止めない
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

async function leaveLayer(event) {
  const link = event.target.closest("a[data-layer]");
  if (!link || event.defaultPrevented || !isPlainClick(event) || reducedMotion.matches) return;
  event.preventDefault();

  const main = document.querySelector("main");
  main.style.setProperty("--layer-origin-y", `${-main.getBoundingClientRect().top}px`);	// 画面の上の辺を軸に倒す。本文の上の辺を軸にすると、下まで読んだページでは見えている所が大きく振れる
  document.documentElement.dataset.leaving = link.dataset.layer;
  await Promise.allSettled(main.getAnimations().map((animation) => animation.finished));
  sessionStorage.setItem(LAYER_ARRIVE_KEY, link.dataset.layer);
  location.href = link.href;
}

function startLayerMove() {
  markArrival();
  document.addEventListener("click", leaveLayer);	// 一覧の「詳しい紹介を見る」は後から作られるので、ページ全体で受ける
  window.addEventListener("pageshow", (event) => {	// 戻るボタンでこのページがそのまま戻ってきたとき（bfcache）、倒れたままにしない
    if (event.persisted) delete document.documentElement.dataset.leaving;
  });
}

startLayerMove();
