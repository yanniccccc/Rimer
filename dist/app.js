const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menü öffnen');menu.textContent='☰'}));
const siteHeader=document.querySelector('header');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let lastScrollY=window.scrollY;
let headerScrollQueued=false;
function updateHeaderOnScroll(){
 const currentY=window.scrollY;
 siteHeader.classList.toggle('header-scrolled',currentY>2);
 if(currentY<120||nav.classList.contains('open')||siteHeader.querySelector(':focus-visible')||reduceMotion.matches){
  siteHeader.classList.remove('header-hidden');
 }else if(currentY-lastScrollY>6){
  siteHeader.classList.add('header-hidden');
 }else if(lastScrollY-currentY>6){
  siteHeader.classList.remove('header-hidden');
 }
 if(Math.abs(currentY-lastScrollY)>6||currentY<120)lastScrollY=currentY;
 headerScrollQueued=false;
}
window.addEventListener('scroll',()=>{
 if(headerScrollQueued)return;
 headerScrollQueued=true;
 requestAnimationFrame(updateHeaderOnScroll);
},{passive:true});
siteHeader.addEventListener('focusin',()=>siteHeader.classList.remove('header-hidden'));
reduceMotion.addEventListener('change',()=>siteHeader.classList.remove('header-hidden'));
updateHeaderOnScroll();
const dialog=document.querySelector('#dialog'),content=document.querySelector('#dialog-content');function show(html){content.innerHTML=html;dialog.showModal()}document.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const topics={'Alltag & Eigentum':['Alltag und Eigentum absichern','Wir besprechen Ihre Haftpflicht-, Hausrat-, Wohngebäude- und Kfz-Versicherung. Dabei schauen wir, welche Verträge vorhanden sind und wo es Fragen oder Lücken gibt.',['Was möchten Sie konkret absichern?','Welche Verträge bestehen bereits?','Hat sich Ihre Wohn- oder Lebenssituation verändert?']],'Gesundheit & Arbeitskraft':['Gesundheit und Einkommen absichern','Wir klären Ihre Fragen zu Berufsunfähigkeit sowie Kranken- und Zusatzversicherungen und betrachten, welche Absicherung bereits besteht.',['Wie sieht Ihre berufliche Situation aus?','Welche Absicherung ist bereits vorhanden?','Welche Leistungen sind Ihnen wichtig?']],'Vorsorge & Zukunft':['Vorsorge planen','Wir besprechen Ihre Altersvorsorge, vorhandene Verträge und die finanzielle Absicherung Ihrer Familie.',['Welche Ziele haben Sie für Ihre Vorsorge?','Wie flexibel soll Ihre Vorsorge bleiben?','Wen möchten Sie zusätzlich absichern?']]};document.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>{const t=topics[b.dataset.topic];show(`<h2>${t[0]}</h2><p>${t[1]}</p><h3>Mögliche Fragen</h3><ul>${t[2].map(s=>`<li>${s}</li>`).join('')}</ul><a class="button" href="#kontakt" id="dialog-contact">Kontakt aufnehmen</a>`);document.querySelector('#dialog-contact').addEventListener('click',()=>dialog.close())}));document.querySelectorAll('[data-contact]').forEach(b=>b.addEventListener('click',()=>show(`<h2>Kontaktdaten werden ergänzt.</h2><p class="notice">Diese Designvorschau verwendet Dummy-Kontaktdaten. Es wird keine Nachricht verschickt und kein Anruf gestartet.</p><p>Die echten Kontaktdaten von Maxim Rimer werden vor dem öffentlichen Einsatz ergänzt.</p>`)));

const contactForm=document.querySelector('#contact-form');
if(contactForm){
 contactForm.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!contactForm.reportValidity()) return;
  const status=document.querySelector('#contact-status');
  const button=contactForm.querySelector('[type="submit"]');
  const fields=new FormData(contactForm);
  const payload=Object.fromEntries(fields);
  payload._subject='Kontaktanfrage über Maxim Rimer';
  payload._captcha='false';
  button.disabled=true;
  button.textContent='Wird gesendet …';
  status.textContent='';
  try{
   const response=await fetch('https://formsubmit.co/ajax/yannicschnepf@gmail.com',{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify(payload),
   });
   const result=await response.json();
   if(!response.ok||!(result.success===true||result.success==='true')){
    if(typeof result.message==='string'&&/activat/i.test(result.message))throw new Error('Das Formular muss vom Empfänger noch per E-Mail bestätigt werden.');
    throw new Error('Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut.');
   }
   status.textContent='Vielen Dank. Ihre Nachricht wurde gesendet.';
   status.dataset.state='success';
   contactForm.reset();
  }catch(error){
   status.textContent=error.message||'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut.';
   status.dataset.state='error';
  }finally{
   button.disabled=false;
   button.textContent='Nachricht senden';
  }
 });
}

const copyInvitationCode=document.querySelector('#copy-invitation-code');
if(copyInvitationCode){
 copyInvitationCode.addEventListener('click',async()=>{
  const code=document.querySelector('#invitation-code');
  const status=document.querySelector('#copy-code-status');
  try{
   await navigator.clipboard.writeText(code.textContent.trim());
   status.textContent='Code kopiert.';
  }catch{
   const selection=window.getSelection();
   const range=document.createRange();
   range.selectNodeContents(code);
   selection.removeAllRanges();
   selection.addRange(range);
   status.textContent='Code markiert. Bitte manuell kopieren.';
  }
 });
}

if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const revealItems=document.querySelectorAll('.principles>*, .section-top, .service-card, .about-visual, .about-copy, .process-heading, .journey-steps li, .process-assurance, .app-section-copy, .app-code-card, .faq>div:first-child, .questions details, .contact-intro, .contact-form, footer');
 const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
   }
  });
 },{threshold:0.08,rootMargin:'0px 0px -35px 0px'});
 revealItems.forEach(item=>{
  item.classList.add('reveal');
  revealObserver.observe(item);
 });
}

const faqAnimations=new WeakMap();
const faqExpanded=new WeakMap();
document.querySelectorAll('.questions details').forEach(details=>{
 faqExpanded.set(details,details.open);
 details.addEventListener('toggle',()=>{
  if(!faqAnimations.has(details))faqExpanded.set(details,details.open);
 });
 details.querySelector('summary').addEventListener('click',event=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!details.animate)return;
  event.preventDefault();
  const opening=!faqExpanded.get(details);
  faqExpanded.set(details,opening);
  const startHeight=details.getBoundingClientRect().height;
  faqAnimations.get(details)?.cancel();
  details.open=true;
  const styles=getComputedStyle(details);
  const closedHeight=details.querySelector('summary').getBoundingClientRect().height+
   parseFloat(styles.paddingTop)+parseFloat(styles.paddingBottom)+
   parseFloat(styles.borderTopWidth)+parseFloat(styles.borderBottomWidth);
  const endHeight=opening?details.getBoundingClientRect().height:closedHeight;
  details.style.overflow='hidden';
  const animation=details.animate([{height:`${startHeight}px`},{height:`${endHeight}px`}],{
   duration:280,easing:'ease-in-out',fill:'both'
  });
  faqAnimations.set(details,animation);
  animation.onfinish=()=>{
   if(!opening)details.open=false;
   details.style.overflow='';
   animation.cancel();
   faqAnimations.delete(details);
  };
 });
});
