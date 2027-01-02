// =========================================================================
// 破晓工作室Pro 官方网站配置区
// 如需更换 TapTap 正式详情页直达链接，只需修改下方 TAPTAP_GAME_URL 即可。
// =========================================================================
const TAPTAP_GAME_URL = "https://www.taptap.cn/search/%E5%A4%A9%E7%A9%B9%C2%B7%E6%98%9F%E6%B5%B7%E5%BE%81%E7%A8%8B";
const BASKETBALL_GAME_URL = "https://deft-granita-72f4f9.netlify.app";

document.querySelectorAll(".js-taptap-link").forEach((el) => {
  el.setAttribute("href", TAPTAP_GAME_URL);
});
document.querySelectorAll(".js-basketball-link").forEach((el) => {
  el.setAttribute("href", BASKETBALL_GAME_URL);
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

// 鼠标跟随环境辉光与卡片聚光灯
const cursorAura = document.getElementById("cursor-aura");
window.addEventListener("mousemove", (e) => {
  if (cursorAura) {
    cursorAura.style.left = `${e.clientX}px`;
    cursorAura.style.top = `${e.clientY}px`;
    cursorAura.style.opacity = "1";
  }
});
window.addEventListener("mouseleave", () => {
  if (cursorAura) cursorAura.style.opacity = "0";
});

document.querySelectorAll(".fx-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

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

// 滚动渐现动画 + 数字滚动计数
const animateCount = (el) => {
  const target = Number(el.getAttribute("data-count") || 0);
  const suffix = el.getAttribute("data-suffix") || "";
  const dur = 900;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = `${Math.round(target * ease)}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll("[data-count]").forEach((n) => {
            if (!n._counted) {
              n._counted = true;
              animateCount(n);
            }
          });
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

// 升级版深空星海粒子画布（双层视差星点 + 辉光星芒 + 随机流星）
(function initStars() {
  const canvas = document.getElementById("bg-stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const stars = [];
  const meteors = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const colors = ["#ffffff", "#e0f2fe", "#7dd3fc", "#fde68a", "#c4b5fd"];
  for (let i = 0; i < 160; i++) {
    const depth = 0.4 + Math.random() * 0.9;
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: (Math.random() * 1.8 + 0.5) * depth,
      color: colors[i % colors.length],
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.8,
      vx: -(Math.random() * 12 + 3) * depth,
      glow: i % 5 === 0
    });
  }

  let meteorTimer = 1.8;
  const spawnMeteor = () => {
    meteors.push({
      x: Math.random() * canvas.width * 1.1,
      y: -30,
      len: 90 + Math.random() * 90,
      speed: 420 + Math.random() * 280,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.18,
      life: 1
    });
  };

  let last = performance.now();
  const draw = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 恒星与星芒辉光
    for (const s of stars) {
      s.phase += dt * s.speed;
      s.x += s.vx * dt;
      if (s.x < -10) {
        s.x = canvas.width + 10;
        s.y = Math.random() * canvas.height;
      }
      const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.fillStyle = s.color;
      if (s.glow) {
        ctx.globalAlpha = a * 0.24;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = a * 0.9;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 流星划过
    meteorTimer -= dt;
    if (meteorTimer <= 0) {
      meteorTimer = 2.6 + Math.random() * 3.2;
      spawnMeteor();
    }
    ctx.globalAlpha = 1;
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += Math.cos(m.angle) * m.speed * dt;
      m.y += Math.sin(m.angle) * m.speed * dt;
      m.life -= dt * 0.85;
      if (m.life <= 0 || m.y > canvas.height + 120 || m.x > canvas.width + 120) {
        meteors.splice(i, 1);
        continue;
      }
      const tx = m.x - Math.cos(m.angle) * m.len;
      const ty = m.y - Math.sin(m.angle) * m.len;
      const g = ctx.createLinearGradient(tx, ty, m.x, m.y);
      g.addColorStop(0, "rgba(56, 189, 248, 0)");
      g.addColorStop(1, `rgba(255, 255, 255, ${m.life})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(m.x, m.y);
      ctx.stroke();
    }

    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();
