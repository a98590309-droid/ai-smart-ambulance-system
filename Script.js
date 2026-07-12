// ---------- current year ----------
  document.getElementById('year').textContent = new Date().getFullYear();

  // ---------- mobile menu ----------
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // ---------- scroll reveal ----------
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // ---------- AI triage logic ----------
  const CRITICAL_WORDS = ['chest pain','not breathing','unconscious','unresponsive','heavy bleeding','severe bleeding','stroke','seizure','can\'t breathe','cardiac','heart attack','choking'];
  const MODERATE_WORDS = ['fracture','broken bone','high fever','vomiting','burn','deep cut','allergic reaction','dizzy','dizziness','abdominal pain'];

  function classify(text){
    const t = text.toLowerCase();
    if (CRITICAL_WORDS.some(w => t.includes(w))) return 'crit';
    if (MODERATE_WORDS.some(w => t.includes(w))) return 'mod';
    return 'low';
  }

  const triageForm = document.getElementById('triageForm');
  const searching = document.getElementById('searching');
  const triageResult = document.getElementById('triageResult');
  const triageBadge = document.getElementById('triageBadge');

  const UNITS = ['PA-108','PA-114','PA-121','PA-133','PA-140'];

  triageForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('pName').value.trim() || 'Patient';
    const symptoms = document.getElementById('pSymptoms').value.trim();
    const level = classify(symptoms);

    triageResult.classList.remove('show');
    searching.classList.add('show');

    setTimeout(() => {
      searching.classList.remove('show');

      const cfg = {
        crit: { label: 'CRITICAL · Immediate dispatch', cls: 'crit', eta: () => Math.floor(2 + Math.random()*3) + ' min' },
        mod:  { label: 'MODERATE · Priority queue',     cls: 'mod',  eta: () => Math.floor(6 + Math.random()*6) + ' min' },
        low:  { label: 'STABLE · Standard booking',     cls: 'low',  eta: () => Math.floor(14 + Math.random()*10) + ' min' }
      }[level];

      triageBadge.textContent = cfg.label;
      triageBadge.className = 'triage-badge ' + cfg.cls;
      document.getElementById('rName').textContent = name;
      document.getElementById('rPriority').textContent = cfg.label.split(' · ')[0];
      document.getElementById('rUnit').textContent = UNITS[Math.floor(Math.random()*UNITS.length)];
      document.getElementById('rEta').textContent = cfg.eta();

      triageResult.classList.add('show');
      triageResult.scrollIntoView({ behavior:'smooth', block:'nearest' });
    }, 1100);
  });

  // ---------- live ETA countdown on tracking section ----------
  let etaSeconds = 6*60 + 24;
  const etaClockEl = document.getElementById('etaClock');
  setInterval(() => {
    if (etaSeconds <= 0) { etaSeconds = 6*60 + 24; return; }
    etaSeconds--;
    const m = Math.floor(etaSeconds/60).toString().padStart(2,'0');
    const s = (etaSeconds%60).toString().padStart(2,'0');
    etaClockEl.textContent = m + ':' + s;
  }, 1000);

  document.getElementById('trackBtn').addEventListener('click', function(){
    this.textContent = 'Refreshing…';
    setTimeout(() => { this.textContent = 'Track Ambulance Status'; }, 900);
  });

  // ---------- contact form (front-end only demo) ----------
  document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('contactToast').classList.add('show');
    this.reset();
  });