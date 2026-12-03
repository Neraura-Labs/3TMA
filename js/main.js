(()=>{const $=id=>document.getElementById(id),screens=['intro','question','next','ending'];let started=false;document.body.classList.remove('signal-face-show');
function show(id){screens.forEach(name=>$(name).classList.toggle('hidden',name!==id))}
function play(id){const a=$(id);if(!a)return;a.pause();a.currentTime=0;a.volume=.92;const p=a.play();if(p&&p.catch)p.catch(()=>{})}
function speakEscape(){
 document.body.classList.remove('signal-face-show');
 void $('signal-face').offsetWidth;
 document.body.classList.add('signal-face-show');
 play('voiceAudio');
 setTimeout(()=>document.body.classList.remove('signal-face-show'),3400);
}
function signalGlitch(){
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced)return;
 const delay=5200+Math.random()*7200;
 setTimeout(()=>{
  if(document.hidden){signalGlitch();return}
  const body=document.body;
  body.classList.add('signal-drop');
  setTimeout(()=>body.classList.add('signal-text'),180);
  setTimeout(()=>body.classList.add('signal-blackout'),720);
  setTimeout(()=>{body.classList.remove('signal-blackout');body.classList.add('signal-white')},900);
  setTimeout(()=>body.classList.remove('signal-white'),980);
  setTimeout(()=>{body.classList.remove('signal-drop','signal-text','signal-face-show');signalGlitch()},1550+Math.random()*500);
 },delay);
}
signalGlitch();
$('start').addEventListener('click',()=>{if(started)return;started=true;$('start').disabled=true;$('start').textContent='...';setTimeout(()=>{document.body.classList.add('glitch');$('shock').classList.add('show');play('jumpAudio');setTimeout(()=>{$('shock').classList.remove('show');document.body.classList.remove('glitch');show('question')},1600)},900)});
$('accept').addEventListener('click',()=>show('next'));
$('refuse').addEventListener('click',()=>{show('ending');play('jumpAudio');setTimeout(speakEscape,1050)});
$('back').addEventListener('click',()=>{started=false;$('start').disabled=false;$('start').textContent='ابدأ التجربة';show('intro')});
$('leave').addEventListener('click',()=>{window.close();$('endNote').textContent='المتصفح منع إغلاق الصفحة تلقائيًا. اقفل التبويب يدويًا لإنهاء التجربة.';$('leave').textContent='تم';$('leave').disabled=true});
})();
