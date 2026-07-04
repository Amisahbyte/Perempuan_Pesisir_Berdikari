/* ============================================================
   Perempuan Pesisir Berdikari — script.js
   Menangani seluruh interaktivitas situs:
   1. Menu hamburger (mobile)
   2. Header sticky + bayangan saat scroll
   3. Scrollspy (highlight menu aktif)
   4. Animasi "muncul" saat elemen masuk layar
   5. Validasi & simulasi pengiriman form pendaftaran
   6. Tombol kembali ke atas
   7. Widget "Tanya AI" — tanya jawab seputar pengolahan hasil laut
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initStickyHeader();
  initScrollSpy();
  initRevealOnScroll();
  initBackToTop();
  initSignupForm();
  initAiChatWidget();
});

/* ------------------------------------------------------------
   1. Menu hamburger untuk tampilan mobile
   ------------------------------------------------------------ */
function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Tutup menu otomatis setelah salah satu link diklik (mobile)
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ------------------------------------------------------------
   2. Header sticky mendapat bayangan saat halaman discroll
   ------------------------------------------------------------ */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ------------------------------------------------------------
   3. Scrollspy: menandai menu yang sesuai section aktif
   ------------------------------------------------------------ */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id], main[id]');
  const navLinkMap = new Map();

  document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    navLinkMap.set(id, link);
  });

  if (!sections.length || !navLinkMap.size) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navLinkMap.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinkMap.forEach((l) => l.classList.remove('active-link'));
          link.classList.add('active-link');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ------------------------------------------------------------
   4. Animasi elemen muncul perlahan saat masuk area layar
   ------------------------------------------------------------ */
function initRevealOnScroll() {
  const targets = document.querySelectorAll(
    '.card, .kartu-produk, .blok-kontak, .section-title, .signup-form, .table-wrap'
  );

  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}


// ==========================================
// Fitur: btn-baca untuk menampilkan teks tersembunyi di bawahnya
// ==========================================
const semuaTombol = document.querySelectorAll('.btn-baca');

semuaTombol.forEach(function(tombol) {
  tombol.addEventListener('click', function() {
    // Cari kartu induk terlebih dahulu agar tidak salah ambil teks
    const kartu = this.closest('.card');
    const teksTersembunyi = kartu.querySelector('.card-text');

    if (teksTersembunyi.classList.contains('show')) {
      teksTersembunyi.classList.remove('show');
      this.textContent = 'Baca selanjutnya';
    } else {
      teksTersembunyi.classList.add('show');
      this.textContent = 'Sembunyikan';
    }
  });
});

// ==========================================
// Fitur: Efek Mengetik (Typewriter)
// ==========================================
function typeWriterEffect(element, text, speed = 30) {
  let i = 0;
  element.textContent = "";
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
    }
  }, speed);
}

// Jalankan efek mengetik pada judul utama halaman
window.addEventListener("load", () => {
  const mainTitle = document.querySelector(".hero h1");
  if (mainTitle) {
    const originalText = mainTitle.textContent;
    typeWriterEffect(mainTitle, originalText, 40);
  }
});


/* ------------------------------------------------------------
   5. Tombol kembali ke atas
   ------------------------------------------------------------ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  btn.hidden = false; // biarkan CSS yang mengatur visibilitas via class "show"

  const onScroll = () => {
    btn.classList.toggle('show', window.scrollY > 400);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------
   6. Validasi & simulasi pengiriman form pendaftaran
   (Situs ini tidak punya server pendaftaran sungguhan,
   jadi kita simulasikan pengiriman di sisi klien)
   ------------------------------------------------------------ */
function initSignupForm() {
  const form = document.querySelector('.signup-form');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
  const trackSelect = document.getElementById('track');
  const nameError = document.getElementById('name-error');
  const phoneError = document.getElementById('phone-error');
  const successMsg = document.getElementById('formSuccess');

  function setFieldState(input, errorEl, message) {
    const field = input.closest('.field');
    if (message) {
      field.classList.add('field-invalid');
      errorEl.textContent = message;
    } else {
      field.classList.remove('field-invalid');
      errorEl.textContent = '';
    }
  }

  function validate() {
    let valid = true;

    if (!nameInput.value.trim()) {
      setFieldState(nameInput, nameError, 'Nama wajib diisi.');
      valid = false;
    } else {
      setFieldState(nameInput, nameError, '');
    }

    const phoneDigits = phoneInput.value.replace(/[^0-9]/g, '');
    if (phoneDigits.length < 9) {
      setFieldState(phoneInput, phoneError, 'Nomor WhatsApp minimal 9 digit.');
      valid = false;
    } else {
      setFieldState(phoneInput, phoneError, '');
    }

    return valid;
  }

  // Validasi langsung saat mengetik agar terasa interaktif
  nameInput.addEventListener('input', () => setFieldState(nameInput, nameError, ''));
  phoneInput.addEventListener('input', () => setFieldState(phoneInput, phoneError, ''));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      successMsg.hidden = true;
      return;
    }

    // Simulasi pengiriman (tidak ada backend pendaftaran di project ini)
    successMsg.hidden = false;
    form.reset();
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

/* ------------------------------------------------------------
   7. Widget "Tanya AI" — fitur tanya jawab & belajar
   ------------------------------------------------------------

   ALUR KERJA:
   1. Pengguna mengetik pertanyaan di kotak chat.
   2. script.js mengirim pertanyaan itu (fetch/POST) ke endpoint
      API di CONFIG.AI_API_ENDPOINT.
   3. Endpoint tersebut (server backend milikmu) meneruskan
      pertanyaan ke API AI (mis. Anthropic Claude API) beserta
      instruksi agar AI menjawab seputar topik pengolahan hasil
      laut.
   4. Server AI mengirim balik jawaban ke backend, lalu backend
      meneruskannya sebagai respons JSON ke browser.
   5. script.js menampilkan jawaban itu di jendela chat.

   PENTING — KEAMANAN API KEY:
   API key AI TIDAK BOLEH diletakkan di file JavaScript ini
   karena akan terlihat oleh siapa saja yang membuka source
   code situs. API key harus disimpan di server/backend
   (mis. Cloudflare Worker, Vercel Function, atau Node/Express)
   dan hanya backend itu yang boleh memanggil API AI.
   Contoh kode backend sederhana disertakan di file
   "server-contoh.js" pada folder project ini — silakan
   sesuaikan lalu deploy, kemudian ganti nilai
   CONFIG.AI_API_ENDPOINT di bawah ini dengan URL backend-mu.
   ------------------------------------------------------------ */

const CONFIG = {
  // Ganti dengan URL backend kamu sendiri, contoh:
  // 'https://ppb-ai-backend.contoh-domain.workers.dev/chat'
  AI_API_ENDPOINT: '/api/ai-chat',
  REQUEST_TIMEOUT_MS: 15000,
};

function initAiChatWidget() {
  const widget = document.getElementById('aiChatWidget');
  if (!widget) return;

  const toggleBtn = document.getElementById('aiChatToggle');
  const closeBtn = document.getElementById('aiChatClose');
  const panel = document.getElementById('aiChatPanel');
  const form = document.getElementById('aiChatForm');
  const input = document.getElementById('aiChatInput');
  const messages = document.getElementById('aiChatMessages');
  const sendBtn = document.getElementById('aiChatSend');

  const heroBtn = document.getElementById('heroAiBtn');
  const navBtn = document.getElementById('navAiBtn');

  function openPanel() {
    panel.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    input.focus();
  }

  function closePanel() {
    panel.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', () => {
    panel.hidden ? openPanel() : closePanel();
  });

  closeBtn.addEventListener('click', closePanel);

  [heroBtn, navBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openPanel();
      widget.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  });

  function addMessage(text, sender) {
    const bubble = document.createElement('div');
    bubble.className = `ai-msg ai-msg-${sender}`;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function addTypingIndicator() {
    const bubble = document.createElement('div');
    bubble.className = 'ai-msg ai-msg-typing';
    bubble.textContent = 'AI sedang mengetik…';
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;

    addMessage(question, 'user');
    input.value = '';
    sendBtn.disabled = true;

    const typingBubble = addTypingIndicator();

    try {
      const answer = await askAi(question);
      typingBubble.remove();
      addMessage(answer, 'bot');
    } catch (err) {
      typingBubble.remove();
      addMessage(fallbackAnswer(question), 'bot');
      console.warn('Gagal menghubungi API AI, memakai jawaban cadangan lokal:', err);
    } finally {
      sendBtn.disabled = false;
      input.focus();
    }
  });

  /* Mengirim pertanyaan ke backend AI (lihat catatan keamanan di atas) */
  async function askAi(question) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), CONFIG.REQUEST_TIMEOUT_MS);

    const response = await fetch(CONFIG.AI_API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        question,
        // Konteks ini membantu backend mengarahkan AI supaya jawabannya
        // relevan dengan topik pengolahan hasil laut & UMKM pesisir.
        context:
          'Kamu adalah asisten edukasi untuk program Perempuan Pesisir Berdikari. ' +
          'Jawab pertanyaan seputar pengolahan hasil laut (ikan asin, kerang, terasi, ' +
          'garam, pemasaran produk, dan kewirausahaan pesisir) dengan bahasa Indonesia ' +
          'yang sederhana, ramah, dan mudah dipraktikkan oleh ibu-ibu pesisir.',
      }),
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Server merespons dengan status ${response.status}`);
    }

    const data = await response.json();
    // Backend contoh diharapkan mengembalikan { answer: "..." }
    if (!data || !data.answer) {
      throw new Error('Format respons dari server tidak sesuai.');
    }
    return data.answer;
  }

  /* --------------------------------------------------------
     Jawaban cadangan (offline) — dipakai bila backend AI
     belum dipasang/tidak bisa diakses, supaya widget tetap
     terasa berguna sebagai sarana belajar dasar.
     -------------------------------------------------------- */
  function fallbackAnswer(question) {
    const q = question.toLowerCase();
    const kb = [
      {
        keywords: ['ikan asin', 'ikan kering'],
        answer:
          'Untuk ikan asin: bersihkan ikan segar dari sisik & isi perut, cuci bersih, lalu lumuri garam secara merata (perbandingan umum sekitar 1 bagian garam untuk 4-5 bagian ikan). Diamkan beberapa jam agar garam meresap, lalu jemur di tempat panas dan bersih sampai kering sempurna. Simpan di wadah kedap udara agar awet.',
      },
      {
        keywords: ['terasi', 'belacan'],
        answer:
          'Terasi dibuat dari udang rebon atau ikan kecil yang difermentasi. Cuci bahan, tiriskan, lalu tumbuk kasar dan campur sedikit garam. Jemur sebentar, tumbuk lagi hingga halus dan padat, bentuk sesuai selera, lalu jemur ulang sampai kering. Simpan di tempat tertutup rapat untuk mengurangi bau menyengat.',
      },
      {
        keywords: ['garam'],
        answer:
          'Garam laut sederhana dibuat dengan menjemur air laut yang sudah disaring hingga menguap dan tersisa kristal garam. Untuk garam beriodium, biasanya ditambahkan campuran iodium sesuai takaran standar kesehatan. Selalu gunakan wadah bersih agar hasil garam higienis.',
      },
      {
        keywords: ['kerang'],
        answer:
          'Kerang perlu direbus sebentar agar mudah dikupas, lalu daging kerang dicuci bersih dari pasir/kotoran. Setelah itu bisa diolah menjadi kerang kupas kering, keripik kerang, atau camilan lain. Pastikan proses pembersihan menyeluruh agar aman dikonsumsi.',
      },
      {
        keywords: ['kemas', 'kemasan', 'awet', 'simpan'],
        answer:
          'Agar produk hasil laut lebih awet: pastikan kadar air rendah (kering sempurna), gunakan kemasan kedap udara (plastik vakum atau toples rapat), simpan di tempat sejuk dan kering, serta beri label tanggal produksi supaya mudah dipantau.',
      },
      {
        keywords: ['pasar', 'jual', 'harga', 'promosi', 'pemasaran'],
        answer:
          'Untuk pemasaran sederhana: foto produk dengan pencahayaan alami memakai HP, tulis deskripsi singkat & jujur, tentukan harga dari total biaya bahan+kemasan ditambah keuntungan wajar, lalu tawarkan lewat status WhatsApp, grup warga, atau marketplace. Konsistensi kualitas adalah kunci pelanggan kembali membeli.',
      },
      {
        keywords: ['higien', 'bersih', 'aman', 'kesehatan'],
        answer:
          'Jaga kebersihan dengan mencuci tangan & alat sebelum mengolah, gunakan bahan baku yang masih segar, hindari kontak langsung tangan dengan produk jadi bila memungkinkan, dan simpan bahan mentah terpisah dari produk yang sudah matang/kering.',
      },
    ];

    const match = kb.find((item) => item.keywords.some((k) => q.includes(k)));

    if (match) {
      return `${match.answer}\n\n(Catatan: ini jawaban dasar offline karena server AI belum terhubung. Untuk jawaban yang lebih lengkap, hubungi tim kami lewat WhatsApp di bagian Kontak.)`;
    }

    return (
      'Maaf, asisten AI belum terhubung ke server saat ini, jadi saya belum bisa menjawab pertanyaan ini secara lengkap. ' +
      'Kamu bisa coba tanyakan hal seperti "cara membuat ikan asin", "cara membuat terasi", atau "tips pemasaran produk laut". ' +
      'Untuk pertanyaan lain, silakan hubungi tim kami langsung lewat WhatsApp di bagian Kontak ya! 🙏'
    );
  }
}
