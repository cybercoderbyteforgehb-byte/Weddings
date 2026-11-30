/**
 * =========================================================================
 * EASY WEDDING CONFIGURATION (Edit anything here directly in the code!)
 * =========================================================================
 */
const WEDDING_CONFIG = {
  coupleInitials: "M & C",
  groomName: "Chandan",
  brideName: "Madhu",
  hashtag: "#MadhuWedsChandan",

  // Date Settings
  weddingDateISO: "2026-12-06T19:00:00",
  scratchDayNumber: "06",
  scratchMonthYear: "DECEMBER 2026",
  displayDate: "06 December 2026",
  displayDay: "Sunday",

  // Parents & Family
  groomParents: "Late Saraswati Behera & Mr. Radhakrushna Behera",
  brideParents: "Mrs. Manorama Behera & Mr. Chittaranjan Behera",
  brideCity: "Bardangua, Khunta, Mayurbhanj, Odisha 757019",
  familySurname: "Behera Family",

  // Hero Couple Photo (Replace with your own photo URL)
  heroPhotoUrl: "main.png",

  // Audio URL: Leave empty "" to use the built-in soothing Indian Classical melody,
  // OR paste any direct .mp3 link (e.g. "https://example.com/shehnai.mp3")
  audioUrl: "ad.mp3",

  // 6 Gallery Photos ("Our Moments")
  galleryPhotos: [
    {
      url: "1.jpeg",
      caption: "Our engagement"
    },
    {
      url: "3.jpeg",
      caption: "Forever begins"
    },
    {
      url: "2.jpeg",
      caption: "Two rings, one promise"
    },
    {
      url: "5.jpeg",
      caption: "Written in the stars"
    },
    {
      url: "4.jpeg",
      caption: "Laughter & love"
    },
    {
      url: "6.png",
      caption: "Together always"
    }
  ],

  // Schedule of Events (Arched Cards)
  events: [
    {
      dayBadge: "DAY 1",
      dateText: "Sat, 05 Dec",
      timeText: "6:00 PM",
      title: "MEHENDI & SANGEET",
      venue: "Bardangua, Khunta, Mayurbhanj",
      description: "An evening of henna, music & dance",
      motifType: "sangeet"
    },
    {
      dayBadge: "DAY 2",
      dateText: "Sat, 06 Dec",
      timeText: "10:30 AM",
      title: "HALDI CEREMONY",
      venue: "Bardangua, Khunta, Mayurbhanj",
      description: "A morning of turmeric, blessings & laughter",
      motifType: "haldi"
    },
    {
      dayBadge: "DAY 2",
      dateText: "Sat, 06 Dec",
      timeText: "7:00 PM",
      title: "WEDDING DINNER",
      venue: "From Heritage Enclave to Royal Palace",
      description: "The groom's grand procession to the bride's venue",
      motifType: "baraat"
    },
    {
      dayBadge: "DAY 2",
      dateText: "Sat, 06 Dec",
      timeText: "SHUBH LAGNA",
      title: "WEDDING CEREMONY",
      venue: "Bardangua, Khunta, Mayurbhanj",
      description: "Kindly grace the occasion & bless the newlyweds",
      motifType: "wedding"
    },
    {
      dayBadge: "DAY 3",
      dateText: "Wed, 09 Dec",
      timeText: "7:00 PM ONWARDS",
      title: "GRAND RECEPTION",
      venue: "Dharmasala, Betnoti, Mayurbhanj",
      description: "Dinner, music & celebration of the new beginning",
      motifType: "reception"
    }
  ],

  // Main Venue (With Directions & QR)
  mainVenue: {
    subtitle: "WEDDING • SUNDAY, 06TH DECEMBER",
    name: "Behera Residence",
    address: "Bardangua, Khunta, Mayurbhanj",
    mapsUrl: "https://maps.app.goo.gl/bGubhbomuXQKg1bRA"
  },

  // Secondary Venues
  secondaryVenues: [
    {
      title: "Bride's Residence • Bardangua, Khunta, Mayurbhanj",
      detail: "Mehendi & Sangeet (05 Dec) and Haldi (06 Dec)"
    },
    {
      title: "Wedding Dinner • SUN, 06 DEC, 7:00 PM",
      detail: "The Wedding Ceremony & Dinner at Bardangua, Khunta, Mayurbhanj"
    },
    {
      title: "Groom's Residence • Ambajoda, Betnoti, Mayurbhanj, Odisha",
      detail: "Pre-wedding rituals & family welcome"
    }
  ],

  // Awaiting Your Presence Hosts
  awaitingHosts: [
    "Mrs. Manorama Behera",
    "Mr. Chittaranjan Behera"
  ],

  // With Best Compliments From
  complimentsList: [
    "Tanishka", "Priya", "Soumya", "Prachi", "Ruchi", "Suchitra",
    "Soma", "Puchki", "Deepankar", "Neha", "Naman", "Rinky",
    "Kulu", "Khusi", "Chandan", "Gelu", "Krishna"
  ],

  // Contact Details
  contacts: {
    members: [
      "Mrs. Manorama Behera",
      "Mr. Chittaranjan Behera"
    ],
    address: "Bardangua, Khunta, Mayurbhanj, Odisha 757019",
    phones: ["8763399167"]
  }
};

/**
 * =========================================================================
 * BUILT-IN INDIAN CLASSICAL AMBIENT SYNTHESIZER (WEB AUDIO API)
 * Plays a soothing Raag Yaman / Sitar-Flute & Tanpura drone automatically
 * when no external MP3 URL is provided!
 * =========================================================================
 */
class RoyalWeddingAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.melodyTimer = null;
    this.droneNodes = [];
    this.step = 0;
    // Raag Yaman / Kalyan soothing frequencies (Sa, Re, Ga, Ma#, Pa, Dha, Ni, Sa')
    this.scale = [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25];
    this.pattern = [0, 2, 4, 6, 7, 6, 4, 3, 2, 4, 2, 1, 0, 2, 1, 0];
  }

  start() {
    const customUrl = (WEDDING_CONFIG.audioUrl || "").trim();
    const audioEl = document.getElementById("bgAudioElement");

    if (customUrl && audioEl) {
      if (audioEl.getAttribute("src") !== customUrl) {
        audioEl.src = customUrl;
      }
      audioEl.play().then(() => {
        this.isPlaying = true;
        this.updateUI();
      }).catch(() => {
        this.startSynth();
      });
      return;
    }
    this.startSynth();
  }

  startSynth() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.updateUI();

    // Warm Tanpura Drone (Sa & Pa)
    const now = this.ctx.currentTime;
    [130.81, 196.00].forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.03, now);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      this.droneNodes.push({ osc, gain });
    });

    // Gentle Plucked Sitar / Bansuri Notes
    const playNextNote = () => {
      if (!this.isPlaying) return;
      const t = this.ctx.currentTime;
      const noteIdx = this.pattern[this.step % this.pattern.length];
      const freq = this.scale[noteIdx];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 1.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 1.45);

      this.step++;
      this.melodyTimer = setTimeout(playNextNote, 850);
    };

    playNextNote();
  }

  stop() {
    const audioEl = document.getElementById("bgAudioElement");
    if (audioEl && !audioEl.paused) {
      audioEl.pause();
    }
    if (this.melodyTimer) {
      clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    this.droneNodes.forEach(({ osc }) => {
      try { osc.stop(); } catch (e) {}
    });
    this.droneNodes = [];
    this.isPlaying = false;
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }

  updateUI() {
    const eq = document.getElementById("eqIndicator");
    const label = document.getElementById("audioLabel");
    if (!eq || !label) return;

    if (this.isPlaying) {
      eq.classList.remove("eq-paused");
      label.textContent = "Playing";
    } else {
      eq.classList.add("eq-paused");
      label.textContent = "Music Off";
    }
  }
}

const weddingAudio = new RoyalWeddingAudioEngine();

/**
 * =========================================================================
 * ARTISTIC SVG MOTIFS FOR EACH WEDDING EVENT CARD
 * =========================================================================
 */
function getEventMotifSVG(type) {
  const motifs = {
    sangeet: `
      <svg class="w-44 h-44 mx-auto" viewBox="0 0 220 200" fill="none">
        <circle cx="110" cy="105" r="78" fill="#E5C47B" fill-opacity="0.18"/>
        <ellipse cx="110" cy="128" rx="54" ry="26" fill="#092B22" stroke="#C5A059" stroke-width="2.5"/>
        <ellipse cx="62" cy="128" rx="12" ry="24" fill="#FCF9F2" stroke="#C5A059" stroke-width="2"/>
        <ellipse cx="158" cy="128" rx="12" ry="24" fill="#FCF9F2" stroke="#C5A059" stroke-width="2"/>
        <path d="M72 108L92 148M92 106L112 150M112 106L132 150M132 108L148 146" stroke="#E5C47B" stroke-width="1.5"/>
        <path d="M88 62V36L114 30V56" stroke="#7A1C24" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="83" cy="64" r="6" fill="#7A1C24"/>
        <circle cx="109" cy="58" r="6" fill="#7A1C24"/>
        <circle cx="142" cy="48" r="5" fill="#C5A059"/>
        <circle cx="65" cy="54" r="4" fill="#C5A059"/>
      </svg>`,
    haldi: `
      <svg class="w-44 h-44 mx-auto" viewBox="0 0 220 200" fill="none">
        <circle cx="110" cy="105" r="78" fill="#F59E0B" fill-opacity="0.15"/>
        <path d="M58 115C58 145 80 162 110 162C140 162 162 145 162 115H58Z" fill="url(#brassUrli)" stroke="#8F6B29" stroke-width="2"/>
        <ellipse cx="110" cy="115" rx="52" ry="12" fill="#FBBF24" stroke="#8F6B29" stroke-width="1.8"/>
        <circle cx="92" cy="112" r="10" fill="#F97316"/>
        <circle cx="112" cy="110" r="11" fill="#EA580C"/>
        <circle cx="130" cy="113" r="9" fill="#F59E0B"/>
        <path d="M50 35C85 65 135 65 170 35" stroke="#D97706" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="80" cy="52" r="7" fill="#F59E0B"/>
        <circle cx="110" cy="58" r="8" fill="#EA580C"/>
        <circle cx="140" cy="52" r="7" fill="#F59E0B"/>
        <defs>
          <linearGradient id="brassUrli" x1="58" y1="115" x2="162" y2="162" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FDE68A"/>
            <stop offset="0.5" stop-color="#D97706"/>
            <stop offset="1" stop-color="#92400E"/>
          </linearGradient>
        </defs>
      </svg>`,
    baraat: `
      <svg class="w-44 h-44 mx-auto" viewBox="0 0 220 200" fill="none">
        <circle cx="110" cy="105" r="78" fill="#092B22" fill-opacity="0.08"/>
        <path d="M55 82C72 52 148 52 165 82H55Z" fill="#7A1C24" stroke="#C5A059" stroke-width="2.2"/>
        <line x1="110" y1="44" x2="110" y2="155" stroke="#8F6B29" stroke-width="3"/>
        <circle cx="110" cy="40" r="6" fill="#E5C47B"/>
        <path d="M62 82V96M86 82V96M134 82V96M158 82V96" stroke="#C5A059" stroke-width="2"/>
        <path d="M88 122C82 135 86 155 110 155C134 155 138 135 132 122H88Z" fill="#092B22" stroke="#E5C47B" stroke-width="2"/>
        <circle cx="110" cy="114" r="9" fill="#C5A059"/>
      </svg>`,
    wedding: `
      <svg class="w-44 h-44 mx-auto" viewBox="0 0 220 200" fill="none">
        <circle cx="110" cy="105" r="78" fill="#7A1C24" fill-opacity="0.09"/>
        <path d="M45 68L110 34L175 68" stroke="#8F6B29" stroke-width="3" stroke-linecap="round"/>
        <line x1="58" y1="68" x2="58" y2="162" stroke="#C5A059" stroke-width="3"/>
        <line x1="162" y1="68" x2="162" y2="162" stroke="#C5A059" stroke-width="3"/>
        <path d="M74 74C74 106 102 106 102 74" stroke="#7A1C24" stroke-width="4" stroke-linecap="round"/>
        <path d="M118 74C118 106 146 106 146 74" stroke="#092B22" stroke-width="4" stroke-linecap="round"/>
        <polygon points="84,160 136,160 128,144 92,144" fill="#8F6B29"/>
        <path d="M110 112C120 124 122 136 110 144C98 136 100 124 110 112Z" fill="#EA580C"/>
        <path d="M110 122C115 129 116 136 110 142C104 136 105 129 110 122Z" fill="#FDE047"/>
      </svg>`,
    reception: `
      <svg class="w-44 h-44 mx-auto" viewBox="0 0 220 200" fill="none">
        <circle cx="110" cy="105" r="78" fill="#092B22" fill-opacity="0.09"/>
        <line x1="110" y1="26" x2="110" y2="54" stroke="#8F6B29" stroke-width="2"/>
        <path d="M68 74C82 52 138 52 152 74" stroke="#C5A059" stroke-width="2.5"/>
        <path d="M84 92C94 76 126 76 136 92" stroke="#C5A059" stroke-width="2"/>
        <circle cx="68" cy="78" r="4" fill="#F59E0B"/>
        <circle cx="110" cy="70" r="5" fill="#F59E0B"/>
        <circle cx="152" cy="78" r="4" fill="#F59E0B"/>
        <path d="M74 146C74 156 106 156 106 146H74Z" fill="#092B22" stroke="#C5A059" stroke-width="1.8"/>
        <path d="M90 130C94 136 94 142 90 145C86 142 86 136 90 130Z" fill="#F59E0B"/>
        <path d="M114 146C114 156 146 156 146 146H114Z" fill="#092B22" stroke="#C5A059" stroke-width="1.8"/>
        <path d="M130 130C134 136 134 142 130 145C126 142 126 136 130 130Z" fill="#F59E0B"/>
      </svg>`
  };
  return motifs[type] || motifs.wedding;
}

/**
 * =========================================================================
 * RENDER ALL DATA FROM WEDDING_CONFIG INTO THE PAGE
 * =========================================================================
 */
function renderWeddingPage() {
  const fullNames = `${WEDDING_CONFIG.brideName} & ${WEDDING_CONFIG.groomName}`;
  document.title = `${fullNames} — Wedding Invitation`;

  // Bind simple text fields
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key === "coupleNamesDisplay") {
      el.textContent = fullNames;
    } else if (WEDDING_CONFIG[key] !== undefined) {
      el.textContent = WEDDING_CONFIG[key];
    }
  });

  // Hero Image
  const heroImg = document.getElementById("heroCoupleImage");
  if (heroImg && WEDDING_CONFIG.heroPhotoUrl) {
    heroImg.src = WEDDING_CONFIG.heroPhotoUrl;
  }

  // Scratch Card Text
  const scratchDayEl = document.getElementById("scratchDayNum");
  const scratchMonthEl = document.getElementById("scratchMonthYear");
  if (scratchDayEl) scratchDayEl.textContent = WEDDING_CONFIG.scratchDayNumber;
  if (scratchMonthEl) scratchMonthEl.textContent = WEDDING_CONFIG.scratchMonthYear;

  // Gallery Grid
  const galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid) {
    galleryGrid.innerHTML = WEDDING_CONFIG.galleryPhotos.map((photo, idx) => `
      <div onclick="openLightbox('${photo.url}', '${photo.caption.replace(/'/g, "\\'")}')"
           class="group bg-[#FCF9F2] p-3 pb-4 rounded-2xl gold-border-glow cursor-pointer transition-transform duration-300 hover:-translate-y-1.5 ${idx % 3 === 1 ? 'md:translate-y-4' : ''}">
        <div class="overflow-hidden rounded-xl aspect-[4/5] bg-emeraldRoyal/10">
          <img
            src="${photo.url}"
            onerror="this.src='https://placehold.co/600x750/092B22/E5C47B?text=Our+Moment'"
            alt="${photo.caption}"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <p class="mt-3 font-script text-2xl sm:text-3xl text-emeraldRoyal">
          ${photo.caption}
        </p>
      </div>
    `).join("");
  }

  // Events Grid (Arched Cards)
  const eventsGrid = document.getElementById("eventsGrid");
  if (eventsGrid) {
    eventsGrid.innerHTML = WEDDING_CONFIG.events.map((ev, index) => {
      const isLastOdd = (index === WEDDING_CONFIG.events.length - 1) && (WEDDING_CONFIG.events.length % 2 === 1);
      return `
        <div class="reveal-up w-full max-w-sm flex flex-col items-center ${isLastOdd ? 'md:col-span-2' : ''}">
          <span class="px-5 py-1 rounded-full bg-crimsonAccent text-ivoryWarm font-sans text-[10px] font-bold tracking-[0.22em] uppercase shadow">
            ${ev.dayBadge}
          </span>
          <span class="mt-1.5 mb-4 font-serif italic text-lg text-stone-600">
            ${ev.dateText}
          </span>

          <div class="w-full royal-arch bg-[#FCF9F2] p-3 gold-border-glow">
            <div class="royal-arch border border-goldAntique/50 pt-8 pb-6 px-6 text-center flex flex-col justify-between min-h-[420px]">
              <div>
                <span class="inline-block px-4 py-1 rounded-full bg-goldAntique/15 border border-goldAntique/40 font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-goldDark">
                  ${ev.timeText}
                </span>
                <h4 class="mt-3 font-serif text-2xl sm:text-3xl font-bold tracking-wider uppercase text-emeraldRoyal">
                  ${ev.title}
                </h4>
                <p class="mt-2 font-serif font-semibold text-base text-stone-700">
                  ${ev.venue}
                </p>
                <p class="mt-1.5 font-serif italic text-base text-stone-500">
                  ${ev.description}
                </p>
              </div>

              <div class="mt-6 pt-2">
                ${getEventMotifSVG(ev.motifType)}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Main Venue & QR Code
  const mainVenueSub = document.getElementById("mainVenueSubtitle");
  const mainVenueName = document.getElementById("mainVenueName");
  const mainVenueAddr = document.getElementById("mainVenueAddress");
  const mainVenueLink = document.getElementById("mainVenueMapLink");
  const venueQrImg = document.getElementById("venueQrImg");

  if (mainVenueSub) mainVenueSub.textContent = WEDDING_CONFIG.mainVenue.subtitle;
  if (mainVenueName) mainVenueName.textContent = WEDDING_CONFIG.mainVenue.name;
  if (mainVenueAddr) mainVenueAddr.textContent = WEDDING_CONFIG.mainVenue.address;
  if (mainVenueLink) mainVenueLink.href = WEDDING_CONFIG.mainVenue.mapsUrl;
  if (venueQrImg) {
    venueQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=092B22&data=${encodeURIComponent(WEDDING_CONFIG.mainVenue.mapsUrl)}`;
  }

  // Secondary Venues
  const secVenues = document.getElementById("secondaryVenuesList");
  if (secVenues) {
    secVenues.innerHTML = WEDDING_CONFIG.secondaryVenues.map((v) => `
      <div class="rounded-2xl bg-[#FCF9F2] p-4 sm:p-5 border border-goldAntique/45 shadow-sm flex items-start gap-3.5">
        <div class="w-9 h-9 rounded-full bg-crimsonAccent/10 text-crimsonAccent flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
        </div>
        <div>
          <h5 class="font-sans text-xs font-bold tracking-wider uppercase text-emeraldRoyal">${v.title}</h5>
          <p class="font-serif text-base text-stone-600 mt-0.5">${v.detail}</p>
        </div>
      </div>
    `).join("");
  }

  // Awaiting Hosts
  const awaitingHostsEl = document.getElementById("awaitingHosts");
  if (awaitingHostsEl) {
    awaitingHostsEl.innerHTML = WEDDING_CONFIG.awaitingHosts
      .map((host) => `<p>${host}</p>`)
      .join("");
  }

  // Compliments Pills
  const complimentsEl = document.getElementById("complimentsContainer");
  if (complimentsEl) {
    complimentsEl.innerHTML = WEDDING_CONFIG.complimentsList
      .map((name) => `
        <span class="px-4 py-1.5 rounded-full bg-[#FCF9F2] border border-goldAntique/60 text-emeraldRoyal font-serif text-base font-medium shadow-2xs hover:bg-emeraldRoyal hover:text-goldBright transition-colors">
          ${name}
        </span>
      `).join("");
  }

  // Contact Section
  const familySurnameEl = document.getElementById("familySurname");
  const contactMembersEl = document.getElementById("contactMembers");
  const contactAddrEl = document.getElementById("contactAddress");
  const contactPhonesEl = document.getElementById("contactPhones");

  if (familySurnameEl) familySurnameEl.textContent = WEDDING_CONFIG.familySurname;
  if (contactMembersEl) {
    contactMembersEl.innerHTML = WEDDING_CONFIG.contacts.members
      .map((m) => `<p>${m}</p>`)
      .join("");
  }
  if (contactAddrEl) contactAddrEl.textContent = WEDDING_CONFIG.contacts.address;
  if (contactPhonesEl) {
    contactPhonesEl.innerHTML = WEDDING_CONFIG.contacts.phones
      .map((ph) => `
        <a href="tel:${ph}" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emeraldRoyal/10 text-emeraldRoyal font-sans text-xs font-semibold hover:bg-emeraldRoyal hover:text-goldBright transition-colors">
          <span>📞</span> <span>${ph}</span>
        </a>
      `).join("");
  }

  observeRevealElements();
}

/**
 * =========================================================================
 * SEAL OPENING ANIMATION & FLOATING PETALS
 * =========================================================================
 */
function spawnParticlesOnSeal() {
  const container = document.getElementById("sealParticles");
  if (!container) return;
  for (let i = 0; i < 38; i++) {
    const dot = document.createElement("span");
    const size = Math.random() * 3 + 1.5;
    dot.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: #E5C47B;
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      opacity: ${Math.random() * 0.7 + 0.2};
      box-shadow: 0 0 6px #E5C47B;
    `;
    container.appendChild(dot);
  }
}

function launchRosePetals(count = 22) {
  const colors = ["#B91C1C", "#DC2626", "#E5C47B", "#D97706"];
  for (let i = 0; i < count; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    const size = Math.random() * 10 + 10;
    const color = colors[Math.floor(Math.random() * colors.length)];
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.animationDuration = `${Math.random() * 5 + 6}s`;
    petal.style.animationDelay = `${Math.random() * 2.5}s`;
    petal.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" opacity="0.8"><path d="M12 2C7 7 4 12 12 22C20 12 17 7 12 2Z"/></svg>`;
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 12000);
  }
}

const openSealBtn = document.getElementById("openSealBtn");
if (openSealBtn) {
  openSealBtn.addEventListener("click", () => {
    const overlay = document.getElementById("sealOverlay");
    const left = document.getElementById("curtainLeft");
    const right = document.getElementById("curtainRight");
    const content = document.getElementById("sealContent");
    const beam = document.getElementById("sunburstBeam");

    // Start music automatically on user tap
    weddingAudio.start();

    // Sunburst & Curtain Split
    if (beam) beam.style.opacity = "1";
    if (content) {
      content.style.opacity = "0";
      content.style.transform = "scale(1.08)";
    }

    setTimeout(() => {
      if (left) left.classList.add("curtain-open-left");
      if (right) right.classList.add("curtain-open-right");
      if (beam) beam.style.opacity = "0";
      launchRosePetals(26);
    }, 280);

    setTimeout(() => {
      if (overlay) overlay.style.display = "none";
    }, 1550);
  });
}

/**
 * =========================================================================
 * GOLD FOIL SCRATCH-TO-REVEAL CANVAS
 * =========================================================================
 */
function initScratchCard() {
  const canvas = document.getElementById("scratchCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  const w = rect.width || 270;
  const h = rect.height || 270;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  // Rich Gold Foil Gradient Fill
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#B88A3B");
  grad.addColorStop(0.3, "#EDD18A");
  grad.addColorStop(0.55, "#C5A059");
  grad.addColorStop(0.8, "#F5DF9E");
  grad.addColorStop(1, "#9B7129");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle Inner Gold Frame on Foil
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  // Text on Foil
  ctx.fillStyle = "#4A3208";
  ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SCRATCH TO REVEAL", w / 2, h / 2 - 4);

  ctx.font = "italic 22px 'Alex Brush', cursive";
  ctx.fillText("our special date", w / 2, h / 2 + 22);

  let isDrawing = false;
  let revealed = false;

  function getPos(e) {
    const bounds = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - bounds.left,
      y: clientY - bounds.top
    };
  }

  function scratch(e) {
    if (!isDrawing || revealed) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
    ctx.fill();
    checkRevealProgress();
  }

  function checkRevealProgress() {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentCount = 0;
    for (let i = 3; i < pixels.length; i += 32) {
      if (pixels[i] === 0) transparentCount++;
    }
    const ratio = transparentCount / (pixels.length / 32);
    if (ratio > 0.42 && !revealed) {
      revealed = true;
      canvas.style.opacity = "0";
      canvas.style.pointerEvents = "none";
      const hintEl = document.getElementById("scratchHint");
      if (hintEl) hintEl.textContent = "✦ Save The Date Revealed! ✦";
      launchRosePetals(16);
    }
  }

  canvas.addEventListener("mousedown", (e) => { isDrawing = true; scratch(e); });
  window.addEventListener("mouseup", () => { isDrawing = false; });
  canvas.addEventListener("mousemove", scratch);

  canvas.addEventListener("touchstart", (e) => { isDrawing = true; scratch(e); }, { passive: false });
  canvas.addEventListener("touchend", () => { isDrawing = false; });
  canvas.addEventListener("touchmove", scratch, { passive: false });
}

/**
 * =========================================================================
 * LIVE WEDDING COUNTDOWN TIMER
 * =========================================================================
 */
function startCountdown() {
  function tick() {
    const target = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const cdDays = document.getElementById("cdDays");
    const cdHours = document.getElementById("cdHours");
    const cdMins = document.getElementById("cdMins");
    const cdSecs = document.getElementById("cdSecs");

    if (cdDays) cdDays.textContent = String(days).padStart(2, "0");
    if (cdHours) cdHours.textContent = String(hours).padStart(2, "0");
    if (cdMins) cdMins.textContent = String(mins).padStart(2, "0");
    if (cdSecs) cdSecs.textContent = String(secs).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

/**
 * =========================================================================
 * LIGHTBOX & SCROLL REVEAL OBSERVER
 * =========================================================================
 */
function openLightbox(url, caption) {
  const modal = document.getElementById("lightboxModal");
  if (!modal) return;
  document.getElementById("lightboxImg").src = url;
  document.getElementById("lightboxCaption").textContent = caption;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function observeRevealElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal-up").forEach((el) => observer.observe(el));
}

/**
 * =========================================================================
 * QUICK CUSTOMIZE DRAWER LOGIC
 * =========================================================================
 */
function initCustomizerDrawer() {
  const drawer = document.getElementById("editorDrawer");
  const openBtn = document.getElementById("openEditorBtn");
  const closeBtn = document.getElementById("closeEditorBtn");

  if (!drawer || !openBtn || !closeBtn) return;

  openBtn.addEventListener("click", () => {
    document.getElementById("inpGroom").value = WEDDING_CONFIG.groomName;
    document.getElementById("inpBride").value = WEDDING_CONFIG.brideName;
    document.getElementById("inpInitials").value = WEDDING_CONFIG.coupleInitials;
    document.getElementById("inpHashtag").value = WEDDING_CONFIG.hashtag;
    document.getElementById("inpDisplayDate").value = WEDDING_CONFIG.displayDate;
    document.getElementById("inpDisplayDay").value = WEDDING_CONFIG.displayDay;
    document.getElementById("inpIsoDate").value = WEDDING_CONFIG.weddingDateISO;
    document.getElementById("inpHeroPhoto").value = WEDDING_CONFIG.heroPhotoUrl;
    document.getElementById("inpVenueName").value = WEDDING_CONFIG.mainVenue.name;
    document.getElementById("inpVenueAddr").value = WEDDING_CONFIG.mainVenue.address;
    document.getElementById("inpAudioUrl").value = WEDDING_CONFIG.audioUrl;

    drawer.classList.remove("hidden");
    drawer.classList.add("flex");
  });

  closeBtn.addEventListener("click", () => {
    drawer.classList.add("hidden");
    drawer.classList.remove("flex");
  });

  const applyBtn = document.getElementById("applyChangesBtn");
  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      WEDDING_CONFIG.groomName = document.getElementById("inpGroom").value.trim() || "Chandan";
      WEDDING_CONFIG.brideName = document.getElementById("inpBride").value.trim() || "Madhu";
      WEDDING_CONFIG.coupleInitials = document.getElementById("inpInitials").value.trim() || "M & C";
      WEDDING_CONFIG.hashtag = document.getElementById("inpHashtag").value.trim() || "#MadhuWedsChandan";
      WEDDING_CONFIG.displayDate = document.getElementById("inpDisplayDate").value.trim();
      WEDDING_CONFIG.displayDay = document.getElementById("inpDisplayDay").value.trim();
      WEDDING_CONFIG.weddingDateISO = document.getElementById("inpIsoDate").value.trim();
      WEDDING_CONFIG.heroPhotoUrl = document.getElementById("inpHeroPhoto").value.trim();
      WEDDING_CONFIG.mainVenue.name = document.getElementById("inpVenueName").value.trim();
      WEDDING_CONFIG.mainVenue.address = document.getElementById("inpVenueAddr").value.trim();
      WEDDING_CONFIG.audioUrl = document.getElementById("inpAudioUrl").value.trim();

      const dayPart = WEDDING_CONFIG.displayDate.split(" ")[0];
      if (!isNaN(parseInt(dayPart, 10))) {
        WEDDING_CONFIG.scratchDayNumber = dayPart;
        WEDDING_CONFIG.scratchMonthYear = WEDDING_CONFIG.displayDate.replace(dayPart, "").trim().toUpperCase();
      }

      renderWeddingPage();
      if (weddingAudio.isPlaying) {
        weddingAudio.stop();
        weddingAudio.start();
      }
      drawer.classList.add("hidden");
      drawer.classList.remove("flex");
    });
  }

  const downloadBtn = document.getElementById("downloadHtmlBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const htmlContent = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
      const blob = new Blob([htmlContent], { type: "text/html" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${WEDDING_CONFIG.brideName}-${WEDDING_CONFIG.groomName}-Wedding-Invitation.html`;
      link.click();
    });
  }
}

// Audio Button Toggle
const audioToggleBtn = document.getElementById("audioToggleBtn");
if (audioToggleBtn) {
  audioToggleBtn.addEventListener("click", () => {
    weddingAudio.toggle();
  });
}

// Initialize Everything on Load
window.addEventListener("load", () => {
  spawnParticlesOnSeal();
  renderWeddingPage();
  initScratchCard();
  startCountdown();
  initCustomizerDrawer();
});