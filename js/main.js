(()=> {
  const $ = id => document.getElementById(id);
  const screens = ["intro", "question", "next", "ending"];
  let started = false;
  let chapterMounted = false;
  document.body.classList.remove("signal-face-show");

  function show(id) {
    screens.forEach(name => $(name).classList.toggle("hidden", name !== id));
  }
  function play(id) {
    const audio = $(id);
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    audio.volume = .92;
    const result = audio.play();
    if (result && result.catch) result.catch(() => {});
  }
  function speakEscape() {
    const face = document.querySelector(".signal-face");
    document.body.classList.remove("signal-face-show");
    if (face) void face.offsetWidth;
    document.body.classList.add("signal-face-show");
    play("voiceAudio");
    setTimeout(() => document.body.classList.remove("signal-face-show"), 3400);
  }
  function signalGlitch() {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const delay = 2600 + Math.random() * 4200;
    setTimeout(() => {
      const introVisible = !$("intro").classList.contains("hidden");
      if (introVisible && !document.hidden) {
        document.body.classList.remove("intro-light-flicker");
        void document.body.offsetWidth;
        document.body.classList.add("intro-light-flicker");
        setTimeout(() => document.body.classList.remove("intro-light-flicker"), 520);
      }
      signalGlitch();
    }, delay);
  }
  function introHaunting(first = true) {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const wait = first ? 1900 : 5200 + Math.random() * 4200;
    setTimeout(() => {
      if (!$("intro").classList.contains("hidden") && !document.hidden) {
        const presence = first || Math.random() > .28;
        const cls = presence ? "intro-presence-show" : "intro-warning-show";
        document.body.classList.remove("intro-presence-show", "intro-warning-show");
        void document.body.offsetWidth;
        document.body.classList.add(cls);
        setTimeout(() => document.body.classList.remove(cls), presence ? 1700 : 1300);
      }
      introHaunting(false);
    }, wait);
  }

  function startChapter() {
    show("next");
    if (!chapterMounted && window.T3TChapter01) {
      chapterMounted = true;
      const oldRoot = $("chapter-root");
      const freshRoot = oldRoot.cloneNode(false);
      oldRoot.replaceWith(freshRoot);
      window.T3TChapter01.mount(freshRoot, () => {
        chapterMounted = false;
        started = false;
        $("start").disabled = false;
        $("start").textContent = "إعادة التجربة";
        show("intro");
      });
    }
  }

  signalGlitch();
  introHaunting();
  $("start").addEventListener("click", () => {
    if (started) return;
    started = true;
    $("start").disabled = true;
    $("start").textContent = "...";
    if (window.T3TAudio) window.T3TAudio.unlock();
    setTimeout(() => {
      document.body.classList.add("glitch");
      $("shock").classList.add("show");
      play("jumpAudio");
      setTimeout(() => {
        $("shock").classList.remove("show");
        document.body.classList.remove("glitch");
        show("question");
      }, 1600);
    }, 900);
  });
  $("accept").addEventListener("click", () => {
    if (window.T3TAudio) window.T3TAudio.unlock();
    startChapter();
  });
  $("refuse").addEventListener("click", () => {
    show("ending");
    play("jumpAudio");
    setTimeout(speakEscape, 1050);
  });
  $("leave").addEventListener("click", () => {
    window.close();
    $("endNote").textContent = "المتصفح منع إغلاق الصفحة تلقائيًا. اقفل التبويب يدويًا لإنهاء التجربة.";
    $("leave").textContent = "تم";
    $("leave").disabled = true;
  });
})();