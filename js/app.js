// ============================================
// App — Main Application Controller
// ============================================

const App = {
  currentPage: 'dashboard',

  init() {
    Sidebar.init();
    Onboarding.init();

    // Initial page
    const hash = window.location.hash.slice(1);
    const page = hash && Pages[hash] ? hash : 'dashboard';
    this.navigate(page, false);

    // Hash navigation
    window.addEventListener('hashchange', () => {
      const p = window.location.hash.slice(1);
      if (p && Pages[p] && p !== this.currentPage) this.navigate(p, false);
    });

    // Resize handler for charts
    window.addEventListener('resize', () => {
      if (Pages[this.currentPage]?.afterRender) {
        clearTimeout(this._resizeTimer);
        this._resizeTimer = setTimeout(() => Pages[this.currentPage].afterRender(), 200);
      }
    });
  },

  navigate(page, updateHash = true) {
    if (!Pages[page]) return;

    // Clean up quiz timer if leaving quiz
    if (this.currentPage === 'quiz' && page !== 'quiz') {
      clearInterval(QuizPage.timerInterval);
    }

    this.currentPage = page;
    if (updateHash) window.location.hash = page;
    Sidebar.setActive(page);
    this.renderPage(page);
  },

  renderPage(page) {
    const container = Utils.$('#pageContainer');
    
    // Smooth fade-out then render
    container.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
    container.style.opacity = '0';
    container.style.transform = 'translateY(8px)';
    
    setTimeout(() => {
      container.innerHTML = Pages[page].render();
      
      // Fade-in
      container.style.animation = 'none';
      container.offsetHeight;
      container.style.opacity = '1';
      container.style.transform = 'translateY(0)';
      container.style.transition = 'opacity 0.35s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
      
      if (Pages[page].afterRender) Pages[page].afterRender();
      
      // Add ripple to all buttons
      Utils.$$('.btn-primary, .btn-secondary').forEach(el => {
        el.classList.add('ripple-effect');
        el.addEventListener('click', Utils.addRipple);
      });
      
      // Init scroll reveal for new content
      Utils.initScrollReveal();
    }, 150);
  }
};

// Boot
document.addEventListener('DOMContentLoaded', () => App.init());
