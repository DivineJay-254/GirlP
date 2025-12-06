# Modern Website Features Documentation

## Overview
This document outlines all the modern features implemented on the GPAI website.

---

## 1. Floating WhatsApp Button (FAB)

### Features
- **Location**: Fixed bottom-right corner on all pages
- **Phone Number**: +254116000415
- **Color**: WhatsApp Green (#25D366)
- **Icon**: White WhatsApp icon (SVG)

### Animations & Interactions
- **Fade-in on Load**: Button smoothly fades in with scale animation (0.6s)
- **Hover Effects**: Scale to 1.15x with enhanced shadow
- **Click Bounce**: Bounce animation on click (0.6s)
- **Safe Margins**: Bottom 2rem, Right 2rem (1.5rem on mobile)

### Technical Details
- **File**: `whatsapp-fab.js`
- **CSS**: `modern-ui.css` (`.whatsapp-fab` class)
- **Responsive**: Scales down to 56px on mobile (from 60px desktop)
- **Dark Mode**: Automatically adapts to dark mode with theme changes

### Usage
The WhatsApp FAB is automatically initialized on page load. No additional setup required.

```javascript
// Already available globally
// Click opens: https://wa.me/254116000415
```

---

## 2. Dark Mode Support

### Features
- **Automatic Detection**: Follows system theme (`prefers-color-scheme`)
- **Manual Toggle**: Theme toggle button in navbar
- **Persistent**: User preference stored in localStorage
- **Theme Switcher Icon**: 
  - Moon icon (light mode) → Click to enable dark mode
  - Sun icon (dark mode) → Click to enable light mode

### Color Scheme

#### Light Mode
- Background Primary: `#f0f9ff` (Light cyan)
- Background Secondary: `#ffffff` (White)
- Text Primary: `#0f172a` (Navy)
- Text Secondary: `#475569` (Slate)

#### Dark Mode
- Background Primary: `#0f172a` (Navy)
- Background Secondary: `#1e293b` (Dark slate)
- Text Primary: `#f1f5f9` (Light slate)
- Text Secondary: `#cbd5e1` (Medium slate)

### Implementation
- **CSS Variables**: All colors use CSS custom properties
- **Automatic Switching**: Via `prefers-color-scheme` media query
- **Manual Override**: `data-theme="dark"` attribute on `<html>`
- **localStorage Key**: `theme` (values: 'light' or 'dark')

### Components Affected
- ✅ Navbar
- ✅ Cards and hover states
- ✅ Buttons and badges
- ✅ Section backgrounds
- ✅ Text and borders
- ✅ Shadows (adjusted for readability)
- ✅ WhatsApp FAB

### File Reference
- **CSS**: `modern-ui.css` (lines 1-50)
- **JavaScript**: `notifications.js` (ThemeManager class)

---

## 3. UI Improvements Across Website

### Rounded Corners
- **Cards**: 1.5rem border-radius
- **Buttons**: 0.75rem border-radius
- **FAB**: 50% (circular)
- **Responsive**: Scales down on mobile

### Soft Shadows
- **Shadow Small**: `0 2px 8px rgba(0, 0, 0, 0.06)`
- **Shadow Medium**: `0 8px 24px rgba(0, 0, 0, 0.08)`
- **Shadow Large**: `0 12px 32px rgba(0, 0, 0, 0.12)`
- **Dark Mode**: Shadows adjusted to `rgba(0, 0, 0, 0.3-0.5)`

### Hover Animations
All interactive elements have smooth transitions:
- **Cards**: Scale up and enhanced shadow
- **Buttons**: Move up (translateY) with shadow enhancement
- **Links**: Color fade transitions (0.2-0.3s)
- **Badges**: Scale and background color change

### Transitions
- **Global Transition Time**: 0.3s ease
- **Page Transitions**: Fade-in effect on load
- **Theme Changes**: Smooth 0.3s transition
- **FAB Animations**: 0.6s cubic-bezier for spring effect

---

## 4. Toast Notifications

### Features
- **Auto-dismiss**: Default 3-4 seconds
- **Types**: success, error, warning, info
- **Position**: Top-right corner
- **Animation**: Slide-in from right (0.3s)

### Usage
```javascript
// Global instance: window.toast

// Success notification
toast.success('Operation completed!');

// Error notification
toast.error('Something went wrong', 4000);

// Warning notification
toast.warning('Please confirm', 3500);

// Info notification (default)
toast.info('Here is some information', 3000);

// Manual dismiss (duration=0 means no auto-dismiss)
const notification = toast.show('Manual dismiss', 'info', 0);
// Later...
toast.hide(notification);
```

### Styling
- **Background**: Uses theme colors (var(--card-bg))
- **Border-left**: 4px colored border (success=green, error=red, etc.)
- **Shadow**: Soft shadow from theme variables

### File Reference
- **CSS**: `modern-ui.css` (`.toast-container` and `.toast` classes)
- **JavaScript**: `notifications.js` (ToastNotification class)

---

## 5. Lightweight Real-Time Features

### Auto-Refresh System
```javascript
// Create auto-refresh handler
const refresher = new UIAutoRefresh('.stats-section', 5000); // Refresh every 5s

// Start auto-refresh
refresher.start((element) => {
  // Callback code here
  console.log('Updating:', element);
});

// Stop auto-refresh
refresher.stop();
```

### Live Indicator
```javascript
// Already initialized globally: window.liveIndicator
// Automatically shows/hides based on page visibility
```

### Smooth Scroll
```javascript
// Smooth scroll to any element
smoothScroll('#target-section');
```

---

## 6. Micro-Interactions & Page Transitions

### Fade-in on Page Load
All pages automatically have a fade-in animation when loaded.

### Button Click Feedback
- **Ripple Effect**: Visual ripple animation on button click
- **Bounce Animation**: FAB has spring bounce on click
- **Scale Effects**: Buttons scale up on hover

### Hover Effects
- **Cards**: Lift up (translateY) with shadow enhancement
- **Story Cards**: Border color change with slide animation
- **Feature Grid**: Smooth lift animation on card hover

### Files
- **CSS Animations**: `modern-ui.css` (KeyFrame definitions)
- **JavaScript Interactivity**: `notifications.js` (addRippleEffect function)

---

## 7. File Structure

### New Files Created
1. **whatsapp-fab.js** - WhatsApp FAB initialization and animations
2. **modern-ui.css** - Dark mode variables, FAB styling, UI enhancements
3. **notifications.js** - Toast system, theme manager, auto-refresh

### Modified Files
All 7 HTML files updated with:
- Link to `modern-ui.css` in `<head>`
- Script tags for `notifications.js` and `whatsapp-fab.js` before closing `</body>`

---

## 8. Browser Support

✅ **Chrome/Edge**: Full support  
✅ **Firefox**: Full support  
✅ **Safari**: Full support (iOS 14+)  
✅ **Mobile**: Full responsive support  

---

## 9. Performance Considerations

- **CSS Variables**: Zero runtime overhead
- **Lazy Loading**: FAB loads after DOM ready
- **Event Delegation**: Efficient event handling
- **localStorage**: Minimal storage usage (~20 bytes)
- **Animations**: GPU-accelerated transforms
- **No External Dependencies**: Pure JavaScript and CSS

---

## 10. Accessibility Features

✅ **Keyboard Navigation**: All buttons and links are keyboard accessible  
✅ **Focus Indicators**: Clear focus outlines on interactive elements  
✅ **ARIA Labels**: FAB and theme toggle have descriptive labels  
✅ **Color Contrast**: Meets WCAG standards in both light and dark modes  
✅ **Responsive Text**: Uses clamp() for fluid typography  

---

## 11. Quick Start Guide

### For Users
1. **See the WhatsApp Button**: Located at bottom-right of every page
2. **Toggle Dark Mode**: Click the sun/moon icon in the navbar
3. **Send Message**: Click the WhatsApp button to open chat
4. **View Notifications**: Any action triggers automatic notifications

### For Developers
1. **Add Notification**: `window.toast.success('Message')`
2. **Toggle Theme Programmatically**: `window.themeManager.toggle()`
3. **Check Current Theme**: `window.themeManager.getDarkMode()`
4. **Auto-refresh Section**: `new UIAutoRefresh(selector, interval).start(callback)`

---

## 12. Future Enhancements

Potential additions:
- [ ] Keyboard shortcuts (e.g., 'T' for theme toggle)
- [ ] Animation preferences (respects `prefers-reduced-motion`)
- [ ] Multiple language support in FAB tooltip
- [ ] Analytics integration for FAB clicks
- [ ] Scheduled maintenance banner
- [ ] User preference sync across devices

---

## 13. Support

For issues or questions:
1. Check browser console for errors
2. Verify all CSS and JS files are loaded
3. Clear browser cache and localStorage
4. Test in incognito/private mode
5. Check that JavaScript is enabled

---

*Last Updated: December 6, 2025*
