/* ------------------------------------------------------------------ *
 * RFQ form → Netlify Forms (AJAX)
 * Submits the quote-request form to Netlify via fetch so the in-page
 * success message is preserved and the JS-rendered product checklist
 * is captured. Configure the email notification in the Netlify
 * dashboard:  Site → Forms → Form notifications → Email notification.
 * ------------------------------------------------------------------ */
(function () {
  function init() {
    var form = document.getElementById('email-form');
    if (!form || !form.querySelector('input[name="form-name"]')) return;

    var wrap   = form.closest('.w-form') || form.parentElement;
    var doneEl = wrap.querySelector('.w-form-done');
    var failEl = wrap.querySelector('.w-form-fail');
    var btn    = form.querySelector('[type="submit"]');

    // Roll the (JS-rendered) products checklist into one readable field.
    function summarizeProducts() {
      var vals = [];
      var otherToggle = form.querySelector('[data-other-toggle]');
      var otherVal = otherToggle ? otherToggle.value : null;
      form.querySelectorAll('input[name="products[]"]:checked').forEach(function (c) {
        if (c.value !== otherVal) vals.push(c.value);
      });
      var other = form.querySelector('input[name="other_product"]');
      if (other && other.value.trim()) vals.push(other.value.trim());
      var hidden = document.getElementById('rfq-products');
      if (hidden) hidden.value = vals.join(', ');
    }

    function handle(e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      if (!form.checkValidity()) { form.reportValidity(); return; }

      summarizeProducts();

      // Serialize, folding products[] into the consolidated 'products' field.
      var params = new URLSearchParams();
      new FormData(form).forEach(function (value, key) {
        if (key === 'products[]') return;
        params.append(key, value);
      });

      if (btn) { btn.disabled = true; btn.style.opacity = '0.6'; }
      if (failEl) failEl.style.display = 'none';

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.style.display = 'none';
        if (doneEl) doneEl.style.display = 'block';
      }).catch(function (err) {
        console.error('[RFQ] submission failed:', err,
          '\nThis is expected unless the page is served from the live Netlify site.');
        if (failEl) failEl.style.display = 'block';
        if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
      });
    }

    // Capture phase on document so this runs before (and cancels) the
    // exported Webflow jQuery submit handler bound to the form.
    document.addEventListener('submit', function (e) {
      if (e.target === form) handle(e);
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
