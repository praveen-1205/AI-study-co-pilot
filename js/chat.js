// ============================================
// AI Chat Page
// ============================================

const ChatPage = {
  messages: [
    { role: 'ai', text: "Hi! I'm your AI Study Assistant. 👋 Ask me anything about your notes, concepts, or exam topics. I'm here to help!", time: '10:00 AM' }
  ],
  histories: [
    { title: 'Thermodynamics Doubt', time: 'Today' },
    { title: 'Newton\'s Laws Explained', time: 'Yesterday' },
    { title: 'Organic Chemistry Help', time: '2 days ago' },
    { title: 'Integration Problems', time: '3 days ago' },
  ],

  render() {
    return `<div class="chat-layout">
      <div class="chat-history" id="chatHistory">
        <div class="chat-history-header">
          <span class="chat-history-title">Chat History</span>
          <button class="btn btn-icon btn-ghost btn-sm" data-tooltip="New Chat">${Icons.plus}</button>
        </div>
        <div class="chat-history-list">
          ${this.histories.map((h, i) => `
            <div class="chat-history-item${i === 0 ? ' active' : ''}">
              ${Icons.chat}
              <div><div class="chat-history-text">${h.title}</div><div class="chat-history-time">${h.time}</div></div>
            </div>`).join('')}
        </div>
      </div>
      <div class="chat-main">
        <div class="chat-main-header">
          <div class="chat-ai-avatar">${Icons.brain}</div>
          <div>
            <div class="chat-ai-name">StudyPilot AI</div>
            <div class="chat-ai-status">Online</div>
          </div>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-input-area">
          <div class="chat-input-wrapper">
            <button class="chat-input-btn">${Icons.mic}</button>
            <input type="text" class="chat-input" id="chatInput" placeholder="Ask me anything..." onkeydown="if(event.key==='Enter')ChatPage.sendMessage()">
            <button class="chat-input-btn send" onclick="ChatPage.sendMessage()">${Icons.send}</button>
          </div>
          <div class="chat-input-hint">Press Enter to send • AI responses are simulated</div>
        </div>
      </div>
    </div>`;
  },

  afterRender() {
    this.renderMessages();
  },

  renderMessages() {
    const container = Utils.$('#chatMessages');
    container.innerHTML = this.messages.map(m => {
      if (m.role === 'ai') {
        return `<div class="chat-message ai">
          <div class="chat-message-avatar">${Icons.brain}</div>
          <div><div class="chat-message-bubble">${m.text}</div><div class="chat-message-time">${m.time}</div></div>
        </div>`;
      }
      return `<div class="chat-message user">
        <div class="chat-message-avatar">U</div>
        <div><div class="chat-message-bubble">${m.text}</div><div class="chat-message-time">${m.time}</div></div>
      </div>`;
    }).join('');
    container.scrollTop = container.scrollHeight;
  },

  sendMessage() {
    const input = Utils.$('#chatInput');
    const text = input.value.trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    this.messages.push({ role: 'user', text, time: now });
    input.value = '';
    this.renderMessages();

    // Show typing
    const container = Utils.$('#chatMessages');
    const typing = document.createElement('div');
    typing.className = 'chat-typing';
    typing.innerHTML = `<div class="chat-message-avatar" style="background:linear-gradient(135deg,var(--color-accent),var(--color-accent-light));color:white;width:28px;height:28px;border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center">${Icons.brain}</div><div class="typing-dots"><span></span><span></span><span></span></div>`;
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const responses = [
        "That's a great question! The key concept here is understanding how energy transforms between different forms. In thermodynamics, we track these changes using state functions like internal energy and enthalpy.",
        "Let me break this down for you. Think of it like a bank account — energy going in (heat) minus energy going out (work) equals the change in your balance (internal energy). This is the First Law in simple terms!",
        "Good thinking! To solve this, you'd want to apply the formula η = 1 − T_cold/T_hot. Remember, temperatures must be in Kelvin for this to work correctly.",
        "That's a common confusion. The key difference is: isothermal = constant temperature (heat flows freely), adiabatic = no heat exchange (temperature changes instead). Both are idealized processes.",
        "I'd recommend focusing on understanding the fundamentals first — the three laws of thermodynamics form the foundation. Once you grasp those, problems become much more intuitive!"
      ];
      this.messages.push({ role: 'ai', text: Utils.pick(responses), time: now });
      this.renderMessages();
    }, 1500);
  }
};
