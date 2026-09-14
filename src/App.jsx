import { content } from './translations.js';
const languages = ['fr', 'en', 'ar'];
const requestedLanguage = new URLSearchParams(location.search).get('lang');
let language = languages.includes(requestedLanguage) ? requestedLanguage : 'fr';
const e = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const marks = value => e(value).replace(/[®™]/g, symbol => `<sup class="trademark-symbol">${symbol}</sup>`);
const lines = value => marks(value).replace(/\n/g, '<br>');
const arrow = '<span aria-hidden="true">↗</span>';
const badgeOrder = [0, 1, 2, 5, 3, 6, 4, 7];
let observer;
let formDraft = {name:'',email:'',message:''};

function sections(c) {
 return `
  <section id="about" class="section about-section" aria-labelledby="about-title">
   <div class="section-rail"><span class="section-number">01 /</span><p class="micro-label">${e(c.about.label)}</p></div>
   <div class="section-body">
    <h2 id="about-title">${lines(c.about.title)}</h2>
    <div class="about-intro"><span class="place-mark" aria-hidden="true">MA / FR</span><p>${e(c.about.bio)}</p></div>
    <div class="resume-columns">
     <div class="experience"><h3 class="column-heading">${e(c.about.exp_title)}</h3>${[c.about.timeline[0],c.about.timeline[2],c.about.timeline[1]].map(item=>`<article class="resume-item"><p class="year">${e(item.year)}</p><h4>${e(item.role)}</h4><p class="organisation">${e(item.company)}</p><p class="resume-description">${e(item.desc)}</p></article>`).join('')}</div>
     <div class="education"><h3 class="column-heading">${e(c.about.edu_title)}</h3>${c.about.formation.map(item=>`<article class="resume-item"><p class="year">${e(item.year)}</p><h4>${e(item.title)}</h4><p class="organisation">${e(item.org)}</p></article>`).join('')}<div class="formation-mark" aria-hidden="true"><span>H</span><span>D</span><i>+</i></div></div>
    </div>
   </div>
  </section>
  <section id="certifications" class="section certifications-section" aria-labelledby="certifications-title">
   <div class="section-rail"><span class="section-number">02 /</span><p class="micro-label">${e(c.about.cert_title)}</p><span class="rail-count" aria-hidden="true">08</span></div>
   <div class="section-body"><h2 id="certifications-title">${e(c.ui.certifications)}</h2><div class="certification-list">${c.about.certifications.map((item,i)=>`<details class="certification" ${i===0?'open':''}><summary><span class="cert-number">${String(i+1).padStart(2,'0')}</span><span class="cert-heading"><span class="cert-name"><bdi dir="auto">${marks(item.title)}</bdi></span><span class="cert-org"><bdi dir="ltr">${marks(item.org)}</bdi></span></span><span class="expand-icon" aria-hidden="true"></span></summary><div class="certification-content"><p>${marks(item.desc)}</p>${item.link?`<a class="text-link credential-link" href="${e(item.link)}" target="_blank" rel="noopener noreferrer">${e(c.ui.credential)}${arrow}</a>`:''}</div></details>`).join('')}</div></div>
  </section>
  <section id="services" class="section services-section" aria-labelledby="services-title">
   <div class="section-rail"><span class="section-number">03 /</span><p class="micro-label">${e(c.services.label)}</p></div>
   <div class="section-body"><div class="section-heading"><h2 id="services-title">${lines(c.services.title)}</h2><p>${e(c.services.subtitle)}</p></div><div class="service-list">${c.services.list.map(item=>`<article class="service"><span class="service-number">${e(item.num)}</span><h3>${lines(item.title)}</h3><div class="service-description"><p>${marks(item.desc)}</p><ul class="service-tags" aria-label="${e(item.title.replaceAll('\n',' '))}">${item.tags.map(t=>`<li><bdi dir="auto">${marks(t)}</bdi></li>`).join('')}</ul>${item.notice?`<p class="training-notice">${marks(item.notice)}</p>`:''}</div></article>`).join('')}</div></div>
  </section>
  <section id="contact" class="section contact-section" aria-labelledby="contact-title">
   <div class="section-rail"><span class="section-number">04 /</span><p class="micro-label">${e(c.contact.label)}</p></div>
   <div class="section-body contact-layout"><div class="contact-intro"><h2 id="contact-title">${lines(c.contact.title)}</h2><p class="contact-text">${e(c.contact.text)}</p><div class="contact-address"><p>${e(c.contact.location)}</p><p>${e(c.contact.available)}</p></div><a class="contact-email text-link" href="mailto:contact@hananediouane.com" aria-label="${e(c.ui.email)}"><span dir="ltr">contact@hananediouane.com</span>${arrow}</a><a class="linkedin-link text-link" href="https://www.linkedin.com/in/hananed" target="_blank" rel="noopener noreferrer">${e(c.contact.linkedin_text)}${arrow}</a></div>
    <form class="contact-form"><div class="field"><label for="contact-name">${e(c.contact.form_name)}</label><input id="contact-name" name="name" autocomplete="name" required maxlength="160" value="${e(formDraft.name)}"></div><div class="field"><label for="contact-email">${e(c.contact.form_email)}</label><input id="contact-email" name="email" type="email" dir="ltr" autocomplete="email" required maxlength="254" value="${e(formDraft.email)}"></div><div class="field"><label for="contact-message">${e(c.contact.form_message)}</label><textarea id="contact-message" name="message" rows="4" required maxlength="4000">${e(formDraft.message)}</textarea></div><p id="email-help" class="form-note">${e(c.ui.note)}</p><button class="button" type="submit" aria-describedby="email-help">${e(c.contact.form_btn)}${arrow}</button><p class="form-status" role="status" aria-live="polite"></p></form>
   </div>
  </section>
  <footer class="site-footer"><div class="footer-top"><a href="#home" class="footer-name">${e(c.hero.greeting)}<span aria-hidden="true">↑</span></a><div class="future-links">${['resources','portfolio','courses'].map(k=>`<div><span>${e(c.footer[k])}</span><span>${e(c.footer.soon)}</span></div>`).join('')}</div></div><div class="trademark-notice" aria-labelledby="trademarks-title"><h2 id="trademarks-title">${e(c.trademarks.heading)}</h2><p>${e(c.trademarks.intro)}</p><ul>${c.trademarks.owners.map(item=>`<li><bdi dir="ltr">${marks(item.marks)}</bdi><span aria-hidden="true"> — </span><a href="${e(item.url)}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${marks(item.owner)}</bdi></a></li>`).join('')}</ul></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${e(c.hero.greeting)}. ${e(c.footer.rights)}</span><a href="https://hananediouane.com/" dir="ltr">hananediouane.com</a><span class="footer-role">${e(c.hero.role)}</span></div></footer>`;
}

function render() {
 observer?.disconnect();
 const c = content[language];
 document.documentElement.lang = language;
 document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
 document.title = `${c.hero.greeting} — ${c.hero.role}`;
 document.querySelector('.skip-link').textContent = c.ui.skip;
 document.querySelector('#app').innerHTML = `
  <header class="site-header">
   <a class="brand" href="#home" aria-label="${e(c.hero.greeting)}"><span class="monogram" aria-hidden="true">H<span>D</span></span><span class="brand-name">${e(c.hero.greeting)}</span></a>
   <nav id="navigation" aria-label="${e(c.ui.menu)}">${Object.entries(c.nav).map(([key,label],i)=>`<a href="#${key}" ${i===0?'aria-current="location"':''}><span class="nav-index">0${i+1}</span>${e(label)}</a>`).join('')}</nav>
   <div class="header-controls"><div class="languages" role="group" aria-label="${e(c.ui.languages)}">${languages.map(l=>`<button type="button" data-lang="${l}" aria-label="${({fr:'Français',en:'English',ar:'العربية'})[l]}" lang="${l}" aria-pressed="${l===language}">${l.toUpperCase()}</button>`).join('')}</div><button class="menu-toggle" type="button" aria-controls="navigation" aria-expanded="false" aria-label="${e(c.ui.menu)}"><span></span><span></span></button></div>
  </header>
  <main id="main">
   <section class="hero" id="home" aria-labelledby="hero-title">
    <div class="hero-top"><p>${e(c.hero.role)}</p><span class="location-label">${e(c.contact.location)}</span></div>
    <div class="hero-layout">
     <div class="hero-copy"><p class="micro-label"><span class="cross" aria-hidden="true">+</span> ${e(c.hero.greeting)}</p><h1 id="hero-title">${lines(c.hero.title)}</h1><p class="hero-description">${e(c.hero.subtitle)}</p><div class="hero-actions"><a class="button" href="#services">${e(c.hero.cta)}${arrow}</a><a class="text-link" href="#about">${e(c.hero.cta_secondary)}<span aria-hidden="true">↓</span></a></div></div>
     <figure class="hero-figure"><div class="photo-frame"><img src="./architecture.jpg" alt="${language==='ar'?'تفاصيل مبنى بخطوط منحنية':language==='en'?'Curved lines and structure of a contemporary building':'Lignes courbes et structure d’un bâtiment contemporain'}" width="900" height="1200" fetchpriority="high"><span class="photo-corner corner-top" aria-hidden="true"></span><span class="photo-corner corner-bottom" aria-hidden="true"></span></div><figcaption><span>${e(c.ui.image)} · <a href="https://unsplash.com/photos/worms-eye-view-photography-of-concrete-building-mQiZnKwGXW0" target="_blank" rel="noopener noreferrer">Kimon Maritz</a></span><span aria-hidden="true">FIG. 01</span></figcaption></figure>
    </div>
    <div class="hero-bottom"><span class="micro-label">${e(c.about.cert_title)} <span class="tiny-count">[08]</span></span><div class="badge-list">${badgeOrder.map(i=>`<span><bdi dir="auto">${marks(c.about.certifications[i].short)}</bdi></span>`).join('')}</div></div>
   </section>
   ${sections(c)}
  </main>`;
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
  const currentForm = document.querySelector('.contact-form');
  if(currentForm) formDraft = Object.fromEntries(new FormData(currentForm));
  const focusLanguage = b.dataset.lang;
  language = focusLanguage;
  const url = new URL(location.href); url.searchParams.set('lang',language); history.replaceState(null,'',url);
  render(); document.querySelector(`[data-lang="${focusLanguage}"]`).focus({preventScroll:true});
 }));
 const menu = document.querySelector('.menu-toggle');
 const closeMenu = () => {menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label',c.ui.menu); document.querySelector('#navigation').classList.remove('is-open');};
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?c.ui.close:c.ui.menu);document.querySelector('#navigation').classList.toggle('is-open',open);});
 document.querySelectorAll('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));
 document.onkeydown = ev => {if(ev.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}};
 document.querySelector('.contact-form').addEventListener('submit',ev=>{
  ev.preventDefault();
  const form = ev.currentTarget;
  if(!form.reportValidity())return;
  const data = Object.fromEntries(new FormData(form));
  const subject = c.ui.subject + data.name.trim();
  const body = `${data.name.trim()}\n${data.email.trim()}\n\n${data.message.trim()}`;
  document.querySelector('.form-status').textContent=c.ui.status;
  location.href=`mailto:contact@hananediouane.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
 });
 observer = new IntersectionObserver(entries=>{
  const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(!visible)return;
  const id=visible.target.id==='certifications'?'about':visible.target.id;
  document.querySelectorAll('#navigation a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
 },{rootMargin:'-20% 0px -55% 0px',threshold:0});
 document.querySelectorAll('main > section').forEach(s=>observer.observe(s));
}
render();
