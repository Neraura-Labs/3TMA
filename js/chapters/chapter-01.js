(()=> {
  const $ = (root, selector) => root.querySelector(selector);
  const clueText = {
    phone: { title:"المكالمة اللي متردتش", body:"في سجل المكالمات رقمك متصل بالشقة الساعة 03:17... والمكالمة مدتها 00:00. تحتها رسالة صوتية محفوظة باسم: «أنا جوه».", note:"الرقم اللي بيتصل بيك هو رقمك." },
    wall: { title:"الخربشة", body:"تحت طبقة الدهان في الحائط أرقام محفورة: 4 - ؟ - ؟. وتحتها جملة مكتوبة بضوافر أو حاجة حادة: «متصدقش اللي يقولك إنه بره».", digit:"4", note:"أول رقم في الرمز: 4." },
    drawer: { title:"الدرج المقفول", body:"جوه الدرج صورة قديمة للممر. في ضهرها مكتوب: «اللي في النص عمره ما بيتغير». الرقم اللي في النص هو 1.", digit:"1", note:"الرقم التاني: 1." },
    tape: { title:"شريط الكاسيت", body:"الصوت مش واضح في الأول. بعد تشويش طويل تسمع نفس صوتك بيهمس: «آخر رقم... سبعة. ومتفتحش لما تسمع الخبطة الرابعة».", digit:"7", note:"آخر رقم: 7. وبعدها تسمع خَبطة من وراك." },
    camera: { title:"الشاشة المكسورة", body:"الكاميرا بتعرض نفس الأوضة... بس في الصورة فيه شخص واقف وراك. لما تلف بعينك، الأوضة فاضية. الصورة بتتأخر عنك بثانيتين.", note:"الكاميرا بتسجل حاجة مش موجودة قدامك." },
    mirror: { title:"المراية", body:"على البخار مكتوب: «إنت مش أول واحد يدخل». وتحت الجملة بصمات إيد من الناحية التانية للزجاج.", note:"في حد كان محبوس هنا قبلك." }
  };
  function mount(root, onExit) {
    root.__chapterAbort?.abort();
    const controller = new AbortController();
    root.__chapterAbort = controller;
    const memory = window.T3TMemory;
    const audio = window.T3TAudio;
    let stage = "briefing", active = "", knocks = 0, threat = 0, solved = !!memory.get().flags.chapter01_solved, roomClockTimer = null, roomStartedAt = 0;
    const seen = new Set(memory.get().clues);
    const discovered = id => seen.has(id);
    const saveClue = id => { seen.add(id); memory.clue(id); memory.flag("chapter01_seen_"+id); };
    const play = (group,name,options) => { try { audio && audio.play(group,name,options||{}); } catch {} };
    const modal = (title,body,footer="") => {
      const layer = $("#room-modal",root);
      layer.innerHTML = '<div class="room-modal-card" role="dialog" aria-modal="true"><button class="modal-close" data-action="close" aria-label="إغلاق">×</button><div class="room-modal-kicker">ملاحظة من الشقة 13</div><h2>'+title+'</h2><div class="room-modal-body">'+body+'</div>'+footer+'</div>';
      layer.classList.remove("is-hidden");
      layer.querySelector(".modal-close").focus();
    };
    const closeModal = () => { $("#room-modal",root).classList.add("is-hidden"); const closedItem=active; active=""; if(closedItem==="phone" && stage==="room") setTimeout(()=>whisper("إنت سمعتني... صح؟",150),650); };
    function renderBriefing(){
      root.innerHTML = '<div class="chapter-kicker">CHAPTER 01 / THE APARTMENT</div><div class="chapter-intro"><div class="intro-noise"></div><div class="intro-time">03:21 AM · تسجيل مستمر</div><h1>الشقة رقم 13</h1><p>الباب اتفتح... بس مفيش حد وراه.</p><p class="intro-small">صوت الـ Operator اختفى. موبايلك فقد الشبكة. وفي آخر الممر باب تاني مفتوح على أوضة ضلمة.</p><button class="room-primary" data-action="enter-room">ادخل الأوضة</button><div class="intro-foot">مفيش خريطة. مفيش حد هينقذك.</div></div>';
    }
    function renderRoom(){
      if(roomClockTimer) clearInterval(roomClockTimer);
      roomStartedAt = Date.now();
      const found = ["phone","wall","drawer","tape","camera","mirror"].filter(discovered).length;
      root.innerHTML = '<div class="room-topline"><span>الشقة 13 / غرفة المعيشة</span><span class="room-clock" id="room-clock">03:21:08</span></div>'+
      '<div class="room-status"><i></i><span id="room-status-text">دوس على العلامات اللي فوق الحاجات في الأوضة وافحصها واحدة واحدة.</span></div>'+
      '<div class="apartment-scene" id="apartment-scene">'+
        '<div class="room-back-wall"><div class="wall-paper"></div><div class="wall-stain"></div><div class="wall-writing">٤ ؟ ؟</div><div class="wall-frame"></div></div>'+
        '<div class="room-left-wall"></div><div class="room-right-wall"></div>'+
        '<div class="room-ceiling"></div><div class="room-floor"></div>'+
        '<div class="room-window"><div class="window-glass"></div><div class="window-curtain"></div></div>'+
        '<div class="room-door-object"><div class="door-number">13</div><div class="door-knob"></div></div>'+
        '<div class="room-desk"><div class="desk-top"></div><div class="desk-drawer"></div><div class="desk-leg one"></div><div class="desk-leg two"></div></div>'+
        '<div class="room-chair"></div><div class="room-lamp"></div>'+
        '<div class="room-tv"><div class="tv-screen"><span>NO SIGNAL</span></div><div class="tv-led"></div></div>'+
        '<div class="room-mirror"><span class="mirror-reflection"></span></div>'+
        '<div class="room-phone"><span></span></div>'+
        '<div class="room-tape"><span></span></div>'+
        '<div class="room-shadow" id="room-shadow"></div>'+
        '<button class="room-hotspot hs-phone '+(discovered("phone")?"found":"")+'" data-action="inspect" data-id="phone" aria-label="افحص الهاتف"><span>الهاتف</span></button>'+
        '<button class="room-hotspot hs-wall '+(discovered("wall")?"found":"")+'" data-action="inspect" data-id="wall" aria-label="افحص الحائط"><span>الحائط</span></button>'+
        '<button class="room-hotspot hs-drawer '+(discovered("drawer")?"found":"")+'" data-action="inspect" data-id="drawer" aria-label="افحص الدرج"><span>الدرج</span></button>'+
        '<button class="room-hotspot hs-tape '+(discovered("tape")?"found":"")+'" data-action="inspect" data-id="tape" aria-label="شغل المسجل"><span>المسجل</span></button>'+
        '<button class="room-hotspot hs-camera '+(discovered("camera")?"found":"")+'" data-action="inspect" data-id="camera" aria-label="افحص الشاشة"><span>الكاميرا</span></button>'+
        '<button class="room-hotspot hs-mirror '+(discovered("mirror")?"found":"")+'" data-action="inspect" data-id="mirror" aria-label="افحص المراية"><span>المراية</span></button>'+
        '<button class="room-hotspot hs-door" data-action="door" aria-label="افحص الباب"><span>الباب</span></button>'+
      '</div>'+
      '<div class="room-bottom"><div class="evidence-count"><span id="evidence-count">'+found+'</span> / 6 أدلة</div><div class="room-inventory" id="room-inventory">'+["phone","wall","drawer","tape","camera","mirror"].filter(discovered).map(id=>'<span>'+clueText[id].title+'</span>').join("")+'</div><button class="room-journal" data-action="journal">دفتر الملاحظات</button></div>'+
      '<div class="room-modal is-hidden" id="room-modal"></div><div class="room-whisper" id="room-whisper" aria-live="polite"></div><div class="room-breath" id="room-breath" aria-hidden="true"></div>';
      if(solved) setStatus("الباب مفتوح... بس لسه فيه حاجة ناقصة.");
      const clock = $("#room-clock",root);
      roomClockTimer = setInterval(()=>{
        if(!clock || !root.isConnected) { clearInterval(roomClockTimer); roomClockTimer=null; return; }
        const elapsed = Math.floor((Date.now()-roomStartedAt)/1000);
        const total = (3*3600)+(21*60)+8+elapsed;
        const hh=String(Math.floor(total/3600)%24).padStart(2,"0");
        const mm=String(Math.floor(total%3600/60)).padStart(2,"0");
        const ss=String(total%60).padStart(2,"0");
        clock.textContent=hh+":"+mm+":"+ss;
      },1000);
    }
    function setStatus(message){ const el=$("#room-status-text",root); if(el) el.textContent=message; }
    function whisper(message,delay=0){
      const el=$("#room-whisper",root); if(!el)return;
      el.textContent=""; el.classList.remove("show");
      setTimeout(()=>{el.textContent=message;el.classList.add("show");},delay);
    }
    function inspect(id){
      const item=clueText[id]; if(!item)return;
      active=id;
      if(!discovered(id)){
        saveClue(id);
        const count=$("#evidence-count",root); if(count) count.textContent=seen.size;
        const inv=$("#room-inventory",root); if(inv) inv.insertAdjacentHTML("beforeend","<span>"+item.title+"</span>");
        const spot=$('[data-id="'+id+'"]',root); if(spot) spot.classList.add("found");
        play("effects","discovery",{volume:.35});
      }
      let body=item.body;
      if(item.digit) body+='<p class="clue-digit">'+item.digit+'</p>';
      body+='<p class="clue-note">'+item.note+'</p>';
      let extra="";
      if(id==="tape" && threat<1){
        threat=1; extra='<p class="room-danger">... خَبطة واحدة جت من وراك.</p>';
      }
      modal(item.title,body,'<button class="room-primary" data-action="close">رجوع</button>'+extra);
      if(id==="phone"){
        setStatus("المكالمة مسجلة... رغم إن الخط مفصول.");
      }
      if(id==="tape"){ play("operator","warning",{volume:.55}); setStatus("التسجيل خلص... بس الصوت مكمل."); if(threat===1) whisper("خَبطة.",350); knocks++; }
      if(id==="camera"){ const scene=$("#apartment-scene",root); scene.classList.add("camera-glitch"); setTimeout(()=>scene.classList.remove("camera-glitch"),1800); setTimeout(()=>{if(stage==="room" && !$("#room-modal",root).classList.contains("is-hidden")) return; whisper("هو كان واقف هنا من الأول.",250);},2100); }
      if(id==="mirror" && discovered("camera")){
        setTimeout(()=>whisper("الصورة في المراية اتحركت بعدك."),500);
        setTimeout(()=>{
          if(stage!=="room" || !$("#room-modal",root).classList.contains("is-hidden"))return;
          const scene=$("#apartment-scene",root);if(scene)scene.classList.add("mirror-lag");
          play("operator","doubt",{volume:.3});
          whisper("إنت اتحركت... هو لأ.",700);
          setTimeout(()=>scene&&scene.classList.remove("mirror-lag"),2200);
        },1800);
      }
      if(seen.size>=3 && !solved) setStatus("معاك أرقام كفاية. بس متستعجلش على الباب.");
      if(seen.size>=5 && threat<2){ threat=2; setTimeout(()=>{if(!$("#room-modal",root).classList.contains("is-hidden"))return;whisper("فيه حد بيجر رجلينه في الممر...");play("ambience","heartbeat",{volume:.5});setStatus("فيه حركة وراك.");},1800); }
    }
    function journal(){
      const lines=[...seen].map(id=>'<li><b>'+clueText[id].title+'</b><span>'+clueText[id].note+'</span></li>').join("");
      modal("دفتر الملاحظات",lines?'<ul class="journal-list">'+lines+'</ul>':'<p>لسه مفيش حاجة اتسجلت. فتّش الأوضة.</p>','<button class="room-primary" data-action="close">قفل الدفتر</button>');
    }
    function door(){
      if(!solved){
        if(!["wall","drawer","tape"].every(discovered)){
          modal("الباب مقفول","الباب تقيل ومفيش مقبض من الناحية دي. في لوحة أرقام صغيرة جنب الإطار. محتاج تكتشف الرمز الأول.",'<button class="room-primary" data-action="close">رجوع</button>');
          play("effects","door",{volume:.25}); return;
        }
        modal("لوحة الأرقام",'العلامات اللي لقيتها ممكن تكون الرمز. رتبها زي ما ظهرتلك: الحائط، الدرج، الشريط.<form class="room-code-form" data-form="door-code"><input name="code" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="•••" aria-label="رمز الباب"><p class="code-error" aria-live="polite"></p><button class="room-primary" type="submit">جرّب الرمز</button></form>','<button class="room-secondary" data-action="close">مش دلوقتي</button>');
      }else{
        modal("الباب مفتوح","من ورا الباب مفيش ممر. فيه نفس الأوضة... بس كل حاجة فيها متعكوسة. وعلى الحيطة مكتوب اسمك.",'<button class="room-primary" data-action="cross">ادخل</button><button class="room-secondary" data-action="retreat">ارجع ومتدخلش</button>');
      }
    }
    function endScene(){
      const choices=memory.get().choices;
      const entered=choices.find(x=>x.id==="chapter01-final")?.value==="cross";
      memory.flag("chapter01_complete");
      memory.choose("chapter01-ending",entered?"THE_LOOP":"THE_SILENCE");
      if(memory.updateProfile) memory.updateProfile({status: entered ? "إعادة احتجاز" : "اتصال منقطع", lastSeenChapter: 1});
      if(roomClockTimer){clearInterval(roomClockTimer);roomClockTimer=null;}
      root.innerHTML='<div class="chapter-kicker">CHAPTER 01 / END OF FIRST CONTACT</div><div class="chapter-ending"><div class="ending-mark">13</div><p class="ending-label">تم حفظ التقدم</p><h1>'+(entered?"إنت رجعت لنفس المكان.":"الباب اتقفل... من الناحيتين.")+'</h1><p>'+(entered?"الأوضة اللي دخلتها هي نفس الأوضة. نفس المكتب. نفس التسجيل. بس المرة دي... فيه حد قاعد على الكرسي ووشه للحيطة.":"سمعت صوتك من جوه بيقول: «متفتحش لحد... حتى لو كان إنت». وبعدها النور طفى.")+'</p><div class="ending-divider"></div><p class="ending-small">الفصل الأول — انتهى الاتصال</p><button class="room-primary" data-action="finish">إنهاء الفصل</button></div>';
      play("operator","doubt",{volume:.7});
    }
    const handleClick = event=>{
      const button=event.target.closest("[data-action]"); if(!button||!root.contains(button))return;
      const action=button.dataset.action;
      if(action==="enter-room"){
        stage="room";renderRoom();play("ambience","room",{volume:.2,loop:true});
        setTimeout(()=>{if(stage!=="room")return;play("operator","warning",{volume:.18});whisper("استنى... فيه حد بيتحرك في الممر.",250);},5200);
        // A one-time silhouette appears only after the player has settled into the room.
        setTimeout(()=>{
          if(stage!=="room" || !root.isConnected)return;
          const scene=$("#apartment-scene",root), shadow=$("#room-shadow",root);
          if(!scene||!shadow)return;
          scene.classList.add("presence-arrives");
          play("effects","radio",{volume:.2});
          setStatus("متتحركش... فيه حد واقف عند الباب.");
          setTimeout(()=>{
            if(stage!=="room")return;
            scene.classList.remove("presence-arrives");
            setStatus("الباب لسه مقفول.");
            whisper("هو اختفى... ولا إنت اللي مش شايفه؟",350);
          },3400);
        },11500);
        // Four knocks: the last one comes from inside the room, not the door.
        setTimeout(()=>{
          if(stage!=="room" || !root.isConnected)return;
          const scene=$("#apartment-scene",root);
          if(scene)scene.classList.add("room-knocking");
          play("effects","door",{volume:.42});
          whisper("واحدة... اتنين... تلاتة...",150);
          setTimeout(()=>{
            if(stage!=="room")return;
            play("effects","door",{volume:.7});
            if(scene)scene.classList.remove("room-knocking");
            whisper("الرابعة كانت من وراك.",200);
            setStatus("متبصش وراك.");
          },2100);
        },28500);
        return;
      }
      if(action==="inspect"){inspect(button.dataset.id);return;}
      if(action==="close"){closeModal();return;}
      if(action==="journal"){journal();return;}
      if(action==="door"){door();return;}
      if(action==="cross"){memory.choose("chapter01-final","cross");endScene();return;}
      if(action==="retreat"){memory.choose("chapter01-final","retreat");endScene();return;}
      if(action==="finish"){onExit&&onExit();return;}
    };
    const handleSubmit = event=>{
      if(event.target.dataset.form!=="door-code")return;
      event.preventDefault();
      const input=event.target.elements.code, error=$(".code-error",root);
      if(input.value.trim()==="417"){
        solved=true;memory.flag("chapter01_solved");memory.choose("chapter01-code","417");
        closeModal();setStatus("الباب اتفتح... ومفيش صوت جاي من الناحية التانية.");
        const scene=$("#apartment-scene",root);scene.classList.add("door-open");
        play("effects","door",{volume:.75});whisper("الهواء اللي طلع من ورا الباب كان ساقع.");
        setTimeout(()=>{if(stage==="room")modal("الباب اتحرك لوحده","قبل ما تلمس المقبض، الباب اتفتح سنتيمتر واحد. ومن الشق سمعت صوتك بيقول: «متدخلش... أنا لسه جوه».",'<button class="room-primary" data-action="close">رجوع</button>');},1300);
      }else{
        error.textContent="لأ... الرمز مش ده. راجع اللي سمعته.";
        input.value="";input.focus();play("operator","warning",{volume:.25});
      }
    };
    controller.signal.addEventListener("abort",()=>{if(roomClockTimer){clearInterval(roomClockTimer);roomClockTimer=null;} try{audio&&audio.stop("ambience","room");}catch{}},{once:true});
    root.addEventListener("click",handleClick,{signal:controller.signal});
    root.addEventListener("submit",handleSubmit,{signal:controller.signal});
    if(memory.hasClue("wall")&&memory.hasClue("drawer")&&memory.hasClue("tape")) solved=!!memory.get().flags.chapter01_solved;
    renderBriefing();
  }
  window.T3TChapter01={mount};
})();