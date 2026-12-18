// "Lately" — shows one item at a time and moves on every few seconds.
// Without JavaScript the block simply shows all items as a list.
(function () {
  var box = document.querySelector('.lately');
  if (!box) return;
  var items = box.querySelectorAll('.lately-items li');
  if (items.length < 2) return;

  var INTERVAL = 7000;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 0;
  var timer = null;

  box.classList.add('is-rotating');

  var dots = document.createElement('div');
  dots.className = 'lately-dots';
  items.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Show item ' + (i + 1) + ' of ' + items.length);
    b.addEventListener('click', function () { show(i); restart(); });
    dots.appendChild(b);
  });
  box.appendChild(dots);

  function show(i) {
    items[current].classList.remove('is-active');
    dots.children[current].removeAttribute('aria-current');
    current = i;
    items[current].classList.add('is-active');
    dots.children[current].setAttribute('aria-current', 'true');
  }
  function next() { show((current + 1) % items.length); }
  function start() { if (!reduceMotion && !timer) timer = setInterval(next, INTERVAL); }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  // Pause while the visitor is reading or tabbing through it
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  box.addEventListener('focusin', stop);
  box.addEventListener('focusout', start);

  show(0);
  start();
})();
