(function () {
  // ==========================================================================
  // DATOS DEL PORTAFOLIO 32-BIT (CARTUCHOS, PERFIL CON SPRITE, STACK, CONTACTO)
  // ==========================================================================

  const CARTRIDGES = [
    {
      code: '01_SOUNDECK',
      title: 'SounDeck — Reproductor Local',
      role: 'Creador & Desarrollador Integral • 2026',
      tag: 'APP + WEB',
      summary:
        'Reproductor de música local para Android 100 % offline y libre de anuncios. Incluye 4 visualizadores reactivos en tiempo real, ecualizador nativo de 5 bandas con Bass Boost y 4 temas visuales (incluyendo modo E-Ink).',
      tech: ['Android', 'Audio DSP', 'HTML5 / CSS3', 'JavaScript', 'Canvas 2D'],
      url: 'https://akatosh-j35.github.io/SounDeck-App/',
      urlLabel: 'Abrir Web y Demo ↗'
    },
    {
      code: '02_CLIENTES_TI',
      title: 'Clientes TI — Producción Real',
      role: 'Ingeniería Roch\'s & 7 Luz SpA • The Seed',
      tag: 'CLIENTES',
      summary:
        'Proyectos reales gestionados y supervisados como parte del equipo TI en Holding The Seed, abarcando administración de bases de datos, supervisión web/CRM, QA y despliegue en producción.',
      tech: ['PHP', 'HTML / CSS / JS', 'MySQL', 'phpMyAdmin', 'cPanel', 'QA'],
      clients: [
        {
          name: "Ingeniería Roch's",
          status: 'EN VIGENCIA • REWORK VISUAL',
          statusClass: 'status-wip',
          summary:
            'Administración de base de datos, supervisión en desarrollo del CRM y mantenimiento web, QA y coordinación del rediseño visual en colaboración con el equipo de marketing.',
          tech: ['PHP', 'HTML', 'CSS', 'JS', 'MySQL', 'phpMyAdmin', 'cPanel'],
          url: 'https://www.ingenieria-rochs.cl/',
          urlLabel: 'Visitar ingenieria-rochs.cl ↗'
        },
        {
          name: '7 Luz SpA',
          status: 'DESPACHADO',
          statusClass: '',
          summary:
            'Dirección de rework visual, gestión del equipo, despliegue en hosting y control de calidad (QA) de acuerdo a los requerimientos del cliente y presupuesto.',
          tech: ['HTML', 'CSS', 'PHP', 'MySQL', 'cPanel', 'phpMyAdmin'],
          url: 'https://7luzspa.cl/',
          urlLabel: 'Visitar 7luzspa.cl ↗'
        }
      ],
      privacyNote:
        'Por protección de datos de clientes, solo se exhiben los sitios públicos y el alcance profesional de mi rol.',
      url: 'https://www.ingenieria-rochs.cl/',
      urlLabel: 'Abrir Cliente Principal ↗'
    },
    {
      code: '03_MENTELAB',
      title: 'MenteLab — Plataforma PAES',
      role: 'Coordinador Principal & Curaduría DB',
      tag: 'WEB / DATA',
      summary:
        'Coordinación principal del equipo de desarrollo y gestión estructural del banco de preguntas PAES: recopilación, selección y adaptación en base de datos de 993 preguntas filtradas de un repositorio de 1.600 reactivos.',
      tech: ['Liderazgo TI', 'Bases de Datos', 'Curaduría PAES', 'QA Funcional'],
      url: 'https://mentelab-rouge.vercel.app/login',
      urlLabel: 'Visitar MenteLab ↗'
    },
    {
      code: '04_TS_SUPPORT',
      title: 'TS Support — Mesa de Tickets',
      role: 'Solución Interna TI • Holding The Seed',
      tag: 'KOTLIN + DB',
      summary:
        'Mesa interna de gestión de tickets desarrollada para agilizar la comunicación, trazabilidad y atención de requerimientos entre usuarios internos y el equipo de TI dentro de Holding The Seed.',
      tech: ['Kotlin', 'Firebase Auth', 'Cloud Firestore', 'Soporte TI'],
      url: null,
      urlLabel: 'Sistema Interno Corporativo'
    },
    {
      code: '05_THE_SEED',
      title: 'The Seed — Web & Infraestructura',
      role: 'Gestión TI y Proyectos • Nov 2025 – Act.',
      tag: 'PHP / SQL',
      summary:
        'Coordinación de actividades y equipos TI; iteración de MVP, sitios web, landing pages y herramientas CRM. Administración de bases de datos privadas en cPanel con MariaDB y phpMyAdmin, QA y seguridad básica.',
      tech: ['PHP', 'MariaDB', 'phpMyAdmin', 'cPanel', 'CRM / MVP'],
      url: 'https://the-seed.cl/',
      urlLabel: 'Visitar the-seed.cl ↗'
    },
    {
      code: '06_ARCADE_JS',
      title: 'Minijuegos Retro HTML5 (Lab)',
      role: 'Prototipos Experimentales • Canvas 2D',
      tag: 'BONUS / JS',
      summary:
        'Prototipos arcade de plataformas y conducción creados en JavaScript puro y Canvas 2D sin librerías externas, enfocados en física básica, detección de colisiones y bucles de renderizado ligero.',
      tech: ['JavaScript ES6+', 'Canvas 2D', 'Game Loop'],
      url: null,
      urlLabel: 'Ficha de Laboratorio'
    }
  ];

  // ==========================================================================
  // SINTETIZADOR RETRO 32-BIT GBA (WEB AUDIO API)
  // ==========================================================================

  let soundEnabled = true;
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, duration, type = 'square', volume = 0.04, delay = 0) {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  const sfx = {
    move() {
      playTone(540, 0.04, 'square', 0.032);
    },
    confirm() {
      playTone(680, 0.05, 'square', 0.042, 0);
      playTone(1020, 0.085, 'square', 0.042, 0.05);
    },
    back() {
      playTone(490, 0.05, 'square', 0.038, 0);
      playTone(330, 0.08, 'square', 0.038, 0.05);
    },
    cartSwap() {
      playTone(250, 0.04, 'triangle', 0.055, 0);
      playTone(600, 0.075, 'square', 0.042, 0.045);
    },
    boot() {
      playTone(523.25, 0.085, 'square', 0.038, 0);
      playTone(659.25, 0.085, 'square', 0.038, 0.085);
      playTone(783.99, 0.085, 'square', 0.038, 0.17);
      playTone(1046.5, 0.24, 'square', 0.042, 0.255);
    }
  };

  // ==========================================================================
  // ESTADO DE LA CONSOLA Y REFERENCIAS DOM
  // ==========================================================================

  const state = {
    booted: false,
    activeTab: 0, // 0: Proyectos, 1: Perfil (+Sprite), 2: Stack/OS, 3: Contacto
    selectedIndex: 0,
    cartridgeDetailOpen: false,
    activeCartIndex: 0,
    readerMode: false
  };

  const bootOverlay = document.getElementById('boot-overlay');
  const osTabs = document.querySelectorAll('.os-tab');
  const osViewport = document.getElementById('os-viewport');
  const osStatusHint = document.getElementById('os-status-hint');
  const gbaShell = document.querySelector('.gba-shell');
  const insertedCartBadge = document.getElementById('inserted-cart-badge');
  const cartPills = document.querySelectorAll('.cart-pill');
  const btnSoundToggle = document.getElementById('btn-sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');
  const btnViewToggle = document.getElementById('btn-view-toggle');
  const viewIcon = document.getElementById('view-icon');
  const viewLabel = document.getElementById('view-label');
  const consoleStage = document.getElementById('console-stage');
  const readerStage = document.getElementById('reader-stage');
  const btnBackToConsole = document.getElementById('btn-back-to-console');
  const readerCopyEmail = document.getElementById('reader-copy-email');
  const toastMsg = document.getElementById('toast-msg');

  let toastTimer = null;
  function showToast(text) {
    toastMsg.textContent = text;
    toastMsg.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastMsg.classList.remove('show');
    }, 2400);
  }

  function copyEmailToClipboard() {
    const email = 'sebastian.ms2701@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        showToast('COPIADO: ' + email);
      }).catch(() => {
        showToast('CORREO: ' + email);
      });
    } else {
      showToast('CORREO: ' + email);
    }
  }

  // ==========================================================================
  // RENDERIZADO DE PANTALLAS 32-BIT DENTRO DEL LCD
  // ==========================================================================

  function syncCartridgeUI(idx) {
    state.activeCartIndex = idx;
    const cart = CARTRIDGES[idx];
    insertedCartBadge.textContent = 'CART: ' + cart.code;
    cartPills.forEach((pill, i) => {
      pill.classList.toggle('active', i === idx);
    });
  }

  function renderProjectsTab() {
    if (state.cartridgeDetailOpen) {
      const cart = CARTRIDGES[state.activeCartIndex];
      osStatusHint.textContent = cart.clients
        ? '[B] VOLVER • ▲▼ DESPLAZAR CLIENTES'
        : '[B] VOLVER A LISTA • [A] ABRIR';

      if (cart.clients && cart.clients.length) {
        osViewport.innerHTML = `
          <div class="lcd-section-header">
            <span class="lcd-section-title">CARTUCHO ${cart.code}</span>
            <span class="lcd-badge">${cart.clients.length} CLIENTES</span>
          </div>
          <div class="cart-detail-box">
            <div>
              <div class="cart-detail-title">${cart.title}</div>
              <div class="cart-detail-role">${cart.role}</div>
            </div>
            <div class="client-stack-list">
              ${cart.clients
                .map(
                  (cl) => `
                  <div class="client-mini-card">
                    <div class="client-mini-top">
                      <span class="client-mini-name">${cl.name}</span>
                      <span class="client-status-pill ${cl.statusClass}">${cl.status}</span>
                    </div>
                    <p class="cart-detail-desc">${cl.summary}</p>
                    <div class="cart-tech-row">
                      ${cl.tech.map((t) => `<span class="cart-tech-chip">${t}</span>`).join('')}
                    </div>
                    <div class="cart-actions-row">
                      <a href="${cl.url}" target="_blank" rel="noopener noreferrer" class="lcd-action-btn lcd-action-primary">${cl.urlLabel}</a>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
            <p class="client-privacy-note">🔒 ${cart.privacyNote}</p>
            <div class="cart-actions-row">
              <button type="button" id="lcd-back-list-btn" class="lcd-action-btn lcd-action-secondary">◀ VOLVER (B)</button>
            </div>
          </div>
        `;
      } else {
        osViewport.innerHTML = `
          <div class="lcd-section-header">
            <span class="lcd-section-title">CARTUCHO ${cart.code}</span>
            <span class="lcd-badge">${cart.tag}</span>
          </div>
          <div class="cart-detail-box">
            <div>
              <div class="cart-detail-title">${cart.title}</div>
              <div class="cart-detail-role">${cart.role}</div>
            </div>
            <p class="cart-detail-desc">${cart.summary}</p>
            <div class="cart-tech-row">
              ${cart.tech.map((t) => `<span class="cart-tech-chip">${t}</span>`).join('')}
            </div>
            <div class="cart-actions-row">
              ${
                cart.url
                  ? `<a href="${cart.url}" target="_blank" rel="noopener noreferrer" class="lcd-action-btn lcd-action-primary">${cart.urlLabel}</a>`
                  : `<span class="lcd-action-btn lcd-action-secondary">${cart.urlLabel}</span>`
              }
              <button type="button" id="lcd-back-list-btn" class="lcd-action-btn lcd-action-secondary">◀ VOLVER (B)</button>
            </div>
          </div>
        `;
      }
      const backBtn = document.getElementById('lcd-back-list-btn');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          sfx.back();
          state.cartridgeDetailOpen = false;
          renderLCD();
        });
      }
      return;
    }

    osStatusHint.textContent = '▲▼ ELEGIR CARTUCHO • [A] INSERTAR';
    osViewport.innerHTML = `
      <div class="lcd-section-header">
        <span class="lcd-section-title">BANCO DE CARTUCHOS</span>
        <span class="lcd-badge">${CARTRIDGES.length} DISPONIBLES</span>
      </div>
      <div class="lcd-item-list">
        ${CARTRIDGES.map((c, idx) => {
          const isSel = state.selectedIndex === idx;
          return `
            <button type="button" class="lcd-item ${isSel ? 'selected' : ''}" data-item-idx="${idx}">
              <div class="lcd-item-main">
                <div class="lcd-item-title">
                  ${isSel ? '<span class="lcd-cursor">▶</span>' : ''}
                  <span>${c.title}</span>
                </div>
                <div class="lcd-item-sub">${c.role}</div>
              </div>
              <span class="lcd-item-tag">${c.tag}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    osViewport.querySelectorAll('.lcd-item').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.getAttribute('data-item-idx'));
        state.selectedIndex = idx;
        syncCartridgeUI(idx);
        state.cartridgeDetailOpen = true;
        sfx.confirm();
        renderLCD();
      });
    });
  }

  function renderProfileTab() {
    osStatusHint.textContent = '◀▶ SECCIÓN • ▲▼ DESPLAZAR FICHA';
    osViewport.innerHTML = `
      <div class="lcd-section-header">
        <span class="lcd-section-title">FICHA DE PERSONAJE • TI</span>
        <span class="lcd-badge">DISPONIBLE</span>
      </div>

      <!-- Tarjeta 32-bit con espacio dedicado para sprite.png -->
      <div class="trainer-card-32">
        <div class="sprite-frame" title="Sebastián Millán (Akatosh) & Horus">
          <img src="sprite.png" alt="Sprite 32-bit de Sebastián Millán (Akatosh) junto a Horus" class="trainer-sprite-img" />
        </div>

        <div class="trainer-info-32">
          <div class="trainer-header-row">
            <span class="trainer-name-32">SEBASTIÁN MILLÁN</span>
            <span class="trainer-lv-32">LV.25 • AKATOSH</span>
          </div>
          <div class="trainer-class-32">Clase: Dev Híbrido TI &amp; Gestión Digital • Santiago, CL</div>

          <div class="stat-bars-32">
            <div class="stat-row-32">
              <span>WEB / SQL</span>
              <div class="stat-track-32"><div class="stat-fill-32" style="width: 92%;"></div></div>
              <span>92%</span>
            </div>
            <div class="stat-row-32">
              <span>APP / QA</span>
              <div class="stat-track-32"><div class="stat-fill-32 stat-fill-cyan" style="width: 88%;"></div></div>
              <span>88%</span>
            </div>
            <div class="stat-row-32">
              <span>TI / IA</span>
              <div class="stat-track-32"><div class="stat-fill-32 stat-fill-gold" style="width: 95%;"></div></div>
              <span>95%</span>
            </div>
          </div>
        </div>
      </div>

      <div class="lcd-card">
        <h4>Resumen Profesional</h4>
        <p>
          Estudiante de <strong>Ingeniería en Informática (AIEP)</strong> con experiencia real coordinando equipos TI,
          desarrollando MVP, sitios web, mesas de soporte interno y administrando bases de datos junto a gestión comercial multicanal.
        </p>
      </div>

      <div class="lcd-card">
        <h4>Historial de Misiones (Experiencia)</h4>
        <ul>
          <li><strong>The Seed Aceleradora (Nov 2025 – Act.):</strong> Gestión TI, desarrollo web/CRM, QA y bases de datos.</li>
          <li><strong>Holding RTI (Mar – Oct 2025):</strong> Bases de datos comerciales, prospección y diseño digital.</li>
          <li><strong>AIEP &amp; Callsouth (2023 – 2025):</strong> Admisión, soporte y atención multicanal financiera.</li>
        </ul>
      </div>

      <div class="lcd-card">
        <h4>Certificaciones Desbloqueadas</h4>
        <p>IA Generativa para mipymes (CENIA / SOFOFA) • Introducción a Python (Sololearn) • Atención al Cliente (SENCE).</p>
      </div>
    `;
  }

  function renderStackTab() {
    osStatusHint.textContent = '◀▶ SECCIÓN • ▲▼ DESPLAZAR';
    osViewport.innerHTML = `
      <div class="lcd-section-header">
        <span class="lcd-section-title">EQUIPAMIENTO TÉCNICO &amp; OS</span>
        <span class="lcd-badge">MULTI-OS</span>
      </div>
      <div class="lcd-card">
        <h4>Desarrollo Web, Móvil y Datos</h4>
        <ul>
          <li><strong>Web &amp; Backend:</strong> HTML5, CSS3, JavaScript (ES6+), PHP, Canvas 2D.</li>
          <li><strong>Bases de Datos:</strong> MySQL, MariaDB, SQL Server, phpMyAdmin, Firestore, cPanel.</li>
          <li><strong>Móvil &amp; Scripts:</strong> Kotlin (Android), Python.</li>
        </ul>
      </div>
      <div class="lcd-card">
        <h4>IA Aplicada de Forma Técnica</h4>
        <p>
          Uso técnico y profesional de <strong>Gemini, Claude y ChatGPT</strong> integrado en flujos de arquitectura, depuración, automatización y documentación.
        </p>
      </div>
      <div class="lcd-card">
        <h4>Adaptabilidad de Sistemas Operativos</h4>
        <p>
          <strong>Linux Ubuntu LTS</strong> como sistema principal, con experiencia real en <strong>Debian, Linux Mint, Kali y Arch Linux</strong>, además de dominio fluido en <strong>Windows</strong> y <strong>macOS</strong>.
        </p>
      </div>
    `;
  }

  function renderContactTab() {
    const actions = [
      {
        title: 'Descargar CV (PDF)',
        sub: 'Versión ejecutiva limpia • CV_Sebastian_Millan.pdf',
        tag: 'PDF ⬇'
      },
      {
        title: 'WhatsApp Directo',
        sub: '+56 9 5737 1314 • Contacto rápido para entrevistas',
        tag: 'CHAT ↗'
      },
      {
        title: 'Correo Electrónico',
        sub: 'sebastian.ms2701@gmail.com • Pulsa [A] para copiar',
        tag: 'COPIAR'
      },
      {
        title: 'LinkedIn Profesional',
        sub: 'linkedin.com/in/sebastian-millan-sanchez-b7160b342',
        tag: 'PERFIL ↗'
      },
      {
        title: 'GitHub (Akatosh-J35)',
        sub: 'github.com/Akatosh-J35 • Repos y código público',
        tag: 'CODE ↗'
      }
    ];

    osStatusHint.textContent = '▲▼ ELEGIR CANAL • [A] EJECUTAR';
    osViewport.innerHTML = `
      <div class="lcd-section-header">
        <span class="lcd-section-title">ENLACES DE COMUNICACIÓN</span>
        <span class="lcd-badge">5 CANALES</span>
      </div>
      <div class="lcd-item-list">
        ${actions
          .map((item, idx) => {
            const isSel = state.selectedIndex === idx;
            return `
              <button type="button" class="lcd-item ${isSel ? 'selected' : ''}" data-contact-idx="${idx}">
                <div class="lcd-item-main">
                  <div class="lcd-item-title">
                    ${isSel ? '<span class="lcd-cursor">▶</span>' : ''}
                    <span>${item.title}</span>
                  </div>
                  <div class="lcd-item-sub">${item.sub}</div>
                </div>
                <span class="lcd-item-tag">${item.tag}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;

    osViewport.querySelectorAll('.lcd-item').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.getAttribute('data-contact-idx'));
        state.selectedIndex = idx;
        executeContactAction(idx);
        renderLCD();
      });
    });
  }

  function executeContactAction(idx) {
    sfx.confirm();
    if (idx === 0) {
      const a = document.createElement('a');
      a.href = 'CV_Sebastian_Millan.pdf';
      a.download = 'CV_Sebastian_Millan.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('DESCARGANDO CV_SEBASTIAN_MILLAN.PDF');
    } else if (idx === 1) {
      window.open('https://wa.me/56957371314', '_blank', 'noopener,noreferrer');
    } else if (idx === 2) {
      copyEmailToClipboard();
    } else if (idx === 3) {
      window.open('https://www.linkedin.com/in/sebastian-millan-sanchez-b7160b342', '_blank', 'noopener,noreferrer');
    } else if (idx === 4) {
      window.open('https://github.com/Akatosh-J35', '_blank', 'noopener,noreferrer');
    }
  }

  function renderLCD() {
    osTabs.forEach((tab, i) => {
      const active = i === state.activeTab;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (state.activeTab === 0) renderProjectsTab();
    else if (state.activeTab === 1) renderProfileTab();
    else if (state.activeTab === 2) renderStackTab();
    else if (state.activeTab === 3) renderContactTab();

    const selectedEl = osViewport.querySelector('.lcd-item.selected');
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  // ==========================================================================
  // NAVEGACIÓN Y ACCIONES DE BOTONES FÍSICOS (D-PAD, A, B, START, SELECT)
  // ==========================================================================

  function dismissBoot(playSound = true) {
    if (state.booted) return;
    state.booted = true;
    if (playSound) sfx.boot();
    bootOverlay.classList.add('fade-out');
  }

  function setTab(tabIdx) {
    state.activeTab = (tabIdx + 4) % 4;
    state.selectedIndex = 0;
    state.cartridgeDetailOpen = false;
    osViewport.scrollTop = 0;
    renderLCD();
  }

  function handleAction(action) {
    if (!state.booted) {
      dismissBoot(true);
      return;
    }

    if (action === 'left' || action === 'prev-tab') {
      sfx.move();
      setTab(state.activeTab - 1);
    } else if (action === 'right' || action === 'next-tab') {
      sfx.move();
      setTab(state.activeTab + 1);
    } else if (action === 'up') {
      sfx.move();
      if (state.activeTab === 0 && !state.cartridgeDetailOpen) {
        state.selectedIndex = (state.selectedIndex - 1 + CARTRIDGES.length) % CARTRIDGES.length;
        syncCartridgeUI(state.selectedIndex);
        renderLCD();
      } else if (state.activeTab === 3) {
        state.selectedIndex = (state.selectedIndex - 1 + 5) % 5;
        renderLCD();
      } else {
        osViewport.scrollBy({ top: -80, behavior: 'smooth' });
      }
    } else if (action === 'down') {
      sfx.move();
      if (state.activeTab === 0 && !state.cartridgeDetailOpen) {
        state.selectedIndex = (state.selectedIndex + 1) % CARTRIDGES.length;
        syncCartridgeUI(state.selectedIndex);
        renderLCD();
      } else if (state.activeTab === 3) {
        state.selectedIndex = (state.selectedIndex + 1) % 5;
        renderLCD();
      } else {
        osViewport.scrollBy({ top: 80, behavior: 'smooth' });
      }
    } else if (action === 'a') {
      if (state.activeTab === 0) {
        if (!state.cartridgeDetailOpen) {
          sfx.confirm();
          syncCartridgeUI(state.selectedIndex);
          state.cartridgeDetailOpen = true;
          renderLCD();
        } else {
          const cart = CARTRIDGES[state.activeCartIndex];
          if (cart.url) {
            sfx.confirm();
            window.open(cart.url, '_blank', 'noopener,noreferrer');
          } else {
            sfx.back();
            showToast('SISTEMA INTERNO / SIN ENLACE EXTERNO');
          }
        }
      } else if (state.activeTab === 3) {
        executeContactAction(state.selectedIndex);
      } else {
        sfx.confirm();
        setTab(state.activeTab + 1);
      }
    } else if (action === 'b') {
      if (state.activeTab === 0 && state.cartridgeDetailOpen) {
        sfx.back();
        state.cartridgeDetailOpen = false;
        renderLCD();
      } else if (state.activeTab !== 0) {
        sfx.back();
        setTab(0);
      } else {
        sfx.back();
      }
    } else if (action === 'start') {
      sfx.confirm();
      setTab(0);
    } else if (action === 'select') {
      toggleReaderMode();
    }
  }

  // ==========================================================================
  // MODO LECTURA / VISTA RÁPIDA EJECUTIVA
  // ==========================================================================

  function toggleReaderMode(forceState) {
    state.readerMode = typeof forceState === 'boolean' ? forceState : !state.readerMode;
    sfx.confirm();

    consoleStage.classList.toggle('hidden', state.readerMode);
    readerStage.classList.toggle('hidden', !state.readerMode);
    btnViewToggle.setAttribute('aria-pressed', String(state.readerMode));

    if (state.readerMode) {
      viewIcon.textContent = '🎮';
      viewLabel.textContent = 'Volver a Consola';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      viewIcon.textContent = '⚡';
      viewLabel.textContent = 'MODO RÁPIDO / CV';
    }
  }

  // ==========================================================================
  // EVENTOS DE INTERFAZ Y TECLADO
  // ==========================================================================

  bootOverlay.addEventListener('click', () => dismissBoot(true));

  osTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dismissBoot(false);
      sfx.move();
      setTab(Number(tab.getAttribute('data-tab')));
    });
  });

  document.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      handleAction(action);
    });
  });

  cartPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      dismissBoot(false);
      const idx = Number(pill.getAttribute('data-cart-idx'));
      sfx.cartSwap();
      gbaShell.classList.remove('cart-swap-anim');
      void gbaShell.offsetWidth;
      gbaShell.classList.add('cart-swap-anim');

      state.activeTab = 0;
      state.selectedIndex = idx;
      syncCartridgeUI(idx);
      state.cartridgeDetailOpen = true;
      renderLCD();
    });
  });

  btnSoundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btnSoundToggle.setAttribute('aria-pressed', String(soundEnabled));
    soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    soundLabel.textContent = soundEnabled ? 'SFX ON' : 'SFX OFF';
    if (soundEnabled) {
      sfx.confirm();
    }
  });

  btnViewToggle.addEventListener('click', () => toggleReaderMode());
  btnBackToConsole.addEventListener('click', () => toggleReaderMode(false));

  const bannerOpenReader = document.getElementById('banner-open-reader');
  if (bannerOpenReader) {
    bannerOpenReader.addEventListener('click', () => {
      dismissBoot(false);
      toggleReaderMode(true);
    });
  }

  const bootQuickBtn = document.getElementById('boot-quick-btn');
  if (bootQuickBtn) {
    bootQuickBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dismissBoot(false);
      toggleReaderMode(true);
    });
  }
  readerCopyEmail.addEventListener('click', () => {
    sfx.confirm();
    copyEmailToClipboard();
  });

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

    const key = e.key.toLowerCase();
    if (key === 'm') {
      btnSoundToggle.click();
      return;
    }
    if (key === 'v') {
      toggleReaderMode();
      return;
    }

    if (state.readerMode) return;

    if (key === 'arrowup' || key === 'w') {
      e.preventDefault();
      handleAction('up');
    } else if (key === 'arrowdown' || key === 's') {
      e.preventDefault();
      handleAction('down');
    } else if (key === 'arrowleft' || key === 'a') {
      e.preventDefault();
      handleAction('left');
    } else if (key === 'arrowright' || key === 'd') {
      e.preventDefault();
      handleAction('right');
    } else if (key === 'enter' || key === 'z' || key === ' ') {
      e.preventDefault();
      handleAction('a');
    } else if (key === 'escape' || key === 'x') {
      e.preventDefault();
      handleAction('b');
    }
  });

  // Render inicial
  syncCartridgeUI(0);
  renderLCD();
})();
