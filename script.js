const header = document.querySelector('.site-header');
const navigation = document.querySelector('#navigation');
const menu = document.querySelector('.menu-button');
const mobile = window.matchMedia('(max-width: 570px)');

function setMenu(open) {
  navigation.toggleAttribute('data-open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.hidden = false;
header.classList.add('has-menu');
menu.addEventListener('click', () => setMenu(!navigation.hasAttribute('data-open')));
header.querySelector('.brand').addEventListener('click', () => setMenu(false));
mobile.addEventListener('change', () => {
  if (mobile.matches && navigation.contains(document.activeElement)) menu.focus();
  if (!mobile.matches && document.activeElement === menu) navigation.querySelector('a').focus();
  setMenu(false);
});
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !mobile.matches) return;

  setMenu(false);
  const section = document.querySelector(link.hash);
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.hasAttribute('data-open')) {
    setMenu(false);
    menu.focus();
  }
});

const videoDialog = document.querySelector('#video-dialog');
const analyticsDialog = document.querySelector('#analytics-dialog');
const player = videoDialog.querySelector('.player');
const retry = document.querySelector('#retry');
const playerError = videoDialog.querySelector('.player-error');
const evidence = document.querySelector('.evidence');
const watchLinks = document.querySelectorAll('[data-video]');
const nativeDialogs = typeof videoDialog.showModal === 'function';
const dialogTriggers = new WeakMap();

function isPlainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function showDialog(dialog, trigger) {
  dialogTriggers.set(dialog, trigger);
  dialog.showModal();
}

function setOptionalText(id, text) {
  const element = document.getElementById(id);
  element.textContent = text || '';
  element.hidden = !text;
}

function stopVideo() {
  const video = player.querySelector('video');
  if (!video) return;

  video.pause();
  video.removeAttribute('src');
  video.load();
  video.remove();
}

function openVideo(trigger) {
  stopVideo();
  const project = trigger.closest('.project');
  const source = new URL('assets/video/' + trigger.dataset.video + '.mp4', document.baseURI).href;
  const title = project.querySelector('.project-title').textContent;
  const product = project.querySelector('[data-product]');
  const modalProduct = document.querySelector('#product-link');
  const video = document.createElement('video');

  setOptionalText('video-title', title);
  setOptionalText('video-description', project.querySelector('.project-description').textContent);
  setOptionalText('video-type', project.querySelector('.project-type')?.textContent);
  setOptionalText('video-views', project.querySelector('.project-views')?.textContent);
  document.querySelector('#original').href = trigger.href;
  modalProduct.hidden = !product;
  if (product) modalProduct.href = product.href;

  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.poster = project.querySelector('.poster img').currentSrc;
  video.setAttribute('aria-label', title);
  video.addEventListener('error', () => {
    playerError.textContent = 'This video couldn’t load. Try again or watch the original on Instagram.';
    retry.hidden = false;
  });

  function loadVideo() {
    retry.hidden = true;
    playerError.textContent = '';
    video.src = source;
    video.load();
  }

  retry.onclick = loadVideo;
  player.append(video);
  showDialog(videoDialog, trigger);
  loadVideo();
}

if (nativeDialogs) {
  for (const link of watchLinks) {
    if (link.dataset.playback) link.querySelector('span').textContent = link.dataset.playback;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (!isPlainClick(event)) return;
      event.preventDefault();
      openVideo(link);
    });
  }

  evidence.setAttribute('aria-haspopup', 'dialog');
  evidence.addEventListener('click', (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    showDialog(analyticsDialog, evidence);
  });

  for (const dialog of [videoDialog, analyticsDialog]) {
    let startedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      startedOutside = event.target === dialog;
    });
    dialog.addEventListener('click', (event) => {
      if (startedOutside && event.target === dialog) dialog.close();
      startedOutside = false;
    });
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      if (dialog === videoDialog) {
        stopVideo();
        retry.onclick = null;
      }
      dialogTriggers.get(dialog)?.focus({ preventScroll: true });
      dialogTriggers.delete(dialog);
    });
  }
}
