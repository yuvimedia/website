const menuBtn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav'),drop=document.querySelector('.nav-drop');menuBtn?.addEventListener('click',()=>nav.classList.toggle('show'));drop?.querySelector('button')?.addEventListener('click',e=>{if(innerWidth<901){e.preventDefault();drop.classList.toggle('open')}});document.querySelectorAll('.reveal').forEach(el=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show')}}),{threshold:.12}).observe(el));const form=document.getElementById('leadForm'),status=document.getElementById('formStatus');form?.addEventListener('submit',async e=>{e.preventDefault();status.textContent='Sending...';try{const res=await fetch(form.action,{method:'POST',body:new FormData(form)});if(res.ok){status.textContent='Thank you! Your enquiry has been received.';form.reset();window.gtag&&gtag('event','generate_lead');window.fbq&&fbq('track','Lead')}else{status.textContent='Something went wrong. Please try again.'}}catch(err){status.textContent='Network error. Please try again.'}});

// Portfolio filters and popup
const portfolioTabs=document.querySelectorAll('.portfolio-tabs button');
const portfolioCards=document.querySelectorAll('.work-card');
portfolioTabs.forEach(btn=>btn.addEventListener('click',()=>{
  portfolioTabs.forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const filter=btn.dataset.filter;
  portfolioCards.forEach(card=>{
    card.classList.toggle('is-hidden', filter!=='all' && card.dataset.category!==filter);
  });
}));
const modal=document.getElementById('portfolioModal');
const modalTitle=document.getElementById('portfolioModalTitle');
const modalDesc=document.getElementById('portfolioModalDesc');
const modalTags=document.getElementById('portfolioModalTags');
portfolioCards.forEach(card=>card.addEventListener('click',()=>{
  modalTitle.textContent=card.dataset.title || 'Recent Work';
  modalDesc.textContent=card.dataset.desc || 'Project preview details will be updated soon.';
  modalTags.innerHTML=(card.dataset.tools || '').split(',').map(t=>`<span>${t.trim()}</span>`).join('');
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}));
document.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',()=>{
  modal?.classList.remove('show');
  modal?.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal?.classList.contains('show')){modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}});
