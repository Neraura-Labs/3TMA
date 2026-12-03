(()=> {
  const tracks = {
    operator: {
      contact: "assets/audio/operator/01-contact.mp3",
      warning: "assets/audio/operator/02-warning.mp3",
      doubt: "assets/audio/operator/03-doubt.mp3",
      broken: "assets/audio/operator/04-broken.mp3",
      final: "assets/audio/operator/05-final-warning.mp3"
    },
    ambience: {
      room: "assets/audio/ambience/room-tone.mp3",
      heartbeat: "assets/audio/ambience/heartbeat.mp3"
    },
    effects: {
      radio: "assets/audio/effects/radio-static.mp3",
      door: "assets/audio/effects/door-open.mp3",
      discovery: "assets/audio/effects/clue-found.mp3"
    }
  };
  const active = new Map();
  let unlocked = false;
  function unlock() { unlocked = true; }
  function play(group, name, options = {}) {
    if (!unlocked) return false;
    const src = tracks[group] && tracks[group][name];
    if (!src) return false;
    const key = group + ":" + name;
    const previous = active.get(key);
    if (previous) { previous.pause(); previous.currentTime = 0; }
    const audio = new Audio(src);
    audio.preload = "auto";
    audio.volume = Math.max(0, Math.min(1, options.volume ?? 0.72));
    audio.loop = Boolean(options.loop);
    active.set(key, audio);
    audio.play().catch(() => {});
    if (!audio.loop) audio.addEventListener("ended", () => active.delete(key), { once: true });
    return true;
  }
  function stop(group, name) {
    const key = group + ":" + name;
    const audio = active.get(key);
    if (audio) { audio.pause(); audio.currentTime = 0; active.delete(key); }
  }
  function stopAll() {
    active.forEach(audio => { audio.pause(); audio.currentTime = 0; });
    active.clear();
  }
  window.T3TAudio = { unlock, play, stop, stopAll, tracks };
})();