// ============================================
// Quiz Engine Page
// ============================================

const QuizPage = {
  state: 'start', // start, active, results
  current: 0,
  score: 0,
  selected: -1,
  timer: 300,
  timerInterval: null,
  answers: [],

  quizData: [
    { q: 'Which law states that energy cannot be created or destroyed?', opts: ['Zeroth Law', 'First Law', 'Second Law', 'Third Law'], correct: 1 },
    { q: 'What is the efficiency formula for a Carnot engine?', opts: ['η = T_h/T_c', 'η = 1 − T_c/T_h', 'η = T_c − T_h', 'η = Q/W'], correct: 1 },
    { q: 'Entropy is a measure of:', opts: ['Temperature', 'Pressure', 'Disorder', 'Volume'], correct: 2 },
    { q: 'In an adiabatic process:', opts: ['Temperature is constant', 'No heat transfer occurs', 'Pressure is constant', 'Volume is constant'], correct: 1 },
    { q: 'Internal energy is a:', opts: ['Path function', 'State function', 'Vector quantity', 'Dimensionless'], correct: 1 },
    { q: 'Which process occurs at constant temperature?', opts: ['Adiabatic', 'Isobaric', 'Isochoric', 'Isothermal'], correct: 3 },
    { q: 'The Second Law of Thermodynamics implies:', opts: ['Energy is conserved', 'Entropy always decreases', 'Perpetual motion is impossible', 'Heat flows from cold to hot'], correct: 2 },
    { q: 'A Carnot engine operates between 500K and 300K. Its efficiency is:', opts: ['20%', '30%', '40%', '60%'], correct: 2 },
  ],

  render() {
    if (this.state === 'start') return this.renderStart();
    if (this.state === 'active') return this.renderActive();
    return this.renderResults();
  },

  renderStart() {
    return `<div class="quiz-start">
      <div class="quiz-start-icon">⚡</div>
      <h2>Ready for a Quiz?</h2>
      <p>Test your knowledge on Thermodynamics with AI-generated questions</p>
      <div class="quiz-meta">
        <div class="quiz-meta-item"><div class="quiz-meta-value">${this.quizData.length}</div><div class="quiz-meta-label">Questions</div></div>
        <div class="quiz-meta-item"><div class="quiz-meta-value">5:00</div><div class="quiz-meta-label">Minutes</div></div>
        <div class="quiz-meta-item"><div class="quiz-meta-value">MCQ</div><div class="quiz-meta-label">Type</div></div>
      </div>
      <button class="btn btn-primary btn-lg" onclick="QuizPage.startQuiz()">Start Quiz →</button>
    </div>`;
  },

  renderActive() {
    const q = this.quizData[this.current];
    const pct = ((this.current) / this.quizData.length) * 100;
    return `<div class="quiz-active">
      <div class="quiz-topbar">
        <div class="quiz-progress-info">Question <span>${this.current + 1}</span> of <span>${this.quizData.length}</span></div>
        <div class="quiz-timer" id="quizTimer">${Icons.clock} <span id="timerDisplay">${Utils.formatTime(this.timer)}</span></div>
      </div>
      <div class="quiz-progress-bar"><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div></div>
      <div class="quiz-question-card">
        <div class="quiz-question-number">Question ${this.current + 1}</div>
        <div class="quiz-question-text">${q.q}</div>
        <div class="quiz-options">${q.opts.map((o, i) => `
          <div class="quiz-option${this.selected === i ? ' selected' : ''}" onclick="QuizPage.selectOption(${i})" id="opt${i}">
            <div class="quiz-option-letter">${String.fromCharCode(65 + i)}</div>
            <div class="quiz-option-text">${o}</div>
          </div>`).join('')}
        </div>
      </div>
      <div class="quiz-actions">
        <button class="btn btn-ghost" onclick="QuizPage.skipQuestion()">Skip</button>
        <button class="btn btn-primary" onclick="QuizPage.nextQuestion()" ${this.selected === -1 ? 'disabled style="opacity:0.5;pointer-events:none"' : ''}>
          ${this.current === this.quizData.length - 1 ? 'Finish Quiz' : 'Next Question →'}
        </button>
      </div>
    </div>`;
  },

  renderResults() {
    const pct = Math.round((this.score / this.quizData.length) * 100);
    const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚';
    const msg = pct >= 80 ? 'Excellent work!' : pct >= 60 ? 'Good effort!' : 'Keep practicing!';
    const xpEarned = this.score * 15;
    return `<div class="quiz-results">
      <div class="results-xp-earned">⚡ +${xpEarned} XP Earned!</div>
      <div class="results-score-ring">${Utils.progressRing(pct, 120, 6)}</div>
      <h2 class="results-title">${emoji} ${msg}</h2>
      <p class="results-subtitle">You scored ${this.score} out of ${this.quizData.length} questions</p>
      <div class="results-stats">
        <div class="results-stat"><div class="results-stat-value text-success">${this.score}</div><div class="results-stat-label">Correct</div></div>
        <div class="results-stat"><div class="results-stat-value text-danger">${this.quizData.length - this.score}</div><div class="results-stat-label">Incorrect</div></div>
        <div class="results-stat"><div class="results-stat-value">${Utils.formatTime(300 - this.timer)}</div><div class="results-stat-label">Time Taken</div></div>
      </div>
      <div class="results-actions">
        <button class="btn btn-primary" onclick="QuizPage.restart()">Try Again</button>
        <button class="btn btn-secondary" onclick="App.navigate('dashboard')">Back to Dashboard</button>
      </div>
    </div>`;
  },

  afterRender() {
    if (this.state === 'active') this.startTimer();
    if (this.state === 'results') { Utils.confetti(); }
  },

  startQuiz() {
    this.state = 'active'; this.current = 0; this.score = 0;
    this.selected = -1; this.timer = 300; this.answers = [];
    App.renderPage('quiz');
  },

  selectOption(i) {
    this.selected = i;
    Utils.$$('.quiz-option').forEach((o, idx) => o.classList.toggle('selected', idx === i));
    Utils.$('.quiz-actions .btn-primary').style.opacity = '1';
    Utils.$('.quiz-actions .btn-primary').style.pointerEvents = 'auto';
  },

  nextQuestion() {
    if (this.selected === -1) return;
    if (this.selected === this.quizData[this.current].correct) this.score++;
    this.answers.push(this.selected);
    this.selected = -1;
    if (this.current < this.quizData.length - 1) {
      this.current++;
      App.renderPage('quiz');
    } else {
      this.finishQuiz();
    }
  },

  skipQuestion() {
    this.answers.push(-1);
    this.selected = -1;
    if (this.current < this.quizData.length - 1) { this.current++; App.renderPage('quiz'); }
    else this.finishQuiz();
  },

  finishQuiz() {
    clearInterval(this.timerInterval);
    this.state = 'results';
    const xp = Utils.get('xp', 0);
    Utils.set('xp', xp + this.score * 15);
    App.renderPage('quiz');
  },

  startTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timer--;
      const display = Utils.$('#timerDisplay');
      const timerEl = Utils.$('#quizTimer');
      if (display) display.textContent = Utils.formatTime(this.timer);
      if (this.timer <= 60 && timerEl) timerEl.className = 'quiz-timer warning';
      if (this.timer <= 30 && timerEl) timerEl.className = 'quiz-timer danger';
      if (this.timer <= 0) this.finishQuiz();
    }, 1000);
  },

  restart() {
    this.state = 'start'; App.renderPage('quiz');
  }
};
