
(function(){

  var heartsLayer = document.getElementById('heartsLayer');
  var progressBar = document.getElementById('progressBar');
  var pctSpan = document.getElementById('pct');
  var progressText = document.getElementById('progressText');
  var heartCountEl = document.getElementById('heartCount');
  var introTextEl = document.getElementById('introText');
  var startBtn = document.getElementById('startBtn');
  var surpriseBtn = document.getElementById('surpriseBtn');
  var kissBtn = document.getElementById('kissBtn');
  var addHeartBtn = document.getElementById('addHeartBtn');
  var tonyaImg = document.getElementById('tonyaImg');
  var egorImg = document.getElementById('egorImg');


  var loveRange = document.querySelector('input[type="range"]');
  var meterBubble = document.querySelector('.meter-bubble');


  var heartCount = 3;
  if(heartCountEl) heartCountEl.textContent = heartCount;


  var introText = "Говорят, великие романы начинаются с дружбы. " +
    "Тоня и Егор пока в режиме «бета-тест», но вокруг уже происходят подсказки будущей саги: " +
    "случайные взгляды в кафе, общие мемы, и тот странный момент когда один и тот же плейлист оказывается в телефоне другого. " +
    "Этот сайт — наш маленький стоп-кадр: здесь мы собираем первые намёки, смешные заметки и милые проколы, " +
    "которые скоро превратятся в полноценную версию «любовь 1.0». Готовьтесь к премьере!";


  function typeText(el, text, speed){
    if(!el) return;
    el.textContent = '';
    var i = 0;
    speed = speed || 16;
    var t = setInterval(function(){
      el.textContent += text.charAt(i);
      i++;
      if(i>=text.length) clearInterval(t);
    }, speed);
  }
  typeText(introTextEl, introText, 12);


  function setProgress(pct){
    pct = Math.max(0, Math.min(100, pct));
    if(progressBar) progressBar.style.width = pct + '%';
    if(pctSpan) pctSpan.textContent = Math.round(pct) + '%';
  }

  function animateProgress(toPct, duration){
    var from = parseFloat(progressBar.style.width) || 0;
    var start = null;
    var diff = toPct - from;
    function step(ts){
      if(!start) start = ts;
      var progress = Math.min(1, (ts - start) / duration);
      var cur = from + diff * progress;
      setProgress(cur);
      if(progress<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }


  function makeHeart(size, color){
    var wrapper = document.createElement('div');
    wrapper.className = 'heart';
    if(size) { wrapper.style.width = size + 'px'; wrapper.style.height = size + 'px'; }
    var fill = color || '#ff7aa6';
    wrapper.innerHTML = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="'+fill+'" d="M12 21s-7.2-4.6-9.8-8.1C-0.7 7.8 5.6 3.1 8 6.5c0 0 1.6 2.2 4 2.2s4-2.2 4-2.2c2.4-3.4 8.7-.7 5.8 6.4C19.2 16.4 12 21 12 21z"/></svg>';
    return wrapper;
  }


  function spawnConfetti(count){
    var colors = ['#ff7aa6','#ffd1a9','#ffd3e2','#ffd9b3','#c3f0ff'];
    for(var i=0;i<count;i++){
      (function(){
        var c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = (10 + Math.random()*80) + '%';
        c.style.top = (-20 - Math.random()*80) + 'px';
        var w = 6 + Math.round(Math.random()*10);
        c.style.width = w + 'px';
        c.style.height = (8 + Math.round(Math.random()*12)) + 'px';
        c.style.background = colors[Math.floor(Math.random()*colors.length)];
        c.style.opacity = 0.95;
        heartsLayer.appendChild(c);
        setTimeout(function(){ c.remove(); }, 2300);
      })();
    }
  }


  function spawnHearts(count){
    for(var i=0;i<count;i++){
      (function(){
        var h = makeHeart(16 + Math.round(Math.random()*22));
        h.style.left = (10 + Math.random()*80) + '%';
        h.style.top = (60 + Math.random()*30) + '%';
        heartsLayer.appendChild(h);
        setTimeout(function(){ h.remove(); }, 3800);
      })();
    }
  }


  function bigCelebration(){
    spawnHearts(18);
    spawnConfetti(36);
    var current = parseFloat(progressBar.style.width) || 0;
    animateProgress(Math.min(100, current + 8), 700);
    var audio = document.getElementById('kissSound');
    if(audio && audio.play){ try{ audio.currentTime = 0; audio.play(); }catch(e){  } }
    else {
   
      try{
        var ctx = new (window.AudioContext || window.webkitAudioContext)();
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = 880;
        g.gain.value = 0.02;
        o.connect(g); g.connect(ctx.destination);
        o.start();
        setTimeout(function(){ o.stop(); ctx.close(); }, 120);
      }catch(e){  }
    }
  }

 
  function burstAt(x,y){
    for(var i=0;i<12;i++){
      (function(i){
        var b = document.createElement('div');
        b.className = 'burst';
        b.style.left = (x + (Math.random()*80-40)) + 'px';
        b.style.top = (y + (Math.random()*80-40)) + 'px';
        b.innerHTML = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#ff7aa6" d="M12 21s-7.2-4.6-9.8-8.1C-0.7 7.8 5.6 3.1 8 6.5c0 0 1.6 2.2 4 2.2s4-2.2 4-2.2c2.4-3.4 8.7-.7 5.8 6.4C19.2 16.4 12 21 12 21z"/></svg>';
        document.body.appendChild(b);
        (function(elem){ setTimeout(function(){ elem.remove(); }, 900); })(b);
      })(i);
    }
  }


  var lastTrail = 0;
  function trailAt(x,y){
    var now = Date.now();
    if(now - lastTrail < 60) return;
    lastTrail = now;
    var t = makeHeart(10);
    t.style.left = (x + (Math.random()*10-5)) + 'px';
    t.style.top = (y + (Math.random()*10-5)) + 'px';
    t.style.position = 'fixed';
    t.style.animation = 'floatUp 1200ms linear forwards';
    heartsLayer.appendChild(t);
    setTimeout(function(){ t.remove(); }, 1400);
  }


  startBtn && startBtn.addEventListener('click', function(){
    animateProgress(99, 3500);
    spawnHearts(6);
  });

  surpriseBtn && surpriseBtn.addEventListener('click', function(){
    animateProgress(100, 700);
    spawnHearts(26);
    spawnConfetti(40);
    setTimeout(function(){ alert('Сюрприз! Премьера почти у дверей 😉'); }, 650);
  });


  kissBtn && kissBtn.addEventListener('click', function(evt){
    bigCelebration();
  });


  addHeartBtn && addHeartBtn.addEventListener('click', function(){
    heartCount = heartCount + 1;
    heartCountEl && (heartCountEl.textContent = heartCount);
    spawnHearts(4);
  });


  [tonyaImg, egorImg].forEach(function(img){
    if(!img) return;
    img.addEventListener('click', function(e){
      var rect = img.getBoundingClientRect();
      var x = rect.left + rect.width/2;
      var y = rect.top + rect.height/2;
      burstAt(x, y);
      spawnHearts(6);
    });
  });

  window.addEventListener('mousemove', function(e){
    trailAt(e.clientX, e.clientY);
  });


  if(loveRange){

    function updateMeterBubble(val){
      if(meterBubble) meterBubble.textContent = val + '%';
    }

    updateMeterBubble(loveRange.value);
    setProgress(parseInt(loveRange.value,10));

    loveRange.addEventListener('input', function(e){
      var v = parseInt(e.target.value, 10) || 0;
      updateMeterBubble(v);
      setProgress(v);
      try{
        var rect = loveRange.getBoundingClientRect();
        if(meterBubble){
          var pct = v/100;
          meterBubble.style.transform = 'translateX(' + Math.round((rect.width - 44) * pct) + 'px)';
        }
      }catch(e){}
    });
  }

  window.addEventListener('load', function(){
    setTimeout(function(){ animateProgress(10, 600); }, 300);
    setTimeout(function(){ animateProgress(34, 900); }, 900);
    setTimeout(function(){ animateProgress(68, 900); }, 1700);
  });

})();
