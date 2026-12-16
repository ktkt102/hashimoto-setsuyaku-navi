// AIまとめナビの組み立てスクリプト（外部ライブラリなし）。
//
// 使い方:
//   node site/build.mjs          articles/*.md から dist/ にサイト一式を書き出す
//   node site/build.mjs --check  記事ファイルを厳しく検査するだけ（dist/ は作らない）
//
// 記事ファイルの書き方は AGENTS.md / MUSE.md を参照。
// ふだんの組み立て（Vercel で動くもの）は、不備のある記事だけを公開せずに飛ばし、
// ほかの記事は公開を続ける（飛ばした記事と理由は「公開しない記事」として表示する）。
// 画像の指定先が見つからないときは、その画像だけを外して記事は公開する。
// --check では、不備が1つでもあれば終了コード 1 で止まる。
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_DIR = path.join(ROOT, "site");
const ARTICLES_DIR = path.join(ROOT, "articles");
const DIST = path.join(ROOT, "dist");
const CHECK_ONLY = process.argv.includes("--check");

const config = readJson(path.join(SITE_DIR, "config.json"));
const ads = readJson(path.join(SITE_DIR, "ads.json"));
const GENRES = new Map(config.genres.map((g) => [g.key, g]));
const ADS = new Map(ads.map((a) => [a.id, a]));
const ACTIVE_ADS = ads.filter((a) => a.active !== false);
const warnings = [];
const KNOWN_KEYS = new Set(["title", "date", "genre", "summary", "aina", "company", "tags", "event", "image", "thumb", "ad", "importance", "source"]);
const REQUIRED_KEYS = ["title", "date", "genre", "summary", "aina"];

// ---------------------------------------------------------------- 小道具

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, "utf8").replace(/^\uFEFF/, ""));
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const WEEK = ["日", "月", "火", "水", "木", "金", "土"];
// 日付はすべて日本時間で表示する（実行環境のタイムゾーンに左右されないよう自前で換算）
function jst(d) {
  const t = new Date(d.getTime() + 9 * 3600e3);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes(), w: WEEK[t.getUTCDay()] };
}
const fmtDate = (d) => { const j = jst(d); return `${j.y}年${j.m}月${j.d}日`; };
const fmtDay = (d) => { const j = jst(d); return `${j.m}月${j.d}日（${j.w}）`; };
const fmtDateTime = (d) => { const j = jst(d); return `${j.y}年${j.m}月${j.d}日 ${j.h}:${String(j.mi).padStart(2, "0")}`; };
const dayKey = (d) => { const j = jst(d); return `${j.y}-${j.m}-${j.d}`; };
const isoDate = (d) => { const j = jst(d); return `${j.y}-${String(j.m).padStart(2, "0")}-${String(j.d).padStart(2, "0")}`; };
const hashNum = (s) => parseInt(crypto.createHash("sha1").update(s).digest("hex").slice(0, 8), 16);
const absUrl = (p) => new URL(p, config.siteUrl).href;
const charLen = (s) => [...s].length;

// ---------------------------------------------------------------- Markdown（使う書き方だけ）
// 対応: 見出し(## / ###)、段落、箇条書き(- / 1.)、引用(>)、区切り線(---)、
//       太字(**)、コード(`)、リンク [文字](https://...)、段落内の改行。
// 生の HTML は書けない（すべて文字として表示される）。

function inline(text) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, t, u) => `<a href="${u}" rel="noopener" target="_blank">${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return s.replace(/\n/g, "<br>");
}

function renderMarkdown(md) {
  const out = [];
  let para = [];
  let list = null;
  let quote = [];
  const flushPara = () => { if (para.length) out.push(`<p>${inline(para.join("\n"))}</p>`); para = []; };
  const flushList = () => { if (list) out.push(`<${list.type}>${list.items.map((t) => `<li>${inline(t)}</li>`).join("")}</${list.type}>`); list = null; };
  const flushQuote = () => { if (quote.length) out.push(`<blockquote><p>${inline(quote.join("\n"))}</p></blockquote>`); quote = []; };
  const flushAll = () => { flushPara(); flushList(); flushQuote(); };
  for (const line of md.split("\n")) {
    const t = line.trim();
    let m;
    if (!t) { flushAll(); continue; }
    if ((m = t.match(/^(#{1,6})\s+(.*)$/))) {
      flushAll();
      const level = m[1].length <= 2 ? 2 : 3; // 記事の h1 はタイトルなので、本文の見出しは h2 から
      out.push(`<h${level}>${inline(m[2])}</h${level}>`);
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(t)) { flushAll(); out.push("<hr>"); continue; }
    if ((m = t.match(/^\[\[ad:([a-z0-9-]+)\]\]$/))) {
      flushAll();
      const ad = ADS.get(m[1]);
      if (ad) out.push(adBox(ad));
      continue;
    }
    if ((m = t.match(/^[-*・]\s+(.*)$/)) || (m = t.match(/^\d+[.)．]\s+(.*)$/))) {
      const type = /^\d/.test(t) ? "ol" : "ul";
      flushPara(); flushQuote();
      if (!list || list.type !== type) { flushList(); list = { type, items: [] }; }
      list.items.push(m[1]);
      continue;
    }
    if ((m = t.match(/^>\s?(.*)$/))) { flushPara(); flushList(); quote.push(m[1]); continue; }
    flushList(); flushQuote();
    para.push(t);
  }
  flushAll();
  return out.join("\n");
}

// ---------------------------------------------------------------- 記事ファイルの読み込みと検査

function parseFrontMatter(raw, where) {
  const m = raw.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n([\s\S]*))?$/);
  if (!m) throw new Error(`${where}: 先頭に --- で囲んだ情報欄がありません`);
  const fm = {};
  const sources = [];
  m[1].split("\n").forEach((line, i) => {
    if (!line.trim() || line.trimStart().startsWith("#")) return;
    const c = line.indexOf(":");
    if (c < 1) throw new Error(`${where}: 情報欄の${i + 2}行目が「項目: 値」の形になっていません`);
    const key = line.slice(0, c).trim();
    const val = line.slice(c + 1).trim();
    if (key === "source") {
      const k = val.lastIndexOf("|");
      const title = (k >= 0 ? val.slice(0, k) : "").trim();
      const url = (k >= 0 ? val.slice(k + 1) : val).trim();
      if (!/^https?:\/\/\S+$/.test(url)) throw new Error(`${where}: 出典の URL が正しくありません: ${val}`);
      sources.push({ title: title || url, url });
      return;
    }
    if (key in fm) throw new Error(`${where}: 「${key}」が2回書かれています`);
    fm[key] = val;
  });
  return { fm, sources, body: (m[2] || "").trim() };
}

function parseArticle(file) {
  const id = path.basename(file, ".md");
  const where = `articles/${id}.md`;
  if (!/^\d{8}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error(`${where}: ファイル名は「YYYYMMDD-英小文字・数字・ハイフン.md」にしてください`);
  const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const { fm, sources, body } = parseFrontMatter(raw, where);
  for (const k of Object.keys(fm)) if (!KNOWN_KEYS.has(k)) throw new Error(`${where}: 「${k}」は使えない項目です`);
  for (const k of REQUIRED_KEYS) if (!fm[k]) throw new Error(`${where}: 「${k}」がありません`);
  const date = new Date(fm.date);
  if (Number.isNaN(date.getTime()) || !/T\d{2}:\d{2}/.test(fm.date)) throw new Error(`${where}: date は「2026-12-05T09:00:00+09:00」の形にしてください: ${fm.date}`);
  const genre = GENRES.get(fm.genre);
  if (!genre) throw new Error(`${where}: genre「${fm.genre}」は使えません（使えるもの: ${[...GENRES.keys()].join(", ")}）`);
  if (!sources.length) throw new Error(`${where}: 出典（source）が1つもありません`);
  if (charLen(fm.title) > 90) throw new Error(`${where}: title が長すぎます（90文字まで）`);
  if (charLen(fm.summary) > 200) throw new Error(`${where}: summary が長すぎます（200文字まで）`);
  if (charLen(body) < 80) throw new Error(`${where}: 本文が短すぎます（80文字以上）`);
  let event = null;
  if (fm.event) {
    const em = fm.event.match(/^(\d{4})-(\d{2})-(\d{2})\s*(\S*)$/);
    if (!em) throw new Error(`${where}: event は「2026-12-04 発表」の形にしてください: ${fm.event}`);
    event = `${+em[1]}年${+em[2]}月${+em[3]}日${em[4]}`;
  }
  for (const k of ["image", "thumb"]) {
    if (!fm[k]) continue;
    let problem = "";
    if (!fm[k].startsWith("/img/")) problem = `${k} は /img/ から始まるパスにしてください: ${fm[k]}`;
    else if (!fs.existsSync(path.join(SITE_DIR, "static", fm[k]))) problem = `${k} の画像が見つかりません: site/static${fm[k]}`;
    if (!problem) continue;
    if (CHECK_ONLY) throw new Error(`${where}: ${problem}`);
    warnings.push(`${where}: ${problem}（画像なしで公開します）`);
    fm[k] = "";
  }
  if (fm.ad && !ADS.has(fm.ad)) throw new Error(`${where}: ad「${fm.ad}」は site/ads.json にありません`);
  for (const m of body.matchAll(/\[\[ad:([a-z0-9-]+)\]\]/g)) {
    if (!ADS.has(m[1])) throw new Error(`${where}: 本文の広告指定「${m[1]}」は site/ads.json にありません`);
  }
  const importance = fm.importance ? Number(fm.importance) : 3;
  if (!(importance >= 1 && importance <= 5)) throw new Error(`${where}: importance は 1〜5 の数字にしてください`);
  const bodyHtml = renderMarkdown(body);
  return {
    id,
    url: `/${id}.html`,
    title: fm.title,
    date,
    genre,
    summary: fm.summary,
    aina: fm.aina,
    company: fm.company || "",
    tags: (fm.tags || "").split(/[,、]/).map((s) => s.trim()).filter(Boolean),
    event,
    image: fm.image || "",
    thumb: fm.thumb || fm.image || "",
    ad: fm.ad || "",
    importance,
    sources,
    bodyHtml,
    hasInlineAd: bodyHtml.includes('class="adbox"'),
  };
}

function loadArticles() {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md").sort();
  const list = [];
  const errors = [];
  for (const f of files) {
    try { list.push(parseArticle(path.join(ARTICLES_DIR, f))); } catch (e) { errors.push(e.message); }
  }
  if (errors.length) {
    const text = errors.map((e) => `  - ${e}`).join("\n");
    if (CHECK_ONLY || !list.length) {
      console.error(`記事ファイルに問題があります（${errors.length}件）:\n${text}`);
      process.exit(1);
    }
    console.warn(`公開しない記事があります（${errors.length}件。直して push し直せば公開されます）:\n${text}`);
  }
  return list.sort((a, b) => b.date - a.date || (a.id < b.id ? 1 : -1));
}

function loadPage(name) {
  const where = `site/pages/${name}.md`;
  const raw = fs.readFileSync(path.join(SITE_DIR, "pages", `${name}.md`), "utf8").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const { fm, body } = parseFrontMatter(raw, where);
  if (!fm.title) throw new Error(`${where}: title がありません`);
  return { title: fm.title, description: fm.description || "", bodyHtml: renderMarkdown(body) };
}

// ---------------------------------------------------------------- 部品

let cssVersion = "";
let updatedLabel = "";

function pickAd(a) {
  if (a.ad) return ADS.get(a.ad);
  const match = ACTIVE_ADS.filter((x) => (x.genres || []).includes(a.genre.key));
  const pool = match.length ? match : ACTIVE_ADS;
  return pool.length ? pool[hashNum(a.id) % pool.length] : null;
}

const genreTag = (a) => `<a class="tag" style="background:${a.genre.color}" href="/genre/${a.genre.key}.html">${esc(a.genre.label)}</a>`;
const companyTag = (a) => (a.company ? `<span class="tag" style="background:#111">${esc(a.company)}</span>` : "");
const dateLabel = (a) => a.event || `${fmtDate(a.date)}掲載`;

function thumb(a, big) {
  const src = big ? a.image || a.thumb : a.thumb;
  if (src) return `<img src="${esc(src)}" alt="" loading="lazy">`;
  return `<span class="thumb-fallback" style="background:${a.genre.color}">${esc(a.genre.label)}</span>`;
}

function postItem(a) {
  return `<div class="post-item"><a href="${a.url}">${thumb(a, false)}</a><div><div class="meta">${genreTag(a)}${esc(dateLabel(a))}</div><h3><a href="${a.url}">${esc(a.title)}</a></h3><p>${esc(a.summary)}</p></div></div>`;
}

function adBox(ad) {
  if (!ad) return "";
  const banner = ad.banner
    ? `<a class="adbanner" href="${esc(ad.bannerUrl || ad.url)}" rel="nofollow sponsored noopener" target="_blank"><img src="${esc(ad.banner)}" alt="${esc(ad.name)}"${ad.bannerW ? ` width="${ad.bannerW}" height="${ad.bannerH}"` : ""} loading="lazy"></a>`
    : "";
  const imp = ad.imp ? `<img src="${esc(ad.imp)}" width="1" height="1" alt="" style="border:0">` : "";
  return `<aside class="adbox"><div class="adlabel">広告・PR</div>${banner}<p class="adname">${esc(ad.name)}</p><p class="addesc">${esc(ad.desc)}</p><a class="adbtn" href="${esc(ad.url)}" rel="nofollow sponsored noopener" target="_blank">${esc(ad.cta || "公式サイトで見る")}</a>${imp}</aside>`;
}

function ainaTalk(text, who) {
  return `<div class="macaron-talk"><img src="${config.mascot.image}" alt="${esc(config.mascot.name)}"><div><div class="who">${esc(who)}</div><p>${esc(text)}</p></div></div>`;
}

function genreList(list) {
  const counts = new Map();
  for (const a of list) counts.set(a.genre.key, (counts.get(a.genre.key) || 0) + 1);
  const items = config.genres
    .filter((g) => counts.get(g.key))
    .map((g) => `<a href="/genre/${g.key}.html" style="background:${g.color}">${esc(g.label)}<span>${counts.get(g.key)}</span></a>`);
  return `<div class="genre-list">${items.join("")}</div>`;
}

function groupedByDay(list) {
  let html = "";
  let last = "";
  for (const a of list) {
    const k = dayKey(a.date);
    if (k !== last) { html += `<div class="day-label">${fmtDay(a.date)}</div>`; last = k; }
    html += postItem(a);
  }
  return html;
}

// トップページのページ分け（1ページ目は / 、2ページ目以降は /page/<番号>.html）
const pageUrl = (n) => (n <= 1 ? "/" : `/page/${n}.html`);
const indexPageCount = (list) => Math.max(1, Math.ceil(list.length / (config.pageSize || 15)));

function pagerHtml(current, total) {
  if (total <= 1) return "";
  const parts = [];
  if (current > 1) parts.push(`<a class="pager-link" href="${pageUrl(current - 1)}">← 前へ</a>`);
  for (let n = 1; n <= total; n++) {
    parts.push(n === current ? `<span class="pager-num current">${n}</span>` : `<a class="pager-num" href="${pageUrl(n)}">${n}</a>`);
  }
  if (current < total) parts.push(`<a class="pager-link" href="${pageUrl(current + 1)}">次へ →</a>`);
  return `<nav class="pager">${parts.join("")}</nav>`;
}

function layout({ title, description, urlPath, ogImage, ogType = "website", body, jsonLd }) {
  const canonical = absUrl(urlPath);
  const adsense = config.adsense && config.adsense.client
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(config.adsense.client)}" crossorigin="anonymous"></script>\n`
    : "";
  const ga = config.analytics && config.analytics.ga4
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(config.analytics.ga4)}"></script>\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(config.analytics.ga4)}');</script>\n`
    : "";
  const ld = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>\n` : "";
  return `<!DOCTYPE html>
<html lang="ja"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="${esc(config.siteName)}">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${absUrl(ogImage || config.mascot.image)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${config.mascot.image}">
<link rel="alternate" type="application/rss+xml" title="${esc(config.siteName)}" href="/feed.xml">
<link rel="stylesheet" href="/style.css?v=${cssVersion}">
${adsense}${ga}${ld}</head><body>
<header class="site"><div class="header-in"><a href="/"><img class="face" src="${config.mascot.image}" alt="${esc(config.mascot.name)}"></a><div><a class="logo" href="/"><span class="ai">AI</span>まとめ<span class="navi">ナビ</span></a><div class="tagline">${esc(config.tagline)}</div></div><div class="updated">${esc(updatedLabel)} 更新</div></div></header><nav class="menu"><ul><li><a href="/">新着ニュース</a></li><li><a href="/#guide">おすすめガイド</a></li><li><a href="/#pickup">おすすめ記事</a></li><li><a href="/archive.html">記事一覧</a></li><li><a href="/#pr">おすすめAIサービス</a></li></ul></nav>
<main>
${body}
</main>
<footer><p><strong>${esc(config.siteName)}</strong>｜生成AIの話題ニュースを出典つきでまとめるサイト</p><p>記事は公式発表や報道をもとにAIが要約・作成し、出典リンクを付けています。記事にはアフィリエイトリンク（広告）が含まれる場合があります。</p><p><a href="/privacy.html">プライバシーポリシー・免責事項</a>｜<a href="/feed.xml">RSS</a></p></footer>
</body></html>
`;
}

// ---------------------------------------------------------------- ページ

function renderIndex(list, page = 1) {
  if (!list.length) {
    return layout({ title: `${config.siteName} | AIの話題ニュースを毎日まとめる`, description: config.description, urlPath: "/", body: `<div class="sec-title">🔥 新着ニュース</div><div class="about"><p>記事はまだありません。</p></div>` });
  }
  const totalPages = indexPageCount(list);
  const pageItems = list.slice((page - 1) * (config.pageSize || 15), page * (config.pageSize || 15));
  if (page > 1) {
    // 2ページ目以降は記事一覧とページ送りだけ（おすすめガイド等は1ページ目のみ）
    const body = `<div class="sec-title">🔥 新着ニュース（${page}ページ目）</div>${groupedByDay(pageItems)}${pagerHtml(page, totalPages)}`;
    return layout({ title: `${config.siteName} | AIの話題ニュースを毎日まとめる（${page}ページ目）`, description: config.description, urlPath: pageUrl(page), body });
  }
  const [lead, ...rest] = pageItems;
  // 収益につながるガイド記事への導線。config.guideSuffixes の順に、公開済みのものだけ並べる。
  // 1本も公開されていないときは、見出しごと何も出さない。
  const guides = (config.guideSuffixes || [])
    .map((s) => list.find((a) => a.id.endsWith(`-${s}`)))
    .filter(Boolean);
  let body = "";
  if (guides.length) {
    body += `<div class="sec-title" id="guide">📘 ${esc(config.guideTitle || "おすすめガイド")}</div><div class="guide-box">${guides.map(postItem).join("")}</div>`;
  }
  body += `<div class="sec-title">🔥 新着ニュース</div>`;
  body += `<div class="lead"><a href="${lead.url}">${thumb(lead, true)}</a><div><span class="badge-hot">最新</span><div class="meta">${genreTag(lead)}${esc(dateLabel(lead))}</div><h2><a href="${lead.url}">${esc(lead.title)}</a></h2><p>${esc(lead.summary)}</p></div></div>`;
  let last = dayKey(lead.date);
  for (const a of rest) {
    const k = dayKey(a.date);
    if (k !== last) { body += `<div class="day-label">${fmtDay(a.date)}</div>`; last = k; }
    body += postItem(a);
  }
  body += pagerHtml(1, totalPages);
  body += ainaTalk(lead.aina, `${config.mascot.name}のひとこと（最新記事より）`);

  const since = lead.date.getTime() - config.pickupDays * 86400e3;
  const picks = list
    .filter((a) => a.date.getTime() >= since)
    .sort((a, b) => b.importance - a.importance || b.date - a.date)
    .slice(0, config.pickupCount);
  body += `<div class="sec-title" id="pickup">⭐ ${esc(config.mascot.name)}のおすすめ記事</div><div class="rank"><ol>${picks.map((a) => `<li><a href="${a.url}">${esc(a.title)}</a></li>`).join("")}</ol></div>`;
  body += `<div class="sec-title" id="genres">📂 ジャンル別</div>${genreList(list)}`;
  if (ACTIVE_ADS.length) body += `<div class="sec-title" id="pr">💡 おすすめAIサービス</div><div class="adgrid">${ACTIVE_ADS.map(adBox).join("")}</div>`;
  body += `<div class="sec-title">このサイトについて</div><div class="about"><p>${esc(config.siteName)}は、生成AIを中心としたAI業界の話題ニュースをまとめるサイトです。記事は、公式発表や報道をもとにAIが要約・作成し、必ず出典へのリンクを付けています。元記事の文章をそのまま転載することはしません。内容の正確さには注意していますが、誤りが含まれる可能性があります。正確な情報は各記事の出典をご確認ください。</p></div>`;
  return layout({ title: `${config.siteName} | AIの話題ニュースを毎日まとめる`, description: config.description, urlPath: "/", body });
}

function renderArticle(a, list) {
  const related = list.filter((x) => x.id !== a.id && x.genre.key === a.genre.key).slice(0, config.relatedCount);
  const others = related.length ? related : list.filter((x) => x.id !== a.id).slice(0, config.relatedCount);
  const sources = a.sources.length === 1
    ? `<div class="srcbox">出典：<a href="${esc(a.sources[0].url)}" rel="noopener" target="_blank">${esc(a.sources[0].title)}</a></div>`
    : `<div class="srcbox">出典<ul>${a.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a></li>`).join("")}</ul></div>`;
  let body = `<article class="full">
<div class="meta">${genreTag(a)}${companyTag(a)} ${esc(dateLabel(a))}<span class="pubdate">（掲載：${esc(fmtDateTime(a.date))}）</span></div>
<h1>${esc(a.title)}</h1>
${a.image ? `<img class="eye" src="${esc(a.image)}" alt="">` : ""}
${a.bodyHtml}
${sources}
${a.hasInlineAd ? "" : adBox(pickAd(a))}
${ainaTalk(a.aina, `${config.mascot.name}のコメント`)}
<p class="ai-note">この記事は、公開されている情報をもとにAIが作成しました。正確な情報は出典をご確認ください。</p>
<a class="backlink" href="/">← 記事一覧に戻る</a>
</article>`;
  if (others.length) body += `<div class="sec-title">${related.length ? `📰 ${esc(a.genre.label)}の記事` : "📰 新着記事"}</div>${others.map(postItem).join("")}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: a.title,
    description: a.summary,
    datePublished: a.date.toISOString(),
    dateModified: a.date.toISOString(),
    image: [absUrl(a.image || config.mascot.image)],
    mainEntityOfPage: absUrl(a.url),
    author: { "@type": "Organization", name: config.siteName, url: config.siteUrl },
    publisher: { "@type": "Organization", name: config.siteName, logo: { "@type": "ImageObject", url: absUrl(config.mascot.image) } },
  };
  return layout({ title: `${a.title} | ${config.siteName}`, description: a.summary, urlPath: a.url, ogImage: a.image, ogType: "article", body, jsonLd });
}

function renderList({ title, heading, description, urlPath, items, withGenres, allList }) {
  let body = `<div class="sec-title">${esc(heading)}</div>`;
  if (withGenres) body += genreList(allList);
  body += items.length ? groupedByDay(items) : `<div class="about"><p>記事はまだありません。</p></div>`;
  return layout({ title, description, urlPath, body });
}

function renderPage(name) {
  const p = loadPage(name);
  return layout({ title: `${p.title} | ${config.siteName}`, description: p.description, urlPath: `/${name}.html`, body: `<div class="page"><h1>${esc(p.title)}</h1>\n${p.bodyHtml}</div>` });
}

function renderFeed(list) {
  const items = list.slice(0, config.feedCount).map((a) => `<item><title>${esc(a.title)}</title><link>${absUrl(a.url)}</link><guid isPermaLink="true">${absUrl(a.url)}</guid><pubDate>${a.date.toUTCString()}</pubDate><category>${esc(a.genre.label)}</category><description>${esc(a.summary)}</description></item>`);
  const last = list.length ? list[0].date.toUTCString() : new Date().toUTCString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${esc(config.siteName)}</title><link>${absUrl("/")}</link><description>${esc(config.description)}</description><language>ja</language><lastBuildDate>${last}</lastBuildDate>
${items.join("\n")}
</channel></rss>
`;
}

function renderSitemap(list, extra) {
  const urls = [...extra, ...list.map((a) => ({ loc: a.url, lastmod: isoDate(a.date) }))];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${absUrl(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`;
}

// ---------------------------------------------------------------- 書き出し

// fs.rmSync / fs.cpSync の recursive は、Windows の Node 24 で日本語を含むパス
// （例: G:\マイドライブ\…）を扱うと何も表示せずに落ちるため、自前で処理する。
function removeDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.lstatSync(p).isDirectory()) removeDir(p);
    else fs.unlinkSync(p);
  }
  fs.rmdirSync(dir);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const s = path.join(src, name);
    const d = path.join(dest, name);
    if (fs.lstatSync(s).isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function main() {
  const list = loadArticles();
  const css = fs.readFileSync(path.join(SITE_DIR, "style.css"), "utf8");
  cssVersion = crypto.createHash("sha1").update(css).digest("hex").slice(0, 8);
  updatedLabel = list.length ? fmtDate(list[0].date) : fmtDate(new Date());

  const files = new Map();
  const totalPages = indexPageCount(list);
  for (let p = 1; p <= totalPages; p++) {
    files.set(p === 1 ? "index.html" : `page/${p}.html`, renderIndex(list, p));
  }
  for (const a of list) files.set(`${a.id}.html`, renderArticle(a, list));
  files.set("archive.html", renderList({ title: `記事一覧 | ${config.siteName}`, heading: "🗂 記事一覧", description: `${config.siteName}のすべての記事`, urlPath: "/archive.html", items: list, withGenres: true, allList: list }));
  const genresWithArticles = config.genres.filter((g) => list.some((a) => a.genre.key === g.key));
  for (const g of genresWithArticles) {
    const items = list.filter((a) => a.genre.key === g.key);
    files.set(`genre/${g.key}.html`, renderList({ title: `${g.label}の記事 | ${config.siteName}`, heading: `📂 ${g.label}の記事`, description: `${config.siteName}の「${g.label}」の記事一覧`, urlPath: `/genre/${g.key}.html`, items, withGenres: false, allList: list }));
  }
  files.set("privacy.html", renderPage("privacy"));
  files.set("404.html", layout({ title: `ページが見つかりません | ${config.siteName}`, description: "", urlPath: "/404.html", body: `<div class="page"><h1>ページが見つかりません</h1><p>お探しのページは移動したか、削除された可能性があります。</p><p><a href="/">トップページへ戻る</a></p></div>` }));
  files.set("feed.xml", renderFeed(list));
  const lastmod = list.length ? isoDate(list[0].date) : undefined;
  files.set("sitemap.xml", renderSitemap(list, [
    { loc: "/", lastmod },
    ...Array.from({ length: totalPages - 1 }, (_, i) => ({ loc: `/page/${i + 2}.html`, lastmod })),
    { loc: "/archive.html", lastmod },
    ...genresWithArticles.map((g) => ({ loc: `/genre/${g.key}.html`, lastmod })),
    { loc: "/privacy.html" },
  ]));
  files.set("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${absUrl("/sitemap.xml")}\n`);
  if (config.adsense && config.adsense.client) {
    const pub = config.adsense.client.replace(/^ca-/, "");
    files.set("ads.txt", `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`);
  }
  files.set("style.css", css);

  if (warnings.length) console.warn(`注意（${warnings.length}件）:\n` + warnings.map((w) => `  - ${w}`).join("\n"));
  if (CHECK_ONLY) {
    console.log(`検査OK: 記事 ${list.length} 本（ページ ${files.size} 枚分を組み立てられることを確認）`);
    return;
  }
  removeDir(DIST);
  fs.mkdirSync(DIST, { recursive: true });
  copyDir(path.join(SITE_DIR, "static"), DIST);
  for (const [rel, content] of files) {
    const p = path.join(DIST, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, content);
  }
  console.log(`完了: 記事 ${list.length} 本、ファイル ${files.size} 個を dist/ に書き出しました`);
}

main();
