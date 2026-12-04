(()=> {
  const $ = id => document.getElementById(id);
  const scenes = ["opening","recording","participant","choice","door","chapter"];
  let started=false, chapterMounted=false, audioContext=null, masterGain=null;
  let doorState="waiting", timers=[];
  const schedule=(fn,delay)=>{const id=setTimeout(fn,delay);timers.push(id);return id;};
  const clearTimers=()=>{timers.forEach(clearTimeout);timers=[];};
  function show(id){clearTimers();scenes.forEach(name=>$(name).classList.toggle("is-hidden",name!==id));}
  function soundReady(){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    if(!audioContext){audioContext=new C();masterGain=audioContext.createGain();masterGain.gain.value=.0001;masterGain.connect(audioContext.destination);
      const osc=audioContext.createOscillator(),filter=audioContext.createBiquadFilter(),gain=audioContext.createGain();
      osc.type="sawtooth";osc.frequency.value=37;filter.type="lowpass";filter.frequency.value=58;gain.gain.value=.12;
      osc.connect(filter);filter.connect(gain);gain.connect(masterGain);osc.start();
    }
    if(audioContext.state==="suspended")audioContext.resume().catch(()=>{});
    masterGain.gain.setTargetAtTime(.1,audioContext.currentTime,1.4);
  }
  function tone(freq,duration,volume,type="sine",endFreq=freq){
    if(!audioContext)return;
    const osc=audioContext.createOscillator(),gain=audioContext.createGain();
    osc.type=type;osc.frequency.setValueAtTime(freq,audioContext.currentTime);osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),audioContext.currentTime+duration);
    gain.gain.setValueAtTime(.0001,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(volume,audioContext.currentTime+.012);gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+duration);
    osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+duration+.03);
  }
  function noise(duration=.35,volume=.2){
    if(!audioContext)return;
    const length=Math.floor(audioContext.sampleRate*duration),buffer=audioContext.createBuffer(1,length,audioContext.sampleRate),data=buffer.getChannelData(0);
    for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*(1-i/length);
    const source=audioContext.createBufferSource(),gain=audioContext.createGain(),filter=audioContext.createBiquadFilter();
    source.buffer=buffer;filter.type="lowpass";filter.frequency.value=1700;gain.gain.setValueAtTime(volume,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+duration);
    source.connect(filter);filter.connect(gain);gain.connect(audioContext.destination);source.start();
  }
  function knock(){tone(52,.2,.22,"triangle",39);schedule(()=>tone(43,.24,.2,"triangle",35),420);schedule(()=>tone(48,.17,.17,"triangle",31),850);}
  function buildWaveform(){const wave=$("waveform");for(let i=0;i<39;i++){const bar=document.createElement("i");bar.style.setProperty("--h",(7+Math.abs(Math.sin(i*1.71)*Math.cos(i*.43))*32)+"px");bar.style.setProperty("--d",(-Math.random()*.9)+"s");wave.appendChild(bar);}}
  function resetDoor(){const door=$("door");door.classList.remove("has-presence","is-peeking","is-blackout","is-flash","is-recovered","is-knocking");doorState="waiting";$("look-door").hidden=false;$("look-door").textContent="بص من العين السحرية";$("ignore-door").classList.add("is-hidden");}
  function startChapter(){if(chapterMounted)return;show("chapter");if(!window.T3TChapter01)return;chapterMounted=true;window.T3TChapter01.mount($("chapter-root"),()=>{chapterMounted=false;started=false;show("opening");});}
  function revealPresence(){
    clearTimers();
    const door=$("door");if(doorState!=="waiting")return;
    doorState="revealed";door.classList.add("is-peeking","has-presence");
    $("door-heading").textContent="استنى...";
    $("door-line").textContent="فيه حد واقف قدام الباب. ثابت... ومش بيتنفس.";
    $("door-warning").textContent="هو مش بيخبط دلوقتي.";
    $("look-door").textContent="قرّب أكتر";
    noise(.16,.045);tone(29,1.1,.12,"sine",25);
    schedule(()=>{
      if(doorState!=="revealed")return;
      door.classList.add("is-flash");noise(.11,.48);tone(880,.09,.22,"sawtooth",110);
      schedule(()=>{
        door.classList.remove("is-flash");door.classList.add("is-blackout");doorState="blackout";
        $("door-heading").textContent=" ";
        $("door-line").textContent=" ";
        noise(.7,.17);
        schedule(()=>{
          door.classList.remove("is-blackout");door.classList.add("is-recovered");
          $("door-heading").textContent="مين اللي وراك؟";
          $("door-line").textContent="الصوت اللي في التسجيل... طالع من جوه الشقة.";
          $("door-warning").textContent="محدش واقف قدام الباب دلوقتي.";
          $("look-door").textContent="ادخل الشقة";
          $("look-door").hidden=false;
          $("ignore-door").classList.remove("is-hidden");
          doorState="recovered";
          tone(42,.8,.13,"sine",28);
        },1250);
      },130);
    },1750);
  }
  $("open-message").addEventListener("click",()=>{
    if(started)return;started=true;soundReady();if(window.T3TAudio)window.T3TAudio.unlock();show("recording");
    tone(128,.3,.06,"sine",90);
    schedule(()=>{$("transcript-second").classList.remove("is-hidden");tone(48,.7,.1,"triangle",34);},3200);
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
    const answer=button.dataset.answer;if(window.T3TMemory)window.T3TMemory.choose("opening-reply",answer);
    resetDoor();show("door");
    $("door-heading").textContent=answer==="home"?"تمام...":"مش مهم أنا مين.";
    $("door-line").textContent=answer==="home"?"خليك مكانك. متقربش من الباب.":"بص قدامك... الباب اللي في آخر الممر.";
    $("door-eyebrow").textContent="رسالة جديدة · 03:19 AM";
    schedule(()=>{if($("door").classList.contains("is-hidden"))return;knock();$("door").classList.add("is-knocking");$("door-warning").textContent="تلات خبطات... وبعدها سكون.";schedule(()=>$("door").classList.remove("is-knocking"),1500);},1700);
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
    tone(34,1.2,.14,"sawtooth",23);noise(.4,.1);
    schedule(()=>{if(!$("door").classList.contains("is-hidden"))startChapter();},2500);
  });
  buildWaveform();show("opening");
  document.addEventListener("visibilitychange",()=>{if(!audioContext||!masterGain)return;masterGain.gain.setTargetAtTime(document.hidden ? 0.0001 : 0.1,audioContext.currentTime,.2);});
})();