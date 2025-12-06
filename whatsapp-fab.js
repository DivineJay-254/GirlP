// WhatsApp Floating Action Button (FAB)
// Handles initialization, animations, and interactions

(function() {
  const WHATSAPP_PHONE = '254116000415'; // WhatsApp number without + prefix
  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}`;

  /**
   * Initialize WhatsApp FAB on page load
   */
  function initWhatsAppFAB() {
    // Check if FAB already exists
    if (document.querySelector('.whatsapp-fab')) {
      return;
    }

    // Create FAB element
    const fab = document.createElement('a');
    fab.className = 'whatsapp-fab';
    fab.href = WHATSAPP_URL;
    fab.target = '_blank';
    fab.rel = 'noopener noreferrer';
    fab.title = 'Chat on WhatsApp';
    fab.setAttribute('aria-label', 'Chat on WhatsApp');

    // Create SVG icon - WhatsApp logo
    fab.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.561 1.102 3.639L3.24 19.45c-.381.899.113 1.91 1.052 2.291.328.14.743.171 1.052 0l3.286-1.313c1.079.743 2.343 1.148 3.654 1.148 3.185 0 5.768-2.557 5.769-5.431.002-1.442-.395-2.802-1.149-3.987 1.144-1.175 1.844-2.715 1.844-4.404 0-3.18-2.584-5.766-5.766-5.766zm3.392 8.244c.03 2.6-2.093 4.761-4.865 4.761-1.104 0-2.13-.338-3.01-.954l-.21-.13-2.995 1.087.772-2.382-.143-.23c-.646-.99-1.02-2.121-1.02-3.287 0-2.619 2.134-4.802 4.76-4.802 1.26 0 2.457.505 3.368 1.44l.214.209 2.555-.826c-.39.987-.849 1.916-1.426 2.734zm-5.092-7.378c-.393 0-.779.122-1.114.356-.667.474-1.55.474-2.216 0-.547-.388-1.203-.388-1.75 0-.547.388-1.203.388-1.75 0-.667.474-1.549.474-2.216 0-.335-.234-.721-.356-1.114-.356-.393 0-.779.122-1.114.356-.667.474-1.55.474-2.216 0-.547-.388-1.203-.388-1.75 0 .547.388 1.203.388 1.75 0 .667-.474 1.549-.474 2.216 0 .335.234.721.356 1.114.356" />
      </svg>
    `;

    // Add to page
    document.body.appendChild(fab);

    // Add event listeners
    fab.addEventListener('mouseenter', () => fab.classList.add('hover'));
    fab.addEventListener('mouseleave', () => fab.classList.remove('hover'));
    
    fab.addEventListener('click', (e) => {
      fab.classList.add('clicked');
      setTimeout(() => fab.classList.remove('clicked'), 600);
    });

    // Fade in animation
    requestAnimationFrame(() => {
      fab.classList.add('visible');
    });
  }

  /**
   * Toggle dark mode for FAB
   */
  function updateFABTheme() {
    const fab = document.querySelector('.whatsapp-fab');
    if (!fab) return;

    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark' ||
                       window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (isDarkMode) {
      fab.classList.add('dark-mode');
    } else {
      fab.classList.remove('dark-mode');
    }
  }

  // Initialize FAB when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWhatsAppFAB);
  } else {
    initWhatsAppFAB();
  }

  // Listen for theme changes
  window.addEventListener('themechange', updateFABTheme);
  
  // Watch for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateFABTheme);
})();
