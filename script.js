const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});if(id==='cake')celebrate();}
document.getElementById('startBtn').addEventListener('click',()=>show('letter'));
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
document.getElementById('replayBtn').addEventListener('click',()=>{document.getElementById('flame').classList.remove('out');document.getElementById('wishText').textContent='أمنيتك إلها مكان… 💫';show('welcome')});
function blow(){const f=document.getElementById('flame');if(f.classList.contains('out'))return;f.classList.add('out');document.getElementById('wishText').textContent='يا رب كل أمنياتك تصير حقيقة يا نونو! 💗';celebrate();}
const flame=document.getElementById('flame');flame.addEventListener('click',blow);flame.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();blow();}});
function celebrate(){const box=document.getElementById('confetti');for(let i=0;i<28;i++){const p=document.createElement('span');p.className='piece';p.textContent=['💗','✨','🎉','🌸'][Math.floor(Math.random()*4)];p.style.left=Math.random()*100+'%';p.style.animationDelay=Math.random()*.8+'s';box.appendChild(p);setTimeout(()=>p.remove(),4500);}}
