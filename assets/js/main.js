(()=>{document.documentElement.classList.add('js-ready');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.getElementById('menuToggle'),mobile=document.getElementById('mobileNav');
if(menu&&mobile){
 menu.setAttribute('aria-controls','mobileNav');
 const closeMenu=()=>{mobile.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'};
 menu.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.textContent=open?'✕':'☰'});
 mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobile.classList.contains('open')){closeMenu();menu.focus()}});
 document.addEventListener('click',event=>{if(mobile.classList.contains('open')&&!mobile.contains(event.target)&&!menu.contains(event.target))closeMenu()});
 window.addEventListener('resize',()=>{if(window.innerWidth>900)closeMenu()},{passive:true});
}
const transition=document.querySelector('.page-transition');
const resetPageTransition=()=>{
 if(!transition)return;
 transition.classList.remove('is-leaving');
 transition.style.animation='none';
 transition.style.transform='scaleY(0)';
};
if(transition){
 // Browsers may restore the previous page from BFCache with its old transition state.
 window.addEventListener('pageshow',event=>{
  if(event.persisted)resetPageTransition();
 });
 if(!reduceMotion){
  const cover=url=>{
   transition.classList.add('is-leaving');
   window.setTimeout(()=>{window.location.assign(url)},420);
  };
  document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]');
   if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download')||a.hasAttribute('data-no-transition'))return;
   const raw=a.getAttribute('href');
   if(!raw||raw.startsWith('#')||raw.startsWith('mailto:')||raw.startsWith('tel:')||raw.startsWith('javascript:'))return;
   const dest=new URL(a.href,location.href);
   if(dest.origin!==location.origin)return;
   if(dest.pathname===location.pathname&&(dest.search!==location.search||dest.hash))return;
   if(dest.href===location.href)return;
   e.preventDefault();
   cover(dest.href);
  });
 }
}
// Observe actual page sections (including sections nested inside page wrappers).
const candidates=[...document.querySelectorAll('main section, main > .container, main > .page-hero, main > .pricing-page, main > .about-page')];
const revealTargets=candidates.filter(el=>!el.parentElement?.closest('section')&&!el.classList.contains('trust-process-v3'));
revealTargets.forEach((el,i)=>{el.classList.add('site-reveal');el.style.setProperty('--motion-delay',Math.min(i%4,3)*85+'ms');
 const cards=el.querySelectorAll('.service-card,.project-card,.price-card,.tech-card,.testimonial-card,.faq-item,.trust-v3-step,.trust-point,.stat,.about-skill-card,.contact-card');
 cards.forEach((card,n)=>{card.classList.add('site-reveal-child');card.style.setProperty('--child-delay',Math.min(n,6)*65+'ms')});
});
if(!reduceMotion&&'IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:0,rootMargin:'0px'});
 revealTargets.forEach(el=>observer.observe(el));
 const revealViewport=()=>revealTargets.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<window.innerHeight*1.05&&r.bottom>0)el.classList.add('is-visible')});
 requestAnimationFrame(revealViewport);window.addEventListener('load',revealViewport,{once:true});
 window.setTimeout(()=>revealTargets.forEach(el=>el.classList.add('is-visible')),2200);
}else revealTargets.forEach(el=>el.classList.add('is-visible'));
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('show'));
const reviewSlider=document.querySelector('.testimonial-slider'),reviewTrack=reviewSlider?.querySelector('.testimonial-track');
if(reviewSlider&&reviewTrack&&!reviewTrack.dataset.loopReady){const originals=Array.from(reviewTrack.children);originals.forEach(card=>{const clone=card.cloneNode(true);clone.setAttribute('aria-hidden','true');reviewTrack.appendChild(clone)});reviewTrack.dataset.loopReady='true';let halfWidth=0,paused=false,autoTimer=null;const measure=()=>{halfWidth=reviewTrack.scrollWidth/2};const step=()=>{const card=reviewTrack.querySelector('.testimonial-card');return card?card.getBoundingClientRect().width+parseFloat(getComputedStyle(reviewTrack).gap||'0'):340};const advance=dir=>{if(!halfWidth)return;const target=reviewSlider.scrollLeft+dir*step();if(dir>0&&target>=halfWidth){reviewSlider.scrollTo({left:target-halfWidth,behavior:'smooth'})}else if(dir<0&&reviewSlider.scrollLeft<=0){reviewSlider.scrollLeft=halfWidth;reviewSlider.scrollBy({left:-step(),behavior:'smooth'})}else reviewSlider.scrollBy({left:dir*step(),behavior:'smooth'})};document.querySelector('.testimonial-prev')?.addEventListener('click',()=>advance(-1));document.querySelector('.testimonial-next')?.addEventListener('click',()=>advance(1));const stop=()=>{paused=true;if(autoTimer){clearInterval(autoTimer);autoTimer=null}};const startAuto=()=>{paused=false;if(autoTimer)clearInterval(autoTimer);if(!reduceMotion)autoTimer=setInterval(()=>{if(!paused&&halfWidth){if(reviewSlider.scrollLeft>=halfWidth-2)reviewSlider.scrollLeft=0;reviewSlider.scrollBy({left:step(),behavior:'smooth'})}},2800)};reviewSlider.addEventListener('mouseenter',stop);reviewSlider.addEventListener('mouseleave',startAuto);reviewSlider.addEventListener('focusin',stop);reviewSlider.addEventListener('focusout',e=>{if(!reviewSlider.contains(e.relatedTarget))startAuto()});measure();window.addEventListener('resize',measure,{passive:true});if('ResizeObserver'in window)new ResizeObserver(measure).observe(reviewSlider);startAuto()}
const form=document.getElementById('contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg='Hi M~M Web Development, I am '+d.get('name')+'.\\nEmail: '+d.get('email')+'\\nService: '+d.get('service')+'\\nProject: '+d.get('message');window.open('https://wa.me/923197013743?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')});
})();