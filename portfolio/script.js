(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js-ready');

  /* ==========================================================================
     1. GESTION DES 6 THÈMES AZOT (OBSIDIAN, PAPER, COBALT, ROSE, EMERALD, AMBER)
     ========================================================================== */
  var themes = [
    { id: 'obsidian', label: 'Obsidian' },
    { id: 'paper', label: 'Paper' },
    { id: 'cobalt', label: 'Cobalt' },
    { id: 'rose', label: 'Rose' },
    { id: 'emerald', label: 'Emerald' },
    { id: 'amber', label: 'Amber' }
  ];
  var themeIndex = 0;

  function applyTheme(id) {
    var found = themes.findIndex(function (t) { return t.id === id; });
    if (found !== -1) themeIndex = found;
    var current = themes[themeIndex];
    root.setAttribute('data-theme', current.id);
    var labelEl = document.getElementById('theme-name');
    if (labelEl) labelEl.textContent = current.label;
    document.querySelectorAll('.t-dot').forEach(function (dot) {
      dot.classList.toggle('active', dot.dataset.setTheme === current.id);
    });
  }

  document.getElementById('theme').addEventListener('click', function () {
    themeIndex = (themeIndex + 1) % themes.length;
    applyTheme(themes[themeIndex].id);
  });

  document.querySelectorAll('.t-dot').forEach(function (dot) {
    dot.addEventListener('click', function () {
      applyTheme(dot.dataset.setTheme);
    });
  });

  /* ==========================================================================
     2. TRADUCTION FR / EN (AVEC AZOT BROWSER INTÉGRÉ)
     ========================================================================== */
  var translations = {
    "NIV 1 · Accueil": "LVL 1 · Home",
    "Profil": "Profile",
    "Parcours": "Journey",
    "Projets": "Projects",
    "Diplômes": "Degrees",
    "Portfolio · Metz, Grand Est": "Portfolio · Metz, Grand Est, France",
    "Salut, moi c'est": "Hey, I'm",
    "Lefebvre.": "Lefebvre.",
    "Étudiant en BTS Services informatiques aux organisations, option SLAM. J'aime construire des applications web, sécuriser des réseaux et faire tourner des modèles d'IA en local.": "I'm a BTS SIO student specializing in software development (SLAM). I enjoy building web applications, securing networks and running AI models locally.",
    "je fais du": "I work in",
    "développement web": "web development",
    "Voir mes projets": "Explore my projects",
    "Voir mon CV": "View my CV",
    "Mon LinkedIn": "My LinkedIn",
    "Thème de l'UI": "UI Theme",
    "Formation": "Education",
    "Diplôme": "Degree",
    "Mention bien · 2026": "With honors · 2026",
    "0 Télémétrie · 100% Local": "0 Telemetry · 100% Local",
    "02 · Niveau 2": "02 · Level 2",
    "À propos de moi": "About me",
    "Je prépare un BTS SIO option SLAM (Solutions Logicielles et Applications Métiers) au lycée Robert Schuman à Metz. Cette option forme au développement d'applications, du site web à l'application métier.": "I'm studying for a BTS SIO, specializing in SLAM (Software Solutions and Business Applications) at Lycée Robert Schuman in Metz. This course focuses on application development, from websites to business software.",
    "Avant cela, un bac CIEL (Cybersécurité, Informatique et réseaux ÉLectroniques) obtenu avec mention bien m'a donné de solides bases en réseaux et en sécurité.": "Before that, I earned a CIEL high-school diploma (Cybersecurity, IT and Electronic Networks) with honors, giving me a solid foundation in networking and security.",
    "En mars et avril 2026, j'ai fait un stage de deux mois à la clinique chirurgicale Ambroise Paré, à Thionville. J'y ai assuré le support des systèmes informatiques et mis en pratique Microsoft Office, les modèles de langage locaux (LLM) et l'IA.": "In March and April 2026, I completed a two-month internship at Ambroise Paré surgical clinic in Thionville. I provided IT systems support and worked with Microsoft Office, local language models (LLMs) and AI tools.",
    "Fiche personnage": "Character profile",
    "Actif": "Active",
    "Classe": "Class",
    "Développeur SLAM": "SLAM Developer",
    "Niveau actuel": "Current level",
    "BTS SIO, 1re année": "BTS SIO, 1st year",
    "Base": "Based in",
    "Bac": "High-school diploma",
    "CIEL, mention bien": "CIEL, with honors",
    "Quête en cours": "Current quest",
    "Projets phares": "Featured projects",
    "03 · Niveau 3": "03 · Level 3",
    "Mon parcours": "My journey",
    "SEPT. 2022 → JUILLET 2026": "SEP 2022 → JUL 2026",
    "Bac CIEL": "CIEL diploma",
    "Lycée polyvalent La Briquerie": "La Briquerie High School",
    "Cybersécurité, informatique et réseaux électroniques. Bases solides en réseaux, en systèmes et en sécurité informatique.": "Cybersecurity, IT and electronic networks. Strong foundations in networking, systems and information security.",
    "Mention bien": "With honors",
    "Niveau bac": "High-school level",
    "MARS → AVRIL 2026": "MAR → APR 2026",
    "Stage de 2 mois": "2-month internship",
    "Clinique chirurgicale Ambroise Paré · Thionville": "Ambroise Paré Surgical Clinic · Thionville",
    "Support des systèmes informatiques, utilisation de Microsoft Office, de modèles de langage locaux (LLM) et d'outils d'IA dans un environnement de santé.": "IT systems support, Microsoft Office, local language models (LLMs) and AI tools in a healthcare environment.",
    "Support IT": "IT Support",
    "LLM locaux": "Local LLMs",
    "SEPT. 2026 → JUILLET 2028 · EN COURS": "SEP 2026 → JUL 2028 · IN PROGRESS",
    "Services informatiques aux organisations, option Solutions Logicielles et Applications Métiers. Développement, bases de données et applications web.": "IT Services for Organizations, specializing in Software Solutions and Business Applications. Development, databases and web applications.",
    "En cours": "In progress",
    "04 · Niveau 4": "04 · Level 4",
    "Mon inventaire": "My skill set",
    "Applications web": "Web applications",
    "HTML et création d'applications web en ligne.": "HTML and building web applications for the web.",
    "Virtualisation": "Virtualization",
    "Créer et administrer des machines virtuelles.": "Creating and managing virtual machines.",
    "Réseaux": "Networking",
    "Gestion de réseaux, acquise en bac CIEL.": "Network management skills developed during my CIEL studies.",
    "Cybersécurité": "Cybersecurity",
    "Bases en sécurité des systèmes et des réseaux, et conception d'une messagerie chiffrée de bout en bout.": "Foundations in systems and network security, plus the design of an end-to-end encrypted messaging app.",
    "IA et LLM locaux": "AI & local LLMs",
    "Utilisation de modèles de langage locaux en situation réelle.": "Using local language models in real-world situations.",
    "Pratiqué au quotidien pendant mon stage à la clinique.": "Used daily during my clinic internship.",
    "05 · Niveau 5": "05 · Level 5",
    "Mes projets": "My projects",
    "Un navigateur web minimaliste et souverain conçu pour réduire drastiquement l'empreinte mémoire (74,9 Mo en hibernation extrême) sans aucune télémétrie. Intègre un coffre-fort chiffré AES-256-GCM (Azot Vault), la vue scindée, un bloqueur natif et l'hébergement HTTPS en un clic.": "A minimalist, sovereign web browser engineered to drastically cut memory usage (74.9 MB in extreme hibernation) with zero telemetry. Includes an AES-256-GCM encrypted vault (Azot Vault), split view, native tracker blocker, and one-click HTTPS hosting.",
    "74,9 Mo RAM": "74.9 MB RAM",
    "0 Télémétrie": "0 Telemetry",
    "Découvrir Azot Browser ↗": "Discover Azot Browser ↗",
    "Une messagerie privée, chiffrée et décentralisée pensée pour les entreprises, que je conçois et développe seul. Pas de numéro ni d'e-mail : chaque appareil génère ses propres clés. Les messages passent en pair à pair, ou par un relais chiffré si le destinataire est hors ligne. Projet en cours de développement.": "A private, encrypted and decentralized messaging app designed for businesses, which I am designing and building on my own. No phone number or email address: each device generates its own keys. Messages are sent peer to peer, or through an encrypted relay when the recipient is offline. Currently in development.",
    "Chiffrement E2E": "End-to-end encryption",
    "Pair à pair": "Peer to peer",
    "Découvrir Undercover ↗": "Discover Undercover ↗",
    "Mon code": "My code",
    "Mes dépôts et mes essais de développement se trouvent sur mon profil GitHub, sous le pseudo CeBonVieuxAxel.": "My repositories and development experiments are available on my GitHub profile under the username CeBonVieuxAxel.",
    "Dépôts": "Repositories",
    "Support IT en clinique": "Clinic IT support",
    "2 mois": "2 months",
    "Deux mois à la clinique Ambroise Paré : assistance sur les systèmes informatiques, Microsoft Office, LLM locaux et IA.": "Two months at Ambroise Paré clinic: IT systems support, Microsoft Office, local LLMs and AI.",
    "Systèmes": "Systems",
    "Voir dans le parcours ↓": "See my journey ↓",
    "Mes autres projets sont présentés sur mon profil LinkedIn, dans la rubrique Projets.": "More of my projects are featured in the Projects section of my LinkedIn profile.",
    "Voir sur LinkedIn ↗": "View on LinkedIn ↗",
    "06 · Niveau 6": "06 · Level 6",
    "Mes diplômes": "My qualifications",
    "Obtenu · juillet 2026": "Awarded · July 2026",
    "Cybersécurité, informatique et réseaux électroniques.": "Cybersecurity, IT and electronic networks.",
    "Lycée polyvalent La Briquerie.": "La Briquerie High School.",
    "Clique pour fêter ça": "Click to celebrate",
    "Préparé · 2026 → 2028": "In progress · 2026 → 2028",
    "Services informatiques aux organisations, option Solutions Logicielles et Applications Métiers.": "IT Services for Organizations, specializing in Software Solutions and Business Applications.",
    "Lycée Robert Schuman, Metz.": "Lycée Robert Schuman, Metz.",
    "Clique pour encourager": "Click to cheer",
    "07 · Niveau final": "07 · Final level",
    "On discute ?": "Let's talk!",
    "Stage, alternance ou simple question, écris-moi. Je réponds avec plaisir.": "Looking for an internship, an apprenticeship, or just have a question? Get in touch — I'll be happy to hear from you.",
    "Copier l'adresse": "Copy email",
    "Style graphique inspiré d'Azot": "Azot-inspired visual design",
    "Télécharger le PDF": "Download PDF",
    "Fermer ✕": "Close ✕"
  };

  var sectionNames = {
    fr: ['Accueil', 'Joueur 1', 'Parcours', 'Compétences', 'Projets', 'Diplômes', 'Contact'],
    en: ['Home', 'Player 1', 'Journey', 'Skills', 'Projects', 'Qualifications', 'Contact']
  };
  var tickerWords = {
    fr: ['Azot Browser', 'Undercover E2E', 'HTML & Web', 'Virtualisation', 'Réseaux', 'Cybersécurité', 'IA & LLM locaux', 'BTS SIO SLAM'],
    en: ['Azot Browser', 'Undercover E2E', 'HTML & Web', 'Virtualization', 'Networking', 'Cybersecurity', 'AI & Local LLMs', 'BTS SIO SLAM']
  };
  var roleWords = {
    fr: ['développement web', 'cybersécurité', 'réseaux', 'IA en local', 'support informatique'],
    en: ['web development', 'cybersecurity', 'networking', 'local AI', 'IT support']
  };
  var currentLang = 'fr';
  var roles = roleWords[currentLang];
  var typed = document.getElementById('typed');

  function translateText(lang) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nodes = [], node;
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach(function (n) {
      var key = n.nodeValue.trim();
      if (!key) return;
      var translated = translations[key];
      if (lang === 'fr' && n.__frText) n.nodeValue = n.__frText;
      else if (lang === 'en' && translated) {
        if (!n.__frText) n.__frText = n.nodeValue;
        n.nodeValue = n.nodeValue.replace(key, translated);
      }
    });
    currentLang = lang;
    roles = roleWords[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var active = b.dataset.lang === lang;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('section[data-lvl]').forEach(function (s, i) {
      s.dataset.name = sectionNames[lang][i] || s.dataset.name;
    });
    updateScroll();
    document.getElementById('track').innerHTML =
      tickerWords[lang].map(function (w) { return '<span>' + w + '</span>'; }).join('') +
      tickerWords[lang].map(function (w) { return '<span>' + w + '</span>'; }).join('');
    if (typed) typed.textContent = roleWords[lang][0];
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { translateText(b.dataset.lang); });
  });

  /* ==========================================================================
     3. TICKER, BARRES DE COMPÉTENCES & RÉVÉLATIONS AU SCROLL
     ========================================================================== */
  var track = document.getElementById('track');
  var tickerHTML = tickerWords.fr.map(function (w) { return '<span>' + w + '</span>'; }).join('');
  track.innerHTML = tickerHTML + tickerHTML;

  document.querySelectorAll('.pips').forEach(function (p) {
    var n = +p.dataset.n, s = '';
    for (var i = 0; i < 5; i++) s += '<i' + (i < n ? ' class="on"' : '') + '></i>';
    p.innerHTML = s;
    p.setAttribute('role', 'img');
    p.setAttribute('aria-label', 'Niveau ' + n + ' sur 5');
  });

  var rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    rvs.forEach(function (el) { io.observe(el); });
  } else {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }

  /* Animation machine à écrire */
  if (reduce) {
    typed.textContent = roles[0];
  } else {
    var ri = 0, ci = roles[0].length, del = true;
    (function tick() {
      var w = roles[ri];
      ci += del ? -1 : 1;
      typed.textContent = w.slice(0, Math.max(ci, 0));
      var wait = del ? 42 : 80;
      if (!del && ci >= w.length) { del = true; wait = 1450; }
      else if (del && ci <= 0) { del = false; ri = (ri + 1) % roles.length; wait = 240; }
      setTimeout(tick, wait);
    })();
  }

  /* Barre de progression Azot + HUD Niveau */
  var xp = document.getElementById('xp');
  var topBar = document.getElementById('scroll-progress-bar');
  var lvl = document.getElementById('lvl');
  var secs = [].slice.call(document.querySelectorAll('section[data-lvl]'));
  var path = document.getElementById('path');
  var fill = document.getElementById('pathfill');
  var ticking = false;

  function updateScroll() {
    ticking = false;
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (xp) xp.style.setProperty('--p', Math.max(p, 0.04));
    if (topBar) topBar.style.width = (p * 100) + '%';

    var mid = y + window.innerHeight * 0.4;
    var cur = secs[0];
    secs.forEach(function (s) { if (s.offsetTop <= mid) cur = s; });
    var label = (currentLang === 'fr' ? 'NIV ' : 'LVL ') + cur.dataset.lvl + ' · ' + cur.dataset.name;
    if (lvl && lvl.textContent !== label) lvl.textContent = label;

    if (path && fill) {
      var r = path.getBoundingClientRect();
      var prog = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      fill.style.height = (prog * Math.max(0, r.height - 24)) + 'px';
    }
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); }
  }, { passive: true });
  window.addEventListener('resize', updateScroll);
  updateScroll();

  /* ==========================================================================
     4. CARTES MAGNÉTIQUES INTERACTIVES STYLE AZOT
     ========================================================================== */
  if (!reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.magnetic-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = e.clientX - r.left;
        var py = e.clientY - r.top;
        card.style.setProperty('--cx', px + 'px');
        card.style.setProperty('--cy', py + 'px');
        var nx = px / r.width - 0.5;
        var ny = py / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-ny * 3) + 'deg) rotateY(' + (nx * 4) + 'deg) translateY(-2px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     5. VISIONNEUSE CV & COPIE D'E-MAIL
     ========================================================================== */
  var viewer = document.getElementById('viewer');
  var viewerBody = document.getElementById('viewer-body');
  var closeBtn = document.getElementById('viewer-close');
  var opener = null;

  function openCV(from) {
    opener = from || null;
    viewer.hidden = false;
    document.body.classList.add('locked');
    viewerBody.scrollTop = 0;
    closeBtn.focus();
  }

  function closeCV() {
    viewer.hidden = true;
    document.body.classList.remove('locked');
    if (opener && opener.focus) opener.focus();
  }

  document.querySelectorAll('[data-cv]').forEach(function (b) {
    b.addEventListener('click', function () { openCV(b); });
  });
  closeBtn.addEventListener('click', closeCV);
  viewerBody.addEventListener('click', function (e) { if (e.target === viewerBody) closeCV(); });

  document.addEventListener('keydown', function (e) {
    if (viewer.hidden) return;
    if (e.key === 'Escape') closeCV();
  });

  var copied = document.getElementById('copied');
  document.getElementById('copy').addEventListener('click', function () {
    var mail = document.getElementById('mail');
    var ok = function () {
      copied.textContent = currentLang === 'fr' ? 'Adresse copiée dans le presse-papiers.' : 'Email address copied to clipboard.';
    };
    var fallback = function () {
      var rg = document.createRange();
      rg.selectNodeContents(mail);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(rg);
      copied.textContent = currentLang === 'fr' ? 'Adresse sélectionnée (Ctrl+C).' : 'Email selected (Ctrl+C).';
    };
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(mail.textContent.trim()).then(ok, fallback);
      } else {
        fallback();
      }
    } catch (e) {
      fallback();
    }
  });

  /* ==========================================================================
     6. CONSTELLATION INTERACTIVE DE FOND STYLE AZOT + CONFETTIS DIPLÔMES
     ========================================================================== */
  var canvas = document.getElementById('azot-constellation');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var particles = [];
  var mouse = { x: -9999, y: -9999 };

  function initConstellation() {
    if (!canvas || !ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var count = Math.min(65, Math.floor((canvas.width * canvas.height) / 22000));
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.3 + Math.random() * 1.2
      });
    }
  }

  window.addEventListener('pointermove', function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('resize', initConstellation);
  initConstellation();

  /* Confettis 2D légers au clic sur les diplômes */
  var confCanvas = document.getElementById('confetti-canvas');
  var confCtx = confCanvas ? confCanvas.getContext('2d') : null;
  var confettiList = [];

  function resizeConfetti() {
    if (!confCanvas) return;
    confCanvas.width = window.innerWidth;
    confCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfetti);
  resizeConfetti();

  document.querySelectorAll('[data-confetti]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (reduce || !confCtx) return;
      var colors = ['#10b981', '#38bdf8', '#f59e0b', '#fafafa'];
      for (var i = 0; i < 48; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 2.5 + Math.random() * 5.5;
        confettiList.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          size: 4 + Math.random() * 4,
          color: colors[i % colors.length],
          life: 1
        });
      }
    });
  });

  function renderLoop() {
    requestAnimationFrame(renderLoop);

    /* Constellation */
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var meshRgb = getComputedStyle(root).getPropertyValue('--mesh-rgb').trim() || '255, 255, 255';
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }
        ctx.fillStyle = 'rgba(' + meshRgb + ', 0.45)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = 'rgba(' + meshRgb + ', ' + (0.14 * (1 - dist / 130)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        var md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 160) {
          ctx.strokeStyle = 'rgba(16, 185, 129, ' + (0.35 * (1 - md / 160)) + ')';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    /* Confettis */
    if (confCtx && confCanvas) {
      confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height);
      for (var c = confettiList.length - 1; c >= 0; c--) {
        var cf = confettiList[c];
        cf.x += cf.vx;
        cf.y += cf.vy;
        cf.vy += 0.18;
        cf.life -= 0.018;
        if (cf.life <= 0) {
          confettiList.splice(c, 1);
          continue;
        }
        confCtx.globalAlpha = cf.life;
        confCtx.fillStyle = cf.color;
        confCtx.fillRect(cf.x, cf.y, cf.size, cf.size);
      }
      confCtx.globalAlpha = 1;
    }
  }

  renderLoop();
})();