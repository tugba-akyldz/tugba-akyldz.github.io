const GITHUB_USER = "tugba-akyldz";

// Bu repolar "Diğer projeler" listesinde görünmesin:
// sitenin kendi reposu ve "Öne çıkan projeler" bölümünde elle gösterilenler
const HIDDEN = [`${GITHUB_USER}.github.io`, "erp-satis-analizi", "bursbul", "basvuru-takip"];

// GitHub'a ulaşılamazsa gösterilecek yedek liste
const FALLBACK = [
  { name: "MarketSistemiCSharp", description: "C# ile yazılmış market yönetim sistemi.", language: "C#", html_url: `https://github.com/${GITHUB_USER}/MarketSistemiCSharp`, stargazers_count: 0 },
  { name: "ainova", description: "Yapay zekâ odaklı proje.", language: null, html_url: `https://github.com/${GITHUB_USER}/ainova`, stargazers_count: 0 },
];

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderProjects(repos) {
  const box = document.getElementById("projects");
  const list = repos.filter(r => !r.fork && !HIDDEN.includes(r.name));
  if (list.length === 0) {
    box.innerHTML = `<p class="muted">Diğer projeler yakında burada olacak.</p>`;
    return;
  }
  box.innerHTML = list.map(r => `
    <a class="card" href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener">
      <h3>${escapeHtml(r.name)}</h3>
      <p>${escapeHtml(r.description || "Açıklama eklenmemiş.")}</p>
      <div class="meta">
        ${r.language ? `<span class="lang">${escapeHtml(r.language)}</span>` : ""}
        <span>★ ${r.stargazers_count}</span>
      </div>
    </a>`).join("");
}

async function loadProjects() {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`);
    if (!res.ok) throw new Error(res.status);
    renderProjects(await res.json());
  } catch {
    renderProjects(FALLBACK);
  }
}

// Açık / koyu tema
const toggle = document.getElementById("theme-toggle");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
toggle.addEventListener("click", () =>
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

document.getElementById("year").textContent = new Date().getFullYear();
loadProjects();
