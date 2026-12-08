/* =========================================================
   1. STICKY HEADER & HERO IMAGE PARALLAX
   ========================================================= */
const siteHeader = document.getElementById('siteHeader');
const heroParallaxImg = document.getElementById('heroParallaxImg');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 40) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }

  if (heroParallaxImg && scrollY < 900) {
    heroParallaxImg.style.transform = `translateY(${scrollY * 0.12}px) scale(1.04)`;
  }
}, { passive: true });

/* =========================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================= */
const mobileToggle = document.getElementById('mobileToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileToggle.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
});

mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  });
});

/* =========================================================
   3. SCROLL-SCRUBBED WORD-BY-WORD REVEAL
   ========================================================= */
const scrubParagraph = document.getElementById('scrubParagraph');
if (scrubParagraph) {
  const words = scrubParagraph.textContent.trim().split(/\s+/);
  scrubParagraph.innerHTML = words
    .map((word) => `<span class="scrub-word">${word}</span>`)
    .join(' ');

  const wordSpans = scrubParagraph.querySelectorAll('.scrub-word');

  const updateScrub = () => {
    const rect = scrubParagraph.getBoundingClientRect();
    const viewH = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (viewH * 0.82 - rect.top) / (rect.height + viewH * 0.35)));
    const litCount = Math.floor(progress * wordSpans.length);

    wordSpans.forEach((span, index) => {
      if (index <= litCount) {
        span.classList.add('lit');
      } else {
        span.classList.remove('lit');
      }
    });
  };

  window.addEventListener('scroll', updateScrub, { passive: true });
  updateScrub();
}

/* =========================================================
   4. TUNNEL PARALLAX STICKY ZOOM (CASA MOMO SIGNATURE)
   ========================================================= */
const tunnelSection = document.querySelector('.tunnel-section');
const tunnelBox = document.getElementById('tunnelBox');

const updateTunnelZoom = () => {
  if (!tunnelSection || !tunnelBox || window.innerWidth <= 768) return;
  const rect = tunnelSection.getBoundingClientRect();
  const scrollableDistance = rect.height - window.innerHeight;
  if (scrollableDistance <= 0) return;

  const progress = Math.min(1, Math.max(0, -rect.top / scrollableDistance));
  const scale = 0.76 + progress * 0.24;
  const radius = Math.max(0, 28 * (1 - progress));

  tunnelBox.style.transform = `scale(${scale.toFixed(4)})`;
  tunnelBox.style.borderRadius = `${radius.toFixed(1)}px`;
};

window.addEventListener('scroll', updateTunnelZoom, { passive: true });
window.addEventListener('resize', updateTunnelZoom);
updateTunnelZoom();

/* =========================================================
   5. INTERACTIVE MENU FILTERING & JAIN TOGGLE
   ========================================================= */
const filterBtns = document.querySelectorAll('.filter-btn');
const jainToggle = document.getElementById('jainToggle');
const menuCards = document.querySelectorAll('.menu-card');

let activeCategory = 'all';
let jainOnly = false;

const filterMenu = () => {
  menuCards.forEach((card) => {
    const cat = card.dataset.category;
    const isJain = card.dataset.jain === 'true';
    const matchesCat = activeCategory === 'all' || cat === activeCategory;
    const matchesJain = !jainOnly || isJain;

    if (matchesCat && matchesJain) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
};

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.filter;
    filterMenu();
  });
});

jainToggle.addEventListener('click', () => {
  jainOnly = !jainOnly;
  jainToggle.classList.toggle('active', jainOnly);
  jainToggle.setAttribute('aria-pressed', String(jainOnly));
  filterMenu();
});

/* =========================================================
   6. ACCORDION FAQ
   ========================================================= */
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach((item) => {
  const trigger = item.querySelector('.accordion-trigger');
  const content = item.querySelector('.accordion-content');

  if (item.classList.contains('active')) {
    content.style.maxHeight = content.scrollHeight + 'px';
  }

  trigger.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');

    accordionItems.forEach((other) => {
      other.classList.remove('active');
      other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      other.querySelector('.accordion-content').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('active');
      trigger.setAttribute('aria-expanded', 'true');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
});

/* =========================================================
   7. INTERSECTION OBSERVER FOR REVEAL-UP ELEMENTS
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal-up');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* =========================================================
   8. CUSTOM CURSOR FOLLOWER ON CARDS
   ========================================================= */
const cursorFollower = document.getElementById('cursorFollower');
const cursorTargets = document.querySelectorAll('[data-cursor]');

if (cursorFollower) {
  window.addEventListener('mousemove', (e) => {
    cursorFollower.style.left = `${e.clientX}px`;
    cursorFollower.style.top = `${e.clientY}px`;
  }, { passive: true });

  cursorTargets.forEach((target) => {
    target.addEventListener('mouseenter', () => {
      cursorFollower.textContent = target.dataset.cursor || 'View';
      cursorFollower.classList.add('active');
    });
    target.addEventListener('mouseleave', () => {
      cursorFollower.classList.remove('active');
    });
  });
}

/* =========================================================
   9. TABLE RESERVATION MODAL & WHATSAPP HANDOFF
   ========================================================= */
const reserveModal = document.getElementById('reserveModal');
const openReserveBtns = document.querySelectorAll('.open-reserve-modal');
const closeModalBtn = document.getElementById('closeModalBtn');
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');
const bookingDateInput = document.getElementById('bookingDate');

if (bookingDateInput) {
  const today = new Date().toISOString().split('T')[0];
  bookingDateInput.value = today;
  bookingDateInput.min = today;
}

openReserveBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    reserveModal.classList.add('open');
  });
});

closeModalBtn.addEventListener('click', () => {
  reserveModal.classList.remove('open');
});

reserveModal.addEventListener('click', (e) => {
  if (e.target === reserveModal) {
    reserveModal.classList.remove('open');
  }
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const outlet = document.getElementById('outletSelect').value;
  const guests = document.getElementById('guestCount').value;
  const date = document.getElementById('bookingDate').value;
  const time = document.getElementById('bookingTime').value;

  bookingSuccess.style.display = 'block';
  bookingSuccess.innerHTML = `
    <strong>Reservation Request Logged!</strong><br/>
    Thank you, <strong>${name}</strong>. Your table for <strong>${guests}</strong> at <strong>${outlet}</strong> on <strong>${date}</strong> (${time}) has been queued. Our desk will confirm shortly at +91 85959xxxxx.
  `;
});