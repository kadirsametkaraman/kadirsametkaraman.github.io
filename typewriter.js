(() => {
  'use strict';

  const title = document.getElementById('hero-title');
  if (!title || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const style = document.createElement('style');
  style.textContent = `
    #hero-title .type-line {
      display: inline-block;
      white-space: nowrap;
    }
    #hero-title .type-line.is-typing::after {
      content: '';
      display: inline-block;
      width: 2px;
      height: .78em;
      margin-left: .09em;
      vertical-align: -.02em;
      background: var(--accent);
      animation: typewriter-caret 850ms steps(1, end) infinite;
    }
    @keyframes typewriter-caret {
      50% { opacity: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      #hero-title .type-line.is-typing::after { animation: none; }
    }
  `;
  document.head.appendChild(style);

  const lines = [
    { text: 'Fikirleri', className: 'type-line' },
    { text: 'hikâyeye', className: 'type-line marker-word' },
    { text: 'dönüştürüyorum', className: 'type-line' }
  ];

  title.setAttribute('aria-label', 'Fikirleri hikâyeye dönüştürüyorum.');
  title.replaceChildren();

  const elements = lines.map((line, index) => {
    const span = document.createElement('span');
    span.className = line.className;
    span.setAttribute('aria-hidden', 'true');
    span.dataset.fullText = line.text;
    title.appendChild(span);

    if (index < lines.length - 1) title.appendChild(document.createElement('br'));
    else {
      const period = document.createElement('span');
      period.className = 'title-period';
      period.textContent = '.';
      period.setAttribute('aria-hidden', 'true');
      title.appendChild(period);
    }
    return span;
  });

  let lineIndex = 0;
  let charIndex = 0;

  function typeNext() {
    const current = elements[lineIndex];
    const fullText = current.dataset.fullText;

    current.classList.add('is-typing');
    current.textContent = fullText.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex < fullText.length) {
      window.setTimeout(typeNext, 72);
      return;
    }

    current.classList.remove('is-typing');
    lineIndex += 1;
    charIndex = 0;

    if (lineIndex < elements.length) {
      window.setTimeout(typeNext, 260);
    }
  }

  window.setTimeout(typeNext, 500);
})();
