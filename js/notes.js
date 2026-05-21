// ============================================
// Notes Upload Page
// ============================================

const NotesPage = {
  files: [],

  render() {
    return `
    <div class="section-header">
      <div><h1 class="section-title">Upload Notes</h1><p class="section-subtitle">Upload your study materials and let AI process them</p></div>
    </div>

    <div class="upload-zone" id="uploadZone">
      <div class="upload-zone-content">
        <div class="upload-icon">${Icons.upload}</div>
        <h3 class="upload-title">Drag & Drop your files here</h3>
        <p class="upload-subtitle">or click to browse from your device</p>
        <div class="upload-formats">
          <span class="upload-format-tag">PDF</span>
          <span class="upload-format-tag">PNG</span>
          <span class="upload-format-tag">JPG</span>
          <span class="upload-format-tag">TXT</span>
          <span class="upload-format-tag">DOCX</span>
        </div>
      </div>
      <input type="file" id="fileInput" multiple accept=".pdf,.png,.jpg,.jpeg,.txt,.docx" style="display:none">
    </div>

    <div class="file-list" id="fileList"></div>

    <div class="process-area hidden" id="processArea">
      <div class="process-info">
        <div class="process-info-icon">${Icons.sparkles}</div>
        <div class="process-text">
          <h3>Ready to process with AI</h3>
          <p>Generate summaries, questions, and flashcards</p>
        </div>
      </div>
      <button class="btn btn-primary btn-lg" id="processBtn" onclick="NotesPage.processFiles()">
        ${Icons.brain} Process with AI
      </button>
    </div>

    <div class="processing-overlay hidden" id="processingState">
      <div class="processing-animation">
        <div class="processing-ring"></div>
        <div class="processing-inner">🧠</div>
      </div>
      <h3 class="processing-title">AI is processing your notes...</h3>
      <p class="processing-subtitle">This usually takes a few seconds</p>
      <div class="processing-steps">
        <div class="processing-step" id="step1"><span class="processing-step-icon">○</span> Reading document content</div>
        <div class="processing-step" id="step2"><span class="processing-step-icon">○</span> Extracting key concepts</div>
        <div class="processing-step" id="step3"><span class="processing-step-icon">○</span> Generating summary</div>
        <div class="processing-step" id="step4"><span class="processing-step-icon">○</span> Creating practice questions</div>
      </div>
    </div>`;
  },

  afterRender() {
    this.files = [];
    const zone = Utils.$('#uploadZone');
    const input = Utils.$('#fileInput');

    zone.addEventListener('click', () => input.click());
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('drag-over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      this.addFiles(e.dataTransfer.files);
    });
    input.addEventListener('change', e => this.addFiles(e.target.files));
  },

  addFiles(fileList) {
    [...fileList].forEach(f => {
      this.files.push({ name: f.name, size: f.size, type: f.type });
    });
    this.renderFiles();
  },

  renderFiles() {
    const list = Utils.$('#fileList');
    const area = Utils.$('#processArea');
    if (!this.files.length) { list.innerHTML = ''; area.classList.add('hidden'); return; }

    area.classList.remove('hidden');
    list.innerHTML = this.files.map((f, i) => {
      const ext = f.name.split('.').pop().toLowerCase();
      const typeMap = { pdf: 'pdf', png: 'image', jpg: 'image', jpeg: 'image', txt: 'text', docx: 'doc' };
      const icons = { pdf: '📕', image: '🖼️', text: '📝', doc: '📘' };
      const t = typeMap[ext] || 'text';
      const size = f.size > 1048576 ? (f.size/1048576).toFixed(1)+'MB' : (f.size/1024).toFixed(0)+'KB';
      return `<div class="file-card">
        <div class="file-icon ${t}">${icons[t]}</div>
        <div class="file-info"><div class="file-name">${f.name}</div><div class="file-meta"><span>${size}</span><span>•</span><span>${ext.toUpperCase()}</span></div></div>
        <div class="file-actions"><button class="file-remove" onclick="NotesPage.removeFile(${i})">${Icons.trash}</button></div>
      </div>`;
    }).join('');
  },

  removeFile(i) {
    this.files.splice(i, 1);
    this.renderFiles();
  },

  processFiles() {
    Utils.$('#uploadZone').classList.add('hidden');
    Utils.$('#fileList').classList.add('hidden');
    Utils.$('#processArea').classList.add('hidden');
    Utils.$('#processingState').classList.remove('hidden');

    const steps = ['step1','step2','step3','step4'];
    steps.forEach((s, i) => {
      setTimeout(() => {
        const el = Utils.$(`#${s}`);
        el.classList.add('active');
        el.querySelector('.processing-step-icon').textContent = '◉';
        if (i > 0) {
          const prev = Utils.$(`#${steps[i-1]}`);
          prev.classList.remove('active');
          prev.classList.add('done');
          prev.querySelector('.processing-step-icon').textContent = '✓';
        }
      }, (i + 1) * 1200);
    });

    setTimeout(() => {
      Utils.$('#step4').classList.remove('active');
      Utils.$('#step4').classList.add('done');
      Utils.$('#step4').querySelector('.processing-step-icon').textContent = '✓';
      Utils.toast('Notes processed successfully!', 'success');
      const xp = Utils.get('xp', 0);
      Utils.set('xp', xp + 50);
      setTimeout(() => App.navigate('summary'), 800);
    }, 5500);
  }
};
