// 記事を1本書いて公開する。記事の中身は agy（Google Antigravity の CLI）に書かせる。
//
// 使い方:
//   node writer/write.mjs              書かせて、検査して、articles/ に保存し、コミットして push する
//   node writer/write.mjs --dry-run    保存までで止める（コミットも push もしない）
//   node writer/write.mjs --model gemini-4-neon-medium   モデルを変えて書かせる
//
// 流れ:
//   1. agy の残り枠を確かめる（少なければ見送る）
//   2. agy に writer/prompt.md の指示と最近の記事の一覧を渡し、記事を JSON で受け取る
//   3. 中身を検査する（長さ・ジャンル・日付・重複・出典の URL が実在するか・出典の文章を写していないか）
//   4. articles/YYYYMMDD-slug.md として保存し、site/build.mjs --check を通す
//   5. git commit して push する（Vercel が公開する）
// 実行の記録は writer/logs/ に残る（git には入れない）。
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WRITER = path.join(ROOT, "writer");
const ARTICLES = path.join(ROOT, "articles");
const WORK = path.join(WRITER, "work");
const LOG_DIR = path.join(WRITER, "logs");

const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8").replace(/^﻿/, ""));
const siteConfig = readJson(path.join(ROOT, "site", "config.json"));
const conf = readJson(path.join(WRITER, "config.json"));
const args = process.argv.slice(2);
const flagValue = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : ""; };
const DRY_RUN = args.includes("--dry-run");
const MODEL = flagValue("--model") || conf.model;
const GENRE_KEYS = siteConfig.genres.map((g) => g.key);
const len = (s) => [...String(s ?? "")].length;
const oneLine = (s) => String(s ?? "").replace(/\s*\n\s*/g, " ").trim();
const p2 = (n) => String(n).padStart(2, "0");

let logFile = null;
function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}`;
  console.log(line);
  if (logFile) fs.appendFileSync(logFile, line + "\n");
}

function jstNow() {
  const t = new Date(Date.now() + 9 * 3600e3);
  const y = t.getUTCFullYear(), m = t.getUTCMonth() + 1, d = t.getUTCDate(), h = t.getUTCHours(), mi = t.getUTCMinutes();
  return { y, m, d, h, mi, week: "日月火水木金土"[t.getUTCDay()], ymd: `${y}${p2(m)}${p2(d)}`, iso: `${y}-${p2(m)}-${p2(d)}T${p2(h)}:${p2(mi)}:00+09:00` };
}

// agy の実行ファイルを探す。Claude デスクトップアプリ（MSIX）の中でインストールした agy は、
// AppData\Local\Packages\Claude_*\LocalCache\Local\agy にあり、アプリの外（タスク スケジューラ）からは
// 通常の AppData\Local\agy としては見えないため、その場所も探す。環境変数 AGY_PATH があれば最優先。
function agyPath() {
  const local = process.env.LOCALAPPDATA || "";
  const candidates = [process.env.AGY_PATH, path.join(local, "agy", "bin", "agy.exe")];
  const pkgRoot = path.join(local, "Packages");
  if (fs.existsSync(pkgRoot)) {
    for (const d of fs.readdirSync(pkgRoot).filter((n) => /^Claude_/.test(n))) {
      candidates.push(path.join(pkgRoot, d, "LocalCache", "Local", "agy", "bin", "agy.exe"));
    }
  }
  return candidates.find((p) => p && fs.existsSync(p)) || "agy";
}

// 枠の残り（%）。読めなければ null。
function agyUsage() {
  const r = spawnSync(agyPath(), ["usage"], { encoding: "utf8", timeout: 90e3, windowsHide: true });
  const out = r.stdout || "";
  const pick = (re) => { const m = out.match(re); return m ? Number(m[1]) : null; };
  return {
    geminiWeekly: pick(/Gemini Models\s+Weekly Limit Remaining\s+(\d+)%/),
    geminiFiveHour: pick(/Gemini Models\s+Five Hour Limit Remaining\s+(\d+)%/),
    otherWeekly: pick(/Claude and GPT models\s+Weekly Limit Remaining\s+(\d+)%/),
  };
}
const usageText = (u) => `Gemini 週 ${u.geminiWeekly ?? "?"}% / 5時間 ${u.geminiFiveHour ?? "?"}%、Claude・GPT 週 ${u.otherWeekly ?? "?"}%`;

// ---------------------------------------------------------------- 最近の記事

function recentArticles(count) {
  if (!fs.existsSync(ARTICLES)) return [];
  const list = [];
  for (const f of fs.readdirSync(ARTICLES).filter((x) => x.endsWith(".md") && x !== "README.md")) {
    const raw = fs.readFileSync(path.join(ARTICLES, f), "utf8").replace(/\r\n?/g, "\n");
    const fm = (raw.match(/^---\n([\s\S]*?)\n---/) || [])[1] || "";
    const get = (k) => ((fm.match(new RegExp(`^${k}:\\s*(.*)$`, "m")) || [])[1] || "").trim();
    const sources = [...fm.matchAll(/^source:.*\|\s*(\S+)\s*$/gm)].map((m) => normalizeUrl(m[1]));
    list.push({ file: f, title: get("title"), date: get("date"), sources });
  }
  return list.sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, count);
}

function normalizeUrl(u) {
  try {
    const url = new URL(u);
    url.hash = "";
    for (const k of [...url.searchParams.keys()]) if (/^utm_|^fbclid$|^gclid$/.test(k)) url.searchParams.delete(k);
    return url.href.replace(/\/$/, "");
  } catch {
    return u;
  }
}

// ---------------------------------------------------------------- agy に書かせる

function buildPrompt(now, recent) {
  const rules = fs.readFileSync(path.join(WRITER, "prompt.md"), "utf8");
  const genres = siteConfig.genres.map((g) => `- ${g.key}：${g.label}`).join("\n");
  const recentText = recent.length
    ? recent.map((r) => `- ${r.date.slice(0, 10)} ${r.title}${r.sources[0] ? `（出典: ${r.sources[0]}）` : ""}`).join("\n")
    : "（まだありません）";
  return `${rules}

## いまの日時

${now.y}年${now.m}月${now.d}日（${now.week}）${now.h}:${p2(now.mi)}（日本時間）

## ジャンルの一覧（genre にはキーを入れる）

${genres}

## 最近の記事（同じ話題は避ける）

${recentText}

## 返し方

調べ終わったら、指定された JSON の形で返してください。event_type は ${conf.eventTypes.join("／")} から選んでください。
`;
}

function buildSchema() {
  return {
    type: "object",
    properties: {
      skip: { type: "boolean" },
      skip_reason: { type: "string" },
      slug: { type: "string" },
      title: { type: "string" },
      summary: { type: "string" },
      genre: { type: "string", enum: GENRE_KEYS },
      company: { type: "string" },
      event_date: { type: "string" },
      event_type: { type: "string", enum: conf.eventTypes },
      tags: { type: "array", items: { type: "string" } },
      importance: { type: "integer" },
      body_markdown: { type: "string" },
      aina_comment: { type: "string" },
      sources: { type: "array", items: { type: "object", properties: { title: { type: "string" }, url: { type: "string" } }, required: ["title", "url"] } },
    },
    required: ["skip"],
  };
}

function askAgy(prompt) {
  const schemaPath = path.join(WORK, "article.schema.json");
  fs.writeFileSync(schemaPath, JSON.stringify(buildSchema()));
  const agyArgs = ["-p", prompt, "--output-format", "json", "--json-schema", schemaPath, "--model", MODEL, "--print-timeout", `${conf.timeoutMinutes}m`, ...(conf.agyExtraArgs || [])];
  // 作業場所は空のフォルダにして、agy がリポジトリを触らないようにする
  const cwd = path.join(WORK, "agy-cwd");
  fs.mkdirSync(cwd, { recursive: true });
  const r = spawnSync(agyPath(), agyArgs, { cwd, encoding: "utf8", timeout: (conf.timeoutMinutes + 3) * 60e3, maxBuffer: 64 * 1024 * 1024, windowsHide: true });
  fs.writeFileSync(path.join(WORK, "last-agy-output.json"), r.stdout || "");
  if (r.error) throw new Error(`agy を起動できませんでした: ${r.error.message}`);
  if (r.status !== 0) throw new Error(`agy が失敗しました（終了コード ${r.status}）: ${(r.stderr || r.stdout || "").slice(0, 800)}`);
  let out;
  try { out = JSON.parse(r.stdout); } catch { throw new Error(`agy の出力を JSON として読めません: ${(r.stdout || "").slice(0, 300)}`); }
  if (out.status !== "SUCCESS") throw new Error(`agy の結果が SUCCESS ではありません: ${out.status}`);
  if (!out.structured_output) throw new Error("agy の結果に記事（structured_output）がありません");
  log(`agy の作業: ${Math.round(out.duration_seconds || 0)}秒、${out.num_turns ?? "?"}ターン、${out.usage?.total_tokens ?? "?"}トークン`);
  return out.structured_output;
}

// ---------------------------------------------------------------- 検査

function validate(a, now, recent) {
  const errs = [];
  a.title = oneLine(a.title);
  a.summary = oneLine(a.summary);
  a.aina_comment = oneLine(a.aina_comment);
  a.company = oneLine(a.company);
  let body = String(a.body_markdown || "").replace(/\r\n?/g, "\n").trim();
  body = body.replace(/^#\s+.*\n+/, ""); // 先頭にタイトルの見出しを書いてしまった場合は外す
  a.body_markdown = body;

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug || "") || len(a.slug) > 50) errs.push(`slug の形が正しくありません: ${a.slug}`);
  if (len(a.title) < 12 || len(a.title) > 60) errs.push(`title の長さが ${len(a.title)} 文字です（12〜60）`);
  if (len(a.summary) < 50 || len(a.summary) > 170) errs.push(`summary の長さが ${len(a.summary)} 文字です（50〜170）`);
  if (!GENRE_KEYS.includes(a.genre)) errs.push(`genre が一覧にありません: ${a.genre}`);
  if (!conf.eventTypes.includes(a.event_type)) errs.push(`event_type が一覧にありません: ${a.event_type}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.event_date || "")) {
    errs.push(`event_date の形が正しくありません: ${a.event_date}`);
  } else {
    const days = (new Date(now.iso) - new Date(`${a.event_date}T00:00:00+09:00`)) / 86400e3;
    if (days < -1 || days > 10) errs.push(`event_date が古すぎるか未来です: ${a.event_date}`);
  }
  const plain = body.replace(/[#>*`\-\s]/g, "");
  if (len(plain) < 450 || len(plain) > 3000) errs.push(`本文の長さが約 ${len(plain)} 文字です（450〜3000）`);
  if (!/^##\s/m.test(body)) errs.push("本文に「## 」の見出しがありません");
  if (/<\/?[a-z][^>]*>/i.test(body)) errs.push("本文に HTML のタグがあります");
  if (len(a.aina_comment) < 20 || len(a.aina_comment) > 160) errs.push(`aina_comment の長さが ${len(a.aina_comment)} 文字です（20〜160）`);
  if (!Number.isInteger(a.importance) || a.importance < 1 || a.importance > 5) a.importance = 3;
  a.tags = (Array.isArray(a.tags) ? a.tags : []).map(oneLine).filter(Boolean).slice(0, 5);
  if (!Array.isArray(a.sources) || a.sources.length < 1 || a.sources.length > 5) errs.push("sources は1〜5件にしてください");
  const recentUrls = new Set(recent.flatMap((r) => r.sources));
  for (const s of a.sources || []) {
    s.title = oneLine(s.title).replace(/\|/g, "｜");
    if (!/^https?:\/\/\S+$/.test(s.url || "")) errs.push(`出典の URL の形が正しくありません: ${s.url}`);
    else if (recentUrls.has(normalizeUrl(s.url))) errs.push(`出典が最近の記事と同じです（重複の可能性）: ${s.url}`);
  }
  return errs;
}

// 検索結果の転送用 URL だけを、行き先の URL に置き換える。
// （ふつうの Google のページはログイン画面などに転送されることがあるので置き換えない）
function isSearchRedirect(u) {
  const x = new URL(u);
  return x.hostname === "vertexaisearch.cloud.google.com" || (/^(www\.)?google\.[a-z.]+$/.test(x.hostname) && x.pathname === "/url");
}

function pageText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, "");
}

// 出典の URL が実在するかを確かめ、出典の文章を長く写していないかを調べる
async function checkSources(a) {
  const bodyText = a.body_markdown.replace(/[#>*`\-]/g, "").replace(/\s+/g, "");
  const ok = [];
  for (const s of a.sources) {
    let res;
    try {
      res = await fetch(s.url, { redirect: "follow", signal: AbortSignal.timeout(25e3), headers: { "User-Agent": "Mozilla/5.0 (compatible; AImatomeNavi-LinkCheck/1.0; +https://kake-ai.jp)", "Accept-Language": "ja,en;q=0.8" } });
    } catch (e) {
      log(`出典を開けませんでした（外します）: ${s.url}（${e.cause?.code || e.name}）`);
      continue;
    }
    if (res.status === 404 || res.status === 410 || res.status >= 500) {
      log(`出典が見つかりません（外します）: ${s.url}（HTTP ${res.status}）`);
      continue;
    }
    if (isSearchRedirect(s.url) && res.url && res.url !== s.url) s.url = res.url;
    if (res.ok && /text\/html/.test(res.headers.get("content-type") || "")) {
      const src = pageText(await res.text());
      const W = 40;
      for (let i = 0; i + W <= bodyText.length; i += 5) {
        const piece = bodyText.slice(i, i + W);
        if (src.includes(piece)) throw new Error(`出典の文章をそのまま写した箇所があります（${s.url}）: 「${piece}」`);
      }
    }
    ok.push(s);
  }
  if (!ok.length) throw new Error("確かめられる出典が1つもありません");
  a.sources = ok;
}

// ---------------------------------------------------------------- 保存と公開

function writeArticle(a, now) {
  let id = `${now.ymd}-${a.slug}`;
  for (let n = 2; fs.existsSync(path.join(ARTICLES, `${id}.md`)); n++) id = `${now.ymd}-${a.slug}-${n}`;
  const lines = [
    "---",
    `title: ${a.title}`,
    `date: ${now.iso}`,
    `genre: ${a.genre}`,
    a.company ? `company: ${a.company}` : null,
    `event: ${a.event_date} ${a.event_type}`,
    `summary: ${a.summary}`,
    a.tags.length ? `tags: ${a.tags.join(", ")}` : null,
    `importance: ${a.importance}`,
    ...a.sources.map((s) => `source: ${s.title || s.url} | ${s.url}`),
    `aina: ${a.aina_comment}`,
    "---",
    "",
    a.body_markdown,
    "",
  ].filter((l) => l !== null);
  fs.mkdirSync(ARTICLES, { recursive: true });
  const file = path.join(ARTICLES, `${id}.md`);
  fs.writeFileSync(file, lines.join("\n"));
  return file;
}

function git(gitArgs) {
  const r = spawnSync("git", gitArgs, { cwd: ROOT, encoding: "utf8", windowsHide: true });
  if (r.status !== 0) throw new Error(`git ${gitArgs.join(" ")} が失敗しました: ${(r.stderr || r.stdout || "").trim()}`);
  return r.stdout;
}

function pushWithRetry() {
  for (let i = 1; i <= 3; i++) {
    const r = spawnSync("git", ["push", "origin", "HEAD:main"], { cwd: ROOT, encoding: "utf8", windowsHide: true });
    if (r.status === 0) return;
    log(`push に失敗したので取り込み直します（${i}回目）: ${(r.stderr || "").trim().split("\n").pop()}`);
    git(["pull", "--rebase", "origin", "main"]);
  }
  throw new Error("push が3回とも失敗しました");
}

// ---------------------------------------------------------------- 本体

async function run(now) {
  const before = agyUsage();
  log(`開始（モデル: ${MODEL}${DRY_RUN ? "、試し書き" : ""}）。枠の残り: ${usageText(before)}`);
  const weekly = MODEL.startsWith("gemini") ? before.geminiWeekly : before.otherWeekly;
  if (weekly !== null && weekly < conf.minWeeklyRemainingPercent) {
    log(`週の枠の残りが ${weekly}% と少ないため、今回は見送ります（${conf.minWeeklyRemainingPercent}% 未満で見送り）`);
    return;
  }
  const recent = recentArticles(conf.recentCount);
  const art = askAgy(buildPrompt(now, recent));
  if (art.skip) {
    log(`今回は見送り（agy の判断）: ${art.skip_reason || "理由なし"}`);
    return;
  }
  const errs = validate(art, now, recent);
  if (errs.length) throw new Error("記事の検査で問題が見つかりました:\n" + errs.map((e) => `  - ${e}`).join("\n"));
  await checkSources(art);
  const file = writeArticle(art, now);
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const chk = spawnSync(process.execPath, [path.join(ROOT, "site", "build.mjs"), "--check"], { cwd: ROOT, encoding: "utf8", windowsHide: true });
  if (chk.status !== 0) {
    fs.unlinkSync(file);
    throw new Error(`組み立ての検査に通らなかったため、記事を消しました:\n${chk.stderr || chk.stdout}`);
  }
  log(`記事を作りました: ${rel}「${art.title}」`);
  if (DRY_RUN) {
    log("試し書きなので、コミットと push はしません");
  } else {
    git(["add", "--", rel]);
    git(["commit", "-m", `記事追加: ${art.title}`, "-m", `書き手: agy（${MODEL}）による自動作成`]);
    pushWithRetry();
    log("push しました。Vercel が公開します");
  }
  const after = agyUsage();
  log(`終了。枠の残り: ${usageText(after)}`);
}

async function main() {
  fs.mkdirSync(WORK, { recursive: true });
  fs.mkdirSync(LOG_DIR, { recursive: true });
  const now = jstNow();
  logFile = path.join(LOG_DIR, `${now.ymd}.log`);
  const lock = path.join(WORK, "run.lock");
  if (fs.existsSync(lock) && Date.now() - fs.statSync(lock).mtimeMs < 2 * 3600e3) {
    log("前回の実行がまだ終わっていないため、今回は見送ります");
    return 0;
  }
  fs.writeFileSync(lock, String(process.pid));
  try {
    await run(now);
    return 0;
  } catch (e) {
    log(`失敗: ${e.message}`);
    return 1;
  } finally {
    try { fs.unlinkSync(lock); } catch {}
  }
}

process.exitCode = await main();
