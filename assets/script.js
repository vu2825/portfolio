// mobile nav
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger?.addEventListener('click', () => {
  const shown = nav.style.display === 'flex';
  nav.style.display = shown ? 'none' : 'flex';
});

// smooth scroll top
document.getElementById('top')?.addEventListener('click', (e)=>{
  e.preventDefault();
  window.scrollTo({top:0, behavior:'smooth'});
});

// year
document.getElementById('y').textContent = new Date().getFullYear();

// dark mode toggle
const toggle = document.getElementById('darkToggle');
toggle?.addEventListener('click', ()=>{
  document.body.classList.toggle('light');
});

// expand/collapse project cards
document.querySelectorAll('.card').forEach(card => {
  const btn = card.querySelector('.card-toggle');
  const body = card.querySelector('.card-body');
  btn?.addEventListener('click', ()=>{
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    body.hidden = expanded;
  });
});
