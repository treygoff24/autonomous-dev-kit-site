// js/main.js
// ES Module entry point - progressive enhancement only
// Core content works without JavaScript

import { initClipboard } from './clipboard.js';
import { initSmoothScroll } from './smooth-scroll.js';

document.addEventListener('DOMContentLoaded', () => {
  initClipboard();
  initSmoothScroll();
});
