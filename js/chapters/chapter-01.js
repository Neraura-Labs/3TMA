(()=> {
  const $ = (root, selector) => root.querySelector(selector);
  const clueData = {
    wall: { title: "الحائط", text: "فيه 3 أرقام محفورة وسط الخربشة. أول رقم واضح: 4.", code: "4", id: "wall" },
    desk: { title: "الدرج", text: "جوه الدرج ورقة قديمة مكتوب عليها: «اللي في النص عمره ما بيتغير». الرقم التاني: 1.", code: "1", id: "desk" },
    tape: { title: "التسجيل", text: "صوت متقطع بيقول: «...والباب مش هيفتح غير لما تفتكر آخر رقم... سبعة». الرقم الأخير: 7.", code: "7", id: "tape" }
  };
  function mount(root, onExit) {
    let stage = "intro";
    const memory = window.T3TMemory;
    const audio = window.T3TAudio;
    const seen = new Set(memory.get().clues);
    const render = () => {
      if (stage === "intro") {
        root.innerHTML = `
          <div class="chapter-kicker">CHAPTER 01 <span>·</span> THE INVITATION</div>
          <div class="chapter-status"><i></i> اتصال مفتوح</div>
          <h1>الممر الأول</h1>
          <p class="chapter-copy">الصوت جاي من مكان مش باين. مفيش غير باب مقفول ومكتب قديم وتسجيل شغال لوحده.</p>
          <div class="operator-line"><span>OPERATOR / صوت وارد</span><p>«ألو... سامعني؟<br>متقلقش. أنا معاك... بس اسمعني كويس.»</p></div>
          <p class="chapter-note">اضغط متابعة لما تكون مستعد.</p>
          <button class="primary" data-action="explore">متابعة</button>`;
      } else if (stage === "explore") {
        root.innerHTML = `
          <div class="chapter-kicker">CHAPTER 01 <span>·</span> INVESTIGATION</div>
          <div class="chapter-status"><i></i> دور على أي حاجة تساعدك</div>
          <h1>المكان مش فاضي</h1>
          <p class="chapter-copy">قدامك حائط عليه خربشة، مكتب قديم، ومسجل كاسيت. فتّش فيهم قبل ما تفتح الباب.</p>
          <div class="clue-grid">
            <button class="clue-card ${seen.has("wall") ? "found" : ""}" data-action="clue" data-clue="wall"><b>01</b><strong>الحائط</strong><small>${seen.has("wall") ? "تم العثور على الدليل" : "افحص الخربشة"}</small></button>
            <button class="clue-card ${seen.has("desk") ? "found" : ""}" data-action="clue" data-clue="desk"><b>02</b><strong>المكتب</strong><small>${seen.has("desk") ? "تم العثور على الدليل" : "افتح الدرج"}</small></button>
            <button class="clue-card ${seen.has("tape") ? "found" : ""}" data-action="clue" data-clue="tape"><b>03</b><strong>المسجل</strong><small>${seen.has("tape") ? "تم العثور على الدليل" : "شغّل الشريط"}</small></button>
          </div>
          <div class="clue-result" aria-live="polite">كل دليل هتلاقيه هيفضل محفوظ في أرشيفك.</div>
          <button class="primary" data-action="to-code" ${seen.size < 3 ? "disabled" : ""}>جرّب تفتح الباب</button>`;
      } else if (stage === "code") {
        root.innerHTML = `
          <div class="chapter-kicker">CHAPTER 01 <span>·</span> LOCKED DOOR</div>
          <div class="chapter-status"><i></i> مطلوب رمز من 3 أرقام</div>
          <h1>الباب مستني</h1>
          <p class="chapter-copy">رتّب الأرقام اللي لقيتها بنفس ترتيب الأدلة: الحائط، المكتب، المسجل.</p>
          <form class="code-form" data-form="code">
            <label for="door-code">الرمز</label>
            <input id="door-code" name="code" inputmode="numeric" maxlength="3" pattern="[0-9]{3}" autocomplete="off" placeholder="•••" required>
            <p class="code-error" aria-live="polite"></p>
            <button class="primary" type="submit">افتح الباب</button>
          </form>
          <button class="text-button" data-action="back-explore">راجع الأدلة</button>`;
      } else if (stage === "after-code") {
        root.innerHTML = `
          <div class="chapter-kicker">CHAPTER 01 <span>·</span> SIGNAL LOST</div>
          <div class="chapter-status danger"><i></i> تم فتح الباب</div>
          <h1>استنى... أنا مسمحتلكش</h1>
          <div class="operator-line distorted"><span>OPERATOR / اتصال متداخل</span><p>«إنت فتحت الباب؟<br>أنا... أنا مقولتكش تفتحه.<br>فيه حد كان واقف وراك؟»</p></div>
          <p class="chapter-copy">من ورا الباب فيه نور أحمر خافت. تقدر تدخل... أو ترجع للمكتب.</p>
          <div class="chapter-actions">
            <button class="primary" data-action="enter">ادخل</button>
            <button class="refuse" data-action="retreat">ارجع</button>
          </div>`;
      } else if (stage === "end") {
        const choice = memory.get().choices.find(x => x.id === "chapter01-door");
        const entered = choice && choice.value === "enter";
        root.innerHTML = `
          <div class="chapter-kicker">CHAPTER 01 <span>·</span> END OF FIRST CONTACT</div>
          <div class="chapter-status"><i></i> ${entered ? "تم تسجيل الدخول" : "تم تسجيل التراجع"}</div>
          <h1>${entered ? "كان مستنيك" : "الباب اتقفل لوحده"}</h1>
          <p class="chapter-copy">${entered ? "أول ما دخلت، سمعت صوت الـ Operator من وراك: «متلفش... أنا لسه بره»." : "رجعت خطوتين. سمعت قفلة الباب، وبعدها صوت واطي قال: «المرة الجاية مش هتعرف ترجع»."}</p>
          <div class="archive-stamp">تم حفظ تقدمك · الفصل الأول</div>
          <button class="primary" data-action="finish">إنهاء الفصل التجريبي</button>`;
      }
    };
    root.addEventListener("click", event => {
      const button = event.target.closest("[data-action]");
      if (!button || !root.contains(button) || button.disabled) return;
      const action = button.dataset.action;
      if (action === "explore") { stage = "explore"; audio.play("operator", "contact"); }
      if (action === "clue") {
        const clue = clueData[button.dataset.clue];
        if (!clue) return;
        seen.add(clue.id); memory.clue(clue.id);
        const result = $(".clue-result", root);
        if (result) result.innerHTML = "<strong>" + clue.title + ":</strong> " + clue.text;
        button.classList.add("found");
        button.querySelector("small").textContent = "تم العثور على الدليل";
        const next = $('[data-action="to-code"]', root);
        if (next && seen.size === 3) next.disabled = false;
        audio.play("effects", "discovery", { volume: 0.45 });
        if (clue.id === "tape") audio.play("operator", "warning");
      }
      if (action === "to-code") { stage = "code"; render(); }
      if (action === "back-explore") { stage = "explore"; render(); }
      if (action === "enter" || action === "retreat") {
        memory.choose("chapter01-door", action);
        stage = "end"; render();
        audio.play("effects", "door");
      }
      if (action === "finish") onExit && onExit();
    });
    root.addEventListener("submit", event => {
      if (event.target.dataset.form !== "code") return;
      event.preventDefault();
      const input = $("#door-code", root);
      const error = $(".code-error", root);
      if (input.value.trim() === "417") {
        memory.flag("chapter01-solved");
        stage = "after-code";
        audio.play("operator", "doubt");
        render();
      } else {
        error.textContent = "الرمز غلط... اسمع التسجيلات تاني.";
        input.value = "";
        input.focus();
      }
    });
    render();
  }
  window.T3TChapter01 = { mount };
})();