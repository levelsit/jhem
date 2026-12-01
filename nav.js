(function(){
 var dd=document.querySelector('.nav-dd');
 if(dd){
  var t=dd.querySelector('.dd-toggle');
  t.addEventListener('click',function(e){e.preventDefault();var o=dd.classList.toggle('open');t.setAttribute('aria-expanded',o)});
  document.addEventListener('click',function(e){if(!dd.contains(e.target)){dd.classList.remove('open');t.setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.classList.remove('open');t.setAttribute('aria-expanded','false')}});
 }
 var links=[].slice.call(document.querySelectorAll('.sv-subnav a'));
 if(links.length&&'IntersectionObserver' in window){
  var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on')});map[e.target.id].classList.add('on')}})},{rootMargin:'-30% 0px -60% 0px'});
  Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
 }
})();
