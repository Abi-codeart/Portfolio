if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("anim");}

(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Rotating role */
  var roles = ["Front-End Developer","Web Developer","MCA Student · 2027","Python & OpenCV Explorer"];
  var roleEl = document.getElementById("roleText");
  if(!reduced){
    var ri=0, ci=roles[0].length, deleting=false;
    (function tick(){
      var word = roles[ri];
      if(!deleting){
        ci++;
        if(ci>=word.length){ ci=word.length; deleting=true; roleEl.textContent=word; setTimeout(tick,1900); return; }
      }else{
        ci--;
        if(ci<=0){ ci=0; deleting=false; ri=(ri+1)%roles.length; }
      }
      roleEl.textContent = roles[ri].slice(0,ci);
      setTimeout(tick, deleting?38:72);
    })();
  }

  /* Reveal on scroll */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  },{threshold:.04,rootMargin:"0px 0px 8% 0px"}) : null;
  document.querySelectorAll(".reveal").forEach(function(el){
    if(io && !reduced) io.observe(el); else el.classList.add("in");
  });

  /* Active nav */
  var navLinks = document.querySelectorAll(".nav-links a");
  if("IntersectionObserver" in window){
    var nio = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){
          navLinks.forEach(function(a){ a.classList.toggle("active", a.getAttribute("href")==="#"+e.target.id); });
        }
      });
    },{rootMargin:"-40% 0px -55% 0px"});
    ["about","skills","projects","education","contact"].forEach(function(id){
      var s=document.getElementById(id); if(s) nio.observe(s);
    });
  }

  /* Project filter */
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function(btn){
    btn.addEventListener("click", function(){
      filters.forEach(function(b){ b.setAttribute("aria-pressed","false"); });
      btn.setAttribute("aria-pressed","true");
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll(".project").forEach(function(card){
        card.classList.toggle("hidden", f!=="all" && card.getAttribute("data-cat")!==f);
      });
    });
  });

  /* 3D tilt on project cards (pointer devices only) */
  if(!reduced && window.matchMedia("(hover:hover)").matches){
    document.querySelectorAll(".project").forEach(function(card){
      card.addEventListener("mousemove", function(ev){
        var r = card.getBoundingClientRect();
        var x = (ev.clientX-r.left)/r.width - .5;
        var y = (ev.clientY-r.top)/r.height - .5;
        card.style.transform = "perspective(900px) rotateY("+(x*7)+"deg) rotateX("+(-y*7)+"deg) translateY(-3px)";
      });
      card.addEventListener("mouseleave", function(){ card.style.transform=""; });
    });
  }

  /* Toast + copy helpers */
  var toast = document.getElementById("toast"), toastTimer=null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2600);
  }
  function copyText(text, msg){
    function fallback(){
      var ta=document.createElement("textarea");
      ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); showToast(msg); }
      catch(e){ showToast("Copy failed — select the text manually."); }
      document.body.removeChild(ta);
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ showToast(msg); }, fallback);
    }else fallback();
  }
  document.getElementById("copyEmail").addEventListener("click", function(){
    copyText("abishhaa11@gmail.com","Email copied: abishhaa11@gmail.com");
  });

  /* ===== Extra animation layer ===== */
  var animOn = document.documentElement.classList.contains("anim");
  var finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var heroEl = document.querySelector(".hero");

  /* Split the hero name into bouncing letters */
  if(animOn){
    var h1 = document.getElementById("heroName");
    if(h1){
      var nameText = h1.textContent;
      h1.textContent = "";
      nameText.split("").forEach(function(ch, i){
        var s = document.createElement("span");
        s.className = "ltr" + (ch === " " ? " space" : "");
        s.style.setProperty("--i", i);
        s.setAttribute("aria-hidden", "true");
        s.textContent = ch === " " ? " " : ch;
        h1.appendChild(s);
      });
    }
  }

  /* Scroll progress, nav shadow, hero parallax fade */
  var progress = document.getElementById("scrollProgress");
  var navEl = document.querySelector("nav");
  var heroIn = document.querySelector(".hero-in");
  var scrollTicking = false;
  function onScroll(){
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    navEl.classList.toggle("scrolled", y > 10);
    if(animOn && heroIn && heroEl && y < heroEl.offsetHeight){
      heroIn.style.transform = "translateY(" + (y * 0.14) + "px)";
      heroIn.style.opacity = Math.max(0, 1 - y / (heroEl.offsetHeight * 0.85));
    }
    scrollTicking = false;
  }
  window.addEventListener("scroll", function(){
    if(!scrollTicking){ scrollTicking = true; requestAnimationFrame(onScroll); }
  }, {passive:true});
  onScroll();

  /* Count-up hero stats */
  document.querySelectorAll("[data-count]").forEach(function(el){
    var target = parseFloat(el.getAttribute("data-count"));
    var from = parseFloat(el.getAttribute("data-from") || "0");
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if(!animOn){ el.textContent = target.toFixed(dec); return; }
    var started = false;
    function run(){
      if(started) return;
      started = true;
      var t0 = null;
      function step(ts){
        if(!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1500);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = (from + (target - from) * e).toFixed(dec);
        if(p < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(dec);
      }
      requestAnimationFrame(step);
    }
    if("IntersectionObserver" in window){
      var cio = new IntersectionObserver(function(es){
        es.forEach(function(en){ if(en.isIntersecting){ run(); cio.disconnect(); } });
      }, {threshold:.4});
      cio.observe(el);
    } else run();
  });

  /* Magnetic buttons, cursor glow, hero orb parallax */
  if(animOn && finePointer){
    document.querySelectorAll(".btn").forEach(function(btn){
      btn.addEventListener("mousemove", function(ev){
        var r = btn.getBoundingClientRect();
        var dx = (ev.clientX - r.left) / r.width - .5;
        var dy = (ev.clientY - r.top) / r.height - .5;
        btn.style.transform = "translate(" + (dx * 10) + "px," + (dy * 8 - 2) + "px)";
      });
      btn.addEventListener("mouseleave", function(){ btn.style.transform = ""; });
    });

    var glow = document.getElementById("cursorGlow");
    var gx = 0, gy = 0, tx = 0, ty = 0, glowOn = false;
    window.addEventListener("mousemove", function(ev){
      tx = ev.clientX; ty = ev.clientY;
      if(!glowOn){ glowOn = true; gx = tx; gy = ty; glow.classList.add("on"); }
    }, {passive:true});
    (function glowLoop(){
      gx += (tx - gx) * .12;
      gy += (ty - gy) * .12;
      glow.style.transform = "translate(" + (gx - 130) + "px," + (gy - 130) + "px)";
      requestAnimationFrame(glowLoop);
    })();

    heroEl.addEventListener("mousemove", function(ev){
      var r = heroEl.getBoundingClientRect();
      var dx = (ev.clientX - r.left) / r.width - .5;
      var dy = (ev.clientY - r.top) / r.height - .5;
      heroEl.querySelectorAll(".orb").forEach(function(o, i){
        var f = (i + 1) * 11;
        o.style.translate = (-dx * f) + "px " + (-dy * f) + "px";
      });
    });
  }

  /* Project card glare + pop-in when filtering */
  document.querySelectorAll(".project").forEach(function(card){
    card.addEventListener("mousemove", function(ev){
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((ev.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((ev.clientY - r.top) / r.height * 100) + "%");
    });
    card.addEventListener("animationend", function(ev){
      if(ev.animationName === "riseIn" || ev.animationName === "popIn"){
        card.classList.remove("pop");
        card.style.animation = "none";
      }
    });
  });
  filters.forEach(function(btn){
    btn.addEventListener("click", function(){
      if(!animOn) return;
      document.querySelectorAll(".project:not(.hidden)").forEach(function(card, i){
        card.style.animation = "";
        card.classList.remove("pop");
        void card.offsetWidth;
        card.style.animationDelay = (i * 0.09) + "s";
        card.classList.add("pop");
      });
    });
  });


  /* Hero particle network that drifts toward the cursor */
  if(animOn){
    var canvas = document.getElementById("heroCanvas");
    if(canvas && canvas.getContext){
      var ctx = canvas.getContext("2d");
      var W = 0, H = 0, pts = [], mouse = {x:-9999, y:-9999}, heroVisible = true;
      function resizeCanvas(){
        var r = heroEl.getBoundingClientRect();
        var dpr = Math.min(1.5, window.devicePixelRatio || 1);
        W = r.width; H = r.height;
        canvas.width = W * dpr; canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var n = Math.max(26, Math.min(72, Math.floor(W / 16)));
        pts = [];
        for(var i = 0; i < n; i++){
          pts.push({x:Math.random() * W, y:Math.random() * H,
            vx:(Math.random() - .5) * .35, vy:(Math.random() - .5) * .35,
            r:Math.random() * 1.8 + .7, c:Math.random()});
        }
      }
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);
      heroEl.addEventListener("mousemove", function(ev){
        var r = heroEl.getBoundingClientRect();
        mouse.x = ev.clientX - r.left;
        mouse.y = ev.clientY - r.top;
      });
      heroEl.addEventListener("mouseleave", function(){ mouse.x = -9999; mouse.y = -9999; });
      if("IntersectionObserver" in window){
        new IntersectionObserver(function(es){ heroVisible = es[0].isIntersecting; }).observe(heroEl);
      }
      (function draw(){
        requestAnimationFrame(draw);
        if(!heroVisible || document.hidden) return;
        ctx.clearRect(0, 0, W, H);
        var i, j, p, q, dx, dy, d;
        for(i = 0; i < pts.length; i++){
          p = pts[i];
          dx = mouse.x - p.x; dy = mouse.y - p.y;
          d = Math.sqrt(dx * dx + dy * dy);
          if(d < 130 && d > 1){ p.x += dx / d * .45; p.y += dy / d * .45; }
          p.x += p.vx; p.y += p.vy;
          if(p.x < 0 || p.x > W) p.vx *= -1;
          if(p.y < 0 || p.y > H) p.vy *= -1;
          p.x = Math.max(0, Math.min(W, p.x));
          p.y = Math.max(0, Math.min(H, p.y));
        }
        for(i = 0; i < pts.length; i++){
          for(j = i + 1; j < pts.length; j++){
            p = pts[i]; q = pts[j];
            dx = p.x - q.x; dy = p.y - q.y; d = dx * dx + dy * dy;
            if(d < 12100){
              ctx.strokeStyle = "rgba(255,255,255," + (0.16 * (1 - d / 12100)) + ")";
              ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            }
          }
        }
        for(i = 0; i < pts.length; i++){
          p = pts[i];
          ctx.fillStyle = p.c > .82 ? "rgba(255,184,28,.95)" : (p.c > .64 ? "rgba(110,231,183,.9)" : "rgba(255,255,255,.75)");
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
        }
      })();
    }
  }
})();

(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var animOn = document.documentElement.classList.contains("anim") && !reduced;
  var finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* Split section headings into words for a staggered entrance */
  if(animOn){
    document.querySelectorAll(".sec-head h2").forEach(function(h){
      var text = h.textContent.trim();
      h.setAttribute("aria-label", text);
      h.textContent = "";
      text.split(/\s+/).forEach(function(word, i){
        var s = document.createElement("span");
        s.className = "w";
        s.style.setProperty("--wi", i);
        s.setAttribute("aria-hidden", "true");
        s.textContent = word;
        h.appendChild(s);
        h.appendChild(document.createTextNode(" "));
      });
    });
  }

  /* Back-to-top button with scroll-progress ring + blob parallax */
  var backTop = document.getElementById("backTop");
  var blobs = document.querySelectorAll(".bg-blobs span");
  var ticking = false;
  function onScroll2(){
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if(backTop){
      backTop.style.setProperty("--p", max > 0 ? Math.min(1, y / max) : 0);
      backTop.classList.toggle("show", y > 650);
    }
    if(animOn){
      blobs.forEach(function(b, i){
        b.style.translate = "0 " + (-y * (0.03 + i * 0.025)) + "px";
      });
    }
    ticking = false;
  }
  window.addEventListener("scroll", function(){
    if(!ticking){ ticking = true; requestAnimationFrame(onScroll2); }
  }, {passive:true});
  onScroll2();
  if(backTop){
    backTop.addEventListener("click", function(){
      window.scrollTo({top:0, behavior: reduced ? "auto" : "smooth"});
    });
  }

  if(!animOn) return;

  /* Sparkle trail + click bursts */
  var fx = document.createElement("div");
  fx.className = "fx-layer";
  fx.setAttribute("aria-hidden", "true");
  document.body.appendChild(fx);
  var COLORS = ["#ffb81c","#12b886","#ff5c8a","#3ee6a8","#ffe3a3","#0a8a5f"];
  function spawn(x, y, star){
    var p = document.createElement("span");
    var c = COLORS[Math.floor(Math.random() * COLORS.length)];
    p.className = "fx-p " + (star ? "fx-star" : "fx-dot");
    if(star){
      p.textContent = "✦";
      p.style.color = c;
      p.style.fontSize = (10 + Math.random() * 12) + "px";
    }else{
      var size = 4 + Math.random() * 6;
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.background = c;
      if(Math.random() < .3) p.style.borderRadius = "2px";
    }
    p.style.transform = "translate(" + x + "px," + y + "px)";
    fx.appendChild(p);
    return p;
  }
  function burst(x, y, count, power){
    if(!p_animate_ok()) return;
    for(var i = 0; i < count; i++){
      var p = spawn(x, y, Math.random() < .35);
      var ang = Math.random() * Math.PI * 2;
      var dist = (46 + Math.random() * 96) * power;
      var dx = Math.cos(ang) * dist;
      var dy = Math.sin(ang) * dist - 34 * power;
      var rot = (Math.random() - .5) * 340;
      var anim = p.animate([
        {transform:"translate(" + x + "px," + y + "px) rotate(0deg) scale(1)", opacity:1},
        {transform:"translate(" + (x + dx) + "px," + (y + dy + 58 * power) + "px) rotate(" + rot + "deg) scale(.25)", opacity:0}
      ], {duration:680 + Math.random() * 480, easing:"cubic-bezier(.17,.84,.44,1)"});
      anim.onfinish = (function(el){ return function(){ el.remove(); }; })(p);
    }
  }
  function p_animate_ok(){ return typeof document.body.animate === "function"; }
  document.addEventListener("pointerdown", function(ev){
    burst(ev.clientX, ev.clientY, 13, 1);
  }, {passive:true});

  if(finePointer){
    var lastTrail = 0, lastX = -99, lastY = -99;
    window.addEventListener("mousemove", function(ev){
      var now = performance.now();
      var moved = Math.abs(ev.clientX - lastX) + Math.abs(ev.clientY - lastY);
      if(now - lastTrail < 70 || moved < 26 || fx.childElementCount > 70) return;
      lastTrail = now; lastX = ev.clientX; lastY = ev.clientY;
      if(!p_animate_ok()) return;
      var p = spawn(ev.clientX + (Math.random() - .5) * 14, ev.clientY + (Math.random() - .5) * 14,
                    Math.random() < .4);
      var anim = p.animate([
        {transform:p.style.transform + " rotate(0deg) scale(1)", opacity:.95},
        {transform:"translate(" + (ev.clientX + (Math.random() - .5) * 30) + "px," +
                   (ev.clientY - 30 - Math.random() * 22) + "px) rotate(140deg) scale(.2)", opacity:0}
      ], {duration:640 + Math.random() * 320, easing:"ease-out"});
      anim.onfinish = (function(el){ return function(){ el.remove(); }; })(p);
    }, {passive:true});
  }

  /* Celebrate when the contact card first scrolls into view */
  var contact = document.querySelector(".contact");
  if(contact && "IntersectionObserver" in window){
    var cio = new IntersectionObserver(function(es){
      if(es[0].isIntersecting){
        cio.disconnect();
        setTimeout(function(){
          var r = contact.getBoundingClientRect();
          burst(r.left + r.width / 2, Math.max(70, r.top + 64), 30, 1.5);
        }, 420);
      }
    }, {threshold:.35});
    cio.observe(contact);
  }

  /* 3D tilt + cursor spotlight on cards; gentle tilt on contact */
  if(finePointer){
    document.querySelectorAll(".card, .contact").forEach(function(el){
      var isContact = el.classList.contains("contact");
      var max = isContact ? 1.6 : 4.5;
      el.addEventListener("mouseenter", function(){
        el.style.transition = "transform .16s ease-out, box-shadow .35s";
      });
      el.addEventListener("mousemove", function(ev){
        var r = el.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width;
        var y = (ev.clientY - r.top) / r.height;
        el.style.setProperty("--mx", (x * 100) + "%");
        el.style.setProperty("--my", (y * 100) + "%");
        el.style.transform = "perspective(950px) rotateY(" + ((x - .5) * max * 2) +
          "deg) rotateX(" + ((.5 - y) * max * 2) + "deg)" + (isContact ? "" : " translateY(-5px)");
      });
      el.addEventListener("mouseleave", function(){
        el.style.transform = "";
        el.style.transition = "";
      });
    });

    /* Magnetic hero links */
    document.querySelectorAll(".hero-links a").forEach(function(a){
      a.addEventListener("mousemove", function(ev){
        var r = a.getBoundingClientRect();
        var dx = (ev.clientX - r.left) / r.width - .5;
        var dy = (ev.clientY - r.top) / r.height - .5;
        a.style.transform = "translate(" + (dx * 9) + "px," + (dy * 7 - 3) + "px) rotate(-1deg)";
      });
      a.addEventListener("mouseleave", function(){ a.style.transform = ""; });
    });

    /* Floating chips drift away from the cursor at different depths */
    var hero = document.querySelector(".hero");
    if(hero){
      hero.addEventListener("mousemove", function(ev){
        var r = hero.getBoundingClientRect();
        var dx = (ev.clientX - r.left) / r.width - .5;
        var dy = (ev.clientY - r.top) / r.height - .5;
        hero.querySelectorAll(".float-chip").forEach(function(chip){
          var d = parseFloat(chip.getAttribute("data-depth") || "24");
          chip.style.translate = (-dx * d) + "px " + (-dy * d) + "px";
        });
      });
      hero.addEventListener("mouseleave", function(){
        hero.querySelectorAll(".float-chip").forEach(function(chip){ chip.style.translate = ""; });
      });
    }
  }
})();
