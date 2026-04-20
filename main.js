// ThemeToggle - Global Theme State Management
// Demonstrates: Global state, CSS variables, localStorage persistence

class ThemeToggle {
  constructor() {
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.themes = ['light', 'dark', 'ocean', 'forest'];
    
    this.init();
  }
  
  init() {
    this.applyTheme(this.currentTheme);
    this.bindEvents();
  }
  
  bindEvents() {
    const buttons = document.querySelectorAll('.theme-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        this.setTheme(theme);
      });
    });
  }
  
  setTheme(theme) {
    if (!this.themes.includes(theme)) return;
    
    this.currentTheme = theme;
    this.applyTheme(theme);
    this.saveTheme(theme);
    this.updateActiveButton(theme);
  }
  
  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update meta theme-color for mobile
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const colors = {
        light: '#ffffff',
        dark: '#1a1a2e',
        ocean: '#e3f2fd',
        forest: '#e8f5e9'
      };
      metaTheme.setAttribute('content', colors[theme]);
    }
  }
  
  updateActiveButton(theme) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
  }
  
  saveTheme(theme) {
    localStorage.setItem('theme', theme);
  }
  
  getCurrentTheme() {
    return this.currentTheme;
  }
}

// Initialize
const themeToggle = new ThemeToggle();
