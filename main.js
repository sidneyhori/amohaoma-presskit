/* ==========================================================================
   HAOMA PRESS KIT — main.js
   All interactivity: nav, scroll reveal, tabs, modals, clipboard, gallery
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Sticky Nav ---------- */
  const nav = document.getElementById('siteNav');
  function handleScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var offset = nav.offsetHeight + 16;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
      // Close mobile menu if open
      closeMobileMenu();
    });
  });

  /* ---------- Mobile Menu ---------- */
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ---------- Scroll Reveal (IntersectionObserver) ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show all
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Boilerplate Tabs ---------- */
  var tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tabId = this.getAttribute('data-tab');
      // Deactivate siblings
      this.parentElement.querySelectorAll('.tab-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      this.classList.add('active');
      // Show correct content
      var parent = this.closest('div');
      var contents = parent.parentElement.querySelectorAll('.tab-content');
      contents.forEach(function (c) { c.classList.remove('active'); });
      var target = document.getElementById(tabId);
      if (target) target.classList.add('active');
    });
  });

  /* ---------- Copy to Clipboard ---------- */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tabId = this.getAttribute('data-copy');
      var content = document.getElementById(tabId);
      if (!content) return;
      var text = content.innerText.replace(/Copy to Clipboard|Copied!/g, '').trim();
      navigator.clipboard.writeText(text).then(function () {
        btn.classList.add('copied');
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copied!';
        setTimeout(function () {
          btn.classList.remove('copied');
          btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy to Clipboard';
        }, 2000);
      });
    });
  });

  /* ---------- Product Modals ---------- */
  var productCards = document.querySelectorAll('.product-card');
  productCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var productId = this.getAttribute('data-product');
      var modal = document.getElementById('modal-' + productId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close modals
  document.querySelectorAll('.modal-close').forEach(function (btn) {
    btn.addEventListener('click', function () {
      this.closest('.modal-overlay').classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // Close modal on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(function (m) {
        m.classList.remove('active');
      });
      document.body.style.overflow = '';
    }
  });

  /* ---------- Gallery Tab Filtering ---------- */
  var galleryBtns = document.querySelectorAll('.gallery-tab-btn');
  galleryBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tab = this.getAttribute('data-gallery');
      // Toggle active btn
      galleryBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
      // Toggle active grid
      document.querySelectorAll('.gallery-grid[data-tab]').forEach(function (g) {
        g.classList.remove('active');
      });
      var targetGrid = document.querySelector('.gallery-grid[data-tab="' + tab + '"]');
      if (targetGrid) targetGrid.classList.add('active');
    });
  });

  /* ---------- Read More (Founders) ---------- */
  document.querySelectorAll('.read-more-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var bioId = this.getAttribute('data-bio');
      var bio = document.getElementById(bioId);
      if (!bio) return;
      var isExpanded = bio.classList.toggle('active');
      this.textContent = isExpanded ? 'Read less' : 'Read more';
    });
  });

})();
