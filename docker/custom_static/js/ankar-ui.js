/* Ankar Contracts — UI enhancements */
(function () {
  'use strict';

  // ── Auto-inject brand logo into the navbar ──────────────────────────────
  function brandNavbar() {
    var brand = document.querySelector('.navbar-brand');
    if (!brand || brand.querySelector('.brand-logo')) return;

    var name = brand.textContent.trim();
    brand.innerHTML =
      '<span class="brand-logo">AC</span>' +
      '<span>' +
        '<span style="display:block;font-size:1rem;font-weight:700;color:#fff;">' + (name || 'Ankar Contracts') + '</span>' +
        '<span class="brand-sub">Internal Contract Management</span>' +
      '</span>';
  }

  // ── Smooth progress indicator ───────────────────────────────────────────
  function enhanceProgress() {
    var bar = document.querySelector('.progress-bar');
    if (bar) {
      var val = bar.getAttribute('aria-valuenow') || '0';
      bar.style.width = val + '%';
    }
  }

  // ── Floating "save & continue" label on sticky button ──────────────────
  function labelNavButtons() {
    var next = document.querySelector('.danavbutton');
    if (next && !next.querySelector('svg')) {
      next.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
        next.textContent.trim();
    }
  }

  // ── Field focus highlight ───────────────────────────────────────────────
  function initFieldHighlight() {
    document.querySelectorAll('.form-control, .form-select, input, textarea, select').forEach(function(el) {
      el.addEventListener('focus', function() {
        var wrap = el.closest('.mb-3, .form-group');
        if (wrap) wrap.classList.add('da-field-focused');
      });
      el.addEventListener('blur', function() {
        var wrap = el.closest('.mb-3, .form-group');
        if (wrap) wrap.classList.remove('da-field-focused');
      });
    });
  }

  // ── Animate cards on the dashboard ─────────────────────────────────────
  function animateCards() {
    var cards = document.querySelectorAll('.contract-card');
    cards.forEach(function(card, i) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      setTimeout(function() {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 80 * i);
    });
  }

  // ── Confirm before navigating back mid-interview ────────────────────────
  function guardBack() {
    var backBtn = document.querySelector('.dabackbutton');
    if (backBtn) {
      backBtn.addEventListener('click', function(e) {
        // Only show if any field has been touched
        var dirty = Array.from(document.querySelectorAll('input, textarea, select'))
          .some(function(el) { return el.value && el.value.trim() !== ''; });
        if (dirty) {
          if (!confirm('Your answers on this page will be saved. Go back?')) {
            e.preventDefault();
          }
        }
      });
    }
  }

  // ── Run on DOM ready ────────────────────────────────────────────────────
  function init() {
    brandNavbar();
    enhanceProgress();
    labelNavButtons();
    initFieldHighlight();
    animateCards();
    guardBack();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
