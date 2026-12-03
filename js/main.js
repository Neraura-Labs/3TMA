(()=> {
  const $ = id => document.getElementById(id);
  const screens = ["profile", "kids", "intro", "question", "next", "ending"];
  let started = false;
  let chapterMounted = false;
  document.body.classList.remove("signal-face-show");
  const visitor = { name: "", age: 0, gender: "" };
  $("profile-form").addEventListener("submit", event => {
    event.preventDefault();
    const name = $("visitor-name").value.trim().replace(/\s+/g, " ");
    const age = Number($("visitor-age").value);
    const gender = $("visitor-gender").value;
    const error = $("profile-error");
    if (!name || !Number.isInteger(age) || age < 1 || age > 120 || !gender) {
      error.textContent = "راجع البيانات واكتبها بشكل صحيح.";
      return;
    }
    visitor.name = name.slice(0, 32);
    visitor.age = age;
    visitor.gender = gender;
    error.textContent = "";
    if (age <= 18) {
      $("kids-name").textContent = visitor.name;
      show("kids");
      return;
    }
    $("welcome-line").textContent = "أهلاً بيك يا " + visitor.name;
    show("intro");
  });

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
      if (introVisible && !document.hidden && !started) {
        document.body.classList.remove("intro-light-flicker");
        void document.body.offsetWidth;
        document.body.classList.add("intro-light-flicker");
        setTimeout(() => document.body.classList.remove("intro-light-flicker"), 520);
      }
      if (!started) signalGlitch();
    }, delay);
  }
  function introHaunting(first = true) {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const wait = first ? 4800 : 15000 + Math.random() * 9000;
    setTimeout(() => {
      if (!$("intro").classList.contains("hidden") && !document.hidden) {
        const presence = true;
        const cls = "intro-presence-show";
        document.body.classList.remove("intro-presence-show", "intro-warning-show");
        void document.body.offsetWidth;
        document.body.classList.add(cls);
        setTimeout(() => document.body.classList.remove(cls), 2200);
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

  function introBehavior() {
    const intro = $("intro");
    const status = intro.querySelector(".status");
    const heading = intro.querySelector("h1");
    const paragraph = intro.querySelector("p");
    if (!status || !heading || !paragraph) return;

    const originalStatus = status.innerHTML;
    const originalHeading = heading.textContent;
    const originalParagraph = paragraph.innerHTML;
    let played = false;

    function stillAtIntro() {
      return !intro.classList.contains("hidden") && !document.hidden && !started;
    }
    function whisper(statusText, title, copy, duration = 1900) {
      if (!stillAtIntro()) return;
      status.textContent = statusText;
      heading.textContent = title;
      paragraph.textContent = copy;
      intro.classList.add("intro-ui-breach");
      setTimeout(() => {
        status.innerHTML = originalStatus;
        heading.textContent = originalHeading;
        paragraph.innerHTML = originalParagraph;
        intro.classList.remove("intro-ui-breach");
      }, duration);
    }

    setTimeout(() => {
      if (played || !stillAtIntro()) return;
      played = true;
      whisper("تم رصد اتصال إضافي", "إنت لوحدك؟", "مفيش حد المفروض يكون هنا.", 2100);
    }, 14500);

    setTimeout(() => {
      if (!stillAtIntro()) return;
      whisper("مصدر الاتصال: غير معروف", "متبصّش وراك.", "إحنا مش بنهزر المرة دي.", 1600);
    }, 31000);
  }

  show("profile");
  signalGlitch();
  introHaunting();
  introBehavior();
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