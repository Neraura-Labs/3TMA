(()=> {
  const KEY = "3tma-player-memory-v1";
  const defaults = { chapter: 1, clues: [], choices: [], endingsSeen: [], flags: {}, profile: { participantId: "001", status: "قيد المراقبة", lastSeenChapter: 1, createdAt: Date.now() } };
  const read = () => {
    try { const saved = JSON.parse(localStorage.getItem(KEY) || "{}"); return { ...defaults, ...saved, profile: { ...defaults.profile, ...(saved.profile || {}) } }; }
    catch { return { ...defaults }; }
  };
  let state = read();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  window.T3TMemory = {
    get: () => typeof structuredClone === "function" ? structuredClone(state) : JSON.parse(JSON.stringify(state)),
    clue(id) { if (!state.clues.includes(id)) state.clues.push(id); save(); },
    choose(id, value) { state.choices = state.choices.filter(x => x.id !== id); state.choices.push({ id, value, at: Date.now() }); save(); },
    flag(id, value = true) { state.flags[id] = value; save(); },
    profile() { return JSON.parse(JSON.stringify(state.profile)); },
    updateProfile(patch) { state.profile = { ...state.profile, ...patch }; save(); },
    hasClue(id) { return state.clues.includes(id); },
    reset() { state = { ...defaults, clues: [], choices: [], endingsSeen: [], flags: {}, profile: { ...defaults.profile, createdAt: Date.now() } }; save(); }
  };
})();