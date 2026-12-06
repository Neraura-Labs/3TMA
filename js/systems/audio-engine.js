(()=> {
  const sources = {
    effects: {
      door: "https://upload.wikimedia.org/wikipedia/commons/7/74/Door_handle_creaking.ogg",
      knock: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Knocking_on_wood_or_door.ogg",
      radio: "https://upload.wikimedia.org/wikipedia/commons/2/26/UVB-76.ogg",
      footsteps: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Concrete_Steps_2.ogg"
    },
    ambience: {
      heartbeat: "https://upload.wikimedia.org/wikipedia/commons/7/75/Heartbeat.ogg"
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

    audio.addEventListener("ended", () => {
      if (active.get(key) === audio) active.delete(key);
    }, { once: true });
    audio.addEventListener("error", () => {
      if (active.get(key) === audio) active.delete(key);
    }, { once: true });

    audio.play().catch(() => {
      if (active.get(key) === audio) active.delete(key);
    });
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