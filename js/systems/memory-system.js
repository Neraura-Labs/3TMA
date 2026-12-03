(()=> {
  const KEY = "3tma-player-memory-v1";
  const defaults = { chapter: 1, clues: [], choices: [], endingsSeen: [], flags: {} };
  const read = () => {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch { return { ...defaults }; }
  };
  let state = read();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  window.T3TMemory = {
    get: () => typeof structuredClone === "function" ? structuredClone(state) : JSON.parse(JSON.stringify(state)),
    clue(id) { if (!state.clues.includes(id)) state.clues.push(id); save(); },
    choose(id, value) { state.choices = state.choices.filter(x => x.id !== id); state.choices.push({ id, value, at: Date.now() }); save(); },
    flag(id, value = true) { state.flags[id] = value; save(); },
    hasClue(id) { return state.clues.includes(id); },
    reset() { state = { ...defaults, clues: [], choices: [], endingsSeen: [], flags: {} }; save(); }
  };
})();