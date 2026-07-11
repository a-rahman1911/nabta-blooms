/* ------------------------------------------------------------------ *
 * RFQ form → Netlify Forms (AJAX)
 * Submits the quote-request form to Netlify via fetch so the in-page
 * success message + WhatsApp handoff are preserved and the JS-rendered
 * product checklist is captured. Configure the email notification in
 * the Netlify dashboard: Site → Forms → Form notifications.
 * ------------------------------------------------------------------ */

/* === CONFIG — swap in the real WhatsApp number (digits only, incl. country code) === */
var WHATSAPP_NUMBER = "+201222109339";
/* ================================================================================= */

(function () {
  function init() {
    var form = document.getElementById('email-form');
    if (!form || !form.querySelector('input[name="form-name"]')) return;

    var wrap   = form.closest('.w-form') || form.parentElement;
    var doneEl = wrap.querySelector('.w-form-done');
    var failEl = wrap.querySelector('.w-form-fail');
    var btn    = form.querySelector('[type="submit"]');

    // Meta Pixel — opening the RFQ form page.
    if (typeof fbq === 'function') {
      fbq('track', 'InitiateCheckout', {
        content_category: 'Wholesale RFQ',
        language: (form.querySelector('[name="language"]') || {}).value || ''
      });
    }

    // Meta Pixel — Contact when the in-page WhatsApp handoff is clicked.
    var handoffBtn = wrap.querySelector('#wa-handoff');
    if (handoffBtn) {
      handoffBtn.addEventListener('click', function () {
        if (typeof fbq === 'function') {
          var biz2 = ((form.querySelector('[name="business_name"]') || {}).value || '').trim();
          fbq('track', 'Contact', { content_name: biz2 || 'RFQ follow-up' });
        }
      });
    }

    function buildWhatsappHandoff() {
      var waBtn = wrap.querySelector('#wa-handoff');
      if (!waBtn) return;

      var lang = (form.querySelector('[name="language"]') || {}).value || 'ar';
      var typeSel = form.querySelector('[name="business_type"]');
      var type = (typeSel && typeSel.selectedOptions && typeSel.selectedOptions.length)
        ? typeSel.selectedOptions[0].text.trim() : '';
      var biz  = ((form.querySelector('[name="business_name"]') || {}).value || '').trim();
      var name = ((form.querySelector('[name="contact_name"]')  || {}).value || '').trim();

      var message;
      if (lang === 'en') {
        if (biz || name) {
          message = 'Hello, I am ' + (name || 'a representative') +
            (biz ? (' from ' + biz) : '') + (type ? (' (' + type + ')') : '') +
            '. I just submitted a wholesale quote request via the Nabta Blooms website and would like to follow up.';
        } else {
          message = 'Hello, I just submitted a wholesale quote request via the Nabta Blooms website and would like to follow up.';
        }
      } else {
        if (biz || name) {
          message = 'مرحبًا، أنا ' + (name || 'أحد ممثلي') +
            (biz ? (' من ' + biz) : '') + (type ? (' (' + type + ')') : '') +
            '. أرسلت للتو طلب عرض سعر للجملة عبر موقع Nabta Blooms وأودّ المتابعة معكم.';
        } else {
          message = 'مرحبًا، أرسلت للتو طلب عرض سعر للجملة عبر موقع Nabta Blooms وأودّ المتابعة معكم.';
        }
      }

      var num = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
      waBtn.setAttribute('href', 'https://wa.me/' + num + '?text=' + encodeURIComponent(message));
    }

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
        // Meta Pixel — successful RFQ submission with as many params as possible.
        if (typeof fbq === 'function') {
          var typeSel2 = form.querySelector('[name="business_type"]');
          var typeTxt = (typeSel2 && typeSel2.selectedOptions && typeSel2.selectedOptions.length)
            ? typeSel2.selectedOptions[0].text.trim() : '';
          fbq('track', 'Lead', {
            content_name: (document.getElementById('rfq-products') || {}).value || '',
            content_category: typeTxt,
            company: ((form.querySelector('[name="business_name"]') || {}).value || '').trim(),
            country: ((form.querySelector('[name="country"]') || {}).value || '').trim(),
            city: ((form.querySelector('[name="city"]') || {}).value || '').trim(),
            quantity: ((form.querySelector('[name="quantity"]') || {}).value || '').trim(),
            timing: ((form.querySelector('[name="timing"]') || {}).value || '').trim(),
            language: ((form.querySelector('[name="language"]') || {}).value || '').trim()
          });
        }
        buildWhatsappHandoff();
        form.style.display = 'none';
        if (doneEl) doneEl.style.display = 'block';
        // Bring the thank-you message into view (esp. on mobile).
        if (doneEl && typeof doneEl.getBoundingClientRect === 'function') {
          var y = doneEl.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top: Math.max(0, y), left: 0, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        }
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
