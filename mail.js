// puts the address together in the browser, so simple spam bots that read the page's code don't pick it up
{
  const a = ['kickthecan' + 'official', ['gmail', 'com'].join('.')].join(String.fromCharCode(64));
  for (const s of document.querySelectorAll('.mail')) { const l = document.createElement('a'); l.href = 'mail' + 'to:' + a; l.textContent = a; l.style.overflowWrap = 'anywhere'; s.replaceWith(l); }
}
