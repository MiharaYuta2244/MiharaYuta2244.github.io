/**
 * ポートフォリオ作品データおよび画面切り替え制御スクリプト
 * 
 * 各作品の動画URL、GitHub URL、紹介コメント等は以下の `worksData` を編集することで簡単に変更できます。
 * 
 * 【編集時のご注意】
 * ・コメント文は `（バッククォート）で囲んでください。
 * ・文末の `（バッククォート）を消してしまうとエラーになるためご注意ください。
 */

// =============================================================================
// 作品データ定義
// =============================================================================
const worksData = {
  "smash-out": {
    id: "smash-out",
    category: "就職作品",
    title: "SMASH OUT",
    engine: "DirectX 12",
    genre: "3D 見下ろしアクション",
    period: "2026.04 - （制作中）",
    members: "1人（個人制作）",
    // 就職作品のGitHub URL（リポジトリのURLを入力してください）
    githubUrl: "https://github.com/MiharaYuta2244", 
    // 紹介動画の設定:
    // ・Google Driveの場合: "https://drive.google.com/file/d/ファイルID/preview"
    // ・YouTubeの場合: "https://www.youtube.com/embed/動画ID"
    // ・空文字 "" の場合はGIFサムネイルとプレースホルダーを表示します
    videoEmbedUrl: "https://drive.google.com/file/d/1TRg5Mmn1-qLozVUtm7GKvtCjcaQB4FO8/preview",
    videoExternalLink: "https://drive.google.com/file/d/1TRg5Mmn1-qLozVUtm7GKvtCjcaQB4FO8/view?usp=sharing",
    thumbnail: "assets/smash-out.gif",
    fallbackThumbnail: "assets/smash-out.jpg",
    summary: "今までの学びの集大成として制作中の個人プロジェクトです。できるだけUIに頼らず、プレイヤーがパッと見でゲーム内の状況を理解できることを意識して制作しています。",
    comment: `【作品コンセプト・概要】
    UIを使わずにゲームの状況をプレイヤーに伝えたい`,
  },

  "kuma-cider": {
    id: "kuma-cider",
    category: "過去作品",
    title: "おかしあつめてクマサイダー",
    engine: "DirectX 12",
    genre: "縦スクロールアクション",
    period: "2ヶ月",
    members: "3人（チーム制作）",
    githubUrl: "",
    videoEmbedUrl: "https://drive.google.com/file/d/1pc28cEpO4dNuYbA4DaMVdhl7_BRI4yYS/preview",
    videoExternalLink: "https://drive.google.com/file/d/1pc28cEpO4dNuYbA4DaMVdhl7_BRI4yYS/view?usp=sharing",
    thumbnail: "assets/kuma-cider.gif",
    summary: "お菓子を集めながら頂上を目指す縦スクロールアクションゲーム。",
    comment: `プレイヤーの挙動をはじめインゲームのほぼ全てを担当しました`,
  },

  "bilypiyo-rumble": {
    id: "bilypiyo-rumble",
    category: "過去作品",
    title: "ビリピヨランブル !!",
    engine: "DirectX 12",
    genre: "1v1アクション",
    period: "2ヶ月",
    members: "3人（チーム制作）",
    githubUrl: "",
    videoEmbedUrl: "https://drive.google.com/file/d/1nr7OaPB0A3PIsdx2MV1Y1QPKb1xW2HTZ/preview",
    videoExternalLink: "https://drive.google.com/file/d/1nr7OaPB0A3PIsdx2MV1Y1QPKb1xW2HTZ/view?usp=sharing",
    thumbnail: "assets/bilypiyo-rumble.gif",
    summary: "電撃とスピード感あふれる対戦型1v1アクションゲーム。",
    comment: `UIやゲーム中すべてのモデル作成、リザルトシーンの作成を担当しました`,
  },

  "soutai-gasa": {
    id: "soutai-gasa",
    category: "過去作品",
    title: "相対傘",
    engine: "DirectX 12",
    genre: "シューティングアクション",
    period: "2ヶ月",
    members: "3人（チーム制作）",
    githubUrl: "",
    videoEmbedUrl: "https://drive.google.com/file/d/1-akeWe8w7qdnD3MusoTbZbjZiB45F_Ci/preview",
    videoExternalLink: "https://drive.google.com/file/d/1-akeWe8w7qdnD3MusoTbZbjZiB45F_Ci/view?usp=sharing",
    thumbnail: "assets/soutai-gasa.gif",
    summary: "傘を用いた攻防一体のシューティングアクションゲーム。",
    comment: `企画やプレイヤー、観客の挙動を担当しました`,
  },

  "maou": {
    id: "maou",
    category: "過去作品",
    title: "天上の魔王",
    engine: "DirectX 12",
    genre: "メトロイドヴァニア",
    period: "10日間",
    members: "3人（チーム制作）",
    githubUrl: "",
    videoEmbedUrl: "https://drive.google.com/file/d/1AHyhGBNcpOPuGqz2_X6CJvENnlpqsdSX/preview",
    videoExternalLink: "https://drive.google.com/file/d/1AHyhGBNcpOPuGqz2_X6CJvENnlpqsdSX/view?usp=sharing",
    thumbnail: "assets/new-work.gif",
    summary: "10日間という短期制作の中で完成度を追求した探索型2Dアクション。",
    comment: `アプリケーション部分のコードほぼすべてを担当しました。10日間で4種類の武器、5種類の雑魚敵、4種類のボスの実装を実現することができました`,
  }
};

// 作品の表示順序（前後ナビゲーション用）
const workOrder = ["smash-out", "kuma-cider", "bilypiyo-rumble", "soutai-gasa", "maou"];

// 詳細ビューのHTML生成
function renderWorkDetail(data) {
  // 動画セクションのレンダリング
  let mediaHtml = "";
  if (data.videoEmbedUrl) {
    mediaHtml = `
      <div class="detail-media-wrap">
        <div class="detail-video-container">
          <iframe title="${escapeHtml(data.title)}の紹介動画" src="${escapeHtml(data.videoEmbedUrl)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>
        </div>
        ${data.videoExternalLink ? `
          <div class="video-sub-action">
            <a href="${escapeHtml(data.videoExternalLink)}" target="_blank" rel="noopener noreferrer" class="ext-video-link">
              <span>外部プレイヤーで動画を全画面再生する</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        ` : ""}
      </div>
    `;
  } else {
    mediaHtml = `
      <div class="detail-media-wrap">
        <figure class="detail-thumbnail">
          <img src="${escapeHtml(data.thumbnail)}" alt="${escapeHtml(data.title)}のゲームプレイ"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
          <div class="gif-placeholder" style="display:none;">${escapeHtml(data.title)} / PREVIEW</div>
        </figure>
        <div class="video-placeholder-notice">
          <div class="notice-icon">📹</div>
          <div class="notice-text">
            <strong>紹介動画について</strong>
            <p>YouTubeまたはGoogle Drive等の動画URLを設定すると、ここに埋め込み動画プレイヤーが表示されます。</p>
          </div>
        </div>
      </div>
    `;
  }

  // GitHub URLセクション
  let githubHtml = "";
  if (data.githubUrl) {
    githubHtml = `
      <div class="spec-item spec-github">
        <dt>GitHub</dt>
        <dd>
          <a href="${escapeHtml(data.githubUrl)}" target="_blank" rel="noopener noreferrer" class="github-badge-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            <span>GitHub を開く</span>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
        </dd>
      </div>
    `;
  } else if (data.category === "就職作品") {
    githubHtml = `
      <div class="spec-item spec-github">
        <dt>GitHub</dt>
        <dd class="github-placeholder-text">
          <span>リポジトリURL準備中（設定するとここにリンクが表示されます）</span>
        </dd>
      </div>
    `;
  }

  // 前後の作品
  const currentIndex = workOrder.indexOf(data.id);
  const prevId = currentIndex > 0 ? workOrder[currentIndex - 1] : null;
  const nextId = currentIndex < workOrder.length - 1 ? workOrder[currentIndex + 1] : null;
  const prevWork = prevId ? worksData[prevId] : null;
  const nextWork = nextId ? worksData[nextId] : null;

  let paginationHtml = "";
  if (prevWork || nextWork) {
    paginationHtml = `
      <div class="detail-pagination">
        ${prevWork ? `
          <a href="#work-${escapeHtml(prevWork.id)}" class="pagination-link prev" data-nav-work-id="${escapeHtml(prevWork.id)}">
            <span class="pagination-sub">← PREV WORK</span>
            <span class="pagination-name">${escapeHtml(prevWork.title)}</span>
          </a>
        ` : `<div class="pagination-empty"></div>`}

        <button type="button" class="pagination-center-btn" data-back>
          <span>一覧へ</span>
        </button>

        ${nextWork ? `
          <a href="#work-${escapeHtml(nextWork.id)}" class="pagination-link next" data-nav-work-id="${escapeHtml(nextWork.id)}">
            <span class="pagination-sub">NEXT WORK →</span>
            <span class="pagination-name">${escapeHtml(nextWork.title)}</span>
          </a>
        ` : `<div class="pagination-empty"></div>`}
      </div>
    `;
  }

  // コメントのHTML
  let commentHtml = "";
  if (data.comment && data.comment.trim() !== "") {
    commentHtml = `
      <section class="detail-comment-section">
        <h2 class="detail-section-title">
          紹介コメント</h2>
        <div class="detail-comment-card">
          ${formatComment(data.comment)}
        </div>
      </section>
    `;
  } else {
    commentHtml = `
      <section class="detail-comment-section">
        <h2 class="detail-section-title">
          紹介コメント</h2>
        <div class="detail-comment-card">
          <p class="comment-p" style="color: var(--muted);">紹介コメント準備中（main.js の comment に文章を設定できます）</p>
        </div>
      </section>
    `;
  }

  return `
    <div class="detail-hero">
      <div class="detail-kicker">${escapeHtml(data.category)}</div>
      <h1 class="detail-title">${escapeHtml(data.title)}</h1>
      <p class="detail-summary">${escapeHtml(data.summary)}</p>
    </div>

    <div class="detail-main-grid">
      <!-- メディア（動画 / プレビュー） -->
      <section class="detail-media-section">
        <h2 class="detail-section-title">
          紹介動画 / プレイ映像</h2>
        ${mediaHtml}
      </section>

      <!-- スペック・基本情報 -->
      <section class="detail-specs-section">
        <h2 class="detail-section-title">
          作品概要 / SPEC</h2>
        <dl class="detail-specs-list">
          <div class="spec-item">
            <dt>ゲーム名</dt>
            <dd><strong>${escapeHtml(data.title)}</strong></dd>
          </div>
          <div class="spec-item">
            <dt>使用エンジン</dt>
            <dd><span class="spec-tag">${escapeHtml(data.engine)}</span></dd>
          </div>
          <div class="spec-item">
            <dt>ジャンル</dt>
            <dd>${escapeHtml(data.genre)}</dd>
          </div>
          <div class="spec-item">
            <dt>制作期間</dt>
            <dd>${escapeHtml(data.period)}</dd>
          </div>
          <div class="spec-item">
            <dt>制作人数</dt>
            <dd>${escapeHtml(data.members)}</dd>
          </div>
          ${githubHtml}
        </dl>
      </section>
    </div>

    <!-- 紹介コメント・技術的アピール -->
    ${commentHtml}

    <!-- 前後の作品ナビゲーション -->
    ${paginationHtml}

  `;
}

// コメントのフォーマット（改行と見出しを整形）
function formatComment(text) {
  if (!text) return "";
  const lines = text.split("\n");
  let html = "";
  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) {
      html += "<div class='comment-spacer'></div>";
    } else if (trimmed.startsWith("【") && trimmed.includes("】")) {
      html += `<h3 class="comment-heading">${escapeHtml(trimmed)}</h3>`;
    } else if (trimmed.startsWith("・")) {
      html += `<p class="comment-bullet">${escapeHtml(trimmed)}</p>`;
    } else {
      html += `<p class="comment-p">${escapeHtml(trimmed)}</p>`;
    }
  });
  return html;
}

// HTMLエスケープヘルパー
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const explorer = document.getElementById("explorer");
const detail = document.getElementById("detail-view");
const profile = document.getElementById("about");
const detailContent = document.getElementById("detail-content");
const detailTitlebar = document.getElementById("detail-titlebar");
const detailPath = document.getElementById("detail-path");
const explorerTaskLabel = document.getElementById("explorer-task-label");
const startButton = document.getElementById("start-button");
const startMenu = document.getElementById("start-menu");
const explorerTask = document.querySelector('[data-task="explorer"]');
const profileTask = document.querySelector('[data-task="about"]');

let currentWork = null;
let listHash = "";
let listScroll = 0;
let listLink = null;

function activeExplorerWindow() {
  return currentWork ? detail : explorer;
}

function activateWindow(name) {
  explorerTask.setAttribute("aria-pressed", name === "explorer" && !activeExplorerWindow().hidden);
  profileTask.setAttribute("aria-pressed", name === "about" && !profile.hidden);
  profile.classList.toggle("is-current", name === "about" && !profile.hidden);
  activeExplorerWindow().classList.toggle("is-inactive", name === "about");
}

function focusPanel(panel, target = panel.querySelector(".titlebar h2")) {
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

function showList() {
  if (currentWork) {
    detail.hidden = true;
    detailContent.replaceChildren();
    currentWork = null;
    explorerTaskLabel.textContent = "Portfolio Explorer";
  }
  explorer.hidden = false;
}

function showWork(work, moveFocus, source) {
  if (!currentWork) {
    listScroll = window.scrollY;
    listLink = source && explorer.contains(source) ? source : null;
  }
  explorer.hidden = true;
  detail.hidden = false;

  if (currentWork !== work.id) {
    currentWork = work.id;
    detailTitlebar.textContent = work.title;
    detailPath.textContent = "C:\\Portfolio\\Works\\" + work.title;
    explorerTaskLabel.textContent = work.title;
    detailContent.innerHTML = renderWorkDetail(work);
  }

  activateWindow("explorer");
  if (moveFocus) {
    focusPanel(detail, detailContent.querySelector("h1"));
    detail.scrollIntoView({ block: "start" });
  }
}

function syncRoute({ moveFocus = false, source = null, restoreList = false } = {}) {
  const hash = location.hash;
  const workId = hash.startsWith("#work-") ? hash.slice(6) : "";
  if (Object.hasOwn(worksData, workId)) {
    showWork(worksData[workId], moveFocus, source);
    return;
  }

  const returnToList = currentWork && (restoreList || (!source && hash === listHash));
  if (returnToList && listLink?.isConnected) {
    showList();
    activateWindow("explorer");
    listLink.focus({ preventScroll: true });
    window.scrollTo(0, listScroll);
    return;
  }

  if (hash === "#about") {
    listHash = hash;
    showList();
    profile.hidden = false;
    activateWindow("about");
    if (moveFocus) {
      focusPanel(profile);
      profile.scrollIntoView({ block: "nearest" });
    }
    return;
  }

  listHash = hash;
  if (!moveFocus && !currentWork && !hash) return;

  showList();
  activateWindow("explorer");
  if (!moveFocus) return;

  const destination = ["#main-work", "#past-works"].includes(hash)
    ? document.getElementById(hash.slice(1))
    : explorer;
  focusPanel(explorer, destination.querySelector("h2"));
  destination.scrollIntoView({ block: "nearest" });
}

function navigate(hash, source = null, restoreList = false) {
  if (location.hash !== hash) {
    history.pushState(null, "", hash || location.pathname + location.search);
  }
  syncRoute({ moveFocus: true, source, restoreList });
}

function closeWork() {
  navigate(listHash, null, true);
}

function toggleTask(name) {
  const button = name === "about" ? profileTask : explorerTask;
  const panel = name === "about" ? profile : activeExplorerWindow();
  if (button.getAttribute("aria-pressed") === "true" && !panel.hidden) {
    minimize(name);
    return;
  }
  panel.hidden = false;
  activateWindow(name);
  focusPanel(panel);
  panel.scrollIntoView({ block: "nearest" });
}

function minimize(name) {
  const panel = name === "about" ? profile : activeExplorerWindow();
  panel.hidden = true;
  const next = name === "about" ? "explorer" : "about";
  activateWindow(next);
  (name === "about" ? profileTask : explorerTask).focus();
}

function setStartMenu(open, restoreFocus = false) {
  startMenu.hidden = !open;
  startButton.setAttribute("aria-expanded", open);
  if (open) startMenu.querySelector("a").focus();
  if (restoreFocus) startButton.focus();
}

document.addEventListener("click", (event) => {
  const control = event.target.closest("a, button");
  if (control === startButton) {
    setStartMenu(startMenu.hidden, !startMenu.hidden);
    return;
  }

  if (!startMenu.hidden && (!startMenu.contains(event.target) || control?.matches("a"))) {
    setStartMenu(false);
    if (control?.target === "_blank" && startMenu.contains(control)) startButton.focus();
  }

  if (control?.matches('a[href^="#"]') && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    navigate(control.hash, control);
  } else if (control?.matches("[data-back]")) {
    closeWork();
  } else if (control?.dataset.task) {
    toggleTask(control.dataset.task);
  } else if (control?.dataset.hide) {
    minimize(control.dataset.hide);
  } else if (profile.contains(event.target)) {
    activateWindow("about");
  } else if (activeExplorerWindow().contains(event.target)) {
    activateWindow("explorer");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!startMenu.hidden) setStartMenu(false, true);
    else if (currentWork && !detail.hidden) closeWork();
    return;
  }

  if (!startMenu.contains(event.target) || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
  const links = Array.from(startMenu.querySelectorAll("a"));
  const index = links.indexOf(document.activeElement);
  let next = (index + (event.key === "ArrowUp" ? -1 : 1) + links.length) % links.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = links.length - 1;
  event.preventDefault();
  links[next].focus();
});

startMenu.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !startMenu.contains(event.relatedTarget) && event.relatedTarget !== startButton) {
    setStartMenu(false);
  }
});

const clock = document.getElementById("desktop-clock");
const clockFormat = new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
function updateClock() {
  const now = new Date();
  clock.textContent = clockFormat.format(now);
  clock.dateTime = now.toISOString();
  clock.title = now.toLocaleDateString("ja-JP", { dateStyle: "full" });
}
updateClock();
setInterval(updateClock, 1000);

window.addEventListener("hashchange", () => syncRoute({ moveFocus: true }));
syncRoute({ moveFocus: Boolean(location.hash) });
