// Shared behaviour: side menu, light and dark wash, copy email button.
(function () {
  var root = document.documentElement;

  var menu = document.getElementById('menu');
  var opener = document.querySelector('.menu-open');
  if (menu && opener) {
    opener.addEventListener('click', function () { menu.showModal(); });
    menu.querySelector('.menu-close').addEventListener('click', function () { menu.close(); });
    // A click on the dimmed area outside the panel closes it.
    menu.addEventListener('click', function (e) {
      if (e.target !== menu) return;
      var box = menu.getBoundingClientRect();
      if (e.clientX > box.right || e.clientX < box.left) menu.close();
    });
  }

  // Phone browsers color their own bar to match the header.
  var tint = document.querySelector('meta[name="theme-color"]');
  var matchBar = function () { if (tint) tint.content = root.dataset.wash === 'dark' ? '#161d3c' : '#E8EBED'; };
  matchBar();

  var toggle = document.querySelector('.wash-toggle');
  if (toggle) {
    var label = toggle.querySelector('.text');
    var show = function () {
      label.textContent = root.dataset.wash === 'dark' ? 'Light wash' : 'Dark wash';
    };
    toggle.addEventListener('click', function () {
      root.dataset.wash = root.dataset.wash === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('wash', root.dataset.wash); } catch (e) { /* private browsing */ }
      show();
      matchBar();
    });
    toggle.hidden = false;
    show();
  }

  // Keeps the footer year current; the year in the HTML shows if scripts are off.
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  var copy = document.querySelector('[data-copy]');
  if (copy) {
    var status = document.querySelector('.status');
    var timer;
    copy.addEventListener('click', function () {
      var text = copy.dataset.copy;
      var done = function () {
        status.textContent = 'Copied!';
        copy.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(function () { status.textContent = ''; copy.classList.remove('copied'); }, 2500);
      };
      var failed = function () { status.textContent = 'Copying did not work here. Select the address above instead.'; };
      var fallback = function () {
        var box = document.createElement('textarea');
        box.value = text;
        box.style.position = 'fixed';
        box.style.opacity = '0';
        document.body.appendChild(box);
        box.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { /* handled below */ }
        box.remove();
        copy.focus();
        ok ? done() : failed();
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  }

  // Receipt corner: step through the peel pictures one at a time, forward while hovered and back after.
  var receipt = document.querySelector('.receipt');
  var frames = receipt ? receipt.querySelectorAll('.peel i') : [];
  if (frames.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var at = 0, goal = 0, ticking = null;
    var tick = function () {
      if (at === goal) { clearInterval(ticking); ticking = null; return; }
      frames[at].classList.remove('on');
      at += at < goal ? 1 : -1;
      frames[at].classList.add('on');
    };
    var peelTo = function (n) { goal = n; if (!ticking) ticking = setInterval(tick, 55); };
    receipt.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') peelTo(frames.length - 1); });
    receipt.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') peelTo(0); });
    receipt.addEventListener('focus', function () { if (receipt.matches(':focus-visible')) peelTo(frames.length - 1); });
    receipt.addEventListener('blur', function () { if (!receipt.classList.contains('on')) peelTo(0); });
    receipt.addEventListener('tapped', function (e) { peelTo(e.detail ? frames.length - 1 : 0); });
    window.addEventListener('pageshow', function () { if (!receipt.matches(':hover')) peelTo(0); });
  }

  // Homepage on touch screens: the first tap plays an object's animation and shows its name tag,
  // the second tap opens the page. Tapping anywhere else puts it back.
  var objects = document.querySelectorAll('.object');
  if (objects.length) {
    var touch = false;
    var pick = function (chosen) {
      objects.forEach(function (object) {
        var on = object === chosen;
        if (object.classList.contains('on') === on) return;
        object.classList.toggle('on', on);
        object.dispatchEvent(new CustomEvent('tapped', { detail: on }));
      });
    };
    document.addEventListener('pointerdown', function (e) { touch = e.pointerType === 'touch'; }, true);
    document.addEventListener('click', function (e) {
      if (!touch || e.detail === 0) return; // mouse, keyboard or screen reader: open right away
      var object = e.target.closest('.object');
      if (object && !object.classList.contains('on')) e.preventDefault();
      if (!object || !object.classList.contains('on')) pick(object);
    });
    window.addEventListener('pageshow', function () { pick(null); });
  }
})();
