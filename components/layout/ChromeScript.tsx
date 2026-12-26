import { AREAS, SERVICES } from '@/lib/catalog';
import { site } from '@/lib/site';

/**
 * All page-chrome behaviour in one small inline script instead of React
 * hydration: desktop menus, the mobile drawer, the click-to-load map,
 * WhatsApp page context and call/WhatsApp analytics. The markup is
 * server-rendered, so Lighthouse pages ship no framework JavaScript
 * (TBT was 200-251ms from hydrating the header alone). Behaviour and
 * aria state match the previous client components; e2e covers both.
 */
export function ChromeScript() {
  const services = Object.fromEntries(SERVICES.map((s) => [s.slug, s.waPhrase]));
  const areas = Object.fromEntries(AREAS.map((a) => [a.slug, a.name]));
  const js = `
(function(){
var SERVICES=${JSON.stringify(services)},AREAS=${JSON.stringify(areas)};
var NAME=${JSON.stringify(site.name)},DIGITS=${JSON.stringify(site.phone.whatsappDigits)};
// WhatsApp context from the current path (service or area page).
var parts=location.pathname.split('/').filter(Boolean);
var service=parts[0]==='services'?SERVICES[parts[1]]:undefined;
var area=parts[0]==='locations'?AREAS[parts[1]]:undefined;
if(service||area){
  var msg='Hi '+NAME+', I need '+(service||'recovery')+' in '+(area||'Dubai')+'.';
  var href='https://wa.me/'+DIGITS+'?text='+encodeURIComponent(msg);
  document.querySelectorAll('a[data-wa-context]').forEach(function(a){
    a.href=href;
    if(service)a.dataset.service=service;
    if(area)a.dataset.area=area;
  });
}
// Analytics: one delegated listener for CTA anchors carrying data-track.
document.addEventListener('click',function(event){
  var link=event.target instanceof Element?event.target.closest('a[data-track]'):null;
  if(!link)return;
  var kind=link.dataset.track;
  if(kind!=='call'&&kind!=='whatsapp')return;
  window.dataLayer=window.dataLayer||[];
  var params={placement:link.dataset.placement||'unknown'};
  if(link.dataset.service)params.service=link.dataset.service;
  if(link.dataset.area)params.area=link.dataset.area;
  (function(){window.dataLayer.push(arguments);})('event',kind==='call'?'call_click':'whatsapp_click',params);
},true);
// Desktop disclosure menus.
document.querySelectorAll('[data-menu]').forEach(function(menu){
  var button=menu.querySelector('[data-menu-button]');
  var panel=menu.querySelector('[data-menu-panel]');
  var list=panel.querySelector('ul');
  var chevron=button.querySelector('svg');
  function links(){return Array.from(list.querySelectorAll('a'));}
  function isOpen(){return button.getAttribute('aria-expanded')==='true';}
  function open(){button.setAttribute('aria-expanded','true');panel.classList.remove('hidden');if(chevron)chevron.classList.add('rotate-180');}
  function close(){button.setAttribute('aria-expanded','false');panel.classList.add('hidden');if(chevron)chevron.classList.remove('rotate-180');}
  function focusItem(i){var all=links();if(all.length)all[(i+all.length)%all.length].focus();}
  menu.addEventListener('mouseenter',open);
  menu.addEventListener('mouseleave',close);
  menu.addEventListener('focusout',function(e){if(!menu.contains(e.relatedTarget))close();});
  button.addEventListener('click',function(e){
    if(isOpen())return close();
    open();
    if(e.detail===0)requestAnimationFrame(function(){focusItem(0);});
  });
  button.addEventListener('keydown',function(e){
    if(e.key==='ArrowDown'){e.preventDefault();open();requestAnimationFrame(function(){focusItem(0);});}
    else if(e.key==='Escape'&&isOpen()){e.preventDefault();close();}
  });
  list.addEventListener('keydown',function(e){
    var all=links(),current=all.indexOf(document.activeElement);
    var moves={ArrowDown:current+1,ArrowRight:current+1,ArrowUp:current-1,ArrowLeft:current-1,Home:0,End:all.length-1};
    if(e.key in moves){e.preventDefault();focusItem(moves[e.key]);}
    else if(e.key==='Escape'){e.preventDefault();close();button.focus();}
  });
  list.addEventListener('click',close);
});
// Mobile drawer: modal, focus-trapped, scroll-locked.
var openButton=document.querySelector('[data-drawer-open]');
var drawer=document.querySelector('[data-drawer]');
if(openButton&&drawer){
  var panel=drawer.querySelector('[role="dialog"]');
  var FOCUSABLE='a[href],button:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';
  var previousOverflow='';
  function closeDrawer(){
    drawer.hidden=true;
    openButton.setAttribute('aria-expanded','false');
    document.documentElement.style.overflow=previousOverflow;
    openButton.focus();
  }
  openButton.addEventListener('click',function(){
    previousOverflow=document.documentElement.style.overflow;
    drawer.hidden=false;
    openButton.setAttribute('aria-expanded','true');
    document.documentElement.style.overflow='hidden';
    requestAnimationFrame(function(){
      var first=panel.querySelector(FOCUSABLE);
      if(first)first.focus();
    });
  });
  drawer.querySelector('[data-drawer-close]').addEventListener('click',closeDrawer);
  drawer.querySelector('[data-drawer-overlay]').addEventListener('click',closeDrawer);
  document.addEventListener('keydown',function(e){
    if(drawer.hidden)return;
    if(e.key==='Escape'){e.preventDefault();closeDrawer();return;}
    if(e.key!=='Tab')return;
    var items=Array.from(panel.querySelectorAll(FOCUSABLE)).filter(function(el){return el.offsetParent!==null;});
    if(!items.length)return;
    var first=items[0],last=items[items.length-1],active=document.activeElement;
    var outside=!panel.contains(active);
    if(e.shiftKey&&(active===first||outside)){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&(active===last||outside)){e.preventDefault();first.focus();}
  });
}
// Click-to-load map: Google loads only on request.
document.querySelectorAll('[data-map-load]').forEach(function(button){
  button.addEventListener('click',function(){
    var card=button.closest('[data-map-facade]');
    var wrap=document.createElement('div');
    wrap.className='relative min-h-[340px] overflow-hidden rounded-2xl border border-zinc-200 shadow-sm';
    var frame=document.createElement('iframe');
    frame.title=button.dataset.mapTitle;
    frame.src=button.dataset.mapSrc;
    frame.loading='lazy';
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.className='absolute inset-0 size-full border-0';
    wrap.appendChild(frame);
    card.replaceWith(wrap);
  });
});
})();
`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
