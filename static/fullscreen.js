/* Full screen for the coding parts: the 🧩 Blocks editor and the Python code editor.
 * The ⛶ button hides the header and everything else so the editor fills the screen, and asks the
 * browser for real full screen too (no browser bars). On phones that can't do real full screen
 * (iPhone), the editor still fills the page. Esc, the ✕ button, or changing tab goes back.
 * The simulator and dialogs live on <body>, so they still work in full screen. */
'use strict';

let fsMode = '';
function fsEnter(mode) {
  fsMode = mode;
  document.body.classList.add('fs-on', 'fs-' + mode);
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen().catch(() => {});
  fsButtons();
  fsRefit();
  if (mode === 'code') $('code')?.focus();
}
function fsExit() {
  if (!fsMode) return;
  document.body.classList.remove('fs-on', 'fs-' + fsMode);
  fsMode = '';
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  fsButtons();
  fsRefit();
}
function fsButtons() {
  document.querySelectorAll('.fs-btn').forEach((b) => {
    const on = fsMode === b.dataset.fs;
    b.textContent = on ? '✕ Exit full screen' : '⛶ Full screen';
    b.classList.toggle('fs-active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}
// Blockly has to be told when its box changes size
function fsRefit() { setTimeout(() => { if (typeof fitBlocks === 'function') fitBlocks(); }, 60); }

document.querySelectorAll('.fs-btn').forEach((b) => b.addEventListener('click', () => (fsMode === b.dataset.fs ? fsExit() : fsEnter(b.dataset.fs))));
// leaving the browser's full screen (Esc, F11) also leaves our full screen
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && fsMode) fsExit(); else fsRefit(); });
// Esc when the browser couldn't do real full screen
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && fsMode && !document.fullscreenElement && !document.querySelector('.tdlg, #startlock, #lockscreen')) fsExit(); });
// changing tab leaves full screen
const fsShowView = showView;
showView = function (name) { fsExit(); return fsShowView(name); };
for (const t of document.querySelectorAll('.tab')) t.onclick = () => showView(t.dataset.view);
