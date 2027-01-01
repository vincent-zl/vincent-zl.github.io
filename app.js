// =========================================================================
// 破晓工作室Pro 官方网站配置区
// 如需更换 TapTap 正式详情页直达链接，只需修改下方 TAPTAP_GAME_URL 即可。
// =========================================================================
const TAPTAP_GAME_URL = "https://www.taptap.cn/search/%E5%A4%A9%E7%A9%B9%C2%B7%E6%98%9F%E6%B5%B7%E5%BE%81%E7%A8%8B";

document.querySelectorAll(".js-taptap-link").forEach((el) => {
  el.setAttribute("href", TAPTAP_GAME_URL);
});

// 导航栏滚动样式与移动端菜单
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

window.addEventListener("scroll", () => {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 24);
});

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 复制联系邮箱
const btnCopy = document.getElementById("btn-copy-email");
const emailEl = document.getElementById("studio-email");
const toastEl = document.getElementById("copy-toast");
if (btnCopy && emailEl) {
  btnCopy.addEventListener("click", async () => {
    const text = emailEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (toastEl) {
      toastEl.classList.add("show");
      setTimeout(() => toastEl.classList.remove("show"), 1800);
    }
  });
}

// 实机截图灯箱预览
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-caption");
const lbClose = document.getElementById("lightbox-close");

const closeLightbox = () => {
  if (lightbox) lightbox.hidden = true;
};

document.querySelectorAll("[data-lightbox]").forEach((card) => {
  card.addEventListener("click", () => {
    if (!lightbox || !lbImg || !lbCap) return;
    lbImg.src = card.getAttribute("data-lightbox");
    lbCap.textContent = card.getAttribute("data-caption") || "";
    lightbox.hidden = false;
  });
});

if (lbClose) lbClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// 滚动渐现动画
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

// 背景深空星海粒子画布
(function initStars() {
  const canvas = document.getElementById("bg-stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const stars = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const colors = ["#ffffff", "#e0f2fe", "#7dd3fc", "#fde68a"];
  for (let i = 0; i < 120; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.5,
      color: colors[i % colors.length],
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.6,
      vx: -(Math.random() * 8 + 2)
    });
  }

  let last = performance.now();
  const draw = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.phase += dt * s.speed;
      s.x += s.vx * dt;
      if (s.x < -8) {
        s.x = canvas.width + 8;
        s.y = Math.random() * canvas.height;
      }
      const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.globalAlpha = a * 0.85;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();
