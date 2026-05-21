// ============================================
// Utils — Helpers, Storage, Animations
// ============================================

const Utils = {
  // Storage
  get(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); },

  // DOM
  $(sel, ctx = document) { return ctx.querySelector(sel); },
  $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; },
  
  html(el, content) {
    if (typeof el === 'string') el = this.$(el);
    if (el) el.innerHTML = content;
    return el;
  },

  // Toast notifications
  toast(msg, type = 'info', duration = 3000) {
    const container = this.$('#toastContainer');
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${msg}</span><button class="toast-close" onclick="this.parentElement.remove()">✕</button>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, duration);
  },

  // Format
  formatDate(d) {
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  },
  formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  },
  timeAgo(date) {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  },

  // Random
  rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },
  pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },

  // Confetti
  confetti() {
    const colors = ['#7C3AED', '#8B5CF6', '#10B981', '#F59E0B', '#3B82F6', '#EF4444'];
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.cssText = `left:${Math.random()*100}%;background:${Utils.pick(colors)};animation-delay:${Math.random()*2}s;animation-duration:${2+Math.random()*2}s;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;border-radius:${Math.random()>0.5?'50%':'2px'};`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  },

  // Progress Ring SVG
  progressRing(pct, size = 80, stroke = 4, color = 'var(--color-accent)') {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (pct / 100) * c;
    return `<div class="progress-ring" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}"><circle class="progress-ring-bg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="${stroke}"/><circle class="progress-ring-fill" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-dasharray="${c}" stroke-dashoffset="${offset}"/></svg>
      <span class="progress-ring-text">${pct}%</span></div>`;
  },

  // Simple Canvas Bar Chart
  drawBarChart(canvas, data, colors) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height;
    const max = Math.max(...data.map(d => d.value), 1);
    const barW = (w - 40) / data.length - 8;
    const startX = 30;

    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = h - 30 - ((h - 50) / 4) * i;
      ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(w, y); ctx.stroke();
    }

    data.forEach((d, i) => {
      const barH = (d.value / max) * (h - 50);
      const x = startX + i * (barW + 8) + 4;
      const y = h - 30 - barH;

      // Bar
      const grad = ctx.createLinearGradient(x, y, x, h - 30);
      grad.addColorStop(0, colors[i % colors.length]);
      grad.addColorStop(1, colors[i % colors.length] + '40');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]);
      ctx.fill();

      // Label
      ctx.fillStyle = '#8B8B9E';
      ctx.font = '11px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(d.label, x + barW / 2, h - 12);
    });
  },

  // Simple Canvas Line Chart
  drawLineChart(canvas, datasets) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height;
    const padL = 30, padB = 30, padT = 10;
    const plotW = w - padL - 10, plotH = h - padB - padT;

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w, y); ctx.stroke();
    }

    datasets.forEach(ds => {
      const max = Math.max(...ds.data, 1);
      const pts = ds.data.map((v, i) => ({
        x: padL + (i / (ds.data.length - 1)) * plotW,
        y: padT + plotH - (v / max) * plotH
      }));

      // Area
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      pts.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(pts[pts.length - 1].x, h - padB);
      ctx.lineTo(pts[0].x, h - padB);
      ctx.closePath();
      ctx.fillStyle = ds.color + '15';
      ctx.fill();

      // Line
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      pts.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = ds.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Dots
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = ds.color;
        ctx.fill();
      });
    });

    // Labels
    ctx.fillStyle = '#8B8B9E';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    labels.forEach((l, i) => {
      ctx.fillText(l, padL + (i / 6) * plotW, h - 10);
    });
  },

  // ── Scroll Reveal Observer ──
  initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      observer.observe(el);
    });
  },

  // ── Ripple Effect ──
  addRipple(e) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  },

  // ── Particle Burst ──
  particleBurst(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const angle = (i / count) * 360;
      const dist = 40 + Math.random() * 60;
      const tx = Math.cos(angle * Math.PI / 180) * dist;
      const ty = Math.sin(angle * Math.PI / 180) * dist;
      particle.style.cssText = `left:${x}px;top:${y}px;--tx:${tx}px;--ty:${ty}px;animation-delay:${Math.random()*0.2}s;background:${Utils.pick(['#7C3AED','#8B5CF6','#10B981','#F59E0B','#3B82F6'])}`;
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 3000);
    }
  },

  // ── Magnetic Hover ──
  initMagnetic(selector) {
    document.querySelectorAll(selector || '.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  },

  // ── Animated Counter ──
  animateCounter(el, target, duration = 1000) {
    const start = 0;
    const startTime = performance.now();
    const suffix = el.dataset.suffix || '';
    
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(start + (target - start) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  },

  // ── Tilt Effect ──
  initTilt(selector) {
    document.querySelectorAll(selector || '.tilt-hover').forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(600px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) scale(1.02)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale(1)';
        el.style.transition = 'transform 0.5s ease';
        setTimeout(() => el.style.transition = '', 500);
      });
    });
  },

  // ── Smooth Line Chart (Bezier) ──
  drawSmoothLineChart(canvas, datasets) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height;
    const padL = 30, padB = 30, padT = 10;
    const plotW = w - padL - 10, plotH = h - padB - padT;

    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w, y); ctx.stroke();
    }

    datasets.forEach(ds => {
      const max = Math.max(...ds.data, 1);
      const pts = ds.data.map((v, i) => ({
        x: padL + (i / (ds.data.length - 1)) * plotW,
        y: padT + plotH - (v / max) * plotH
      }));

      // Smooth Bezier Area
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const cx = (pts[i].x + pts[i+1].x) / 2;
        ctx.bezierCurveTo(cx, pts[i].y, cx, pts[i+1].y, pts[i+1].x, pts[i+1].y);
      }
      ctx.lineTo(pts[pts.length - 1].x, h - padB);
      ctx.lineTo(pts[0].x, h - padB);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, padT, 0, h - padB);
      grad.addColorStop(0, ds.color + '30');
      grad.addColorStop(1, ds.color + '05');
      ctx.fillStyle = grad;
      ctx.fill();

      // Smooth Bezier Line
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const cx = (pts[i].x + pts[i+1].x) / 2;
        ctx.bezierCurveTo(cx, pts[i].y, cx, pts[i+1].y, pts[i+1].x, pts[i+1].y);
      }
      ctx.strokeStyle = ds.color;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Animated Glow Line
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const cx = (pts[i].x + pts[i+1].x) / 2;
        ctx.bezierCurveTo(cx, pts[i].y, cx, pts[i+1].y, pts[i+1].x, pts[i+1].y);
      }
      ctx.strokeStyle = ds.color + '40';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Dots with glow
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = ds.color + '30';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = ds.color;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
      });
    });

    // Labels
    ctx.fillStyle = '#8B8B9E';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    labels.forEach((l, i) => {
      ctx.fillText(l, padL + (i / 6) * plotW, h - 10);
    });
  }
};
