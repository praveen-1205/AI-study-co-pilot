// ============================================
// Dashboard Page
// ============================================

const DashboardPage = {
  render() {
    const name = Utils.get('userName', 'Student');
    const streak = Utils.get('streak', 7);
    const xp = Utils.get('xp', 1250);
    const hr = new Date().getHours();
    const greeting = hr < 12 ? 'Good Morning' : hr < 17 ? 'Good Afternoon' : 'Good Evening';

    return `
    <div class="dashboard-greeting">
      <p class="greeting-hello">${greeting} 👋</p>
      <h1 class="greeting-name">Welcome back, <span>${name}</span></h1>
      <p class="greeting-subtitle">Ready to continue your learning journey?</p>
    </div>

    <div class="streak-banner">
      <div class="streak-fire">🔥</div>
      <div class="streak-info">
        <div class="streak-count">${streak} Day Streak!</div>
        <div class="streak-label">Keep it up! You're on fire</div>
      </div>
      <div class="streak-xp">
        <div><div class="xp-value">⚡ ${xp.toLocaleString()}</div><div class="xp-label">Total XP</div></div>
      </div>
    </div>

    <div class="section-header">
      <div><h2 class="section-title">Quick Actions</h2><p class="section-subtitle">Jump right into what you need</p></div>
    </div>
    <div class="quick-actions">
      <div class="quick-action-card ripple-effect tilt-hover" onclick="App.navigate('notes')">
        <div class="quick-action-icon upload">📄</div>
        <div class="quick-action-title">Upload Notes</div>
        <div class="quick-action-desc">PDF, Images, Text</div>
      </div>
      <div class="quick-action-card ripple-effect tilt-hover" onclick="App.navigate('quiz')">
        <div class="quick-action-icon quiz">⚡</div>
        <div class="quick-action-title">Start Quiz</div>
        <div class="quick-action-desc">Test your knowledge</div>
      </div>
      <div class="quick-action-card ripple-effect tilt-hover" onclick="App.navigate('chat')">
        <div class="quick-action-icon chat">💬</div>
        <div class="quick-action-title">Ask AI</div>
        <div class="quick-action-desc">Clear your doubts</div>
      </div>
      <div class="quick-action-card ripple-effect tilt-hover" onclick="App.navigate('planner')">
        <div class="quick-action-icon plan">📅</div>
        <div class="quick-action-title">Study Plan</div>
        <div class="quick-action-desc">Plan your schedule</div>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-card stagger-1">
        <div class="stat-card-header">
          <div class="stat-icon" style="background:var(--color-accent-subtle);color:var(--color-accent-light)">📚</div>
          <span class="stat-trend up">↑ 12%</span>
        </div>
        <div class="stat-value">24</div>
        <div class="stat-label">Notes Uploaded</div>
      </div>
      <div class="stat-card stagger-2">
        <div class="stat-card-header">
          <div class="stat-icon" style="background:var(--color-success-subtle);color:var(--color-success)">✓</div>
          <span class="stat-trend up">↑ 8%</span>
        </div>
        <div class="stat-value">18</div>
        <div class="stat-label">Quizzes Completed</div>
      </div>
      <div class="stat-card stagger-3">
        <div class="stat-card-header">
          <div class="stat-icon" style="background:var(--color-warning-subtle);color:var(--color-warning)">🎯</div>
          <span class="stat-trend up">↑ 5%</span>
        </div>
        <div class="stat-value">76%</div>
        <div class="stat-label">Avg Accuracy</div>
      </div>
      <div class="stat-card stagger-4">
        <div class="stat-card-header">
          <div class="stat-icon" style="background:var(--color-info-subtle);color:var(--color-info)">⏱</div>
          <span class="stat-trend up">↑ 20%</span>
        </div>
        <div class="stat-value">42h</div>
        <div class="stat-label">Study Time</div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Study Progress</h3>
          <span class="badge badge-accent">This Week</span>
        </div>
        <div class="chart-container"><canvas id="studyChart"></canvas></div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Recent Activity</h3>
          <button class="btn btn-ghost btn-sm">View All</button>
        </div>
        <div class="activity-list">
          <div class="activity-item"><div class="activity-dot upload"></div><div class="activity-info"><div class="activity-title">Physics Chapter 5.pdf</div><div class="activity-time">2 hours ago</div></div></div>
          <div class="activity-item"><div class="activity-dot quiz"></div><div class="activity-info"><div class="activity-title">Chemistry Quiz — 85%</div><div class="activity-time">5 hours ago</div></div></div>
          <div class="activity-item"><div class="activity-dot chat"></div><div class="activity-info"><div class="activity-title">AI Chat: Thermodynamics</div><div class="activity-time">Yesterday</div></div></div>
          <div class="activity-item"><div class="activity-dot upload"></div><div class="activity-info"><div class="activity-title">Math Formulas.pdf</div><div class="activity-time">Yesterday</div></div></div>
          <div class="activity-item"><div class="activity-dot quiz"></div><div class="activity-info"><div class="activity-title">Biology Quiz — 92%</div><div class="activity-time">2 days ago</div></div></div>
        </div>
      </div>
    </div>

    <div class="motivation-card">
      <div class="motivation-emoji">💡</div>
      <p class="motivation-quote">"The expert in anything was once a beginner."</p>
      <p class="motivation-author">— Helen Hayes</p>
    </div>`;
  },

  afterRender() {
    // Smooth bezier chart
    const canvas = Utils.$('#studyChart');
    if (canvas) {
      setTimeout(() => {
        Utils.drawSmoothLineChart(canvas, [
          { data: [2, 3.5, 3, 5, 4, 6, 4.5], color: '#7C3AED' }
        ]);
      }, 100);
    }

    // Animated counters
    Utils.$$('.stat-value').forEach(el => {
      const text = el.textContent;
      const num = parseInt(text);
      if (!isNaN(num)) {
        el.dataset.suffix = text.replace(/[0-9]/g, '');
        Utils.animateCounter(el, num, 1200);
      }
    });

    // Tilt effect on quick action cards
    Utils.initTilt('.quick-action-card');

    // Ripple on interactive cards
    Utils.$$('.ripple-effect').forEach(el => {
      el.addEventListener('click', Utils.addRipple);
    });

    // Scroll reveal
    Utils.initScrollReveal();
  }
};
