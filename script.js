/* =========================================================
   LexFamilia Website Script
   Fitur: AOS, loading, navbar, active menu, counter, modal,
   FAQ, lightbox, dark mode, form validation, ripple, parallax
   ========================================================= */

'use strict';

// Inisialisasi AOS Animation
if (window.AOS) {
  AOS.init({
    once: false,
    duration: 850,
    easing: 'ease-out-cubic',
    offset: 85
  });
}

// Data materi untuk modal popup
const materialData = {
  hakikat: {
    icon: 'fa-solid fa-scale-balanced',
    title: 'Hakikat Hukum Keluarga Islam',
    body: `
      <p>Hukum keluarga Islam adalah bagian dari hukum Islam yang mengatur hubungan antaranggota keluarga, terutama hubungan suami istri, orang tua dan anak, serta kerabat. Aturan ini tidak hanya berbicara tentang sah atau tidaknya suatu pernikahan, tetapi juga mengatur tanggung jawab, hak, kewajiban, perlindungan, dan penyelesaian masalah dalam keluarga.</p>
      <h3>Pengertian</h3>
      <p>Secara sederhana, hukum keluarga Islam dapat dipahami sebagai seperangkat aturan yang bersumber dari ajaran Islam dan digunakan untuk mengatur kehidupan keluarga muslim. Di dalamnya terdapat nilai ibadah, tanggung jawab sosial, dan perlindungan terhadap martabat manusia.</p>
      <h3>Tujuan</h3>
      <p>Tujuan utamanya adalah membentuk keluarga yang tertib, adil, harmonis, dan sesuai dengan nilai Islam. Hukum keluarga Islam membantu setiap anggota keluarga memahami perannya sehingga hubungan rumah tangga tidak berjalan berdasarkan keinginan sepihak, tetapi berdasarkan prinsip keadilan dan tanggung jawab bersama.</p>
      <h3>Ruang Lingkup</h3>
      <ul>
        <li>Perkawinan, termasuk khitbah, akad nikah, mahar, dan pencatatan nikah.</li>
        <li>Hak dan kewajiban suami istri dalam kehidupan rumah tangga.</li>
        <li>Nafkah, tempat tinggal, pendidikan anak, dan perlindungan keluarga.</li>
        <li>Perceraian, rujuk, hak asuh anak, dan penyelesaian sengketa.</li>
        <li>Waris, wasiat, hibah, dan hubungan kekerabatan.</li>
      </ul>
      <h3>Dasar Hukum</h3>
      <p>Dasar hukum keluarga Islam bersumber dari Al-Qur'an, Hadis, ijtihad ulama, serta peraturan perundang-undangan yang berlaku di Indonesia. Dalam konteks Indonesia, hukum keluarga Islam juga berhubungan dengan Undang-Undang Perkawinan, Kompilasi Hukum Islam, dan praktik Peradilan Agama.</p>
      <h3>Contoh Penerapan</h3>
      <p>Contohnya dapat dilihat dalam kewajiban memberi nafkah, pemberian mahar, musyawarah dalam mengambil keputusan keluarga, pencatatan pernikahan, serta penyelesaian perceraian melalui pengadilan agar hak para pihak tetap terlindungi.</p>
      <h3>Kesimpulan</h3>
      <p>Hakikat hukum keluarga Islam adalah membimbing kehidupan keluarga agar berjalan sesuai nilai keimanan, keadilan, kasih sayang, dan tanggung jawab. Hukum ini menjadi pedoman penting agar keluarga tidak hanya sah secara hukum, tetapi juga kuat secara moral dan sosial.</p>
      <div class="note-box">Catatan: Materi ini bersifat edukatif dan ringkas, bukan pengganti nasihat hukum formal.</div>
    `
  },
  prinsip: {
    icon: 'fa-solid fa-hands-holding-circle',
    title: 'Prinsip-Prinsip Dasar Hukum Keluarga Islam',
    body: `
      <p>Hukum keluarga Islam tidak hanya memuat aturan teknis, tetapi juga dibangun atas prinsip moral yang kuat. Prinsip-prinsip ini menjadi dasar agar kehidupan keluarga berjalan secara seimbang dan manusiawi.</p>
      <h3>1. Keadilan</h3>
      <p>Keadilan berarti setiap anggota keluarga mendapatkan haknya secara proporsional dan tidak diperlakukan secara zalim. Dalam keluarga, keadilan terlihat ketika suami dan istri saling menghormati, tidak memaksakan kehendak, serta memperhatikan kebutuhan anak.</p>
      <p><strong>Contoh:</strong> keputusan tentang pendidikan anak dibahas bersama, bukan hanya ditentukan oleh satu pihak.</p>
      <h3>2. Musyawarah</h3>
      <p>Musyawarah adalah prinsip penting dalam mengambil keputusan keluarga. Dalam Islam, keluarga ideal tidak dibangun dengan sikap otoriter, tetapi dengan dialog, saling mendengar, dan mencari jalan terbaik.</p>
      <p><strong>Contoh:</strong> suami dan istri berdiskusi sebelum mengambil keputusan besar seperti pindah rumah, pekerjaan, atau pembagian tanggung jawab.</p>
      <h3>3. Kasih Sayang</h3>
      <p>Kasih sayang menjadi ruh kehidupan keluarga. Aturan hukum tidak boleh dipahami secara kaku tanpa memperhatikan kelembutan, empati, dan perlindungan terhadap perasaan anggota keluarga.</p>
      <p><strong>Contoh:</strong> orang tua menegur anak dengan cara mendidik, bukan mempermalukan atau menyakiti.</p>
      <h3>4. Tanggung Jawab</h3>
      <p>Setiap anggota keluarga memiliki tanggung jawab. Suami, istri, dan anak memiliki peran yang saling melengkapi. Tanggung jawab ini mencakup aspek ekonomi, pendidikan, akhlak, dan keharmonisan rumah tangga.</p>
      <p><strong>Contoh:</strong> orang tua bekerja sama mendampingi anak belajar dan membangun kebiasaan baik di rumah.</p>
      <h3>5. Kesetaraan Hak</h3>
      <p>Kesetaraan hak berarti suami dan istri sama-sama memiliki martabat sebagai manusia. Perbedaan peran tidak boleh dijadikan alasan untuk merendahkan salah satu pihak. Keduanya memiliki hak untuk dihormati, didengar, dan dilindungi.</p>
      <p><strong>Contoh:</strong> istri berhak menyampaikan pendapat dalam urusan keluarga, sedangkan suami juga berhak mendapatkan penghormatan dan dukungan.</p>
      <h3>6. Perlindungan Anak</h3>
      <p>Anak memiliki hak untuk hidup, tumbuh, mendapatkan kasih sayang, pendidikan, perlindungan, dan identitas yang jelas. Hukum keluarga Islam menempatkan anak sebagai amanah yang harus dijaga.</p>
      <p><strong>Contoh:</strong> setelah perceraian, kepentingan terbaik anak tetap harus menjadi pertimbangan utama dalam pengasuhan.</p>
    `
  },
  'hak-kewajiban': {
    icon: 'fa-solid fa-ring',
    title: 'Hak dan Kewajiban Suami Istri',
    body: `
      <p>Perkawinan dalam Islam merupakan ikatan yang kuat dan mengandung tanggung jawab. Suami dan istri tidak hanya memiliki hubungan emosional, tetapi juga hubungan hukum dan moral yang menuntut pemenuhan hak serta kewajiban.</p>
      <h3>Hak Istri</h3>
      <p>Istri berhak memperoleh mahar, nafkah sesuai kemampuan suami, perlakuan yang baik, perlindungan, tempat tinggal yang layak, dan penghormatan. Hak istri juga mencakup kesempatan untuk memperoleh pendidikan, berkembang, dan menyampaikan pendapat dalam keluarga.</p>
      <h3>Hak Suami</h3>
      <p>Suami berhak mendapatkan kerja sama, penghormatan, dan dukungan dalam membangun keluarga. Hak ini harus dijalankan dalam suasana saling menghormati, bukan dalam bentuk dominasi atau sikap sewenang-wenang.</p>
      <h3>Kewajiban Bersama</h3>
      <p>Suami dan istri berkewajiban menjaga kehormatan keluarga, saling membantu, mendidik anak, menyelesaikan masalah dengan baik, dan menciptakan suasana rumah yang aman. Kewajiban bersama ini menjadi dasar lahirnya keluarga yang kuat.</p>
      <h3>Mahar</h3>
      <p>Mahar adalah pemberian wajib dari suami kepada istri sebagai bentuk penghormatan dalam akad nikah. Mahar bukan harga diri perempuan, melainkan simbol kesungguhan dan tanggung jawab dalam pernikahan.</p>
      <h3>Nafkah</h3>
      <p>Nafkah mencakup kebutuhan pokok seperti makanan, pakaian, tempat tinggal, dan kebutuhan lain sesuai kemampuan. Pemenuhan nafkah harus dilakukan dengan tanggung jawab dan tidak boleh digunakan sebagai alat untuk menekan pasangan.</p>
      <h3>Pendidikan Anak</h3>
      <p>Pendidikan anak adalah kewajiban kedua orang tua. Pendidikan tidak hanya berarti sekolah, tetapi juga pembentukan iman, akhlak, sopan santun, tanggung jawab, dan kemampuan sosial.</p>
      <h3>Komunikasi</h3>
      <p>Komunikasi menjadi kunci penting dalam rumah tangga. Banyak konflik muncul karena kurangnya keterbukaan, salah paham, atau kebiasaan memendam masalah. Oleh karena itu, pasangan perlu membangun dialog yang jujur dan lembut.</p>
      <h3>Penyelesaian Konflik</h3>
      <p>Konflik keluarga sebaiknya diselesaikan melalui musyawarah, saling mendengar, dan menghindari kekerasan. Apabila konflik tidak dapat diselesaikan sendiri, bantuan pihak ketiga seperti keluarga, mediator, atau lembaga berwenang dapat dipertimbangkan.</p>
      <h3>Dalil yang Relevan</h3>
      <p>Al-Qur'an menggambarkan hubungan suami istri sebagai hubungan yang membawa ketenteraman, cinta, dan kasih sayang. Hadis Nabi juga menekankan pentingnya memperlakukan pasangan dengan baik. Dalil-dalil tersebut menunjukkan bahwa keluarga dalam Islam harus dibangun dengan tanggung jawab dan akhlak mulia.</p>
    `
  },
  sakinah: {
    icon: 'fa-solid fa-house-chimney-heart',
    title: 'Keluarga Sakinah, Mawaddah, Warahmah',
    body: `
      <p>Keluarga sakinah adalah keluarga yang menghadirkan ketenteraman, rasa aman, dan kenyamanan batin bagi anggotanya. Konsep ini sering dihubungkan dengan istilah mawaddah dan warahmah, yaitu cinta dan kasih sayang yang menjadi dasar kehidupan rumah tangga.</p>
      <h3>Pengertian Sakinah</h3>
      <p>Sakinah berarti ketenangan atau ketenteraman. Dalam keluarga, sakinah tampak ketika rumah menjadi tempat pulang yang aman, bukan tempat yang penuh tekanan atau ketakutan.</p>
      <h3>Mawaddah</h3>
      <p>Mawaddah dapat dipahami sebagai cinta yang aktif, yaitu cinta yang diwujudkan melalui perhatian, kesetiaan, penghargaan, dan usaha untuk membahagiakan pasangan serta keluarga.</p>
      <h3>Warahmah</h3>
      <p>Warahmah berarti kasih sayang yang lembut dan penuh empati. Dalam kehidupan keluarga, rahmah terlihat ketika pasangan tetap saling merawat, memaafkan, dan mendampingi dalam keadaan sulit.</p>
      <h3>Cara Mewujudkan</h3>
      <ul>
        <li>Menjalankan kewajiban agama dan membiasakan doa dalam keluarga.</li>
        <li>Membangun komunikasi yang jujur dan tidak menyakiti.</li>
        <li>Mengelola ekonomi keluarga secara terbuka.</li>
        <li>Menyelesaikan konflik dengan musyawarah dan kepala dingin.</li>
        <li>Memberi ruang untuk saling berkembang.</li>
      </ul>
      <h3>Peran Orang Tua</h3>
      <p>Orang tua menjadi teladan utama bagi anak. Sikap saling menghormati antara ayah dan ibu akan membentuk cara anak memahami cinta, tanggung jawab, dan keadilan.</p>
      <h3>Pendidikan Anak</h3>
      <p>Pendidikan anak dalam keluarga sakinah tidak hanya berorientasi pada prestasi, tetapi juga akhlak, empati, kemandirian, dan tanggung jawab sosial.</p>
      <h3>Contoh Nyata</h3>
      <p>Contoh keluarga sakinah dapat dilihat dari kebiasaan sederhana: saling meminta maaf, makan bersama, mendengarkan keluhan anak, berbagi tugas rumah, dan tidak merendahkan pasangan di depan orang lain.</p>
    `
  },
  peraturan: {
    icon: 'fa-solid fa-landmark',
    title: 'Peraturan Hukum Keluarga Islam di Indonesia',
    body: `
      <p>Di Indonesia, hukum keluarga Islam berada dalam hubungan antara norma agama dan hukum nasional. Karena itu, pembahasan hukum keluarga Islam tidak hanya melihat sumber ajaran Islam, tetapi juga peraturan negara yang mengatur perkawinan, perceraian, hak anak, dan kewarisan.</p>
      <h3>UU Nomor 1 Tahun 1974 tentang Perkawinan</h3>
      <p>Undang-Undang Nomor 1 Tahun 1974 menjadi salah satu dasar penting hukum perkawinan di Indonesia. Undang-undang ini mengatur pengertian perkawinan, syarat perkawinan, hak dan kewajiban suami istri, harta benda dalam perkawinan, putusnya perkawinan, serta kedudukan anak.</p>
      <h3>Perubahan melalui UU Nomor 16 Tahun 2019</h3>
      <p>Perubahan penting dalam UU Nomor 16 Tahun 2019 antara lain berkaitan dengan batas usia perkawinan. Perubahan ini memperkuat perlindungan terhadap anak dan mendorong kesiapan fisik, mental, sosial, serta pendidikan sebelum memasuki perkawinan.</p>
      <h3>Kompilasi Hukum Islam</h3>
      <p>Kompilasi Hukum Islam atau KHI adalah pedoman hukum Islam di Indonesia yang digunakan dalam lingkungan Peradilan Agama. KHI memuat ketentuan tentang perkawinan, kewarisan, dan perwakafan.</p>
      <h3>Peraturan terkait Peradilan Agama</h3>
      <p>Peradilan Agama memiliki kewenangan menangani perkara tertentu bagi umat Islam, seperti perkawinan, waris, wasiat, hibah, wakaf, zakat, infak, sedekah, dan ekonomi syariah. Dalam perkara keluarga, pengadilan berperan memberi kepastian hukum dan perlindungan hak para pihak.</p>
      <h3>Putusan Pengadilan Agama</h3>
      <p>Putusan Pengadilan Agama dapat berkaitan dengan perceraian, hak asuh anak, nafkah, harta bersama, dispensasi kawin, waris, dan perkara keluarga lainnya. Putusan tersebut menjadi bentuk penyelesaian hukum apabila musyawarah tidak berhasil.</p>
      <h3>Hak Anak</h3>
      <p>Anak berhak memperoleh identitas, pemeliharaan, pendidikan, nafkah, kasih sayang, dan perlindungan dari kekerasan. Dalam sengketa keluarga, kepentingan terbaik anak harus menjadi pertimbangan penting.</p>
      <h3>Perceraian, Hak Asuh, dan Waris</h3>
      <p>Perceraian merupakan jalan terakhir ketika rumah tangga tidak dapat dipertahankan. Setelah perceraian, persoalan hak asuh, nafkah anak, dan pembagian hak harus diselesaikan dengan memperhatikan hukum serta kemaslahatan. Dalam waris, hukum Islam mengatur pembagian harta peninggalan berdasarkan hubungan keluarga dan ketentuan yang berlaku.</p>
      <div class="note-box">Materi ini merupakan ringkasan edukatif. Untuk kasus nyata, sebaiknya berkonsultasi dengan pihak yang kompeten.</div>
    `
  },
  sengketa: {
    icon: 'fa-solid fa-people-arrows',
    title: 'Penyelesaian Sengketa Keluarga',
    body: `
      <p>Sengketa keluarga dapat muncul karena masalah komunikasi, ekonomi, pengasuhan anak, perbedaan prinsip, atau ketidakseimbangan pelaksanaan hak dan kewajiban. Hukum keluarga Islam mendorong penyelesaian yang beradab, adil, dan mengutamakan kemaslahatan.</p>
      <h3>Musyawarah</h3>
      <p>Musyawarah menjadi langkah awal yang penting. Pihak-pihak yang berselisih perlu duduk bersama, mendengarkan satu sama lain, dan mencari solusi tanpa saling menyalahkan secara berlebihan.</p>
      <h3>Mediasi Keluarga</h3>
      <p>Jika masalah sulit diselesaikan sendiri, keluarga dapat meminta bantuan pihak yang dipercaya. Pihak ketiga sebaiknya netral, bijak, dan mampu membantu meredakan emosi.</p>
      <h3>Konsultasi</h3>
      <p>Konsultasi kepada tokoh agama, konselor keluarga, mediator, atau ahli hukum dapat membantu keluarga memahami posisi masalah dan pilihan penyelesaian yang lebih tepat.</p>
      <h3>Jalur Pengadilan</h3>
      <p>Untuk perkara tertentu seperti perceraian, hak asuh, nafkah, atau waris, penyelesaian melalui pengadilan dapat diperlukan agar hak setiap pihak mendapatkan kepastian hukum.</p>
      <h3>Perlindungan Anak</h3>
      <p>Dalam sengketa keluarga, anak tidak boleh menjadi korban konflik. Kepentingan terbaik anak harus diperhatikan, termasuk kebutuhan emosional, pendidikan, kesehatan, dan hubungan yang sehat dengan orang tua.</p>
      <h3>Kesimpulan</h3>
      <p>Penyelesaian sengketa keluarga idealnya dilakukan secara bertahap: komunikasi, musyawarah, mediasi, konsultasi, lalu jalur hukum jika diperlukan. Tujuannya bukan sekadar memenangkan salah satu pihak, tetapi menjaga keadilan dan kemaslahatan keluarga.</p>
    `
  }
};

// Elemen global
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const darkToggle = document.getElementById('darkToggle');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section-observe');
const counters = document.querySelectorAll('.counter');

// Loading screen hilang setelah halaman dimuat
window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hide'), 700);
});

// Membuat partikel halus di hero
function createParticles() {
  const particleLayer = document.getElementById('particleLayer');
  if (!particleLayer) return;

  for (let i = 0; i < 34; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty('--duration', `${10 + Math.random() * 12}s`);
    particle.style.setProperty('--delay', `${Math.random() * 10}s`);
    particle.style.opacity = String(0.22 + Math.random() * 0.48);
    particleLayer.appendChild(particle);
  }
}
createParticles();

// Navbar mobile
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
  const icon = hamburger.querySelector('i');
  icon.className = navMenu.classList.contains('show') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show');
    hamburger.querySelector('i').className = 'fa-solid fa-bars';
  });
});

// Dark mode dengan localStorage
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  darkToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

const savedTheme = localStorage.getItem('lexfamilia-theme') || 'light';
applyTheme(savedTheme);

darkToggle.addEventListener('click', () => {
  const newTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
  localStorage.setItem('lexfamilia-theme', newTheme);
  applyTheme(newTheme);
});

// Scroll behavior: navbar, progress bar, back to top, parallax, active menu
function handleScroll() {
  const y = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (y / docHeight) * 100 : 0;

  navbar.classList.toggle('scrolled', y > 60);
  backToTop.classList.toggle('show', y > 550);
  scrollProgress.style.width = `${progress}%`;

  const hero = document.querySelector('.hero');
  if (hero && y < window.innerHeight * 1.4) {
    hero.style.backgroundPosition = `center ${y * 0.25}px`;
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Active navbar berdasarkan section yang sedang terlihat
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.getAttribute('id');
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  });
}, {
  rootMargin: '-45% 0px -45% 0px',
  threshold: 0
});

sections.forEach(section => activeObserver.observe(section));

// Counter statistik berjalan ketika hero terlihat
let counterStarted = false;
function startCounters() {
  if (counterStarted) return;
  counterStarted = true;

  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    const duration = 1350;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(eased * target).toString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toString();
      }
    }

    requestAnimationFrame(update);
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) startCounters();
}, { threshold: 0.35 });
counterObserver.observe(document.querySelector('.hero-stats'));

// Hero parallax dengan gerakan mouse, hanya untuk layar besar
const lawOrbit = document.getElementById('lawOrbit');
const hero = document.querySelector('.hero');
if (lawOrbit && hero) {
  hero.addEventListener('mousemove', (event) => {
    if (window.innerWidth < 900) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 24;
    const y = (event.clientY / window.innerHeight - 0.5) * 24;
    lawOrbit.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  });

  hero.addEventListener('mouseleave', () => {
    lawOrbit.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// Ripple effect untuk tombol dan kartu materi
function addRipple(event) {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement('span');

  ripple.className = 'ripple';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;

  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
}

document.querySelectorAll('.btn, .material-card').forEach(el => {
  el.addEventListener('click', addRipple);
});

// Custom scroll reveal ringan
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Modal Materi
const materialModal = document.getElementById('materialModal');
const modalIcon = document.getElementById('modalIcon');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function openMaterialModal(key) {
  const data = materialData[key];
  if (!data) return;

  modalIcon.innerHTML = `<i class="${data.icon}"></i>`;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = data.body;
  materialModal.classList.add('show');
  materialModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeMaterialModal() {
  materialModal.classList.remove('show');
  materialModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('.material-card').forEach(card => {
  card.addEventListener('click', () => openMaterialModal(card.dataset.modal));
});

document.querySelectorAll('[data-close-modal]').forEach(button => {
  button.addEventListener('click', closeMaterialModal);
});

// FAQ accordion, hanya satu terbuka
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    faqItems.forEach(other => {
      if (other !== item) other.classList.remove('open');
    });
    item.classList.toggle('open');
  });
});

// Gallery Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

function openLightbox(src, title) {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxCaption.textContent = title;
  lightbox.classList.add('show');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeLightbox() {
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  setTimeout(() => { lightboxImg.src = ''; }, 260);
}

document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('click', () => openLightbox(card.dataset.img, card.dataset.title));
});

document.querySelectorAll('[data-close-lightbox]').forEach(button => {
  button.addEventListener('click', closeLightbox);
});

// Tutup modal/lightbox dengan tombol Escape
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMaterialModal();
    closeLightbox();
  }
});

// Validasi form kontak
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const messageInput = document.getElementById('messageInput');
const toast = document.getElementById('toast');

function setFieldError(input, message) {
  const label = input.closest('label');
  const error = label.querySelector('.error-message');
  label.classList.add('error');
  error.textContent = message;
}

function clearFieldError(input) {
  const label = input.closest('label');
  const error = label.querySelector('.error-message');
  label.classList.remove('error');
  error.textContent = '';
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

[nameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener('input', () => clearFieldError(input));
});

function showToast(message) {
  toast.querySelector('span').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3300);
}

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  let valid = true;
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name) {
    setFieldError(nameInput, 'Nama tidak boleh kosong.');
    valid = false;
  }

  if (!email) {
    setFieldError(emailInput, 'Email tidak boleh kosong.');
    valid = false;
  } else if (!isEmailValid(email)) {
    setFieldError(emailInput, 'Format email belum valid.');
    valid = false;
  }

  if (!message) {
    setFieldError(messageInput, 'Pesan tidak boleh kosong.');
    valid = false;
  }

  if (!valid) return;

  contactForm.reset();
  showToast('Pesan berhasil dikirim secara simulasi.');
});
