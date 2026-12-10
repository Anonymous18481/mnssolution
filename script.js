/* MN Smart Security — script.js */

/* ─── GLOBAL MOBILE MENU TOGGLE ─── */
window.toggleMobileMenu = function(e) {
  if (e && e.preventDefault) { e.preventDefault(); e.stopPropagation(); }
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  }
};

document.addEventListener('DOMContentLoaded', () => {

  /* ─── LOADER ─── */
  const hideLoader = () => {
    const l = document.getElementById('loader');
    if (l) l.classList.add('done');
  };
  setTimeout(hideLoader, 300);
  window.addEventListener('load', hideLoader);

  /* ─── NAVBAR SCROLL ─── */
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const backTop = document.getElementById('backTop');
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
    if (backTop) backTop.classList.toggle('visible', window.scrollY > 300);
  });

  /* ─── HERO BACKGROUND CROSSFADE SLIDER ─── */
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    let currentHeroSlide = 0;
    setInterval(() => {
      const prevSlide = heroSlides[currentHeroSlide];
      currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
      const nextSlide = heroSlides[currentHeroSlide];

      // Keep previous slide still while new slide fades in on top
      heroSlides.forEach(s => s.classList.remove('prev'));
      prevSlide.classList.add('prev');
      prevSlide.classList.remove('active');

      nextSlide.classList.add('active');

      // Hide previous slide completely once transition completes
      setTimeout(() => {
        prevSlide.classList.remove('prev');
      }, 1500);
    }, 4500);
  }

  /* ─── HAMBURGER MENU LINKS ─── */
  document.querySelectorAll('.m-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const hamburger = document.getElementById('hamburger');
      const mobileMenu = document.getElementById('mobileMenu');
      if (hamburger) hamburger.classList.remove('open');
      if (mobileMenu) mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ─── COUNTER ANIMATION ─── */
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const tick = () => {
      start = Math.min(start + increment, target);
      el.textContent = Math.floor(start).toLocaleString('en-IN');
      if (start < target) requestAnimationFrame(tick);
    };
    tick();
  }

  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.count));
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

  /* ─── AOS SCROLL REVEAL ─── */
  const aosObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        aosObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-aos]').forEach((el, i) => {
    el.dataset.delay = i % 6 * 80;
    aosObs.observe(el);
  });

  /* ─── REVIEWS SLIDER ─── */
  function initSlider(trackId, dotsId, prevId, nextId) {
    const track = document.getElementById(trackId);
    const dotsWrap = document.getElementById(dotsId);
    if (!track) return;

    const cards = track.querySelectorAll('.review-card, .testi-card');
    let current = 0;
    let perView = window.innerWidth >= 1024 ? 3 : 1;
    const totalSlides = Math.ceil(cards.length / perView);

    dotsWrap.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }

    function updateDots() {
      dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    function goTo(index) {
      current = Math.max(0, Math.min(index, totalSlides - 1));
      const w = cards[0].offsetWidth + 14;
      track.style.transform = `translateX(-${current * perView * w}px)`;
      updateDots();
    }

    document.getElementById(prevId)?.addEventListener('click', () => goTo(current - 1));
    document.getElementById(nextId)?.addEventListener('click', () => goTo(current + 1));

    let auto = setInterval(() => goTo(current === totalSlides - 1 ? 0 : current + 1), 4500);
    track.addEventListener('mouseenter', () => clearInterval(auto));
    track.addEventListener('mouseleave', () => {
      auto = setInterval(() => goTo(current === totalSlides - 1 ? 0 : current + 1), 4500);
    });

    // Touch swipe
    let tx = 0;
    track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = tx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    });

    window.addEventListener('resize', () => {
      perView = window.innerWidth >= 1024 ? 3 : 1;
      goTo(0);
    });
  }

  initSlider('reviewsTrack', 'reviewDots', 'reviewPrev', 'reviewNext');

  /* ─── FAQ ACCORDION ─── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answerId = btn.id + '-ans';
      const answer = document.getElementById(answerId);
      const isOpen = btn.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-question').forEach(b => {
        b.classList.remove('active');
        const aId = b.id + '-ans';
        const a = document.getElementById(aId);
        if (a) a.classList.remove('open');
      });

      // Open clicked (if not already open)
      if (!isOpen && answer) {
        btn.classList.add('active');
        answer.classList.add('open');
      }
    });
  });

  /* ─── PROJECT FILTER ─── */
  document.querySelectorAll('.project-type').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.project-type').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ─── CONTACT FORM ─── */
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Sending...';
      await new Promise(r => setTimeout(r, 1500));
      form.reset();
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Send Enquiry';
      successMsg.style.display = 'block';
      setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
    });
  }

  /* ─── BACK TO TOP ─── */
  document.getElementById('backTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── SMOOTH SCROLL ─── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        const offset = 60; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─── ACTIVE NAV LINK ─── */
  const sections = document.querySelectorAll('section[id]');
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.m-nav-link').forEach(l => {
          l.style.color = l.getAttribute('href') === '#' + entry.target.id ? 'var(--gold)' : '';
        });
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => navObs.observe(s));

});

/* ─── PRODUCT DETAIL MODAL SYSTEM ─── */
const PRODUCT_DATA = {
  'doorbell': {
    title: 'Smart Video Doorbell',
    tag: 'Qubo · Ring · CP Plus',
    img: 'images/doorbell.png',
    slides: ['images/doorbell.png', 'images/doorbell-real1202.jpg', 'images/doorbell-box.jpg', 'images/doorbell-specs1.jpg', 'images/doorbell-specs2.jpg'],
    desc: 'High-definition smart video doorbell with instant mobile alerts, two-way audio, and real-time live monitoring from anywhere.',
    features: [
      '✓ Instant live HD video call on your smartphone',
      '✓ Two-way noise-canceling audio communication',
      '✓ Smart motion detection & intruder alert notifications',
      '✓ Infrared night vision for crystal-clear night clarity',
      '✓ Cloud storage & SD card local backup options',
      '✓ Weather-resistant durable outer casing'
    ]
  },
  'smart-lock': {
    title: 'Smart Door Lock with Mobile App',
    tag: 'Yale · Qubo · Godrej',
    img: 'images/smart-lock.png',
    slides: ['images/smart-lock.png', 'images/smart-lock-real1.jpg', 'images/smart-lock-real2.jpg'],
    desc: 'Keyless premium biometric smart door lock featuring fingerprint scanner, smartphone app remote control, PIN access, and mechanical backup.',
    features: [
      '✓ 360° Biometric fingerprint scanner (0.3s quick unlock)',
      '✓ Mobile app remote unlock & real-time entry logs',
      '✓ Anti-peep touch keypad for PIN codes & RFID card support',
      '✓ Emergency USB power supply & mechanical key backup',
      '✓ Auto-locking security mechanism with break-in alarm'
    ]
  },
  'qubo-camera': {
    title: 'Qubo 360° Wi-Fi Smart Camera (HCP01)',
    tag: 'Qubo HCP01 · 1080p Full HD',
    img: 'images/qubo-camera.png',
    slides: ['images/qubo-camera.png', 'images/qubo-cam-flyer1.jpg', 'images/qubo-cam-flyer2.jpg', 'images/qubo-cam-ceiling.jpg', 'images/qubo-cam-table.jpg'],
    desc: '1080p Full HD indoor smart camera with 360° pan & tilt motor, AI intruder detection, and two-way talk.',
    features: [
      '✓ 360° Pan & Tilt motorized view (Zero blind spots)',
      '✓ 1080p Full HD video recording & live streaming',
      '✓ AI Person detection & intruder alarm siren',
      '✓ Full-color low-light vision & IR night vision',
      '✓ Two-way audio talk back to communicate with family'
    ]
  },
  'deco-mesh': {
    title: 'TP-Link Deco X50-PoE Mesh Wi-Fi 6 System',
    tag: 'TP-Link Deco X50-PoE · AX3000',
    img: 'images/deco-mesh.png',
    slides: ['images/deco-mesh.png', 'images/deco-mesh-box1.jpg', 'images/deco-mesh-box2.jpg'],
    desc: 'AX3000 Whole Home Mesh Wi-Fi 6 System with Power over Ethernet (PoE) support for high-speed multi-gigabit coverage.',
    features: [
      '✓ AX3000 Dual-Band Wi-Fi 6 speed (up to 3.0 Gbps)',
      '✓ Covers up to 6,500 sq. ft. (eliminates Wi-Fi dead zones)',
      '✓ Connect over 150+ devices seamlessly without lag',
      '✓ Power over Ethernet (PoE) / DC power supply flexibility',
      '✓ Ceiling mount, wall mount, or tabletop placement'
    ]
  },
  'poe-switch': {
    title: 'TP-Link LiteWave LS109P 9-Port Desktop PoE+ Switch',
    tag: 'TP-Link LS109P · 8 PoE+ Ports',
    img: 'images/poe-switch.png',
    slides: ['images/poe-switch.png', 'images/poe-switch-box1.jpg', 'images/poe-switch-box2.jpg'],
    desc: '9-Port 10/100Mbps Desktop Switch with 8-Port PoE+ supplying power & data for IP CCTV cameras & wireless access points.',
    features: [
      '✓ 8 PoE+ Ports supplying up to 30W per port (63W total budget)',
      '✓ Extended PoE Transmission up to 250m distance mode',
      '✓ Traffic Isolation & PoE Auto Recovery for CCTV uptime',
      '✓ Sturdy metal casing with silent fanless design',
      '✓ Plug and Play setup — no configuration needed'
    ]
  },
  'deco-x20': {
    title: 'TP-Link Deco X20 Mesh Wi-Fi 6 System',
    tag: 'TP-Link Deco X20 · AX1800',
    img: 'images/deco-x20.png',
    slides: ['images/deco-x20.png', 'images/deco-x20-box.jpg'],
    desc: 'AX1800 Whole Home Mesh Wi-Fi 6 System delivering seamless roaming and ultra-fast wireless speeds.',
    features: [
      '✓ AX1800 Wi-Fi 6 speed up to 1.8 Gbps',
      '✓ Up to 5,800 sq.ft coverage (4-6 bedroom homes)',
      '✓ Connect 150+ smart devices with ultra-low latency',
      '✓ AI-Driven Mesh automatically learns your network environment'
    ]
  },
  'trueview-camera': {
    title: 'Trueview 3MP Wi-Fi ATC Robot Security Camera',
    tag: 'Trueview T18296S · 3MP Full HD',
    img: 'images/trueview-camera.png',
    slides: ['images/trueview-camera.png', 'images/trueview-boxes.jpg', 'images/cctv-monitoring-wall.jpg'],
    desc: 'Trueview T18296S 3MP STQC Certified Wi-Fi CCTV Camera with 360° Pan-Tilt, All-Time Color Night Vision & AI Tracking.',
    features: [
      '✓ 3MP (2K Resolution) crystal-clear video sensor',
      '✓ 360° Pan & Tilt with AI Motion Tracking',
      '✓ All-Time Color Night Vision (built-in warm spotlights)',
      '✓ Two-way voice intercom audio talk & listen',
      '✓ BIS-ER Certified with Cloud Storage & Alexa Support'
    ]
  },
  'tapo-c410': {
    title: 'TP-Link Tapo C410 Wire-Free Security Camera',
    tag: 'TP-Link Tapo C410 · 2K 3MP Wire-Free',
    img: 'images/tapo-c410.png',
    slides: ['images/tapo-c410.png', 'images/tapo-c410-box.jpg'],
    desc: '100% Wire-Free Smart Indoor/Outdoor Security Camera with 180-day rechargeable battery life and 2K resolution.',
    features: [
      '✓ 100% Wire-Free installation (No electrical outlets needed)',
      '✓ Up to 180 Days of battery life on a single charge',
      '✓ 2K 3MP visuals & vivid Color Night Vision up to 30ft',
      '✓ AI Smart Person Detection & custom activity zones',
      '✓ IP65 Weatherproof rating for outdoor durability'
    ]
  },
  'nexivue-dome': {
    title: 'NEXIVUE 4MP Quad HD IP Dome Camera',
    tag: 'NEXIVUE 5A4EU-4 · 4MP Quad HD',
    img: 'images/nexivue-dome.png',
    slides: ['images/nexivue-dome.png', 'images/nexivue-real.jpg'],
    desc: 'Professional 4MP Quad HD IP Surveillance Dome Camera with DuoVision Dual Light (IR + Warm Light) and AI Detection.',
    features: [
      '✓ 4MP Quad HD resolution video output',
      '✓ 40M IR & Warm Light DuoVision for full color night vision',
      '✓ AI Human & Vehicle Detection (eliminates false alarms)',
      '✓ Built-in microphone for high-clarity audio recording',
      '✓ H.265 video compression & IP67 weatherproof metal dome'
    ]
  },
  'securemax-solar': {
    title: 'SecureMax 4G Solar Linkage Pan-Tilt Camera',
    tag: 'SecureMax SM-4G-1009-A · 4G Solar',
    img: 'images/securemax-solar-final.png',
    slides: ['images/securemax-solar-final.png', 'images/securemax-solar-box.jpg'],
    desc: 'Wireless 4G Solar-Powered Outdoor Pan-Tilt Camera — No Wires, No Electricity, No Wi-Fi Needed. Ideal for homes, farms & remote sites.',
    features: [
      '✓ Solar Panel Powered & 4G SIM Card Connectivity',
      '✓ HD Pixels with Pan-Tilt wide angle rotation',
      '✓ Two-Way Audio talk & listen in real-time',
      '✓ Human motion detection & instant phone alarm push',
      '✓ Cloud & MicroSD local storage support',
      '✓ Heavy-duty weatherproof housing for outdoor conditions'
    ]
  },
  'cpplus-router': {
    title: 'CP Plus CP-GR-DE412 4G Dual SIM Router',
    tag: 'CP Plus CP-GR-DE412 · 4G Dual SIM',
    img: 'images/cpplus-router.png',
    slides: ['images/cpplus-router.png', 'images/cpplus-router-real.jpg'],
    desc: 'High-Performance 4G Cellular Wi-Fi Router with Dual SIM failover support, 300Mbps Wi-Fi speed & Ethernet ports.',
    features: [
      '✓ High-speed 4G LTE connectivity for homes & small offices',
      '✓ Dual SIM card slots for redundant backup connections',
      '✓ Wireless 802.11b/g/n up to 300Mbps speed',
      '✓ 1x WAN Port + 2x LAN Ports (10/100Mbps)',
      '✓ LTE-FDD, LTE-TDD & WCDMA multi-band support',
      '✓ 6 Clear LED Power indicator lights'
    ]
  },
  'wifi-gateway': {
    title: 'Smart Wi-Fi Gateway & Hub',
    tag: 'Qubo · Tuya · Zigbee',
    img: 'images/qubo-camera.png',
    desc: 'Centralized smart home hub connecting smart door locks, video doorbells, sensors, and smart automation switches seamlessly.',
    features: [
      '✓ Centralized wireless connectivity hub for all smart home devices',
      '✓ Real-time status sync with smartphone mobile application',
      '✓ Low-latency instant push notifications for alert triggers',
      '✓ Voice assistant integration (Amazon Alexa & Google Assistant)',
      '✓ Stable multi-device Mesh & Zigbee networking protocol'
    ]
  },
  'dashcam': {
    title: 'Smart Car Dash Camera',
    tag: 'Qubo · 70mai · CP Plus',
    img: 'images/dashcam-qubo1.png',
    slides: ['images/dashcam-qubo1.png', 'images/dashcam-qubo2.png', 'images/dashcam-qubo3.png'],
    desc: 'High-definition car dash camera featuring emergency G-sensor impact recording, night vision clarity, parking monitoring & Wi-Fi video download.',
    features: [
      '✓ Full HD / 2K crystal-clear road recording',
      '✓ Emergency G-Sensor impact detection & lock',
      '✓ 24/7 Parking monitoring mode & motion alerts',
      '✓ Built-in Wi-Fi for fast smartphone app footage download',
      '✓ Wide-angle lens covering multiple road lanes'
    ]
  },
  'gps-tracker': {
    title: 'Smart GPS Vehicle Tracker',
    tag: 'Qubo · Real-Time Tracking',
    img: 'images/gps-qubo-box.png',
    slides: ['images/gps-qubo-box.png', 'images/gps-qubo-app.png'],
    desc: 'Advanced real-time GPS vehicle tracking system with live location monitoring, geo-fencing alerts, remote engine lock & anti-theft alarms.',
    features: [
      '✓ Real-time 24/7 live GPS location tracking on smartphone app',
      '✓ Geo-fencing entry & exit alert notifications',
      '✓ Remote engine immobilizer & anti-theft protection',
      '✓ Route history playback & speed alert reporting',
      '✓ Compact waterproof design with hidden installation'
    ]
  },
  'air-purifier': {
    title: 'Smart Air Purifier',
    tag: 'Qubo · True HEPA H13',
    img: 'images/air-purifier-studio.png',
    slides: ['images/air-purifier-studio.png', 'images/air-purifier-real1.png', 'images/air-purifier-real2.png'],
    desc: 'High-efficiency smart air purifier equipped with HEPA H13 filter, real-time AQI indicator, whisper-quiet operation & smartphone control.',
    features: [
      '✓ True HEPA H13 filter eliminating 99.97% airborne pollutants & dust',
      '✓ Real-time digital Air Quality Index (AQI) color indicator',
      '✓ Ultra-quiet sleep mode & energy-efficient motor',
      '✓ Smartphone mobile app remote schedule & mode control',
      '✓ Ideal for bedrooms, living rooms & office spaces'
    ]
  },
  'tyre-inflator': {
    title: 'Portable Smart Tyre Inflator',
    tag: 'Qubo · Digital Cordless · Auto Shut-Off',
    img: 'images/tyre-inflator-device.png',
    slides: ['images/tyre-inflator-device.png', 'images/tyre-inflator-cutoff.png', 'images/tyre-inflator-fast.png'],
    desc: 'Heavy-duty portable cordless digital tyre inflator for cars, bikes & sports balls with auto pressure shut-off & bright LED torch.',
    features: [
      '✓ Fast high-pressure inflation with digital pressure gauge',
      '✓ Auto-stop function when targeted PSI/Bar pressure is reached',
      '✓ Rechargeable long-life lithium battery & Type-C charging',
      '✓ Built-in emergency LED flashlight & SOS light mode',
      '✓ Multi-nozzle attachments for cars, motorbikes & sports equipment'
    ]
  },
  'ip-hd-camera': {
    title: 'IP & HD Security Cameras',
    tag: 'Qubo · Hikvision · CP Plus · Dahua',
    img: 'images/nexivue-dome.png',
    slides: ['images/nexivue-dome.png', 'images/ip-qubo-bullet.jpg', 'images/ip-qubo-cam360.jpg', 'images/ip-qubo-outdoor360.jpg', 'images/cctv-monitoring-wall.jpg'],
    desc: 'Professional grade IP cameras, HD analog cameras, wireless Wi-Fi cameras & outdoor 4G solar surveillance cameras for residential & commercial security.',
    features: [
      '✓ 2MP to 4K Ultra HD video resolution options',
      '✓ Night vision infrared & full-color warm light spotlights',
      '✓ Smart AI motion detection & perimeter defense',
      '✓ Remote live streaming on smartphones & laptops',
      '✓ Heavy-duty IP67 vandal-proof & weatherproof casings'
    ]
  },
  'home-automation': {
    title: 'Home Automation & Smart Switches',
    tag: 'MN Solutions Smart Living',
    img: 'images/automation-app-living.jpg',
    slides: ['images/automation-app-living.jpg', 'images/automation-touch-board.jpg', 'images/automation-touch-wall.jpg'],
    desc: 'Transform your home with smart touch switches, rotary dimmers, and automated curtain controls for smart luxury living.',
    features: [
      '✓ Smart Switches with Smartphone App & Remote Control',
      '✓ Touch Screen Glass Switches with Soft LED Backlight',
      '✓ Rotary Dimmer Switches for Smooth Lighting Control',
      '✓ Automatic Motorized Window Curtain Control',
      '✓ Automatic Motorized Door Curtain Control',
      '✓ Voice Command Support (Amazon Alexa & Google Home)'
    ]
  },
  'biometric-attendance': {
    title: 'Biometric Time Attendance & Access Control Machine',
    tag: 'Secureye · eSSL · ZKTECO',
    img: 'images/biometric-secureye.png',
    slides: ['images/biometric-secureye.png', 'images/biometric-essl.png', 'images/biometric-zkteco.png'],
    desc: 'Advanced biometric attendance system featuring fingerprint scanner, AI face recognition, RFID card reader, and automated payroll software integration.',
    features: [
      '✓ AI Face Recognition & High-Precision Fingerprint Scanner',
      '✓ RFID Smart Card & Anti-Peep PIN Access Control',
      '✓ Real-time attendance logs & USB / Wi-Fi / LAN data transfer',
      '✓ Desktop & Mobile app payroll software integration',
      '✓ Electromagnetic door lock integration for access control'
    ]
  },
  'water-level-controller': {
    title: 'Automatic Water Level Controller & Motor Starter (DLX-02)',
    tag: 'Imagine Technologies · Smart Wi-Fi · DLX-02 · T-20',
    img: 'images/water-level-controller.jpg',
    slides: ['images/water-level-controller.jpg', 'images/water-controller-wifi.png', 'images/water-controller-auto.png', 'images/water-controller-diagram2.png'],
    desc: 'Automatic & Smart Wi-Fi Water Level Controller (Model DLX-02 / IT53WLCW / IT82WLCF) with AC sensing technology for overhead tanks & sumps. Automatically turns motor ON when water level is low and OFF when full with smartphone Wi-Fi app monitoring.',
    features: [
      '✓ Automatic Motor Start (Low Water Level) & Auto Stop (Tank Full)',
      '✓ Smart Wi-Fi Model (IT53WLCW) with Smartphone App Monitoring',
      '✓ AC Sensing Technology for Long Probe Life & Zero Corrosion',
      '✓ High, Normal & Low Voltage Indicator & Overflow Alert Alarm',
      '✓ Prevents Water Overflow & Dry Running Motor Damage',
      '✓ Compatible with Single Phase & 3-Phase Motor Starters (T-20)'
    ]
  },

  /* ─── NEW PRODUCTS: CCTV SURVEILLANCE BRANDS ─── */
  'all-brand-cctv': {
    title: 'All Brand CCTV Cameras — Sales, Installation, Services & AMC',
    tag: 'All Brands · Sales · Fitting · AMC',
    img: 'images/all-cctv-wall1.jpg',
    slides: ['images/all-cctv-wall1.jpg', 'images/all-cctv-wall2.jpg'],
    desc: 'Complete CCTV surveillance solution for residential, commercial & industrial properties. All major camera brands supplied, installed, repaired & maintained under AMC.',
    features: [
      '✓ Sales of All Major CCTV Camera Brands',
      '✓ Professional Cable Concealing & Camera Installation',
      '✓ DVR / NVR Setup, Hard Disk & Mobile App Live Streaming',
      '✓ CCTV Repair, Troubleshooting & Annual Maintenance (AMC)'
    ]
  },
  'hikvision-cctv': {
    title: 'Hikvision Security Cameras & Systems',
    tag: 'Hikvision · Turbo HD · IP Cameras',
    img: 'images/hikvision-dome.png',
    slides: ['images/hikvision-dome.png', 'images/hikvision-bullet.png'],
    desc: 'Authorized sales, installation and AMC service for Hikvision Turbo HD, IP Cameras, ColorVu night vision & AcuSense AI surveillance systems.',
    features: [
      '✓ Hikvision AcuSense AI & ColorVu 24/7 Night Vision',
      '✓ 2MP, 4MP & 8MP 4K IP & Analog Dome/Bullet Cameras',
      '✓ Hikvision NVR, DVR & HiLook Series Configuration',
      '✓ Expert Wall Fitting, Cabling, Mobile Live View & AMC'
    ]
  },
  'cpplus-cctv': {
    title: 'CP Plus Security Cameras & DVRs',
    tag: 'CP Plus EzyKam+ · 2MP Full HD · E25Q',
    img: 'images/cpplus-ezykam-unit.png',
    slides: ['images/cpplus-ezykam-unit.png', 'images/cpplus-ezykam-box.png'],
    desc: 'CP Plus EzyKam+ Wi-Fi 360° Cameras (E25Q 2MP Full HD), Indigo & Guard+ HD/IP Cameras, 4 to 32 Channel DVRs, NVRs, and Wi-Fi/4G outdoor cameras. Complete sales, installation, repair service and AMC.',
    features: [
      '✓ CP Plus Indigo & Guard+ Full HD Cameras',
      '✓ 4 Channel to 32 Channel DVR & NVR Setup',
      '✓ Wi-Fi & 4G Outdoor Bullet/Dome Cameras',
      '✓ Sales, On-Site Installation, Repair & AMC'
    ]
  },
  'dahua-cctv': {
    title: 'Dahua Technology IP & HD Cameras',
    tag: 'Dahua · WizSense · Full-Color',
    img: 'images/dahua-bullet.png',
    slides: ['images/dahua-bullet.png', 'images/dahua-box.png'],
    desc: 'Dahua Technology Full-Color HDCVI Bullet Cameras, WizSense AI surveillance, 24/7 Color Night Vision, and XVR/NVR recording systems with full installation & AMC.',
    features: [
      '✓ Dahua WizSense AI & Full-Color Night Vision',
      '✓ High Definition IP Bullet & Dome Cameras',
      '✓ Dahua NVR, XVR & Thermal Surveillance',
      '✓ Complete Sales, Installation & AMC Support'
    ]
  },
  'nexivue-cctv': {
    title: 'NEXIVUE 4MP Quad HD Security Cameras',
    tag: 'NEXIVUE · 4MP Quad HD · DuoVision',
    img: 'images/nexivue-dome.png',
    slides: ['images/nexivue-dome.png', 'images/nexivue-real.jpg'],
    desc: 'NEXIVUE 4MP Quad HD IP Dome & Bullet Cameras with DuoVision Dual Light (IR + Warm Light) and AI Human & Vehicle Motion Detection.',
    features: [
      '✓ NEXIVUE 4MP Quad HD Crisp Resolution',
      '✓ DuoVision Dual Light (IR + Warm Light)',
      '✓ AI Human & Vehicle Motion Detection',
      '✓ Sales, Wall Mounting & Configuration'
    ]
  },
  'matrix-cctv': {
    title: 'Matrix Security Cameras',
    tag: 'Matrix · IP & Dome Cameras',
    img: 'images/matrix-dome1.png',
    slides: ['images/matrix-dome1.png', 'images/matrix-dome2.png'],
    desc: 'Matrix IP & Dome Security Cameras with high-definition video recording, night vision clarity, and remote smartphone / PC live monitoring.',
    features: [
      '✓ Matrix High-Definition IP Dome & Bullet Cameras',
      '✓ Night Vision Infrared & Smart Motion Detection',
      '✓ Remote Smartphone & PC Live Streaming Support',
      '✓ Sales, Wall/Ceiling Installation & AMC Service'
    ]
  },

  /* ─── NEW PRODUCTS: SMART DOOR LOCK BRANDS ─── */
  'qubo-smart-lock': {
    title: 'Qubo Smart Door Locks',
    tag: 'Qubo · Biometric · Mobile App',
    img: 'images/qubo-lock-real1.png',
    slides: ['images/qubo-lock-real1.png', 'images/qubo-lock-real2.png'],
    desc: 'Qubo Smart Door Lock Select, Essential & Pro series with 5-in-1 unlock modes, smartphone app live notifications, and OTP guest access.',
    features: [
      '✓ Qubo Smart Door Lock Select / Essential / Pro',
      '✓ 5-in-1 Unlock: Fingerprint, App, PIN, Card, Key',
      '✓ Qubo Smart App Live Notifications & Guest Access',
      '✓ Authorized Sales, Fitting & Service'
    ]
  },
  'yale-smart-lock': {
    title: 'Yale Smart Door Locks',
    tag: 'Yale · Premium Digital Lock',
    img: 'images/yale-lock-real1.png',
    slides: ['images/yale-lock-real1.png', 'images/yale-lock-real2.png'],
    desc: 'Yale YDM & YDR Series premium digital smart door locks with fingerprint scanner, PIN touch pad, Bluetooth mobile app, and heavy-duty mortise.',
    features: [
      '✓ Yale YDM / YDR Series Digital Door Locks',
      '✓ Fingerprint, Pin Code & Bluetooth Connectivity',
      '✓ Heavy-Duty Mortise Lock & Break-In Alarm',
      '✓ Professional Door Installation & AMC'
    ]
  },
  'ezviz-smart-lock': {
    title: 'Ezviz Smart Fingerprint Locks',
    tag: 'Ezviz · Smart Lock · Wi-Fi',
    img: 'images/ezviz-lock-real1.png',
    slides: ['images/ezviz-lock-real1.png', 'images/ezviz-lock-real2.png'],
    desc: 'Ezviz DL Series Smart Lock with biometric fingerprint sensor, anti-peep PIN keypad, Wi-Fi connectivity and Ezviz Mobile App integration.',
    features: [
      '✓ Ezviz DL Series Smart Lock with Keypad',
      '✓ Built-in Wi-Fi & Ezviz Mobile App Integration',
      '✓ Anti-Peep PIN & Temporary Passcode Generation',
      '✓ Sales, Installation & Repairs'
    ]
  },
  'tapo-smart-lock': {
    title: 'TP-Link Tapo Smart Door Locks',
    tag: 'Tapo · TP-Link Smart Living',
    img: 'images/tapo-lock-real1.png',
    slides: ['images/tapo-lock-real1.png', 'images/tapo-lock-real2.png'],
    desc: 'TP-Link Tapo Smart Door Locks featuring instant fingerprint recognition, Tapo App remote monitoring, auto-locking & tamper alert alarm.',
    features: [
      '✓ Tapo Smart Fingerprint & Keypad Door Locks',
      '✓ Seamless Tapo Ecosystem & Smart Home Sync',
      '✓ Real-Time Entry Logs & Auto-Locking Mechanism',
      '✓ Complete Sales, Fitting & Support'
    ]
  },
  'aido-smart-lock': {
    title: 'Aido Smart Digital Locks',
    tag: 'Aido · Digital Security Locks',
    img: 'images/aido-lock-real1.png',
    slides: ['images/aido-lock-real1.png', 'images/aido-lock-real2.png'],
    desc: 'Aido Biometric & RFID Smart Digital Locks with sleek glass touch panel, zinc alloy body, and emergency power backup port.',
    features: [
      '✓ Aido Biometric & RFID Card Smart Locks',
      '✓ Sleek Glass Touch Panel & Emergency Battery Port',
      '✓ Heavy-Duty Zinc Alloy Lock Body',
      '✓ Sales, Custom Door Fitting & AMC'
    ]
  },
  'godrej-smart-lock': {
    title: 'Godrej Smart & Digital Door Locks',
    tag: 'Godrej · Advantage Security',
    img: 'images/godrej-lock-real1.png',
    slides: ['images/godrej-lock-real1.png', 'images/godrej-lock-real2.png'],
    desc: 'Godrej Advantis & Croma digital smart locks with multi-bolt mechanical mortise lock, encrypted PIN pad, biometric scanner and key backup.',
    features: [
      '✓ Godrej Advantis & Croma Digital Door Locks',
      '✓ Biometric Fingerprint & Encrypted Keypad',
      '✓ Multi-Bolt High Security Mechanical Mortise',
      '✓ Expert Installation, Service & Repair'
    ]
  }
};

window.openProductModal = function(productId) {
  const data = PRODUCT_DATA[productId];
  if (!data) return;
  const modal = document.getElementById('productModal');
  const body = document.getElementById('modalBody');
  if (!modal || !body) return;

  const waMsg = encodeURIComponent(`Hi, I want a price quotation for ${data.title} (${data.tag})`);
  const waUrl = `https://wa.me/919963752412?text=${waMsg}`;

  const allSlides = data.slides || [data.img];
  let slideIdx = 0;

  function buildSliderHtml() {
    if (allSlides.length === 1) {
      return `<div class="modal-img-wrap"><img src="${allSlides[0]}" alt="${data.title}" /></div>`;
    }
    return `
      <div class="ms-wrap" id="msWrap">
        <div class="ms-track" id="msTrack">
          ${allSlides.map((src, i) => `<div class="ms-slide${i===0?' ms-active':''}"><img src="${src}" alt="${data.title}" /></div>`).join('')}
        </div>
        <button class="ms-btn ms-prev" id="msPrev" onclick="window.msMove(-1)">&#8249;</button>
        <button class="ms-btn ms-next" id="msNext" onclick="window.msMove(1)">&#8250;</button>
        <div class="ms-dots" id="msDots">
          ${allSlides.map((_,i) => `<span class="ms-dot${i===0?' ms-dot-active':''}" onclick="window.msGo(${i})"></span>`).join('')}
        </div>
      </div>`;
  }

  body.innerHTML = `
    ${buildSliderHtml()}
    <span class="modal-tag">${data.tag}</span>
    <h2 class="modal-title">${data.title}</h2>
    <p class="modal-desc">${data.desc}</p>
    <ul class="modal-features-list">
      ${data.features.map(f => `<li>${f}</li>`).join('')}
    </ul>
    <div class="modal-actions">
      <a href="${waUrl}" class="btn-wa" target="_blank">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0012.04 2z"/></svg>
        Get WhatsApp Quotation →
      </a>
      <a href="tel:9963752412" class="btn-call">📞 Call 9963752412</a>
    </div>
  `;

  if (allSlides.length > 1) {
    window.msMove = function(dir) {
      slideIdx = (slideIdx + dir + allSlides.length) % allSlides.length;
      window.msGo(slideIdx);
    };
    window.msGo = function(idx) {
      slideIdx = idx;
      document.querySelectorAll('.ms-slide').forEach((s,i) => s.classList.toggle('ms-active', i===idx));
      document.querySelectorAll('.ms-dot').forEach((d,i) => d.classList.toggle('ms-dot-active', i===idx));
    };
    // Touch swipe
    const track = document.getElementById('msTrack');
    if (track) {
      let tx = 0;
      track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, {passive:true});
      track.addEventListener('touchend', e => {
        const diff = tx - e.changedTouches[0].clientX;
        if (diff > 40) window.msMove(1);
        else if (diff < -40) window.msMove(-1);
      }, {passive:true});
    }
    // Click any slide image → open lightbox at that index
    setTimeout(() => {
      document.querySelectorAll('.ms-slide img').forEach((img, idx) => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', e => {
          e.stopPropagation();
          openLightbox(allSlides, idx);
        });
      });
    }, 50);
  } else {
    // Single image – also make clickable
    setTimeout(() => {
      const singleImg = body.querySelector('.modal-img-wrap img');
      if (singleImg) {
        singleImg.style.cursor = 'zoom-in';
        singleImg.addEventListener('click', e => {
          e.stopPropagation();
          openLightbox([singleImg.src], 0);
        });
      }
    }, 50);
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  pushModalHistoryState();
};

/* ───────────────────────────────────────────
   LIGHTBOX  –  full-screen image viewer
   openLightbox(slidesArray, startIndex)
─────────────────────────────────────────── */
window.openLightbox = function(slides, startIdx) {
  const lb   = document.getElementById('imgLightbox');
  if (!lb) return;

  document.body.appendChild(lb); // Always on top
  lb.style.display = 'flex';

  let lbSlides = Array.isArray(slides) ? slides : [slides];
  let lbIdx    = startIdx || 0;

  // Show / hide arrows
  const prevBtn = document.getElementById('lbPrev');
  const nextBtn = document.getElementById('lbNext');
  if (prevBtn && nextBtn) {
    const show = lbSlides.length > 1 ? 'flex' : 'none';
    prevBtn.style.display = show;
    nextBtn.style.display = show;
  }

  function showSlide(idx) {
    lbIdx = (idx + lbSlides.length) % lbSlides.length;
    // Replace img node to reset zoom & listeners cleanly
    const wrap = document.getElementById('lbImgWrap');
    if (!wrap) return;
    const oldImg = wrap.querySelector('img');
    const newImg = document.createElement('img');
    newImg.id    = 'imgLightboxImg';
    newImg.src   = lbSlides[lbIdx];
    newImg.style.cssText = 'max-width:95vw; max-height:92vh; object-fit:contain; border-radius:6px; touch-action:pinch-zoom; user-select:none; transition:opacity 0.2s;';
    if (oldImg) wrap.replaceChild(newImg, oldImg);
    else wrap.appendChild(newImg);
    attachZoom(newImg);
  }

  function attachZoom(img) {
    let scale = 1, lastScale = 1, startDist = 0, lastTap = 0;
    let swipeStartX = 0;

    function dist(t) {
      const dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY;
      return Math.sqrt(dx*dx + dy*dy);
    }
    function setScale(s) {
      scale = Math.min(Math.max(s, 1), 4);
      img.style.transform = `scale(${scale})`;
    }

    img.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        startDist = dist(e.touches);
        lastScale = scale;
      } else if (e.touches.length === 1) {
        swipeStartX = e.touches[0].clientX;
        const now = Date.now();
        if (now - lastTap < 300) setScale(scale > 1 ? 1 : 2.5); // double-tap
        lastTap = now;
      }
    }, {passive:true});

    img.addEventListener('touchmove', e => {
      if (e.touches.length === 2) setScale(lastScale * (dist(e.touches) / startDist));
    }, {passive:true});

    img.addEventListener('touchend', e => {
      lastScale = scale;
      if (scale < 1.05) {
        setScale(1);
        // swipe left/right to next/prev only when not zoomed
        if (lbSlides.length > 1) {
          const diff = swipeStartX - e.changedTouches[0].clientX;
          if (diff > 50)       showSlide(lbIdx + 1);
          else if (diff < -50) showSlide(lbIdx - 1);
        }
      }
    }, {passive:true});
  }

  // Wire arrow buttons
  window.lbNav = function(dir) { showSlide(lbIdx + dir); };

  showSlide(lbIdx);
};

window.closeLightbox = function() {
  const lb = document.getElementById('imgLightbox');
  if (!lb) return;
  lb.style.display = 'none';
  const img = lb.querySelector('img');
  if (img) img.style.transform = 'scale(1)';
};

window.closeProductModal = function() {
  const modal = document.getElementById('productModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
  clearModalHistoryState();
};

// Close modal when clicking background
document.addEventListener('click', (e) => {
  const modal = document.getElementById('productModal');
  if (modal && e.target === modal) {
    closeProductModal();
  }
});

/* ─── TOGGLE EXTRA PRODUCTS ─── */
window.toggleExtraProducts = function() {
  const container = document.getElementById('extraProductsGrid');
  const btnText = document.getElementById('btnText');
  if (container && btnText) {
    container.classList.toggle('expanded');
    const isExp = container.classList.contains('expanded');
    btnText.textContent = isExp ? 'Show Less Products ↑' : 'View All Products →';
  }
};

/* ─── MODAL HISTORY BACK BUTTON HANDLING ─── */
let isModalPushedState = false;

function pushModalHistoryState() {
  if (!isModalPushedState) {
    history.pushState({ isModalOpen: true }, '');
    isModalPushedState = true;
  }
}

function clearModalHistoryState() {
  if (isModalPushedState) {
    isModalPushedState = false;
    if (history.state && history.state.isModalOpen) {
      history.back();
    }
  }
}

// Handle hardware/browser Back Button on Mobile
window.addEventListener('popstate', function(e) {
  const productModal = document.getElementById('productModal');
  const consultationModal = document.getElementById('consultationModal');
  let modalWasClosed = false;

  if (productModal && productModal.classList.contains('open')) {
    productModal.classList.remove('open');
    modalWasClosed = true;
  }
  if (consultationModal && consultationModal.classList.contains('open')) {
    consultationModal.classList.remove('open');
    modalWasClosed = true;
  }

  if (modalWasClosed) {
    document.body.style.overflow = '';
    isModalPushedState = false;
  }
});

/* ─── CONSULTATION MODAL ─── */
window.openConsultationModal = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  const modal = document.getElementById('consultationModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    pushModalHistoryState();
  }
};

window.closeConsultationModal = function() {
  const modal = document.getElementById('consultationModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
  clearModalHistoryState();
};

// Close consultation modal when clicking backdrop
document.addEventListener('click', (e) => {
  const modal = document.getElementById('consultationModal');
  if (modal && e.target === modal) {
    closeConsultationModal();
  }
});

/* ─── SERVICE DATA & MODAL SYSTEM ─── */
const SERVICE_DATA = {
  'sales': {
    title: 'CCTV Camera Sales',
    tag: 'Hikvision · CP Plus · Dahua · Qubo · Trueview',
    img: 'images/hero-1.png',
    desc: 'Wide range of genuine IP, HD Analog, Wi-Fi, 4G Solar, PTZ, and Bullet CCTV cameras supplied with official manufacturer warranty.',
    features: [
      '✓ Genuine branded cameras from Hikvision, CP Plus, Dahua, Qubo & Trueview',
      '✓ High Resolution Options: 2MP (1080p), 3MP, 4MP, 5MP & 4K Ultra HD',
      '✓ Full Color Night Vision & IR Night Vision Models',
      '✓ Weatherproof IP66 / IP67 outdoor dome and bullet cameras',
      '✓ Certified brand warranty & doorstep delivery in Hyderabad'
    ]
  },
  'installation': {
    title: 'CCTV Installation Services',
    tag: 'Home · Office · Shop · Commercial',
    img: 'images/hero-2.png',
    desc: 'Complete end-to-end professional CCTV installation including camera positioning, structured cabling, DVR/NVR setup, and mobile viewing.',
    features: [
      '✓ High-angle optimal camera positioning for 100% blind-spot elimination',
      '✓ Clean, concealed conduit cabling & cable management',
      '✓ Multi-channel DVR/NVR installation with HDD recording setup',
      '✓ Smartphone mobile app remote live view & playback setup',
      '✓ On-site hands-on training for family & office staff'
    ]
  },
  'dvr-nvr': {
    title: 'DVR / NVR Installation & Setup',
    tag: '4, 8, 16, 32 Channel Systems',
    img: 'images/poe-switch.png',
    desc: 'Installation and configuration of Digital Video Recorders (DVR) and Network Video Recorders (NVR) with surveillance hard drives.',
    features: [
      '✓ 4, 8, 16 & 32 Channel DVR / NVR installation',
      '✓ High-capacity surveillance HDD configuration for continuous recording',
      '✓ H.265+ Video compression setup to maximize storage days',
      '✓ Router port forwarding & cloud P2P mobile access',
      '✓ Motion detection recording & email/push notification alerts'
    ]
  },
  'ip-camera': {
    title: 'IP Camera & Fiber Optic Solutions',
    tag: 'Enterprise & Large Properties',
    img: 'images/nexivue-dome.png',
    desc: 'High-definition IP surveillance networks with Gigabit PoE switches, fiber optic cabling, network racks, and multi-location monitoring.',
    features: [
      '✓ High-resolution IP cameras with Power over Ethernet (PoE)',
      '✓ Gigabit PoE switches & fiber optic long-distance backbone',
      '✓ Network rack dressing & patch panel termination',
      '✓ Centralized monitoring software & video wall setup',
      '✓ Scalable architecture for large apartments, factories & offices'
    ]
  },
  'wifi-camera': {
    title: 'Wi-Fi & 4G Solar Camera Setup',
    tag: '100% Wire-Free & Remote Sites',
    img: 'images/tapo-c410.png',
    desc: 'Smart Wi-Fi & 4G solar cameras for homes, shops, farms, and construction sites with zero cabling required.',
    features: [
      '✓ 100% Wire-Free Wi-Fi & 4G SIM Card operation',
      '✓ Solar panel battery backup for continuous power',
      '✓ Smartphone mobile app live view, tilt controls & 2-way talk',
      '✓ Cloud recording & SD card local storage',
      '✓ Easy relocation & fast installation'
    ]
  },
  'remote-viewing': {
    title: 'Remote Mobile Viewing Configuration',
    tag: 'Android & iOS Mobile Setup',
    img: 'images/qubo-camera.png',
    desc: 'Configure existing or new CCTV systems for 24/7 real-time live viewing and instant alerts on mobile phones and tablets.',
    features: [
      '✓ Watch live 1080p/4K CCTV camera feeds on mobile anywhere',
      '✓ Multi-user access configuration for family members or staff',
      '✓ Instant motion alert push notifications',
      '✓ Playback past recorded video footage remotely on your phone',
      '✓ Secure encrypted P2P cloud connection'
    ]
  },
  'repair': {
    title: 'CCTV Service, Repair & Maintenance',
    tag: 'Quick Technician Dispatch',
    img: 'images/about.png',
    desc: 'Fast troubleshooting and repair for broken cameras, offline DVR/NVR, no-display issues, power supply failures, and damaged cables.',
    features: [
      '✓ On-site technician visit across Hyderabad',
      '✓ Camera lens cleaning, focus adjustment & realignment',
      '✓ DVR/NVR HDD recovery & power supply replacement',
      '✓ BNC/DC connector & CAT6 cable repair',
      '✓ Fast diagnostic & transparent pricing'
    ]
  },
  'amc': {
    title: 'CCTV Annual Maintenance Contract (AMC)',
    tag: 'Preventive Care & Priority Service',
    img: 'images/about.png',
    desc: 'Comprehensive annual maintenance contracts for residential societies, commercial buildings, schools, and offices in Hyderabad.',
    features: [
      '✓ Quarterly preventive maintenance & lens cleaning visits',
      '✓ 24/7 Priority emergency breakdown service',
      '✓ Free replacement of faulty cables & connectors',
      '✓ HDD health checks & backup verification',
      '✓ Dedicated technician assigned for your property'
    ]
  }
};

window.openServiceModal = function(id) {
  const service = SERVICE_DATA[id];
  if (!service) return;

  const modal = document.getElementById('productModal');
  const body = document.getElementById('modalBody');
  if (!modal || !body) return;

  const waText = encodeURIComponent(`Hi, I want to enquire about ${service.title} in Hyderabad`);

  body.innerHTML = `
    <div class="modal-info-wrap" style="padding-top: 10px;">
      <span class="modal-tag">${service.tag}</span>
      <h2 class="modal-title" style="margin-top: 6px;">${service.title}</h2>
      <p class="modal-desc">${service.desc}</p>
      
      <div class="modal-specs">
        <h4>Key Service Features</h4>
        <ul>
          ${service.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-actions">
        <a href="https://wa.me/919963752412?text=${waText}" class="btn-wa-modal" target="_blank">
          💬 Enquire Now on WhatsApp →
        </a>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  pushModalHistoryState();
};

/* ─── COMPACT TEXT-ONLY AUTO-SWIPE CAROUSEL LOGIC ─── */
document.addEventListener('DOMContentLoaded', function() {
  let compactSlideIdx = 0;
  const totalSlides = 2;
  const track = document.getElementById('compactRangeTrack');
  const dots = document.querySelectorAll('#compactRangeDots .compact-dot');
  let compactTimer = null;

  window.goCompactRangeSlide = function(idx) {
    compactSlideIdx = (idx + totalSlides) % totalSlides;
    if (track) {
      track.style.transform = `translateX(-${compactSlideIdx * 50}%)`;
    }
    dots.forEach((dot, i) => dot.classList.toggle('active', i === compactSlideIdx));
    resetTimer();
  };

  window.moveCompactRangeSlide = function(dir) {
    window.goCompactRangeSlide(compactSlideIdx + dir);
  };

  function startTimer() {
    compactTimer = setInterval(() => {
      window.goCompactRangeSlide(compactSlideIdx + 1);
    }, 4500); // swipe right every 4.5 seconds
  }

  function resetTimer() {
    if (compactTimer) clearInterval(compactTimer);
    startTimer();
  }

  if (track) {
    let startX = 0;
    track.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', e => {
      const diffX = startX - e.changedTouches[0].clientX;
      if (diffX > 40) window.moveCompactRangeSlide(1);
      else if (diffX < -40) window.moveCompactRangeSlide(-1);
    }, { passive: true });
    
    startTimer();
  }

  /* ─── NETWORKING SLIDER LOGIC ─── */
  let netIdx = 0;
  const netSlides = document.querySelectorAll('.net-slide');
  const netDots = document.querySelectorAll('#netDots .net-dot');

  window.goNetSlide = function(idx) {
    if (netSlides.length === 0) return;
    netIdx = (idx + netSlides.length) % netSlides.length;
    netSlides.forEach((s, i) => s.classList.toggle('net-active', i === netIdx));
    netDots.forEach((d, i) => d.classList.toggle('active', i === netIdx));
  };

  window.moveNetSlide = function(dir) {
    window.goNetSlide(netIdx + dir);
  };

  const netTrack = document.getElementById('netSliderTrack');
  if (netTrack) {
    let startX = 0;
    netTrack.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    netTrack.addEventListener('touchend', e => {
      const diffX = startX - e.changedTouches[0].clientX;
      if (diffX > 40) window.moveNetSlide(1);
      else if (diffX < -40) window.moveNetSlide(-1);
    }, { passive: true });
  }
});
