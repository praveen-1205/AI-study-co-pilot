// ============================================
// Question Generator Page
// ============================================

const QuestionsPage = {
  markType: '5',
  mcqMode: false,

  questions: [
    { q: 'State and explain the First Law of Thermodynamics with its mathematical expression.', a: 'The First Law states that energy cannot be created or destroyed. ΔU = Q − W, where ΔU is change in internal energy, Q is heat added, and W is work done by the system.', marks: 5 },
    { q: 'What is entropy? How does it relate to the Second Law of Thermodynamics?', a: 'Entropy is a measure of disorder in a system (dS = δQ/T). The Second Law states that the total entropy of an isolated system always increases, defining the direction of spontaneous processes.', marks: 5 },
    { q: 'Derive the efficiency of a Carnot engine and explain why no real engine can exceed it.', a: 'Carnot efficiency η = 1 − T_cold/T_hot. It represents the maximum theoretical efficiency because the Carnot cycle consists of only reversible processes. Real engines have irreversibilities (friction, heat losses) that reduce efficiency.', marks: 10 },
    { q: 'Differentiate between isothermal and adiabatic processes.', a: 'Isothermal: temperature remains constant (ΔT=0), heat exchange occurs with surroundings. Adiabatic: no heat exchange (Q=0), temperature changes as work is done.', marks: 2 },
    { q: 'Define internal energy. Is it a state function or path function? Justify.', a: 'Internal energy is the total microscopic kinetic and potential energy of a system. It is a state function because it depends only on the current state, not on how the system reached that state.', marks: 5 },
    { q: 'Explain the concept of a heat engine with a diagram.', a: 'A heat engine converts thermal energy into mechanical work by operating between a hot reservoir (T_H) and cold reservoir (T_C). It absorbs Q_H, does work W, and rejects Q_C. Efficiency = W/Q_H = 1 − Q_C/Q_H.', marks: 10 },
  ],

  render() {
    return `
    <div class="section-header">
      <div><h1 class="section-title">Question Generator</h1><p class="section-subtitle">AI-generated questions from your notes</p></div>
      <button class="btn btn-primary" onclick="QuestionsPage.generate()"> ${Icons.sparkles} Generate More</button>
    </div>

    <div class="generator-controls">
      <div class="control-group">
        <span class="control-label">Mark Type</span>
        <div class="mark-selector">
          <button class="mark-btn" data-mark="2" onclick="QuestionsPage.setMark('2')">2 Mark</button>
          <button class="mark-btn active" data-mark="5" onclick="QuestionsPage.setMark('5')">5 Mark</button>
          <button class="mark-btn" data-mark="10" onclick="QuestionsPage.setMark('10')">10 Mark</button>
        </div>
      </div>
      <div class="control-group">
        <span class="control-label">MCQ Mode</span>
        <label class="toggle"><input type="checkbox" id="mcqToggle" onchange="QuestionsPage.toggleMCQ()"><span class="toggle-slider"></span></label>
      </div>
    </div>

    <div class="questions-list" id="questionsList"></div>`;
  },

  afterRender() {
    this.renderQuestions();
  },

  renderQuestions() {
    const filtered = this.questions.filter(q => q.marks === parseInt(this.markType));
    const list = Utils.$('#questionsList');
    if (!filtered.length) {
      list.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📝</div><h3 class="empty-state-title">No questions yet</h3><p class="empty-state-text">Click "Generate More" to create questions for this mark type</p></div>';
      return;
    }
    list.innerHTML = filtered.map((q, i) => `
      <div class="question-card" style="animation-delay:${i*80}ms">
        <div class="question-header" onclick="this.parentElement.classList.toggle('expanded')">
          <div class="question-number">${i+1}</div>
          <div class="question-text">${q.q}</div>
          <span class="badge badge-accent question-marks">${q.marks}M</span>
          <div class="question-expand">${Icons.chevronDown}</div>
        </div>
        <div class="question-answer"><div class="question-answer-content">
          <div class="answer-label">Model Answer</div>
          <div class="answer-text">${q.a}</div>
        </div></div>
      </div>`).join('');
  },

  setMark(m) {
    this.markType = m;
    Utils.$$('.mark-btn').forEach(b => b.classList.toggle('active', b.dataset.mark === m));
    this.renderQuestions();
  },

  toggleMCQ() {
    this.mcqMode = !this.mcqMode;
    Utils.toast(this.mcqMode ? 'MCQ mode enabled' : 'MCQ mode disabled', 'info');
  },

  generate() {
    Utils.toast('Generating new questions...', 'info');
    setTimeout(() => {
      Utils.toast('New questions generated!', 'success');
      this.renderQuestions();
    }, 1500);
  }
};
