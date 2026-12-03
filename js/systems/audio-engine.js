(()=> {
  const active=new Map();
  let context=null, unlocked=false;
  function unlock(){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
    if(!context)context=new C();
    unlocked=true;
    if(context.state==="suspended")context.resume().catch(()=>{});
    return true;
  }
  function oscillator(freq,duration,volume,type="sine",endFreq=freq,delay=0){
    if(!context)return;
    const osc=context.createOscillator(),gain=context.createGain(),now=context.currentTime+delay;
    osc.type=type;osc.frequency.setValueAtTime(freq,now);osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),now+duration);
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    osc.connect(gain);gain.connect(context.destination);osc.start(now);osc.stop(now+duration+.03);
    return osc;
  }
  function staticBurst(duration=.25,volume=.12,frequency=2100){
    if(!context)return;
    const size=Math.max(1,Math.floor(context.sampleRate*duration)),buffer=context.createBuffer(1,size,context.sampleRate),data=buffer.getChannelData(0);
    for(let i=0;i<size;i++)data[i]=(Math.random()*2-1)*(1-i/size);
    const src=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain();
    src.buffer=buffer;filter.type="lowpass";filter.frequency.value=frequency;gain.gain.setValueAtTime(volume,context.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,context.currentTime+duration);
    src.connect(filter);filter.connect(gain);gain.connect(context.destination);src.start();src.stop(context.currentTime+duration);
    return src;
  }
  function play(group,name,options={}){
    if(!unlocked||!context)return false;
    const key=group+":"+name,vol=options.volume??.7;
    stop(group,name);
    let nodes=[];
    if(group==="effects"&&name==="door"){
      nodes=[oscillator(54,.24,.25*vol,"triangle",35),oscillator(42,.34,.2*vol,"triangle",29,.42),staticBurst(.16,.12*vol,700)];
    }else if(group==="effects"&&name==="discovery"){
      nodes=[oscillator(880,.09,.06*vol,"sine",620),oscillator(120,.22,.09*vol,"sine",55,.1)];
    }else if(group==="effects"&&name==="radio"){
      nodes=[staticBurst(.65,.18*vol,2600),oscillator(43,.6,.08*vol,"sawtooth",31)];
    }else if(group==="operator"){
      // Deliberately non-verbal radio interference until a real recorded performance is added.
      nodes=[staticBurst(name==="warning" ? 0.8 : 0.48,.12*vol, name==="warning" ? 1250 : 1900),oscillator(name==="doubt"?39:52,.8,.07*vol,"sine",name==="doubt"?24:34,.08)];
    }else if(group==="ambience"&&name==="heartbeat"){
      nodes=[oscillator(48,.18,.1*vol,"sine",38),oscillator(42,.2,.08*vol,"sine",34,.28)];
    }else if(group==="ambience"&&name==="room"){
      nodes=[staticBurst(1.4,.025*vol,350)];
    }
    active.set(key,{nodes});
    if(!options.loop)setTimeout(()=>{if(active.get(key)?.nodes===nodes)active.delete(key);},1500);
    return true;
  }
  function stop(group,name){
    const key=group+":"+name,entry=active.get(key);if(!entry)return;
    entry.nodes.forEach(node=>{try{node.stop?.();}catch{}});
    active.delete(key);
  }
  function stopAll(){for(const key of [...active.keys()]){const [group,name]=key.split(":");stop(group,name);}}
  window.T3TAudio={unlock,play,stop,stopAll,tracks:{}};
})();