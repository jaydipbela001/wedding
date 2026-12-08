const $=s=>document.querySelector(s);
if('scrollRestoration'in history)history.scrollRestoration='manual';
window.scrollTo(0,0);
const doorIntro=$('#doorIntro'),curtainIntro=$('#curtainIntro');
document.body.classList.add('doors-locked');
let doorTimers=[];
function openInvitationDoors(){if(doorIntro.classList.contains('open'))return;window.scrollTo(0,0);const btn=$('#openDoors');if(btn)btn.remove();doorIntro.classList.add('open');startMusic();doorTimers.push(setTimeout(()=>curtainIntro.classList.add('reveal'),1550),setTimeout(()=>{doorIntro.classList.add('gone');document.body.classList.remove('doors-locked');window.scrollTo(0,0);document.body.classList.add('intro-complete')},1800))}
$('#openDoors').addEventListener('click',openInvitationDoors);
document.querySelectorAll('.door-half').forEach(d=>d.addEventListener('click',openInvitationDoors));
$('#skipDoor').addEventListener('click',()=>{doorTimers.forEach(clearTimeout);const btn=$('#openDoors');if(btn)btn.remove();doorIntro.classList.add('gone');document.body.classList.remove('doors-locked');window.scrollTo(0,0);startMusic();requestAnimationFrame(()=>curtainIntro.classList.add('reveal'));document.body.classList.add('intro-complete')});
const revealTargets=document.querySelectorAll('#invitation,#saveTheDate,#mandapLunch,.ritual-block,#celebrations,.event-arch-card,#vivahSanskar,.countdown-section,.thankyou-top,.finale-blessing');
if('IntersectionObserver'in window){
  const scrollObs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');scrollObs.unobserve(e.target)}})},{threshold:.02,rootMargin:'0px 0px -30px 0px'});
  revealTargets.forEach(el=>scrollObs.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add('in-view'));
}
// Countdown: edit this date in CONFIG below for your own event.
const CONFIG={weddingDate:'2027-02-03T19:00:00+05:30',couple:'Ajay & Kajal'};
function updateCountdown(){const diff=Math.max(0,new Date(CONFIG.weddingDate)-new Date());const vals={days:Math.floor(diff/86400000),hours:Math.floor(diff/3600000)%24,minutes:Math.floor(diff/60000)%60,seconds:Math.floor(diff/1000)%60};Object.entries(vals).forEach(([k,v])=>$('#'+k).textContent=String(v).padStart(2,'0'))}updateCountdown();setInterval(updateCountdown,1000);
// Scratch canvas card
const canvas=$('#scratchCanvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),scratchSection=$('#saveTheDate'),scratchHand=$('#scratchHand'),scratchHint=$('#scratchHint');
let scratching=false,cleared=false;
function setupScratch(){
  const r=canvas.getBoundingClientRect(),dpr=Math.max(1,devicePixelRatio||1);
  if(!r.width||!r.height)return;
  canvas.width=r.width*dpr;canvas.height=r.height*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.globalCompositeOperation='source-over';
  const g=ctx.createRadialGradient(r.width*.38,r.height*.36,r.width*.06,r.width*.5,r.height*.5,r.width*.62);
  g.addColorStop(0,'#9aa785');g.addColorStop(.52,'#758462');g.addColorStop(1,'#566446');
  ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);
  for(let i=0;i<150;i++){
    const x=Math.random()*r.width,y=Math.random()*r.height,s=Math.random()*1.6+.4;
    ctx.fillStyle=i%4===0?'rgba(248,236,204,.65)':'rgba(255,255,255,.45)';
    ctx.beginPath();ctx.arc(x,y,s,0,Math.PI*2);ctx.fill();
  }
  ctx.strokeStyle='rgba(255,250,235,.7)';ctx.lineWidth=1;
  for(let i=0;i<14;i++){
    const x=r.width*(.16+Math.random()*.68),y=r.height*(.16+Math.random()*.62),sz=3+Math.random()*3;
    ctx.beginPath();ctx.moveTo(x-sz,y);ctx.lineTo(x+sz,y);ctx.moveTo(x,y-sz);ctx.lineTo(x,y+sz);ctx.stroke();
  }
  ctx.globalCompositeOperation='destination-out';
}
function scratch(e){
  if(!scratching||cleared)return;
  const r=canvas.getBoundingClientRect(),p=e.touches?e.touches[0]:e;
  ctx.beginPath();ctx.arc(p.clientX-r.left,p.clientY-r.top,30,0,Math.PI*2);ctx.fill();
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let transparent=0;
  for(let i=3;i<data.length;i+=16)if(data[i]<20)transparent++;
  if(transparent/(data.length/16)>.06){
    cleared=true;
    canvas.style.transition='opacity .55s ease';canvas.style.opacity=0;
    scratchSection.classList.add('revealed');
    scratchHint.textContent="We can't wait to celebrate with you";
    setTimeout(()=>canvas.remove(),580);
  }
}
canvas.addEventListener('pointerdown',e=>{scratching=true;scratchHand.classList.add('hidden');canvas.setPointerCapture(e.pointerId);scratch(e)});
canvas.addEventListener('pointermove',scratch);
canvas.addEventListener('pointerup',()=>scratching=false);
canvas.addEventListener('pointercancel',()=>scratching=false);
setupScratch();
window.addEventListener('resize',()=>{if(!cleared)setupScratch()});
$('#saveDateBtn').addEventListener('click',()=>{
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','DTSTART:20270203T133000Z','DTEND:20270203T183000Z','SUMMARY:Ajay & Kajal Wedding - Shubh Vivah','LOCATION:Bhinda, Kalyanpur, Gujarat','DESCRIPTION:Join us to celebrate the wedding of Ajay & Kajal!','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='Ajay-Kajal-Wedding.ics';a.click();
});
// Guest blessings stay in the current browser session.
const openBlessingBtn=$('#openBlessingBtn'),blessingForm=$('#blessingForm');
if(openBlessingBtn&&blessingForm){
  openBlessingBtn.addEventListener('click',()=>{
    const show=blessingForm.hidden;
    blessingForm.hidden=!show;
    if(show)$('#blessingInput').focus();
  });
}
blessingForm.addEventListener('submit',e=>{e.preventDefault();const input=$('#blessingInput'),value=input.value.trim();if(!value)return;const chip=document.createElement('span');chip.className='blessing';chip.textContent='🦋 '+value;$('#blessingWall').prepend(chip);input.value='';blessingForm.hidden=true});
const shareBtn=$('#shareButton');if(shareBtn)shareBtn.addEventListener('click',async()=>{const share={title:CONFIG.couple+' — Wedding Invitation',text:'Join us as we celebrate our wedding on 3 February 2027!',url:location.href};try{if(navigator.share)await navigator.share(share);else{await navigator.clipboard.writeText(location.href);alert('Invitation link copied!')}}catch(e){}});
// Ambient wedding melody (Raag Yaman-inspired warm flute/harp chimes)
const musicBtn=$('#musicToggle');
let audioCtx=null,musicTimer=null,musicOn=false,noteIdx=0;
const notes=[293.66,329.63,369.99,440.00,493.88,554.37,587.33,493.88,440.00,369.99,329.63,293.66];
function playChime(){
  if(!audioCtx||!musicOn)return;
  const now=audioCtx.currentTime,freq=notes[noteIdx%notes.length];noteIdx++;
  const osc=audioCtx.createOscillator(),sub=audioCtx.createOscillator(),gain=audioCtx.createGain();
  osc.type='sine';osc.frequency.setValueAtTime(freq,now);
  sub.type='triangle';sub.frequency.setValueAtTime(freq*0.5,now);
  gain.gain.setValueAtTime(0.0001,now);
  gain.gain.exponentialRampToValueAtTime(0.04,now+0.18);
  gain.gain.exponentialRampToValueAtTime(0.0001,now+2.1);
  osc.connect(gain);sub.connect(gain);gain.connect(audioCtx.destination);
  osc.start(now);sub.start(now);osc.stop(now+2.15);sub.stop(now+2.15);
}
function startMusic(){
  if(musicOn)return;
  musicOn=true;
  if(musicBtn){musicBtn.classList.add('playing');musicBtn.setAttribute('aria-pressed','true');}
  const AC=window.AudioContext||window.webkitAudioContext;
  if(AC&&!audioCtx)audioCtx=new AC();
  if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume();
  playChime();
  musicTimer=setInterval(playChime,1150);
}
function stopMusic(){
  musicOn=false;
  if(musicBtn){musicBtn.classList.remove('playing');musicBtn.setAttribute('aria-pressed','false');}
  clearInterval(musicTimer);musicTimer=null;
}
if(musicBtn){
  musicBtn.addEventListener('click',()=>musicOn?stopMusic():startMusic());
}
