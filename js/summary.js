// ============================================
// AI Summary Page
// ============================================

const SummaryPage = {
  activeTab: 'short',

  render() {
    return `
    <div class="summary-header">
      <div><h1 class="section-title">AI Summary</h1><p class="section-subtitle">AI-generated summary of your notes</p></div>
      <div class="summary-actions">
        <button class="btn btn-secondary btn-sm" onclick="SummaryPage.copy()"> ${Icons.copy} Copy</button>
        <button class="btn btn-secondary btn-sm"> ${Icons.download} Download</button>
      </div>
    </div>

    <div class="source-info">${Icons.file} <span>Physics Chapter 5 — Thermodynamics.pdf</span></div>

    <div class="summary-tabs">
      <div class="tabs">
        <div class="tab active" data-tab="short" onclick="SummaryPage.switchTab('short')">Short Summary</div>
        <div class="tab" data-tab="detailed" onclick="SummaryPage.switchTab('detailed')">Detailed</div>
        <div class="tab" data-tab="bullets" onclick="SummaryPage.switchTab('bullets')">Bullet Points</div>
      </div>
    </div>

    <div class="summary-content" id="summaryContent"></div>

    <div class="section-header" style="margin-top:var(--space-8)">
      <h2 class="section-title">Key Concepts</h2>
    </div>
    <div class="concepts-grid">
      <div class="concept-card"><div class="concept-title">First Law of Thermodynamics</div><div class="concept-text">Energy cannot be created or destroyed, only transformed from one form to another. ΔU = Q − W</div></div>
      <div class="concept-card"><div class="concept-title">Second Law of Thermodynamics</div><div class="concept-text">The total entropy of an isolated system can only increase over time, approaching maximum at equilibrium.</div></div>
      <div class="concept-card"><div class="concept-title">Carnot Engine</div><div class="concept-text">An idealized heat engine with maximum possible efficiency operating between two thermal reservoirs.</div></div>
      <div class="concept-card"><div class="concept-title">Entropy</div><div class="concept-text">A measure of disorder or randomness in a system. Defined as dS = δQ/T for reversible processes.</div></div>
    </div>`;
  },

  contents: {
    short: `<div class="summary-card"><div class="summary-text"><p>This chapter covers the fundamental laws of thermodynamics, focusing on energy conservation, entropy, and heat engine efficiency. Key topics include the First and Second Laws, Carnot cycles, and practical applications in engineering systems.</p><p>The chapter establishes the relationship between heat, work, and internal energy, and introduces the concept of entropy as a measure of system disorder. Students should focus on understanding state functions and path-dependent quantities.</p></div></div>`,
    detailed: `<div class="summary-card"><div class="summary-text"><h3>Introduction to Thermodynamics</h3><p>Thermodynamics is the branch of physics dealing with heat, work, temperature, and energy. The fundamental laws describe how energy moves and transforms within physical systems.</p><h3>The First Law</h3><p>The first law states that energy is conserved in all thermodynamic processes. The internal energy change (ΔU) equals heat added (Q) minus work done (W) by the system: ΔU = Q − W. This law establishes energy conservation as a fundamental principle.</p><h3>The Second Law</h3><p>The second law introduces the concept of entropy and states that natural processes tend to move toward a state of greater disorder. It defines the direction of spontaneous processes and places limits on the efficiency of heat engines.</p><h3>Heat Engines & Carnot Cycle</h3><p>The Carnot engine represents the theoretical maximum efficiency for a heat engine operating between two temperatures. The efficiency is given by η = 1 − T_cold/T_hot. No real engine can exceed this efficiency.</p></div></div>`,
    bullets: `<div class="summary-card"><div class="summary-text"><ul><li>Thermodynamics deals with the relationships between heat, work, temperature, and energy in physical systems</li><li>The First Law (ΔU = Q − W) establishes conservation of energy as a fundamental principle</li><li>Internal energy is a state function — independent of the path taken to reach a state</li><li>The Second Law states that entropy of an isolated system always increases or remains constant</li><li>Entropy (S) measures the disorder or randomness of a system: dS = δQ/T</li><li>The Carnot cycle defines the maximum theoretical efficiency: η = 1 − T_cold/T_hot</li><li>No real heat engine can be more efficient than a Carnot engine operating between the same temperatures</li><li>Isothermal processes occur at constant temperature; adiabatic processes involve no heat transfer</li></ul></div></div>`
  },

  afterRender() {
    this.switchTab('short');
  },

  switchTab(tab) {
    this.activeTab = tab;
    Utils.$$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    Utils.html('#summaryContent', this.contents[tab]);
  },

  copy() {
    const text = Utils.$('#summaryContent')?.innerText || '';
    navigator.clipboard?.writeText(text);
    Utils.toast('Summary copied to clipboard!', 'success');
  }
};
