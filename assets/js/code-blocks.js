/* Enhance code blocks without changing their text or requiring a JS highlighter. */
(() => {
  document.querySelectorAll('main pre > code').forEach((code) => {
    const pre = code.parentElement;
    if (pre.closest('.code-frame')) return;
    const source = code.textContent;
    const classes = Array.from(code.classList).concat(Array.from(pre.closest('.highlighter-rouge')?.classList || []));
    const language = classes.find((name) => name.startsWith('language-'))?.slice(9) || 'Code';
    const frame = document.createElement('div');
    frame.className = 'code-frame';
    const toolbar = document.createElement('div');
    toolbar.className = 'code-toolbar';
    const label = document.createElement('span');
    label.textContent = language === 'python' ? 'Python' : language;
    toolbar.append(label);
    if (navigator.clipboard && window.isSecureContext) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Copy';
      button.setAttribute('aria-label', 'Copy code');
      const status = document.createElement('span');
      status.setAttribute('role', 'status');
      status.className = 'code-copy-status';
      let timeout;
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(source);
          button.textContent = 'Copied!';
          status.textContent = 'Code copied.';
        } catch {
          button.textContent = 'Try again';
          status.textContent = 'Copy failed.';
        }
        clearTimeout(timeout);
        timeout = setTimeout(() => { button.textContent = 'Copy'; status.textContent = ''; }, 2000);
      });
      toolbar.append(button, status);
    }
    pre.before(frame);
    frame.append(toolbar, pre);
  });
})();
