/* Sparkles */
for(let i=0;i<40;i++){
  const s=document.createElement('div');
  s.className='sparkle';
  s.style.top=Math.random()*100+'%';
  s.style.left=Math.random()*100+'%';
  document.querySelector('.hero').appendChild(s);
}

/* Confetti burst */
setInterval(()=>{
  const c=document.createElement('div');
  c.className='confetti';
  c.style.left=Math.random()*100+'%';
  c.style.animationDuration=(3+Math.random()*3)+'s';
  document.body.appendChild(c);
  setTimeout(()=>c.remove(),6000);
},500);

/* Lightbox */
const lb=document.getElementById('lightbox');
const lbImg=lb.querySelector('img');
document.querySelectorAll('.gallery img').forEach(img=>{
  img.onclick=()=>{lb.style.display='flex';lbImg.src=img.src};
});
lb.onclick=()=>lb.style.display='none';

/* Music toggle */
const music=document.getElementById('music');
const btn=document.getElementById('muteBtn');
btn.onclick=()=>{
  if(music.paused){music.play();btn.textContent='⏸'}
  else{music.pause();btn.textContent='▶'}
};

// Auto-play music on page load
music.play();
btn.textContent='⏸';

/* Guestbook */
document.getElementById('sendWish').onclick=()=>{
  const input=document.getElementById('wishInput');
  const val=input.value.trim();
  if(!val) return;
  const div=document.createElement('div');
  div.className='wish';
  div.textContent=val;
  document.getElementById('wishes').prepend(div);
  input.value='';
};
