// ============================================
// Onboarding Screen
// ============================================

const Onboarding = {
  init() {
    if (Utils.get('onboarded')) return;
    this.show();
  },

  show() {
    const el = Utils.$('#onboarding');
    el.classList.remove('hidden');
    el.innerHTML = `<div class="onboarding-card">
      <div class="onboarding-icon">🧠</div>
      <h2 class="onboarding-title">Welcome to StudyPilot</h2>
      <p class="onboarding-subtitle">Your AI-powered study companion for smarter learning, better grades, and exam success.</p>

      <div class="onboarding-features">
        <div class="onboarding-feature">
          <div class="onboarding-feature-icon" style="background:var(--color-accent-subtle);color:var(--color-accent-light)">📄</div>
          <div class="onboarding-feature-text"><h4>Upload & Summarize</h4><p>Upload notes, get AI summaries instantly</p></div>
        </div>
        <div class="onboarding-feature">
          <div class="onboarding-feature-icon" style="background:var(--color-success-subtle);color:var(--color-success)">⚡</div>
          <div class="onboarding-feature-text"><h4>Practice & Quiz</h4><p>AI-generated questions to test your knowledge</p></div>
        </div>
        <div class="onboarding-feature">
          <div class="onboarding-feature-icon" style="background:var(--color-info-subtle);color:var(--color-info)">💬</div>
          <div class="onboarding-feature-text"><h4>AI Doubt Solver</h4><p>Chat with AI to clear any doubts instantly</p></div>
        </div>
      </div>

      <div class="onboarding-name-input">
        <input type="text" class="input" id="onboardingName" placeholder="What's your name?" maxlength="20">
      </div>

      <button class="btn btn-primary btn-lg w-full" onclick="Onboarding.complete()">Get Started →</button>
    </div>`;

    setTimeout(() => Utils.$('#onboardingName')?.focus(), 500);
  },

  complete() {
    const name = Utils.$('#onboardingName')?.value.trim() || 'Student';
    Utils.set('userName', name);
    Utils.set('onboarded', true);
    Utils.set('xp', 0);
    Utils.set('streak', 1);

    const el = Utils.$('#onboarding');
    el.style.opacity = '0';
    setTimeout(() => {
      el.classList.add('hidden');
      el.style.opacity = '';
      Sidebar.render();
      Sidebar.renderMobileHeader();
      App.renderPage('dashboard');
      Utils.toast(`Welcome ${name}! Let's start learning 🚀`, 'success');
    }, 400);
  }
};
