(() => {
 const designs = [
  {id:'original',name:'Original',description:'Salbei · klassisch'},
  {id:'nord',name:'Nord',description:'Blau · klar'},
  {id:'atelier',name:'Atelier',description:'Pflaume · elegant'},
  {id:'kontur',name:'Kontur',description:'Limette · markant'}
 ];
 const readDesign = () => {
  const value = new URL(location.href).searchParams.get('design');
  return designs.some(design => design.id === value) ? value : 'original';
 };
 const applyDesign = id => {
  if(id === 'original') delete document.documentElement.dataset.design;
  else document.documentElement.dataset.design = id;
 };
 applyDesign(readDesign());

 document.addEventListener('DOMContentLoaded', () => {
  const switcher = document.createElement('aside');
  switcher.className = 'design-switcher';
  switcher.setAttribute('aria-label','Designauswahl');
  switcher.innerHTML = `
   <button class="design-toggle" type="button" aria-expanded="true" aria-controls="design-options">
    <span class="design-toggle-icon" aria-hidden="true">◐</span>
    <span>Designs vergleichen</span><span class="design-chevron" aria-hidden="true">⌄</span>
   </button>
   <div id="design-options" class="design-options" role="group" aria-label="Design wählen">
    ${designs.map(design => `<button type="button" class="design-option" data-choice="${design.id}" aria-pressed="false">
     <span class="design-swatches" data-palette="${design.id}" aria-hidden="true"><i></i><i></i><i></i></span>
     <strong>${design.name}</strong><small>${design.description}</small>
    </button>`).join('')}
   </div>`;
  document.body.append(switcher);
  const toggle = switcher.querySelector('.design-toggle');
  const options = switcher.querySelector('.design-options');
  const setExpanded = expanded => {
   toggle.setAttribute('aria-expanded',String(expanded));
   options.hidden = !expanded;
  };
  toggle.addEventListener('click', () => setExpanded(options.hidden));
  switcher.addEventListener('keydown', event => {
   if(event.key === 'Escape'){
    setExpanded(false);
    toggle.focus();
   }
  });
  const update = id => {
   applyDesign(id);
   switcher.querySelectorAll('[data-choice]').forEach(button => {
    button.setAttribute('aria-pressed',String(button.dataset.choice === id));
   });
   // Carry the design into the other local pages without browser storage.
   document.querySelectorAll('a[href]').forEach(link => {
    const raw = link.getAttribute('href');
    if(!raw || raw.startsWith('#')) return;
    const url = new URL(raw,location.href);
    if(url.origin !== location.origin || !/\/(index|impressum|datenschutz)\.html$/.test(url.pathname)) return;
    if(id === 'original') url.searchParams.delete('design');
    else url.searchParams.set('design',id);
    link.setAttribute('href',url.pathname.split('/').pop()+url.search+url.hash);
   });
  };
  switcher.querySelectorAll('[data-choice]').forEach(button => {
   button.addEventListener('click', () => {
    const id = button.dataset.choice;
    const url = new URL(location.href);
    if(id === 'original') url.searchParams.delete('design');
    else url.searchParams.set('design',id);
    history.replaceState(null,'',url);
    update(id);
   });
  });
  window.addEventListener('popstate', () => update(readDesign()));
  update(readDesign());
 });
})();
