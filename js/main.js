(()=> {
  const $ = id => document.getElementById(id);
  const scenes = ["opening","recording","participant","choice","door","chapter"];
  let started=false, chapterMounted=false, doorState="waiting", timers=[];
  const schedule=(fn,delay)=>{const id=setTimeout(fn,delay);timers.push(id);return id;};
  const clearTimers=()=>{timers.forEach(clearTimeout);timers=[];};
  function show(id){clearTimers();scenes.forEach(name=>$(name).classList.toggle("is-hidden",name!==id));}
  function playSound(group,name,options={}) {
    try { return window.T3TAudio ? window.T3TAudio.play(group,name,options) : false; }
    catch { return false; }
  }
  function knock(){playSound("effects","knock",{volume:.68});}
  function buildWaveform(){
    const wave=$("waveform");
    for(let i=0;i<39;i++){
      const bar=document.createElement("i");
      bar.style.setProperty("--h",(7+Math.abs(Math.sin(i*1.71)*Math.cos(i*.43))*32)+"px");
      bar.style.setProperty("--d",(-Math.random()*.9)+"s");
      wave.appendChild(bar);
    }
  }
  function resetDoor(){
    const door=$("door");
    door.classList.remove("has-presence","is-peeking","is-blackout","is-flash","is-recovered","is-knocking");
    doorState="waiting";$("look-door").hidden=false;$("look-door").textContent="بص من العين السحرية";
    $("ignore-door").classList.add("is-hidden");
  }
  function startChapter(){
    if(chapterMounted)return;
    show("chapter");
    if(!window.T3TChapter01)return;
    chapterMounted=true;
    window.T3TChapter01.mount($("chapter-root"),()=>{
      chapterMounted=false;started=false;show("opening");
    });
  }
  function revealPresence(){
    clearTimers();
    const door=$("door");if(doorState!=="waiting")return;
    doorState="revealed";door.classList.add("is-peeking","has-presence");
    $("door-heading").textContent="استنى...";
    $("door-line").textContent="فيه حد واقف قدام الباب. ثابت... ومش بيتنفس.";
    $("door-warning").textContent="هو مش بيخبط دلوقتي.";
    $("look-door").textContent="قرّب أكتر";
    playSound("effects","footsteps",{volume:.36,playbackRate:.82});
    schedule(()=>{
      if(doorState!=="revealed")return;
      door.classList.add("is-flash");
      playSound("effects","radio",{volume:.42});
      schedule(()=>{
        door.classList.remove("is-flash");door.classList.add("is-blackout");doorState="blackout";
        schedule(()=>{
          door.classList.remove("is-blackout");door.classList.add("is-recovered");
          $("door-heading").textContent="مين اللي وراك؟";
          $("door-line").textContent="الصوت اللي في التسجيل... طالع من جوه الشقة.";
          $("door-warning").textContent="محدش واقف قدام الباب دلوقتي.";
          $("look-door").textContent="ادخل الشقة";$("look-door").hidden=false;
          $("ignore-door").classList.remove("is-hidden");doorState="recovered";
          playSound("ambience","heartbeat",{volume:.38});
        },1250);
      },130);
    },1750);
  }
  $("open-message").addEventListener("click",()=>{
    if(started)return;started=true;
    if(window.T3TAudio)window.T3TAudio.unlock();
    show("recording");
    playSound("effects","radio",{volume:.2});
    schedule(()=>{$("transcript-second").classList.remove("is-hidden");playSound("ambience","heartbeat",{volume:.22});},3200);
    schedule(()=>$("continue-recording").classList.remove("is-hidden"),5900);
  });
  $("continue-recording").addEventListener("click",()=>{
    show("participant");
    if(window.T3TParticipantFile)window.T3TParticipantFile.render($("participant-root"));
  });
  $("participant-root").addEventListener("click",event=>{
    if(event.target.closest("#open-profile"))show("choice");
  });
  document.querySelectorAll("[data-answer]").forEach(button=>button.addEventListener("click",()=>{
    const answer=button.dataset.answer;
    if(window.T3TMemory)window.T3TMemory.choose("opening-reply",answer);
    resetDoor();show("door");
    $("door-heading").textContent=answer==="home"?"تمام...":"مش مهم أنا مين.";
    $("door-line").textContent=answer==="home"?"خليك مكانك. متقربش من الباب.":"بص قدامك... الباب اللي في آخر الممر.";
    $("door-eyebrow").textContent="رسالة جديدة · 03:19 AM";
    schedule(()=>{
      if($("door").classList.contains("is-hidden"))return;
      knock();$("door").classList.add("is-knocking");
      $("door-warning").textContent="تلات خبطات... وبعدها سكون.";
      schedule(()=>$("door").classList.remove("is-knocking"),1500);
    },1700);
  }));
  $("look-door").addEventListener("click",()=>{
    if(doorState==="waiting"){revealPresence();return;}
    if(doorState==="recovered"){startChapter();return;}
  });
  $("ignore-door").addEventListener("click",()=>{
    if(doorState==="blackout")return;
    clearTimers();
    $("door-heading").textContent="هو عارف إنك هنا.";
    $("door-line").textContent="صوتك جه من الناحية التانية: «افتح... أنا إنت».";
    $("door-warning").textContent="متردش عليه.";
    playSound("ambience","heartbeat",{volume:.45});
    playSound("effects","radio",{volume:.2});
    schedule(()=>{if(!$("door").classList.contains("is-hidden"))startChapter();},2500);
  });
  buildWaveform();show("opening");
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden&&window.T3TAudio)window.T3TAudio.stopAll();
  });
})();