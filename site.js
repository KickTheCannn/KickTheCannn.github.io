{ // phones open their own share menu, computers copy the link
  const u = 'https://kickthecannn.github.io/', b = document.getElementById('sh'), t = document.getElementById('sht'), was = t.textContent; let h;
  const say = (m, ms) => { clearTimeout(h); t.textContent = m; h = setTimeout(() => { t.textContent = was; }, ms); };
  const old = () => { const a = document.createElement('textarea'); a.value = u; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); b.focus(); return ok; };
  b.addEventListener('click', async () => {
    if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: 'Kick the Can', text: "You're a soda can on a skateboard.", url: u }); dispatchEvent(new Event('ktc-share')); return; } catch (e) { if (e.name === 'AbortError') return; } }
    let ok = false; try { await navigator.clipboard.writeText(u); ok = true; } catch { ok = old(); }
    if (ok) dispatchEvent(new Event('ktc-share'));
    ok ? say('Link copied, now paste it', 3000) : say('kickthecannn.github.io', 9000);
  });
}
{
  const v = document.getElementById('v'), b = document.getElementById('pp'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mark = () => { b.textContent = v.paused ? 'Play' : 'Pause'; };
  b.addEventListener('click', () => { v.paused ? v.play().catch(() => {}) : v.pause(); });
  v.addEventListener('play', mark); v.addEventListener('pause', mark);
  if (!still) v.play().catch(() => {});
}

{ // counters: people, game clicks and Roblox clicks count once per browser, visits and shares count every time. No names, no cookies.
  // pressing Reset moves everyone on to a fresh set of counters (visits-1, visits-2...), so the old numbers stay put and nothing here needs a private key
  const api = 'https://abacus.jasoncameron.dev/', ns = '/kickthecannn.github.io/', ask = async (how, key) => { const q = await fetch(api + how + ns + key, { keepalive: true }); if (q.status === 404) return 0; if (!q.ok) throw 0; return (await q.json()).value; };
  let set = null; const which = () => set ||= ask('get', 'resets').catch(e => { set = null; throw e; }), name = (k, n) => n ? k + '-' + n : k;
  const no = navigator.globalPrivacyControl || navigator.doNotTrack === '1'; // people who ask not to be tracked aren't counted
  if (location.hostname === 'kickthecannn.github.io' && !no) {
    const hit = k => which().then(n => ask('hit', name(k, n))).catch(() => {}), busy = {}, once = (k, m) => which().then(async n => { const mark = name(m, n); let had = busy[mark]; try { had = had || localStorage.getItem(mark); } catch { had = true; } if (had) return; busy[mark] = 1; try { await ask('hit', name(k, n)); localStorage.setItem(mark, '1'); } catch { busy[mark] = 0; } }).catch(() => {});
    hit('visits'); once('people', 'ktc-seen');
    for (const [id, key, mark] of [['get', 'get-game', 'ktc-get'], ['rbx', 'roblox', 'ktc-rbx']]) { const b = document.getElementById(id), pressed = () => once(key, mark); b.addEventListener('click', pressed); b.addEventListener('auxclick', e => { if (e.button === 1) pressed(); }); }
    addEventListener('ktc-share', () => hit('shares'));
  }
  const box = document.getElementById('stat'), n1 = document.getElementById('n1'), n2 = document.getElementById('n2'), cv = document.getElementById('conf'); let run = 0;
  const confetti = () => {
    const at = box.getBoundingClientRect(), W = innerWidth, H = innerHeight, d = Math.min(2, devicePixelRatio || 1), x = cv.getContext('2d'), me = ++run, C = ['#e8531f', '#e3ac2f', '#17a2a8', '#f3ead2', '#7c3b8c', '#5a9e3f'];
    Object.assign(cv.style, { left: -at.left + 'px', top: -at.top + 'px', width: W + 'px', height: H + 'px' }); cv.width = W * d; cv.height = H * d;
    const P = Array.from({ length: 170 }, (_, i) => { const s = i % 2 ? 1 : -1, a = .5 + Math.random() * .75, v = (.75 + Math.random() * .75) * Math.sqrt(H) * 40; return { x: s > 0 ? -10 : W + 10, y: H * .92, vx: Math.cos(a) * v * s * Math.min(1, W / 900 + .25), vy: -Math.sin(a) * v, r: Math.random() * 7, w: (Math.random() - .5) * 14, k: 6 + Math.random() * 8, c: C[i % 6], o: i % 3 === 0 }; });
    let t0 = performance.now(), age = 0; const step = t => { if (me !== run) return; const dt = Math.min(.04, (t - t0) / 1000); t0 = t; age += dt; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); let left = 0; for (const p of P) { p.vy += 900 * dt; const f = Math.exp(-dt * 1.3); p.vx *= f; p.vy *= f; p.x += p.vx * dt + Math.sin(age * 4 + p.r) * .7; p.y += p.vy * dt; p.r += p.w * dt; if (p.y > H + 30) continue; left++; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; if (p.o) { x.beginPath(); x.arc(0, 0, p.k / 2, 0, 7); x.fill(); } else x.fillRect(-p.k / 2, -p.k / 4 * Math.abs(Math.cos(p.r * 1.7)) - 1, p.k, p.k / 2 * Math.abs(Math.cos(p.r * 1.7)) + 2); x.restore(); } if (left && age < 9) requestAnimationFrame(step); else x.clearRect(0, 0, W, H); }; requestAnimationFrame(step);
  };
  const rs = document.getElementById('rs'); let arm = 0; const calm = m => { clearTimeout(arm); arm = 0; rs.textContent = m || 'Reset to 0'; };
  const open = async () => {
    calm(); rs.disabled = false;
    const n3 = document.getElementById('n3'), n4 = document.getElementById('n4'), t4 = document.getElementById('t4'), n5 = document.getElementById('n5'); if (!box.open) box.showModal(); n1.textContent = n3.textContent = n4.textContent = n5.textContent = '...'; n2.textContent = ''; confetti();
    try { set = null; const now = await which(), [a, b, g, s, r] = await Promise.all(['people', 'visits', 'get-game', 'shares', 'roblox'].map(k => ask('get', name(k, now)))); n1.textContent = a.toLocaleString(); n2.textContent = (a === 1 ? 'person' : 'people') + ', over ' + b.toLocaleString() + (b === 1 ? ' visit' : ' visits'); n3.textContent = g.toLocaleString(); n4.textContent = s.toLocaleString(); n5.textContent = r.toLocaleString(); t4.textContent = s === 1 ? 'share' : 'shares'; } catch { n1.textContent = n3.textContent = n4.textContent = n5.textContent = '?'; n2.textContent = "The counter isn't answering right now. Try again in a minute."; }
  };
  rs.addEventListener('click', async () => {
    if (!arm) { rs.textContent = 'Sure? Press again'; arm = setTimeout(calm, 4000); return; }
    calm('Resetting...'); rs.disabled = true;
    try { const n = await ask('hit', 'resets'); set = Promise.resolve(n); await open(); calm('Done, all 0'); setTimeout(calm, 2500); } catch { calm("Didn't work, try again"); } rs.disabled = false;
  });
  box.addEventListener('close', () => { run++; calm(); }); box.addEventListener('click', e => { if (e.target === box) box.close(); });
  let last = ''; addEventListener('keydown', async e => { if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return; last = (last + e.key.toLowerCase()).slice(-6); if (last.length < 6 || !crypto.subtle) return; const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(last)))].map(v => v.toString(16).padStart(2, '0')).join(''); if (h === '075f0e2443a809fb15e4aabe9881f33f857d30acd7fdf51bda64c66e60527ab7') { last = ''; open(); } });
}
