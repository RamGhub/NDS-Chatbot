/*!
 * NDS-Chatbot widget - Novelty Data Solutions LLP.
 * One file, no libraries. Add to any page:
 *
 *   <script src="/chatbot/chatbot.js" defer
 *     data-endpoint="/chatbot/chat.php"
 *     data-name="Aria" data-company="Acme Industries"
 *     data-email="hello@acme.example" data-domain="acme.example"
 *     data-color="#3478C4" data-color-dark="#2A6BB5"
 *     data-privacy="/privacy/"></script>
 *
 * See docs/CONFIGURATION.md for every option.
 */
(function () {
  if (window.__ndsChatbot) return;
  window.__ndsChatbot = true;
  var me = document.currentScript || document.querySelector('script[data-endpoint][src*="chatbot"]');
  var d = (me && me.dataset) || {};
  var o = {
    api: d.endpoint || '/chatbot/chat.php',
    name: d.name || 'Assistant',
    company: d.company || '',
    email: d.email || '',
    domain: (d.domain || location.hostname).replace(/^www\./, ''),
    color: d.color || '#3478C4',
    dark: d.colorDark || '#2A6BB5',
    privacy: d.privacy || '',
    label: d.label || ('Ask ' + (d.name || 'us')),
    placeholder: d.placeholder || 'Ask about our services…',
    font: d.font || 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    bottom: parseInt(d.offsetBottom || '20', 10) || 20,
    side: d.side === 'left' ? 'left' : 'right'
  };
  var contactLine = o.email ? ' Please email ' + o.email + '.' : '';

  var css = '#ndsc{position:fixed;' + o.side + ':20px;bottom:' + o.bottom + 'px;z-index:2147483000;font-family:' + o.font + '}' +
    '#ndsc *{box-sizing:border-box}' +
    '#ndsc-open{display:flex;align-items:center;gap:8px;border:2px solid #fff;border-radius:999px;background:' + o.color + ';color:#fff;padding:12px 18px;font-weight:600;font-size:15px;box-shadow:0 6px 20px rgba(20,40,70,.25);cursor:pointer}' +
    '#ndsc-open:hover{background:' + o.dark + '}' +
    '#ndsc-panel{position:absolute;' + o.side + ':0;bottom:0;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100vh - ' + (o.bottom + 20) + 'px));display:flex;flex-direction:column;background:#fff;color:#0F172A;border:1px solid #E5E7EB;border-radius:20px;box-shadow:0 16px 48px rgba(20,40,70,.25);overflow:hidden}' +
    '#ndsc-panel[hidden],#ndsc-lead[hidden],#ndsc-open[hidden]{display:none}' +
    '#ndsc-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:' + o.color + ';color:#fff}' +
    '#ndsc-head div{display:flex;flex-direction:column;line-height:1.2}#ndsc-head strong{font-size:18px}#ndsc-head span{font-size:12.5px;opacity:.9}' +
    '#ndsc-close{border:0;background:transparent;color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:0 4px}' +
    '#ndsc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#F7F8FA}' +
    '.ndsc-msg{max-width:85%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}' +
    '.ndsc-bot{align-self:flex-start;background:#fff;border:1px solid #E5E7EB;border-bottom-left-radius:4px}' +
    '.ndsc-me{align-self:flex-end;background:' + o.color + ';color:#fff;border-bottom-right-radius:4px}' +
    '.ndsc-msg a{color:' + o.dark + ';text-decoration:underline}.ndsc-typing{color:#64748B;font-style:italic}' +
    '#ndsc-ask{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #E5E7EB}' +
    '#ndsc-input{flex:1;min-width:0;border:1px solid #CBD5E1;border-radius:12px;padding:10px 12px;font-size:14.5px}' +
    '#ndsc-ask button{border:0;border-radius:12px;background:' + o.color + ';color:#fff;padding:0 14px;cursor:pointer}' +
    '#ndsc-ask button:disabled,#ndsc-input:disabled{opacity:.5;cursor:default}' +
    '#ndsc-lead{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-top:1px solid #E5E7EB;background:#fff}' +
    '.ndsc-fields{display:flex;flex-direction:column;gap:8px}#ndsc-lead input{border:1px solid #CBD5E1;border-radius:10px;padding:9px 11px;font-size:14px}' +
    '#ndsc-lead button{border:0;border-radius:10px;background:' + o.color + ';color:#fff;padding:10px;font-weight:600;cursor:pointer}' +
    '.ndsc-t{font-weight:600;font-size:14.5px;margin:0}.ndsc-note{font-size:12px;color:#64748B;margin:0}.ndsc-note a{text-decoration:underline;color:inherit}' +
    '.ndsc-err{font-size:13px;color:#B91C1C;margin:0}.ndsc-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '#ndsc-foot{display:flex;justify-content:space-between;align-items:center;padding:0 14px 10px;font-size:12.5px;color:#64748B}' +
    '#ndsc-team{border:0;background:none;color:' + o.dark + ';font-weight:600;cursor:pointer;padding:0;font-size:13px}' +
    '@media (max-width:480px){#ndsc{' + o.side + ':12px;bottom:' + Math.max(12, o.bottom - 8) + 'px}#ndsc-panel{height:calc(100vh - ' + (Math.max(12, o.bottom - 8) + 12) + 'px)}}';

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var root = document.createElement('div');
  root.id = 'ndsc';
  root.setAttribute('data-tone-lock', '');
  root.innerHTML =
    '<style>' + css + '</style>' +
    '<button id="ndsc-open" type="button" aria-controls="ndsc-panel" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 6.5a1.5 1.5 0 1 0 0 .01Zm5 0a1.5 1.5 0 1 0 0 .01Zm5 0a1.5 1.5 0 1 0 0 .01Z"/></svg><span>' + esc(o.label) + '</span></button>' +
    '<section id="ndsc-panel" role="dialog" aria-label="' + esc(o.name) + ' chat" hidden>' +
      '<div id="ndsc-head"><div><strong>' + esc(o.name) + '</strong><span>' + esc(o.company ? o.company + "'s AI assistant" : 'AI assistant') + '</span></div><button id="ndsc-close" type="button" aria-label="Close chat">&times;</button></div>' +
      '<div id="ndsc-log" aria-live="polite"></div>' +
      '<form id="ndsc-lead" hidden novalidate><p class="ndsc-t">Tell us a little about you</p><div class="ndsc-fields"></div>' +
        '<input name="botcheck" class="ndsc-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="ndsc-note">We\'ll use these details to reply to your enquiry.' + (o.privacy ? ' See our <a href="' + esc(o.privacy) + '">Privacy Policy</a>.' : '') + '</p>' +
        '<p class="ndsc-err" role="alert"></p><button type="submit">Continue</button></form>' +
      '<form id="ndsc-ask"><input name="botcheck" class="ndsc-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<input id="ndsc-input" name="message" placeholder="' + esc(o.placeholder) + '" maxlength="500" autocomplete="off" aria-label="Your question">' +
        '<button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 20.5 21 12 3 3.5V10l12 2-12 2z"/></svg></button></form>' +
      '<div id="ndsc-foot"><button id="ndsc-team" type="button">Talk to our team</button><span id="ndsc-left"></span></div>' +
    '</section>';
  document.body.appendChild(root);

  var $ = function (id) { return document.getElementById(id); };
  var openBtn = $('ndsc-open'), panel = $('ndsc-panel'), log = $('ndsc-log'), ask = $('ndsc-ask'), input = $('ndsc-input');
  var lead = $('ndsc-lead'), leadErr = lead.querySelector('.ndsc-err'), left = $('ndsc-left');
  var KEY = 'ndsc-' + o.domain;
  var store = {
    get: function () { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; } },
    set: function (v) { try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  };
  var fresh = function () { return { sid: null, msgs: [], gate: false, lead: false, left: null, form: null }; };
  // Form fields come from the server (lead_fields in chatbot-config.php).
  var FIELD = {
    name: { type: 'text', ac: 'name', max: 80 }, phone: { type: 'tel', ac: 'tel', max: 20 },
    email: { type: 'email', ac: 'email', max: 150 }, company: { type: 'text', ac: 'organization', max: 120 },
    need: { type: 'text', ac: 'off', max: 300 }
  };
  function buildForm() {
    var f = state.form || { title: 'Tell us a little about you', fields: [
      { name: 'name', required: true, label: 'Your name' }, { name: 'email', required: true, label: 'Email' } ] };
    lead.querySelector('.ndsc-t').textContent = f.title;
    var box = lead.querySelector('.ndsc-fields'); box.innerHTML = '';
    f.fields.forEach(function (x) {
      var d = FIELD[x.name] || { type: 'text', ac: 'off', max: 150 }, i = document.createElement('input');
      i.name = x.name; i.type = d.type; i.autocomplete = d.ac; i.maxLength = d.max; i.placeholder = x.label;
      if (x.name === 'phone') i.inputMode = 'tel';
      box.appendChild(i);
    });
  }
  var state = store.get() || fresh();
  var busy = false;
  var save = function () { store.set(state); };

  var linkRe = new RegExp('(https://(?:www\\.)?' + o.domain.replace(/\./g, '\\.') + '[^\\s)]*' + (o.email ? '|' + o.email.replace(/\./g, '\\.') : '') + ')', 'g');
  function linkify(el, text) {
    var last = 0, m; linkRe.lastIndex = 0;
    while ((m = linkRe.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var url = m[0].replace(/[.,;:]+$/, ''), a = document.createElement('a');
      a.href = url.indexOf('@') > 0 && url.indexOf('http') !== 0 ? 'mailto:' + url : url; a.textContent = url;
      el.appendChild(a); last = m.index + url.length; linkRe.lastIndex = last;
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }
  function bubble(role, text, cls) {
    var b = document.createElement('div');
    b.className = 'ndsc-msg ' + (role === 'me' ? 'ndsc-me' : 'ndsc-bot') + (cls ? ' ' + cls : '');
    if (role === 'me') b.textContent = text; else linkify(b, text);
    log.appendChild(b); log.scrollTop = log.scrollHeight; return b;
  }
  function add(role, text) { state.msgs.push({ r: role, t: text }); save(); bubble(role, text); }
  function render() {
    log.innerHTML = '';
    state.msgs.forEach(function (m) { bubble(m.r, m.t); });
    lead.hidden = !state.gate || state.lead;
    if (!lead.hidden && !lead.querySelector('.ndsc-fields input')) buildForm();
    var locked = state.gate && !state.lead;
    input.disabled = locked; ask.querySelector('button').disabled = locked;
    left.textContent = (!state.lead && state.left !== null && !state.gate) ? state.left + ' free question' + (state.left === 1 ? '' : 's') + ' left' : '';
  }
  function post(body) {
    return fetch(o.api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'server' }; }); })
      .catch(function () { return { ok: false, error: 'network' }; });
  }
  function start() {
    if (state.sid) return Promise.resolve();
    return post({ action: 'start', page: location.pathname }).then(function (r) {
      if (!r.ok) { bubble('bot', 'Sorry, I\'m not available right now.' + contactLine); return; }
      state.sid = r.sid; state.left = r.free; state.form = r.form || null; save(); add('bot', r.reply); render();
    });
  }
  function handle(r) {
    if (!r.ok) {
      var msg = r.error === 'slow' ? 'Please wait a moment between questions.'
        : r.error === 'too_many' ? 'You\'ve sent a lot of questions in a short time. Please try again later.' + contactLine
        : r.error === 'session' ? 'This chat has expired. Please refresh the page to start a new one.'
        : 'Sorry, something went wrong. Please try again.' + contactLine;
      if (r.error === 'session') { state = fresh(); save(); }
      bubble('bot', msg); return;
    }
    if (r.reply) add('bot', r.reply);
    if (typeof r.left === 'number') state.left = r.left;
    if (r.gate || r.handoff) state.gate = true;
    save(); render();
    if (!lead.hidden) { var first = lead.querySelector('.ndsc-fields input'); if (first) first.focus(); }
  }

  openBtn.addEventListener('click', function () {
    panel.hidden = false; openBtn.hidden = true; openBtn.setAttribute('aria-expanded', 'true');
    render(); start().then(function () { if (!input.disabled) input.focus(); });
  });
  $('ndsc-close').addEventListener('click', function () {
    panel.hidden = true; openBtn.hidden = false; openBtn.setAttribute('aria-expanded', 'false');
  });
  ask.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q || busy || !state.sid) return;
    busy = true; input.value = ''; add('me', q);
    var typing = bubble('bot', o.name + ' is typing…', 'ndsc-typing');
    post({ action: 'ask', sid: state.sid, message: q, botcheck: ask.elements.namedItem('botcheck').value }).then(function (r) {
      typing.remove(); busy = false; handle(r); if (!input.disabled) input.focus();
    });
  });
  lead.addEventListener('submit', function (e) {
    e.preventDefault();
    leadErr.textContent = '';
    var b = { action: 'lead', sid: state.sid, botcheck: lead.elements.namedItem('botcheck').value }, missing = false;
    (state.form ? state.form.fields : []).forEach(function (x) {
      var el = lead.elements.namedItem(x.name), val = el ? el.value.trim() : '';
      b[x.name] = val;
      if (x.required && !val) missing = true;
    });
    if (missing) { leadErr.textContent = 'Please fill in the required fields.'; return; }
    if (b.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email)) { leadErr.textContent = 'Please check the email address.'; return; }
    var btn = lead.querySelector('button'); btn.disabled = true;
    post(b).then(function (r) {
      btn.disabled = false;
      if (!r.ok) {
        leadErr.textContent = r.error === 'free_email' ? 'Please use your work email address. Personal addresses like Gmail or Yahoo aren\'t accepted.'
          : r.error === 'bad_domain' ? 'That email domain doesn\'t seem to receive email. Please check it.'
          : r.error === 'bad_phone' ? 'Please enter a valid 10-digit mobile number.'
          : r.error === 'too_many' ? 'Too many forms sent today.' + contactLine
          : r.error === 'links' ? 'Please remove web links and try again.'
          : r.error === 'invalid' ? 'Please fill in the required fields correctly.'
          : 'Sorry, something went wrong. Please try again.' + contactLine;
        return;
      }
      state.lead = true; state.gate = false; save();
      if (r.reply) add('bot', r.reply);
      render(); input.focus();
    });
  });
  $('ndsc-team').addEventListener('click', function () {
    start().then(function () { return post({ action: 'handoff', sid: state.sid }); }).then(handle);
  });
  window.addEventListener('pagehide', function () {
    if (state.sid && state.lead && navigator.sendBeacon) navigator.sendBeacon(o.api, JSON.stringify({ action: 'end', sid: state.sid }));
  });
})();
