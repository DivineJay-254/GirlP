/**
 * Toast Notification System
 * Lightweight notification component for user feedback
 */

class ToastNotification {
  constructor() {
    this.container = null;
    this.init();
  }

  init() {
    // Create container if it doesn't exist
    if (!document.querySelector('.toast-container')) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    } else {
      this.container = document.querySelector('.toast-container');
    }
  }

  /**
   * Show a toast notification
   * @param {string} message - Notification message
   * @param {string} type - 'success', 'error', 'warning', 'info'
   * @param {number} duration - Duration in milliseconds (0 = no auto-dismiss)
   */
  show(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    this.container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.offsetHeight; // Force reflow
    });

    // Auto dismiss
    if (duration > 0) {
      setTimeout(() => this.hide(toast), duration);
    }

    return toast;
  }

  hide(toastElement) {
    toastElement.classList.add('hide');
    setTimeout(() => {
      toastElement.remove();
    }, 300);
  }

  success(message, duration = 3000) {
    return this.show(message, 'success', duration);
  }

  error(message, duration = 4000) {
    return this.show(message, 'error', duration);
  }

  warning(message, duration = 3500) {
    return this.show(message, 'warning', duration);
  }

  info(message, duration = 3000) {
    return this.show(message, 'info', duration);
  }
}

// Global toast instance
window.toast = new ToastNotification();

/**
 * Page visibility and live indicator
 */
class LiveIndicator {
  constructor() {
    this.indicator = null;
    this.init();
  }

  init() {
    // Listen for visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.hide();
      } else {
        this.show();
      }
    });
  }

  show() {
    if (!this.indicator) {
      this.indicator = document.createElement('div');
      this.indicator.className = 'live-indicator';
      this.indicator.innerHTML = `
        <span class="live-dot"></span>
        <span class="live-text">Live</span>
      `;
    }
  }

  hide() {
    if (this.indicator) {
      this.indicator.remove();
      this.indicator = null;
    }
  }
}

// Initialize live indicator
window.liveIndicator = new LiveIndicator();

/**
 * Theme Manager for Dark Mode
 */
class ThemeManager {
  constructor() {
    this.theme = this.getStoredTheme() || this.getSystemTheme();
    this.init();
  }

  getStoredTheme() {
    return localStorage.getItem('theme');
  }

  getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  init() {
    this.applyTheme(this.theme);
    this.createThemeToggle();

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!this.getStoredTheme()) {
        this.applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  createThemeToggle() {
    // Check if toggle already exists
    if (document.querySelector('.theme-toggle')) {
      return;
    }

    // Create theme toggle button
    const toggle = document.createElement('button');
    toggle.className = `theme-toggle ${this.theme === 'dark' ? 'dark' : ''}`;
    toggle.setAttribute('aria-label', 'Toggle dark mode');
    toggle.setAttribute('title', 'Toggle dark mode');

    // Moon icon for light mode (click to go dark)
    // Sun icon for dark mode (click to go light)
    toggle.innerHTML = this.theme === 'dark' ? `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    ` : `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;

    toggle.addEventListener('click', () => this.toggle());

    // Add to navbar collapse if exists, otherwise add to body
    const navCollapse = document.querySelector('.navbar-collapse');
    if (navCollapse) {
      const navbarNav = navCollapse.querySelector('.navbar-nav');
      if (navbarNav) {
        navbarNav.appendChild(toggle);
        return;
      }
    }

    // Fallback: add to navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.appendChild(toggle);
    }
  }

  applyTheme(theme) {
    this.theme = theme;

    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    // Update toggle button icon
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.classList.toggle('dark', theme === 'dark');
      
      // Update icon
      if (theme === 'dark') {
        toggle.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        `;
      } else {
        toggle.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        `;
      }
    }

    // Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
  }

  toggle() {
    const newTheme = this.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Show toast notification
    if (window.toast) {
      window.toast.info(`Switched to ${newTheme} mode`, 2000);
    }
    
    return newTheme;
  }

  getDarkMode() {
    return this.theme === 'dark';
  }
}

// Global theme manager
window.themeManager = new ThemeManager();

/**
 * Auto-refresh for specific UI sections
 */
class UIAutoRefresh {
  constructor(selector, interval = 5000) {
    this.selector = selector;
    this.interval = interval;
    this.timerId = null;
  }

  start(callback) {
    if (this.timerId) return;

    this.timerId = setInterval(() => {
      const elements = document.querySelectorAll(this.selector);
      elements.forEach(callback);
    }, this.interval);
  }

  stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

// Example usage for stats/counters
window.UIAutoRefresh = UIAutoRefresh;

/**
 * Smooth scroll behavior
 */
function smoothScroll(target) {
  document.querySelector(target)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

window.smoothScroll = smoothScroll;

/**
 * Ripple effect for buttons
 */
function addRippleEffect() {
  const buttons = document.querySelectorAll('button, a.btn-gradient, .whatsapp-fab');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      // Remove existing ripples
      const existingRipple = this.querySelector('.ripple');
      if (existingRipple) {
        existingRipple.remove();
      }

      this.appendChild(ripple);
    });
  });
}

// Initialize ripple effect on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addRippleEffect);
} else {
  addRippleEffect();
}
