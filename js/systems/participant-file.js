(()=> {
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
  function render(root) {
    const memory = window.T3TMemory;
    const profile = memory ? memory.profile() : { participantId:"001", status:"قيد المراقبة", lastSeenChapter:1 };
    const data = memory ? memory.get() : { clues:[], flags:{} };
    const completed = data.flags.chapter01_complete ? 1 : 0;
    root.innerHTML = `
      <article class="participant-card">
        <div class="participant-meta"><span>ATMA / RESTRICTED ARCHIVE</span><span class="file-seal">سري للغاية</span></div>
        <div class="participant-rule"></div>
        <div class="participant-kicker">ملف نفسي · سجل داخلي</div>
        <h1>ملف المشارك <strong>${esc(profile.participantId || "001")}</strong></h1>
        <p class="participant-subtitle">هذا الملف مخصص لفريق المراقبة فقط.</p>
        <div class="participant-stamp" aria-hidden="true">تحت المراقبة</div>
        <div class="participant-fields">
          <div><span>حالة المشاركة</span><b><i></i>${esc(profile.status || "قيد المراقبة")}</b></div>
          <div><span>الفصول المكتملة</span><b>${String(completed).padStart(2,"0")} / 08</b></div>
          <div><span>آخر تسجيل</span><b>03:17 AM</b></div>
          <div><span>الأدلة المسجلة</span><b>${String((data.clues || []).length).padStart(2,"0")}</b></div>
        </div>
        <div class="participant-note">
          <span>ملاحظة من المشرف</span>
          <p>«متثقش في كل اللي هتشوفه.»</p>
        </div>
        <div class="participant-footer"><span>ACCESS LEVEL: OBSERVER</span><span>FILE 001 / 08</span></div>
        <button id="open-profile" class="participant-enter">استلام الملف ومتابعة الاختبار <span>←</span></button>
        <p class="participant-disclaimer">بمجرد المتابعة، سيتم تسجيل اختياراتك داخل التجربة.</p>
      </article>`;
  }
  window.T3TParticipantFile = { render };
})();