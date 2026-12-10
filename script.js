const $=s=>document.querySelector(s);
if('scrollRestoration'in history)history.scrollRestoration='manual';
window.scrollTo(0,0);
const doorIntro=$('#doorIntro'),curtainIntro=$('#curtainIntro');
document.body.classList.add('doors-locked');
let doorTimers=[];
function openInvitationDoors(){if(doorIntro.classList.contains('open'))return;window.scrollTo(0,0);const btn=$('#openDoors');if(btn)btn.remove();doorIntro.classList.add('open');startMusic();doorTimers.push(setTimeout(()=>curtainIntro.classList.add('reveal'),1550),setTimeout(()=>{doorIntro.classList.add('gone');document.body.classList.remove('doors-locked');window.scrollTo(0,0);document.body.classList.add('intro-complete')},1800))}
$('#openDoors').addEventListener('click',openInvitationDoors);
document.querySelectorAll('.door-half').forEach(d=>d.addEventListener('click',openInvitationDoors));
const revealTargets=document.querySelectorAll('#invitation,#saveTheDate,#mandapLunch,.ritual-block,#celebrations,.event-arch-card,#vivahSanskar,.countdown-section,.thankyou-top,.finale-blessing');
const stepTargets=document.querySelectorAll(
  '.arch-anim,.hero-cta,'+
  '.scratch-section .eyebrow,.scratch-section .scratch-title,.scratch-section .ornament-divider,.scratch-section .scratch-heart,.scratch-section .hint,'+
  '.ritual-block .ritual-art-wrap,.ritual-block .ritual-wave-cap,.ritual-block .ritual-kicker,.ritual-block .ritual-title-row,.ritual-block .ritual-tagline,.ritual-block .ritual-pill,.ritual-lotus-divider,'+
  '.event-arch-card .event-art,.event-arch-card .event-script,.event-arch-card .mini-dot-divider,.event-arch-card .event-weekday,.event-arch-card .event-meta,.event-arch-card .event-spot,.event-arch-card .event-place,.event-arch-card .event-dress-label,.event-arch-card .event-dress-value,.event-arch-card .map-pill-btn,'+
  '.vivah-top-scroll,.vivah-header,.vivah-art-wrap,.vivah-kicker,.vivah-title-row,.vivah-tagline,.vivah-info-box,.vivah-btn-wrap,.vivah-bottom-lotus'
);
if('IntersectionObserver'in window){
  const scrollObs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');scrollObs.unobserve(e.target)}})},{threshold:.02,rootMargin:'0px 0px -30px 0px'});
  revealTargets.forEach(el=>scrollObs.observe(el));
  const stepObs=new IntersectionObserver((entries)=>{
    const visible=entries.filter(e=>e.isIntersecting);
    visible.forEach((e,idx)=>{
      const delay=Math.min(idx*0.11,0.77);
      e.target.style.transitionDelay=delay+'s';
      e.target.classList.add('in-view');
      stepObs.unobserve(e.target);
      setTimeout(()=>{e.target.style.transitionDelay=''},(delay+0.85)*1000);
    });
  },{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  stepTargets.forEach(el=>stepObs.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add('in-view'));
  stepTargets.forEach(el=>el.classList.add('in-view'));
}
// Countdown: edit this date in CONFIG below for your own event.
const CONFIG={weddingDate:'2027-02-03T11:00:00+05:30',couple:'Ajay & Kajal'};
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
  const ics=[
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    'DTSTART;TZID=Asia/Kolkata:20270203T110000',
    'DTEND;TZID=Asia/Kolkata:20270203T130000',
    'SUMMARY:Ajay & Kajal Wedding - Shubh Vivah',
    'LOCATION:Village: Bhinda\\, Taluka: Khambhalia\\, District: Devbhumi Dwarka\\, Gujarat',
    'DESCRIPTION:Join us to celebrate the wedding of Ajay & Kajal!',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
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
blessingForm.addEventListener('submit',e=>{e.preventDefault();const input=$('#blessingInput'),value=input.value.trim();if(!value)return;const chip=document.createElement('span');chip.className='blessing';chip.textContent='🦋 '+value;$('#blessingWall').prepend(chip);input.value='';blessingForm.hidden=true;const waUrl='https://wa.me/918160618998?text='+encodeURIComponent('Blessings for '+CONFIG.couple+' 🦋\n\n'+value);window.open(waUrl,'_blank','noopener,noreferrer')});
const shareBtn=$('#shareButton');if(shareBtn)shareBtn.addEventListener('click',async()=>{const share={title:CONFIG.couple+' — Wedding Invitation',text:'Join us as we celebrate our wedding on 3 February 2027!',url:location.href};try{if(navigator.share)await navigator.share(share);else{await navigator.clipboard.writeText(location.href);alert('Invitation link copied!')}}catch(e){}});
// Background wedding song playback
const musicBtn=$('#musicToggle'),bgMusic=$('#bgMusic');
let musicOn=false;
if(bgMusic)bgMusic.volume=0.65;
function setMusicUI(playing){
  musicOn=playing;
  if(musicBtn){
    musicBtn.classList.toggle('playing',playing);
    musicBtn.setAttribute('aria-pressed',playing?'true':'false');
  }
}
function startMusic(){
  if(!bgMusic){setMusicUI(true);return;}
  if(musicOn&&!bgMusic.paused)return;
  const p=bgMusic.play();
  setMusicUI(true);
  if(p&&typeof p.catch==='function'){
    p.catch(()=>setMusicUI(false));
  }
}
function stopMusic(){
  if(bgMusic)bgMusic.pause();
  setMusicUI(false);
}
if(musicBtn){
  musicBtn.addEventListener('click',()=>musicOn?stopMusic():startMusic());
}
