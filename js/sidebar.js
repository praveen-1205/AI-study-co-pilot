// ============================================
// Sidebar Navigation
// ============================================

const Sidebar = {
  init() {
    this.render();
    this.renderMobileHeader();
    this.renderMobileNav();
    this.bindEvents();
  },

  render() {
    const sidebar = Utils.$('#sidebar');
    const userName = Utils.get('userName', 'Student');
    const xp = Utils.get('xp', 0);
    sidebar.innerHTML = `
      <button class="sidebar-toggle" id="sidebarToggle" data-tooltip="Collapse">${Icons.chevronLeft}</button>
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">${Icons.brain}</div>
        <div class="sidebar-logo-text">
          <span class="sidebar-logo-name">StudyPilot</span>
          <span class="sidebar-logo-tag">AI Co-Pilot</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        <div class="sidebar-section">
          <div class="sidebar-section-label">Main</div>
          <div class="nav-item active" data-page="dashboard">
            <span class="nav-item-icon">${Icons.home}</span>
            <span class="nav-item-text">Dashboard</span>
          </div>
          <div class="nav-item" data-page="notes">
            <span class="nav-item-icon">${Icons.upload}</span>
            <span class="nav-item-text">Upload Notes</span>
          </div>
          <div class="nav-item" data-page="summary">
            <span class="nav-item-icon">${Icons.summary}</span>
            <span class="nav-item-text">AI Summary</span>
          </div>
        </div>
        <div class="sidebar-section">
          <div class="sidebar-section-label">Practice</div>
          <div class="nav-item" data-page="questions">
            <span class="nav-item-icon">${Icons.questions}</span>
            <span class="nav-item-text">Questions</span>
          </div>
          <div class="nav-item" data-page="quiz">
            <span class="nav-item-icon">${Icons.quiz}</span>
            <span class="nav-item-text">Quiz</span>
            <span class="nav-item-badge">New</span>
          </div>
          <div class="nav-item" data-page="chat">
            <span class="nav-item-icon">${Icons.chat}</span>
            <span class="nav-item-text">AI Chat</span>
          </div>
        </div>
        <div class="sidebar-section">
          <div class="sidebar-section-label">Plan</div>
          <div class="nav-item" data-page="planner">
            <span class="nav-item-icon">${Icons.planner}</span>
            <span class="nav-item-text">Study Planner</span>
          </div>
          <div class="nav-item" data-page="analytics">
            <span class="nav-item-icon">${Icons.analytics}</span>
            <span class="nav-item-text">Analytics</span>
          </div>
        </div>
      </nav>
      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="avatar">${userName.charAt(0).toUpperCase()}</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">${userName}</div>
            <div class="sidebar-user-xp">⚡ ${xp} XP</div>
          </div>
        </div>
      </div>`;
  },

  renderMobileHeader() {
    Utils.$('#mobileHeader').innerHTML = `
      <button class="mobile-hamburger" id="mobileMenuBtn">${Icons.menu}</button>
      <div class="sidebar-logo" style="border:none;padding:0;min-height:auto">
        <div class="sidebar-logo-icon" style="width:28px;height:28px">${Icons.brain}</div>
        <div class="sidebar-logo-text"><span class="sidebar-logo-name" style="font-size:14px">StudyPilot</span></div>
      </div>
      <div class="avatar" style="width:28px;height:28px;font-size:11px">${Utils.get('userName', 'S').charAt(0).toUpperCase()}</div>`;
  },

  renderMobileNav() {
    const items = [
      { page: 'dashboard', icon: Icons.home, label: 'Home' },
      { page: 'notes', icon: Icons.upload, label: 'Upload' },
      { page: 'quiz', icon: Icons.quiz, label: 'Quiz' },
      { page: 'chat', icon: Icons.chat, label: 'Chat' },
      { page: 'analytics', icon: Icons.analytics, label: 'Stats' }
    ];
    Utils.$('#mobileNav').innerHTML = `<div class="mobile-nav-items">${items.map(i =>
      `<div class="mobile-nav-item${i.page === 'dashboard' ? ' active' : ''}" data-page="${i.page}">${i.icon}<span>${i.label}</span></div>`
    ).join('')}</div>`;
  },

  bindEvents() {
    // Desktop nav items
    Utils.$$('.nav-item').forEach(item => {
      item.addEventListener('click', () => App.navigate(item.dataset.page));
    });

    // Sidebar toggle
    Utils.$('#sidebarToggle')?.addEventListener('click', () => {
      const sidebar = Utils.$('#sidebar');
      sidebar.classList.toggle('collapsed');
      Utils.$('#mainContent').classList.toggle('sidebar-collapsed');
    });

    // Mobile menu
    Utils.$('#mobileMenuBtn')?.addEventListener('click', () => {
      Utils.$('#sidebar').classList.add('mobile-open');
      Utils.$('#sidebarOverlay').classList.add('active');
    });

    Utils.$('#sidebarOverlay').addEventListener('click', () => {
      Utils.$('#sidebar').classList.remove('mobile-open');
      Utils.$('#sidebarOverlay').classList.remove('active');
    });

    // Mobile bottom nav
    Utils.$$('.mobile-nav-item').forEach(item => {
      item.addEventListener('click', () => App.navigate(item.dataset.page));
    });
  },

  setActive(page) {
    Utils.$$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    Utils.$$('.mobile-nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    // Close mobile sidebar
    Utils.$('#sidebar').classList.remove('mobile-open');
    Utils.$('#sidebarOverlay').classList.remove('active');
  }
};
