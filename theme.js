const THEME_PALETTES = {
  orange: {
    '--primary-color': '#e65100',
    '--bg-color': '#fff3e0',
    '--card-bg': '#ffffff',
    '--text-color': '#3e2723',
    '--border-color': '#ffe0b2',
    '--accent-info': '#fff8e1'
  },
  yellow: {
    '--primary-color': '#f57f17',
    '--bg-color': '#fffde7',
    '--card-bg': '#ffffff',
    '--text-color': '#332701',
    '--border-color': '#fff9c4',
    '--accent-info': '#fffde7'
  },
  green: {
    '--primary-color': '#2e7d32',
    '--bg-color': '#f1f8e9',
    '--card-bg': '#ffffff',
    '--text-color': '#1b5e20',
    '--border-color': '#c8e6c9',
    '--accent-info': '#e8f5e9'
  },
  black: {
    '--primary-color': '#4dabf7',
    '--bg-color': '#121212',
    '--card-bg': '#1e1e1e',
    '--text-color': '#e0e0e0',
    '--border-color': '#444444',
    '--accent-info': '#2a2a2a'
  },
  purple: {
    '--primary-color': '#6f42c1',
    '--bg-color': '#f3e8ff',
    '--card-bg': '#ffffff',
    '--text-color': '#3b0764',
    '--border-color': '#d8b4fe',
    '--accent-info': '#faf5ff'
  },
  blue: {
    '--primary-color': '#0056b3',
    '--bg-color': '#f4f7f9',
    '--card-bg': '#ffffff',
    '--text-color': '#333333',
    '--border-color': '#cccccc',
    '--accent-info': '#f0f7ff'
  }
};

const HW_STATUS = {
  ALL_CORRECT: '全對',
  MISSING: '欠交',
  NEED_FIX: '要改正',
  ABSENT: '缺席',
  POSTPONED: '申請延期'
};

let tempSelectedTheme = 'blue';
let tempSelectedFont = '15px';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applySavedTheme() {
  const theme = localStorage.getItem('homework_theme') || 'blue';
  const fontSize = localStorage.getItem('homework_font_size') || '15px';
  const root = document.documentElement;
  const palette = THEME_PALETTES[theme] || THEME_PALETTES.blue;

  root.style.setProperty('--base-font-size', fontSize);
  Object.keys(palette).forEach(prop => {
    root.style.setProperty(prop, palette[prop]);
  });
}

function openThemeModal() {
  tempSelectedTheme = localStorage.getItem('homework_theme') || 'blue';
  tempSelectedFont = localStorage.getItem('homework_font_size') || '15px';
  selectThemeBtn(tempSelectedTheme);
  selectFontBtn(tempSelectedFont);
  const modal = document.getElementById('themeModal');
  if (modal) modal.style.display = 'flex';
}

function selectThemeBtn(theme) {
  tempSelectedTheme = theme;
  document.querySelectorAll('#colorBtnGroup .option-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-theme') === theme);
  });
}

function selectFontBtn(size) {
  tempSelectedFont = size;
  document.querySelectorAll('#fontBtnGroup .option-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-size') === size);
  });
}

function closeThemeModal() {
  const modal = document.getElementById('themeModal');
  if (modal) modal.style.display = 'none';
}

function saveThemeSettings() {
  localStorage.setItem('homework_theme', tempSelectedTheme);
  localStorage.setItem('homework_font_size', tempSelectedFont);
  applySavedTheme();
  closeThemeModal();
}

function navigateToPage(targetPage, replaceCurrent = false) {
  const cur = window.location.pathname;
  const url = window.location.origin + cur.substring(0, cur.lastIndexOf('/') + 1) + targetPage;
  if (replaceCurrent) window.location.replace(url);
  else window.location.href = url;
}

function getThemeModalHtml(buttonLabel = '💾 儲存設定') {
  return `
    <div class="modal-overlay" id="themeModal" onclick="if(event.target===this)closeThemeModal()">
      <div class="modal-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
          <h3 style="margin:0;">⚙️ 個人化介面設定</h3>
          <span onclick="closeThemeModal()" style="cursor:pointer; font-weight:bold;">✕</span>
        </div>
        <div style="margin-bottom:20px;">
          <label style="font-weight:bold;">🎨 顏色主題：</label>
          <div class="option-btn-grid" id="colorBtnGroup">
            <button type="button" class="option-btn color-btn" data-theme="blue" onclick="selectThemeBtn('blue')">💙 藍色</button>
            <button type="button" class="option-btn color-btn" data-theme="orange" onclick="selectThemeBtn('orange')">🧡 橙色</button>
            <button type="button" class="option-btn color-btn" data-theme="yellow" onclick="selectThemeBtn('yellow')">💛 黃色</button>
            <button type="button" class="option-btn color-btn" data-theme="green" onclick="selectThemeBtn('green')">💚 綠色</button>
            <button type="button" class="option-btn color-btn" data-theme="black" onclick="selectThemeBtn('black')">🖤 黑色</button>
            <button type="button" class="option-btn color-btn" data-theme="purple" onclick="selectThemeBtn('purple')">💜 紫色</button>
          </div>
        </div>
        <div style="margin-bottom:25px;">
          <label style="font-weight:bold;">🔤 字體大小：</label>
          <div class="option-btn-grid" style="grid-template-columns: repeat(2, 1fr);" id="fontBtnGroup">
            <button type="button" class="option-btn font-btn" data-size="13px" onclick="selectFontBtn('13px')">小 (13px)</button>
            <button type="button" class="option-btn font-btn" data-size="15px" onclick="selectFontBtn('15px')">標準 (15px)</button>
            <button type="button" class="option-btn font-btn" data-size="18px" onclick="selectFontBtn('18px')">大 (18px)</button>
            <button type="button" class="option-btn font-btn" data-size="21px" onclick="selectFontBtn('21px')">特大 (21px)</button>
          </div>
        </div>
        <button type="button" onclick="saveThemeSettings()" style="width:100%; padding:12px; background:var(--primary-color); color:white; border:none; border-radius:8px; font-weight:bold; font-size:1.05em; cursor:pointer;">${escapeHtml(buttonLabel)}</button>
      </div>
    </div>`;
}
