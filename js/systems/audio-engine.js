(()=> {
  const commons = name => "https://commons.wikimedia.org/wiki/Special:Redirect/file/" + encodeURIComponent(name);
  const sources = {
    effects: {
      door: commons("Door handle creaking.ogg"),
      knock: commons("Knocking on wood or door.ogg"),
      radio: commons("UVB-76.ogg"),
      footsteps: commons("Concrete Steps 2.ogg")
    },
    ambience: {
      heartbeat: commons("Heartbeat.ogg")
    }
  };
  const active = new Map();
  let unlocked = false;

  function unlock() {
    unlocked = true;
    return true;
  }

  function play(group, name, options = {}) {
    if (!unlocked) return false;
    const src = sources[group] && sources[group][name];
    if (!src) return false;

    const key = group + ":" + name;
    stop(group, name);

    const audio = new Audio(src);
    audio.preload = "auto";
    audio.volume = Math.max(0, Math.min(1, options.volume ?? 0.7));
    audio.loop = Boolean(options.loop);
    if (Number.isFinite(options.playbackRate)) audio.playbackRate = options.playbackRate;
    active.set(key, audio);

    const clear = () => {
      if (active.get(key) === audio) active.delete(key);
    };
    audio.addEventListener("ended", clear, { once: true });
    audio.addEventListener("error", clear, { once: true });

    audio.play().catch(clear);
    return true;
  }

  function stop(group, name) {
    const key = group + ":" + name;
    const audio = active.get(key);
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    active.delete(key);
  }

  function stopAll() {
    for (const [key, audio] of active) {
      audio.pause();
      audio.currentTime = 0;
      active.delete(key);
    }
  }

  window.T3TAudio = { unlock, play, stop, stopAll, sources };
})();