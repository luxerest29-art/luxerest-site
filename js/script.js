// LUXEREST — shared site behaviour

document.addEventListener('DOMContentLoaded', function () {

  /* Mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.textContent = isOpen ? 'Close' : 'Menu';
    });
  }

  /* Highlight current page in nav */
  var here = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here) a.setAttribute('aria-current', 'page');
  });

  /* Footer year */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /*
    Media frame fallback:
    Every .media-frame contains an <img data-real-src="images/xxx.jpg">.
    We try to load it. If it loads, we swap it in and hide the label.
    If it's missing (because the real photo hasn't been added yet),
    the frame quietly keeps showing its labeled placeholder instead
    of a broken-image icon. Once you add the real file to /images
    with the exact filename shown in the label, it will appear
    automatically on next page load.
  */
  document.querySelectorAll('.media-frame').forEach(function (frame) {
    var src = frame.getAttribute('data-src');
    if (!src) return;
    var testImg = new Image();
    testImg.onload = function () {
      var img = document.createElement('img');
      img.src = src;
      img.alt = frame.getAttribute('data-alt') || '';
      frame.appendChild(img);
      frame.classList.add('is-loaded');
    };
    testImg.onerror = function () {
      // stays as labeled placeholder
    };
    testImg.src = src;
  });

  var quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    var emailBtn = document.getElementById('sendEmailBtn');
    var waBtn = document.getElementById('sendWhatsAppBtn');
    var businessEmail = 'luxerest29@gmail.com';
    var businessWhatsApp = '27688082059'; // international format, no + or leading 0

    function fieldValue(id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : '';
    }

    function collectPayload() {
      return {
        name: fieldValue('qName'),
        phone: fieldValue('qPhone'),
        email: fieldValue('qEmail'),
        product: fieldValue('qProduct'),
        size: fieldValue('qSize'),
        qty: fieldValue('qQty'),
        details: fieldValue('qDetails')
      };
    }

    function buildMessage(p) {
      var lines = [
        'Name: ' + p.name,
        'Phone: ' + p.phone,
        'Email: ' + p.email,
        'Product interested in: ' + p.product,
        'Size: ' + p.size,
        'Quantity: ' + p.qty,
        'Details: ' + p.details
      ];
      return lines.join('\n');
    }

    function validateForm() {
      if (!quoteForm.reportValidity) return true;
      return quoteForm.reportValidity();
    }

    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        if (!validateForm()) return;
        var p = collectPayload();
        var subject = encodeURIComponent('Quote Request — ' + p.name);
        var body = encodeURIComponent(buildMessage(p));
        window.location.href = 'mailto:' + businessEmail + '?subject=' + subject + '&body=' + body;
      });
    }

    if (waBtn) {
      waBtn.addEventListener('click', function () {
        if (!validateForm()) return;
        var text = encodeURIComponent(buildMessage(collectPayload()));
        window.open('https://wa.me/' + businessWhatsApp + '?text=' + text, '_blank');
      });
    }
  }

});