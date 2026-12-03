(()=> {
  const $ = id => document.getElementById(id);
  const scenes = ["opening","recording","choice","door","chapter"];
  let started = false;
  let audioContext = null;
  let masterGain = null;
  let chapterMounted = false;
  const answers = { home: false, who: false };

  function show(id) {
    scenes.forEach(name => $(name).classList.toggle("is-hidden", name !== id));
  }
  function unlockSound() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioContext) {
      audioContext = new AudioCtx();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioContext.destination);
      const osc = audioContext.createOscillator();
      const low = audioContext.createBiquadFilter();
      const gain = audioContext.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = 42;
      low.type = "lowpass";
      low.frequency.value = 75;
      gain.gain.value = 0.17;
      osc.connect(low); low.connect(gain); gain.connect(masterGain); osc.start();
      masterGain.gain.setTargetAtTime(0.12, audioContext.currentTime, 1.8);
    }
    if (audioContext.state === "suspended") audioContext.resume().catch(()=>{});
  }
  function tone(freq=58,duration=.22,volume=.12,type="sine") {
    if (!audioContext) return;
    const osc=audioContext.createOscillator(), gain=audioContext.createGain();
    osc.type=type; osc.frequency.setValueAtTime(freq,audioContext.currentTime);
    gain.gain.setValueAtTime(.0001,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume,audioContext.currentTime+.025);
    gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+duration);
    osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+duration+.04);
  }
  function knock() {
    tone(47,.19,.24,"triangle");
    setTimeout(()=>tone(39,.24,.2,"triangle"),390);
    setTimeout(()=>tone(44,.16,.16,"triangle"),810);
  }
  function buildWaveform() {
    const wave=$("waveform");
    for(let i=0;i<39;i++){
      const bar=document.createElement("i");
      bar.style.setProperty("--h",(7+Math.abs(Math.sin(i*1.71)*Math.cos(i*.43))*32)+"px");
      bar.style.setProperty("--d",(-Math.random()*.9)+"s");
      wave.appendChild(bar);
    }
  }
  function startChapter() {
    show("chapter");
    if(chapterMounted || !window.T3TChapter01) return;
    chapterMounted=true;
    const root=$("chapter-root");
    window.T3TChapter01.mount(root,()=>{chapterMounted=false;show("opening");$("opening").querySelector(".opening-title").textContent="عَتْمَة";});
  }

  $("open-message").addEventListener("click",()=>{
    if(started) return;
    started=true;unlockSound();
    if(window.T3TAudio) window.T3TAudio.unlock();
    show("recording");
    $("recording").classList.add("playing");
    tone(130,.35,.08,"sine");
    setTimeout(()=>{$("transcript-second").classList.remove("is-hidden");tone(52,.5,.12,"triangle");},3200);
    setTimeout(()=>$("continue-recording").classList.remove("is-hidden"),5900);
  });
  $("continue-recording").addEventListener("click",()=>show("choice"));
  document.querySelectorAll("[data-answer]").forEach(button=>{
    button.addEventListener("click",()=>{
      const answer=button.dataset.answer;
      answers[answer]=true;
      if(window.T3TMemory) window.T3TMemory.choose("opening-reply",answer);
      show("door");
      $("door-heading").textContent=answer==="home"?"تمام...":"مش مهم أنا مين.";
      $("door-line").textContent=answer==="home"?"خليك مكانك. متقربش من الباب.":"بص قدامك... الباب اللي في آخر الممر.";
      $("door-eyebrow").textContent="رسالة جديدة · 03:19 AM";
      $("look-door").textContent="بص من العين السحرية";
      $("ignore-door").classList.remove("is-hidden");
      setTimeout(()=>{if(!$("door").classList.contains("is-hidden")){knock();$("door").classList.add("is-knocking");$("door-warning").textContent="تلات خبطات... وبعدها سكون.";setTimeout(()=>$("door").classList.remove("is-knocking"),1600);}},1700);
    });
  });
  $("look-door").addEventListener("click",()=>{
    const door=$("door");
    door.classList.add("has-presence");
    $("door-heading").textContent="إنت شايفه؟";
    $("door-line").textContent="فيه حد واقف قدام الباب... بس مفيش ضل تحت رجليه.";
    $("door-warning").textContent="متفتحش الباب.";
    $("look-door").textContent="أنا عايز أخرج";
    $("look-door").onclick=null;
    $("look-door").addEventListener("click",startChapter,{once:true});
    $("ignore-door").classList.remove("is-hidden");
    tone(31,.9,.2,"sawtooth");
  });
  $("ignore-door").addEventListener("click",()=>{
    $("door-heading").textContent="هو عارف إنك هنا.";
    $("door-line").textContent="صوتك جه من الناحية التانية: «افتح... أنا إنت».";
    $("door-warning").textContent="انقطاع في الإشارة";
    setTimeout(()=>{if(!$("door").classList.contains("is-hidden"))startChapter();},3200);
  });
  buildWaveform();
  show("opening");
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&audioContext&&masterGain)masterGain.gain.setTargetAtTime(.0001,audioContext.currentTime,.08);else if(!document.hidden&&audioContext&&masterGain)masterGain.gain.setTargetAtTime(.12,audioContext.currentTime,.5);});
})();