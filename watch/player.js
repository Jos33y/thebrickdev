(function () {
  var $ = function (id) { return document.getElementById(id); };
  var body = document.body;
  var stage = $('stage');
  var video = $('video');
  var seek = $('seek');
  var link = location.origin + location.pathname;
  var counted = {};
  var idleTimer;

  function flag(name, on) { body.toggleAttribute('data-' + name, Boolean(on)); }
  function state(name) { body.dataset.state = name; }
  function icon(id) { return $(id).content.cloneNode(true); }
  function clock(seconds) {
    var s = Math.max(0, Math.floor(seconds || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor(s / 60) % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0');
  }
  function count(event) {
    if (counted[event]) return;
    counted[event] = true;
    try { if (window.umami) window.umami.track(event, { video: video.dataset.name }); } catch { /* no analytics */ }
  }
  function show(id, text) {
    $(id).hidden = false;
    $(id).querySelector('span').textContent = text;
  }

  // Ours from here. Without this script the browser's own controls stay.
  video.controls = false;
  video.disableRemotePlayback = false;

  /* Cover */
  function describe() {
    if (!video.videoWidth) return;
    var side = Math.min(video.videoWidth, video.videoHeight);
    var quality = side >= 2160 ? '4K' : side >= 1080 ? 'Full HD' : side >= 720 ? 'HD' : '';
    if (isFinite(video.duration)) show('length', clock(video.duration));
    if (quality) show('quality', quality);
    flag('tall', video.videoHeight > video.videoWidth);
    body.style.setProperty('--ratio', video.videoWidth / video.videoHeight);
    if (video.poster) flag('ready', true);
    // No cover picture: a frame a little way in says more than the first one, which is often black.
    else if (body.dataset.state === 'cover') video.currentTime = Math.min(video.duration * 0.2, 12) || 0.1;
  }
  if (video.readyState >= 1) describe();
  else video.addEventListener('loadedmetadata', describe, { once: true });
  video.addEventListener('seeked', function () { flag('ready', true); });
  setTimeout(function () { flag('ready', true); }, 4000);

  /* Playing */
  function play() {
    var fresh = body.dataset.state !== 'playing';
    if (fresh) video.currentTime = 0;
    state('playing');
    wake();
    var started = video.play();
    if (started) started.catch(function () { flag('paused', video.paused); });
    if (fresh) $('toggle').focus({ preventScroll: true });
  }
  function toggle() { if (video.paused) play(); else video.pause(); }
  function wake() {
    flag('idle', false);
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      if (!video.paused && !document.querySelector('.controls :focus-visible')) flag('idle', true);
    }, 2600);
  }
  function jump(seconds) {
    video.currentTime = Math.min(Math.max(0, video.currentTime + seconds), video.duration || 0);
    wake();
  }
  function draw() {
    if (!video.duration) return;
    var part = (video.currentTime / video.duration) * 100;
    $('played').style.setProperty('--p', part + '%');
    if (document.activeElement !== seek || !seek.matches(':active')) seek.value = part;
    seek.setAttribute('aria-valuetext', clock(video.currentTime) + ' of ' + clock(video.duration));
    $('time').textContent = clock(video.currentTime) + ' / ' + clock(video.duration);
  }

  $('start').addEventListener('click', play);
  $('toggle').addEventListener('click', toggle);
  video.addEventListener('click', function () {
    if (body.dataset.state !== 'playing') return;
    // On a touch screen the first tap brings the controls back, the second one pauses.
    if (body.hasAttribute('data-idle') && matchMedia('(hover: none)').matches) wake();
    else toggle();
  });
  video.addEventListener('play', function () {
    flag('paused', false);
    $('toggle').setAttribute('aria-label', 'Pause');
    count('Video played');
  });
  video.addEventListener('pause', function () {
    flag('paused', true);
    $('toggle').setAttribute('aria-label', 'Play');
    wake();
  });
  video.addEventListener('timeupdate', draw);
  video.addEventListener('waiting', function () { flag('waiting', true); });
  ['playing', 'canplay', 'error'].forEach(function (type) {
    video.addEventListener(type, function () { flag('waiting', false); });
  });
  video.addEventListener('progress', function () {
    if (!video.duration || !video.buffered.length) return;
    $('loaded').style.setProperty('--p', (video.buffered.end(video.buffered.length - 1) / video.duration) * 100 + '%');
  });
  video.addEventListener('ended', function () {
    count('Video finished');
    if (document.fullscreenElement) document.exitFullscreen();
    state('ended');
    $('start').replaceChildren(icon('again-icon'), Object.assign(document.createElement('span'), { textContent: 'Watch again' }));
    $('start').focus({ preventScroll: true });
  });
  function fail() {
    state('cover');
    flag('ready', true);
    flag('failed', true);
    $('problem').hidden = false;
    $('start').hidden = true;
  }
  video.addEventListener('error', fail);
  if (video.error) fail();

  seek.addEventListener('input', function () {
    if (video.duration) video.currentTime = (seek.value / 100) * video.duration;
    draw();
    wake();
  });

  /* Sound and full screen */
  $('mute').addEventListener('click', function () { video.muted = !video.muted; });
  video.addEventListener('volumechange', function () {
    flag('muted', video.muted);
    $('mute').setAttribute('aria-label', video.muted ? 'Sound on' : 'Mute');
  });
  function full() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (stage.requestFullscreen) stage.requestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen(); // iPhone
  }
  if (!stage.requestFullscreen && !video.webkitEnterFullscreen) $('full').hidden = true;
  $('full').addEventListener('click', full);
  document.addEventListener('fullscreenchange', function () {
    flag('full', document.fullscreenElement);
    $('full').setAttribute('aria-label', document.fullscreenElement ? 'Leave full screen' : 'Full screen');
  });

  /* Keyboard */
  document.addEventListener('keydown', function (event) {
    if (event.metaKey || event.ctrlKey || event.altKey || body.dataset.state !== 'playing') return;
    var onButton = event.target.closest('button, a');
    if (event.key === ' ' && onButton) return;
    var actions = {
      ' ': toggle,
      k: toggle,
      f: full,
      m: function () { video.muted = !video.muted; },
      ArrowLeft: function () { jump(-5); },
      ArrowRight: function () { jump(5); },
    };
    var action = actions[event.key];
    if (!action) return wake();
    event.preventDefault();
    action();
  });
  ['pointermove', 'pointerdown'].forEach(function (type) { stage.addEventListener(type, wake); });

  /* Download and share */
  document.querySelectorAll('[data-download]').forEach(function (button) {
    button.addEventListener('click', function () { count('Video downloaded'); });
  });
  $('share').addEventListener('click', function () {
    if (navigator.share) return navigator.share({ title: document.title, url: link }).catch(function () {});
    function say(id, text) {
      $('share').replaceChildren(icon(id), Object.assign(document.createElement('span'), { textContent: text }));
    }
    navigator.clipboard.writeText(link).then(function () {
      say('done-icon', 'Link copied');
      setTimeout(function () { say('share-icon', 'Share'); }, 2500);
    }, function () { window.prompt('Copy this link', link); });
  });
})();
