// ============================================
// Study Planner Page
// ============================================

const PlannerPage = {
  examDate: Utils.get('examDate', null),
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear(),
  selectedDay: new Date().getDate(),

  tasks: [
    { title: 'Revise Thermodynamics Ch.5', subject: 'Physics', time: '9:00 AM', done: true },
    { title: 'Practice integration problems', subject: 'Mathematics', time: '11:00 AM', done: false },
    { title: 'Read Organic Chemistry notes', subject: 'Chemistry', time: '2:00 PM', done: false },
    { title: 'Solve previous year papers', subject: 'Physics', time: '4:00 PM', done: false },
    { title: 'Review biology diagrams', subject: 'Biology', time: '6:00 PM', done: false },
  ],

  render() {
    if (!this.examDate) return this.renderSetup();

    const daysLeft = Math.max(0, Math.ceil((new Date(this.examDate) - Date.now()) / 86400000));
    return `
    <div class="planner-header-row">
      <div><h1 class="section-title">Study Planner</h1><p class="section-subtitle">Your personalized study schedule</p></div>
      <div class="planner-exam-info">
        <div class="planner-countdown"><div class="planner-countdown-value">${daysLeft}</div><div class="planner-countdown-label">Days to Exam</div></div>
        <div class="divider" style="width:1px;height:40px;margin:0 var(--space-3)"></div>
        <div><div style="font-size:var(--fs-sm);color:var(--color-text-secondary)">Exam Date</div><div style="font-weight:var(--fw-semi)">${Utils.formatDate(this.examDate)}</div></div>
      </div>
    </div>

    <div class="planner-layout">
      <div class="calendar-card">${this.renderCalendar()}</div>
      <div class="tasks-panel">
        <div class="card-header"><h3 class="card-title">Today's Tasks</h3><span class="badge badge-accent">${this.tasks.filter(t=>t.done).length}/${this.tasks.length}</span></div>
        <div class="progress-bar" style="margin-bottom:var(--space-4)"><div class="progress-fill" style="width:${(this.tasks.filter(t=>t.done).length/this.tasks.length)*100}%"></div></div>
        ${this.tasks.map((t, i) => `
          <div class="task-card${t.done?' completed':''}" style="animation-delay:${i*60}ms">
            <div class="task-checkbox${t.done?' checked':''}" onclick="PlannerPage.toggleTask(${i})"></div>
            <div class="task-info"><div class="task-title">${t.title}</div><div class="task-subject">${t.subject}</div></div>
            <div class="task-time">${t.time}</div>
          </div>`).join('')}
      </div>
    </div>`;
  },

  renderSetup() {
    return `<div class="exam-date-setup">
      <div style="font-size:3rem;margin-bottom:var(--space-6)">📅</div>
      <h2>Set Your Exam Date</h2>
      <p>We'll create a personalized study plan based on your exam schedule</p>
      <div class="exam-date-form">
        <input type="date" class="input" id="examDateInput" min="${new Date().toISOString().split('T')[0]}">
        <button class="btn btn-primary" onclick="PlannerPage.setExamDate()">Create Plan</button>
      </div>
    </div>`;
  },

  renderCalendar() {
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const first = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const today = new Date();

    let days = '';
    // Previous month padding
    const prevDays = new Date(this.currentYear, this.currentMonth, 0).getDate();
    for (let i = first - 1; i >= 0; i--) days += `<div class="calendar-day other-month">${prevDays - i}</div>`;
    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = d === today.getDate() && this.currentMonth === today.getMonth() && this.currentYear === today.getFullYear();
      const hasTasks = [3,5,7,10,12,14,15,17,19,21,23,25,27,29].includes(d);
      const isExam = this.examDate && d === new Date(this.examDate).getDate() && this.currentMonth === new Date(this.examDate).getMonth();
      days += `<div class="calendar-day${isToday?' today':''}${hasTasks?' has-tasks':''}${isExam?' exam-day':''}">${d}</div>`;
    }
    // Next month padding
    const total = first + daysInMonth;
    for (let i = 1; i <= (42 - total); i++) days += `<div class="calendar-day other-month">${i}</div>`;

    return `
      <div class="calendar-header">
        <h3 class="calendar-title">${months[this.currentMonth]} ${this.currentYear}</h3>
        <div class="calendar-nav">
          <button class="calendar-nav-btn" onclick="PlannerPage.prevMonth()">${Icons.chevronLeft}</button>
          <button class="calendar-nav-btn" onclick="PlannerPage.nextMonth()">${Icons.chevronRight}</button>
        </div>
      </div>
      <div class="calendar-weekdays">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<div class="calendar-weekday">${d}</div>`).join('')}</div>
      <div class="calendar-days">${days}</div>`;
  },

  afterRender() {},

  setExamDate() {
    const input = Utils.$('#examDateInput');
    if (!input.value) { Utils.toast('Please select a date', 'warning'); return; }
    this.examDate = input.value;
    Utils.set('examDate', this.examDate);
    Utils.toast('Study plan created!', 'success');
    App.renderPage('planner');
  },

  prevMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) { this.currentMonth = 11; this.currentYear--; }
    Utils.html(Utils.$('.calendar-card'), this.renderCalendar());
  },

  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) { this.currentMonth = 0; this.currentYear++; }
    Utils.html(Utils.$('.calendar-card'), this.renderCalendar());
  },

  toggleTask(i) {
    this.tasks[i].done = !this.tasks[i].done;
    if (this.tasks[i].done) {
      Utils.set('xp', Utils.get('xp', 0) + 10);
      Utils.toast('+10 XP! Task completed ✓', 'success');
    }
    App.renderPage('planner');
  }
};
