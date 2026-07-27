(function(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const NUM = 80;

  function resize(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function Particle(){
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random()-0.5)*0.4;
    this.vy = (Math.random()-0.5)*0.4;
    this.r = Math.random()*1.2+0.3;
    this.alpha = Math.random()*0.5+0.1;
    this.color = Math.random() > 0.5 ? '79,70,229' : '6,182,212';
  }
  Particle.prototype.update = function(){
    this.x += this.vx;
    this.y += this.vy;
    if(this.x<0) this.x=W;
    if(this.x>W) this.x=0;
    if(this.y<0) this.y=H;
    if(this.y>H) this.y=0;
  };

  for(let i=0;i<NUM;i++) particles.push(new Particle());

  function draw(){
    ctx.clearRect(0,0,W,H);
    /* connect nearby particles */
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x;
        const dy=particles[i].y-particles[j].y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<130){
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99,102,241,${0.06*(1-dist/130)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    particles.forEach(p=>{
      p.update();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── TYPED.JS ── */
new Typed('#typed-hero', {
  strings: ['Web Developer.', 'Mobile App Developer.', 'Graphic Designer.', 'Creative Technologist.'],
  typeSpeed: 55,
  backSpeed: 30,
  loop: true,
  backDelay: 1800,
});

/* ── NAV SCROLL ── */
window.addEventListener('scroll', ()=>{
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

/* ── HAMBURGER ── */
document.getElementById('hamburger').addEventListener('click', ()=>{
  document.getElementById('mobile-menu').classList.toggle('open');
});
function closeMobile(){ document.getElementById('mobile-menu').classList.remove('open'); }

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

/* ── SKILL BARS ── */
const skillsSection = document.getElementById('skills');
let barsAnimated = false;
const skillIO = new IntersectionObserver((entries)=>{
  if(entries[0].isIntersecting && !barsAnimated){
    barsAnimated = true;
    document.querySelectorAll('.skill-bar-fill').forEach(bar=>{
      bar.style.width = bar.dataset.pct + '%';
    });
  }
}, { threshold: 0.3 });
skillIO.observe(skillsSection);

/* ── FORM SUBMIT ── */
function handleSubmit(btn){
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = 'linear-gradient(135deg,#059669,#10b981)';
  btn.disabled = true;
  setTimeout(()=>{
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}
