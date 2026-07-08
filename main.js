/* Dannette's — shared interactions */
(function(){
  // Intro overlay
  var intro = document.getElementById('intro');
  if(intro){
    window.addEventListener('load', function(){
      setTimeout(function(){ intro.classList.add('done'); }, 1100);
    });
    // safety: never trap the page
    setTimeout(function(){ intro.classList.add('done'); }, 2600);
  }

  // Nav background on scroll
  var nav = document.querySelector('.nav');
  if(nav){
    var onScroll = function(){ nav.classList.toggle('scrolled', window.scrollY > 40); };
    onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  }

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && reveals.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.14, rootMargin:'0px 0px -8% 0px'});
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  // Hero rolling slides
  var slides = document.querySelectorAll('.hero-slide');
  if(slides.length > 1){
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduce){
      var i = 0;
      setInterval(function(){
        slides[i].classList.remove('active');
        i = (i+1) % slides.length;
        slides[i].classList.add('active');
      }, 5500);
    }
  }
})();
