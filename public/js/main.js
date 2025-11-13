// floating hearts & carousel control
function createHeart(){
  const container = document.createElement('div');
  container.className = 'heart';
  container.style.left = Math.random()*100 + 'vw';
  const size = 8 + Math.random()*32;
  container.style.width = size + 'px';
  container.style.height = size + 'px';
  container.style.animationDuration = (4 + Math.random()*6) + 's';
  document.body.appendChild(container);
  setTimeout(()=> container.remove(), 10000);
}
setInterval(createHeart, 450);

document.addEventListener('DOMContentLoaded', ()=>{
  const track = document.querySelector('.carousel-track');
  const items = document.querySelectorAll('.carousel-item');
  let currentIndex = 0;
  function update(){ track.style.transform = 'translateX(-'+(currentIndex*100)+'%)'; }
  document.querySelectorAll('.carousel-btn.next').forEach(btn=> btn.addEventListener('click', ()=>{ currentIndex = (currentIndex+1)%items.length; update(); }));
  document.querySelectorAll('.carousel-btn.prev').forEach(btn=> btn.addEventListener('click', ()=>{ currentIndex = (currentIndex-1+items.length)%items.length; update(); }));
});
