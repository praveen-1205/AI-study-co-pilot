// ============================================
// Analytics Dashboard Page
// ============================================

const AnalyticsPage = {
  render() {
    return `
    <div class="section-header">
      <div><h1 class="section-title">Analytics</h1><p class="section-subtitle">Track your learning progress and performance</p></div>
      <div class="tabs" style="width:auto">
        <div class="tab active">Weekly</div>
        <div class="tab">Monthly</div>
        <div class="tab">All Time</div>
      </div>
    </div>

    <div class="performance-row">
      <div class="perf-card"><div class="perf-card-value text-accent">42h</div><div class="perf-card-label">Study Time</div></div>
      <div class="perf-card"><div class="perf-card-value text-success">76%</div><div class="perf-card-label">Avg Accuracy</div></div>
      <div class="perf-card"><div class="perf-card-value text-warning">18</div><div class="perf-card-label">Quizzes Done</div></div>
      <div class="perf-card"><div class="perf-card-value text-info">156</div><div class="perf-card-label">Questions Solved</div></div>
    </div>

    <div class="analytics-grid">
      <div class="analytics-chart-card">
        <div class="analytics-chart-title">Study Hours</div>
        <div class="analytics-chart"><canvas id="studyHoursChart"></canvas></div>
      </div>
      <div class="analytics-chart-card">
        <div class="analytics-chart-title">Quiz Accuracy</div>
        <div class="analytics-chart"><canvas id="accuracyChart"></canvas></div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-6)">
      <div class="weak-topics-card">
        <h3 class="card-title" style="margin-bottom:var(--space-4)">⚠️ Weak Topics</h3>
        <div class="weak-topic-item"><div class="weak-topic-rank">1</div><div class="weak-topic-info"><div class="weak-topic-name">Organic Chemistry</div><div class="weak-topic-accuracy">42% accuracy</div></div><div class="weak-topic-bar"><div class="progress-bar"><div class="progress-fill progress-fill-danger" style="width:42%"></div></div></div></div>
        <div class="weak-topic-item"><div class="weak-topic-rank">2</div><div class="weak-topic-info"><div class="weak-topic-name">Integration</div><div class="weak-topic-accuracy">55% accuracy</div></div><div class="weak-topic-bar"><div class="progress-bar"><div class="progress-fill progress-fill-warning" style="width:55%"></div></div></div></div>
        <div class="weak-topic-item"><div class="weak-topic-rank">3</div><div class="weak-topic-info"><div class="weak-topic-name">Electromagnetic Waves</div><div class="weak-topic-accuracy">61% accuracy</div></div><div class="weak-topic-bar"><div class="progress-bar"><div class="progress-fill progress-fill-warning" style="width:61%"></div></div></div></div>
      </div>

      <div class="suggestions-card">
        <h3 class="card-title" style="margin-bottom:var(--space-4)">💡 Improvement Tips</h3>
        <div class="suggestion-item"><div class="suggestion-icon">📝</div><div class="suggestion-text"><strong>Focus on Organic Chemistry</strong> — your accuracy dropped 15% this week. Try reviewing reaction mechanisms.</div></div>
        <div class="suggestion-item"><div class="suggestion-icon">⏰</div><div class="suggestion-text"><strong>Study in the morning</strong> — your quiz scores are 23% higher when taken before noon.</div></div>
        <div class="suggestion-item"><div class="suggestion-icon">🔄</div><div class="suggestion-text"><strong>Spaced repetition</strong> — revisit topics from 3+ days ago to strengthen long-term memory.</div></div>
        <div class="suggestion-item"><div class="suggestion-icon">🎯</div><div class="suggestion-text"><strong>Practice more MCQs</strong> — you perform better on descriptive but struggle with multiple choice.</div></div>
      </div>
    </div>`;
  },

  afterRender() {
    setTimeout(() => {
      const c1 = Utils.$('#studyHoursChart');
      const c2 = Utils.$('#accuracyChart');
      if (c1) Utils.drawBarChart(c1,
        [{label:'Mon',value:3},{label:'Tue',value:5},{label:'Wed',value:4},{label:'Thu',value:6},{label:'Fri',value:3.5},{label:'Sat',value:7},{label:'Sun',value:5}],
        ['#7C3AED','#8B5CF6','#7C3AED','#8B5CF6','#7C3AED','#8B5CF6','#7C3AED']
      );
      if (c2) Utils.drawLineChart(c2, [
        { data: [65, 72, 68, 78, 75, 82, 76], color: '#10B981' }
      ]);
    }, 150);
  }
};
