/* 全站共享：浮动咨询入口。仅使用静态文案，不读取或回传任何个人信息。 */
(function () {
  'use strict';
  var LABELS = {
    zh: {
      fab: '立即咨询',
      title: '微信扫码咨询',
      sub: '扫码添加胡键律师微信，也可直接电话或邮件联系。',
      form: '发邮件咨询'
    },
    ja: {
      fab: 'お問い合わせ',
      title: 'WeChatでご相談',
      sub: 'QRコードを読み取り胡鍵弁護士を追加してください。お電話・メールでもご連絡いただけます。',
      form: 'メールで相談'
    },
    en: {
      fab: 'Contact',
      title: 'Connect on WeChat',
      sub: 'Scan to add Attorney Hu Jian on WeChat, or call / email directly.',
      form: 'Email us'
    }
  };
  function cur() {
    try { return localStorage.getItem('hj-lang') || 'ja'; } catch (e) { return 'ja'; }
  }
  var fab = document.createElement('button');
  fab.id = 'hj-fab';
  fab.type = 'button';
  fab.className = 'hj-consult-fab';
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'hj-pop');
  var dot = document.createElement('span');
  dot.className = 'hj-fab-dot';
  fab.appendChild(dot);
  var fabText = document.createElement('span');
  fab.appendChild(fabText);

  var pop = document.createElement('div');
  pop.id = 'hj-pop';
  pop.className = 'hj-consult-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Consultation');
  pop.innerHTML =
    '<button type="button" class="hj-close" aria-label="Close">×</button>' +
    '<h3></h3><div class="hj-sub"></div>' +
    '<img class="hj-qr" src="wechat-qr.png" alt="WeChat QR code">' +
    '<div class="hj-links">' +
    '<a href="tel:+8618616207656">☎ +86 186 1620 7656</a>' +
    '<a href="mailto:hujian@bhslaw.cn">✉ hujian@bhslaw.cn</a>' +
    '<a href="mailto:hujian@bhslaw.cn" class="hj-form-link"></a>' +
    '</div>';

  function apply(lang) {
    var l = lang || cur();
    var t = LABELS[l] || LABELS.ja;
    fabText.textContent = t.fab;
    fab.setAttribute('aria-label', t.fab);
    pop.querySelector('h3').textContent = t.title;
    pop.querySelector('.hj-sub').textContent = t.sub;
    pop.querySelector('.hj-form-link').textContent = t.form;
    pop.querySelector('.hj-close').setAttribute('aria-label', l === 'ja' ? '閉じる' : (l === 'zh' ? '关闭' : 'Close'));
  }
  function open() {
    pop.classList.add('open');
    fab.classList.add('is-open');   /* 弹窗打开时停住漂浮，避免按钮与卡片错位 */
    fab.setAttribute('aria-expanded', 'true');
  }
  function close() {
    pop.classList.remove('open');
    fab.classList.remove('is-open');
    fab.setAttribute('aria-expanded', 'false');
  }
  fab.addEventListener('click', function () {
    if (pop.classList.contains('open')) { close(); } else { open(); }
  });
  pop.querySelector('.hj-close').addEventListener('click', close);
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('[data-open-consult]')) { open(); return; }
    /* 点按钮内部文字/圆点时也算点在按钮上，不能立刻关掉刚打开的弹窗 */
    if (pop.classList.contains('open') && !pop.contains(t) && !fab.contains(t)) { close(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
  document.addEventListener('hjlangchange', function (e) {
    apply(e && e.detail && e.detail.lang ? e.detail.lang : null);
  });
  apply();
  document.body.appendChild(fab);
  document.body.appendChild(pop);
  window.HJConsult = { open: open, close: close };
})();
