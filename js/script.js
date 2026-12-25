/* ==========================================================================
   Ketut Sumantre — Portfolio Interactions & Reference Animations
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ------------------------------------------------------------------------
     Inline SVG Project Mockups (set `img` on a project to use real photos)
     ------------------------------------------------------------------------ */
  const mockups = {
    coffeeApp: `
      <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coffee Shop Web App preview">
        <defs>
          <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1b1410"/><stop offset="100%" stop-color="#3a261a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#bg1)"/>
        <rect x="20" y="18" width="360" height="184" rx="12" fill="#0f172a" fill-opacity=".88" stroke="#f59e0b" stroke-opacity=".28"/>
        <circle cx="38" cy="34" r="4" fill="#ef4444"/><circle cx="52" cy="34" r="4" fill="#f59e0b"/><circle cx="66" cy="34" r="4" fill="#22c55e"/>
        <rect x="90" y="29" width="110" height="10" rx="5" fill="#334155"/>
        <rect x="315" y="27" width="48" height="14" rx="7" fill="#f59e0b"/>
        <rect x="32" y="54" width="66" height="134" rx="8" fill="#1e293b"/>
        <rect x="40" y="66" width="50" height="9" rx="4" fill="#f59e0b"/>
        <rect x="40" y="84" width="42" height="7" rx="3.5" fill="#475569"/>
        <rect x="40" y="99" width="46" height="7" rx="3.5" fill="#475569"/>
        <rect x="40" y="114" width="38" height="7" rx="3.5" fill="#475569"/>
        <rect x="110" y="54" width="80" height="62" rx="8" fill="#1e293b"/>
        <circle cx="150" cy="77" r="14" fill="#78350f"/><circle cx="150" cy="77" r="9" fill="#d97706"/>
        <rect x="122" y="98" width="56" height="6" rx="3" fill="#e2e8f0"/>
        <rect x="200" y="54" width="80" height="62" rx="8" fill="#1e293b"/>
        <circle cx="240" cy="77" r="14" fill="#451a03"/><circle cx="240" cy="77" r="9" fill="#b45309"/>
        <rect x="212" y="98" width="56" height="6" rx="3" fill="#e2e8f0"/>
        <rect x="290" y="54" width="76" height="62" rx="8" fill="#1e293b"/>
        <circle cx="328" cy="77" r="14" fill="#5b3416"/><circle cx="328" cy="77" r="9" fill="#fbbf24"/>
        <rect x="302" y="98" width="52" height="6" rx="3" fill="#e2e8f0"/>
        <rect x="110" y="128" width="256" height="60" rx="8" fill="#1e293b"/>
        <rect x="124" y="142" width="90" height="8" rx="4" fill="#cbd5e1"/>
        <rect x="124" y="156" width="140" height="6" rx="3" fill="#64748b"/>
        <rect x="292" y="147" width="60" height="24" rx="7" fill="#f59e0b"/>
        <text x="322" y="163" font-family="monospace" font-size="9" font-weight="700" fill="#1c1917" text-anchor="middle">ORDER</text>
      </svg>`,
    cinemaApp: `
      <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cinema Management System preview">
        <rect width="400" height="220" fill="#060f28"/>
        <rect x="20" y="18" width="360" height="184" rx="12" fill="#0a1430" stroke="#3b82f6" stroke-opacity=".35"/>
        <path d="M56 50 Q168 30 280 50" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" fill="none"/>
        <text x="168" y="64" font-family="monospace" font-size="9" fill="#93c5fd" text-anchor="middle" letter-spacing="2">SCREEN</text>
        <g transform="translate(64,78)">
          <rect x="0" y="0" width="22" height="18" rx="4" fill="#1e293b"/><rect x="28" y="0" width="22" height="18" rx="4" fill="#1e293b"/>
          <rect x="56" y="0" width="22" height="18" rx="4" fill="#334155"/><rect x="96" y="0" width="22" height="18" rx="4" fill="#2f6bff"/>
          <rect x="124" y="0" width="22" height="18" rx="4" fill="#2f6bff"/><rect x="152" y="0" width="22" height="18" rx="4" fill="#1e293b"/>
          <rect x="0" y="26" width="22" height="18" rx="4" fill="#1e293b"/><rect x="28" y="26" width="22" height="18" rx="4" fill="#334155"/>
          <rect x="56" y="26" width="22" height="18" rx="4" fill="#334155"/><rect x="96" y="26" width="22" height="18" rx="4" fill="#38bdf8"/>
          <rect x="124" y="26" width="22" height="18" rx="4" fill="#38bdf8"/><rect x="152" y="26" width="22" height="18" rx="4" fill="#38bdf8"/>
          <rect x="0" y="52" width="22" height="18" rx="4" fill="#1e293b"/><rect x="28" y="52" width="22" height="18" rx="4" fill="#1e293b"/>
          <rect x="56" y="52" width="22" height="18" rx="4" fill="#2f6bff"/><rect x="96" y="52" width="22" height="18" rx="4" fill="#334155"/>
          <rect x="124" y="52" width="22" height="18" rx="4" fill="#1e293b"/><rect x="152" y="52" width="22" height="18" rx="4" fill="#1e293b"/>
          <rect x="0" y="78" width="22" height="18" rx="4" fill="#334155"/><rect x="28" y="78" width="22" height="18" rx="4" fill="#334155"/>
          <rect x="96" y="78" width="22" height="18" rx="4" fill="#2f6bff"/><rect x="124" y="78" width="22" height="18" rx="4" fill="#2f6bff"/>
        </g>
        <rect x="286" y="42" width="78" height="142" rx="9" fill="#132145" stroke="#3b82f6" stroke-opacity=".35"/>
        <rect x="298" y="56" width="54" height="8" rx="4" fill="#e2e8f0"/>
        <rect x="298" y="70" width="38" height="6" rx="3" fill="#60a5fa"/>
        <line x1="298" y1="88" x2="352" y2="88" stroke="#334155" stroke-dasharray="3 3"/>
        <rect x="298" y="98" width="46" height="6" rx="3" fill="#94a3b8"/>
        <rect x="298" y="110" width="54" height="6" rx="3" fill="#94a3b8"/>
        <rect x="298" y="148" width="54" height="22" rx="6" fill="#2f6bff"/>
        <text x="325" y="162" font-family="monospace" font-size="8.5" font-weight="700" fill="#fff" text-anchor="middle">BOOK</text>
      </svg>`,
    coffeeWeb: `
      <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coffee Shop Website preview">
        <rect width="400" height="220" fill="#0f2922"/>
        <rect x="22" y="24" width="286" height="172" rx="10" fill="#f8fafc"/>
        <rect x="22" y="24" width="286" height="22" rx="10" fill="#e2e8f0"/>
        <circle cx="36" cy="35" r="3.5" fill="#94a3b8"/><circle cx="48" cy="35" r="3.5" fill="#94a3b8"/>
        <rect x="34" y="56" width="262" height="72" rx="8" fill="#134e3a"/>
        <rect x="48" y="72" width="118" height="11" rx="4" fill="#fff"/>
        <rect x="48" y="89" width="90" height="6" rx="3" fill="#a7f3d0"/>
        <rect x="48" y="102" width="54" height="15" rx="5" fill="#f59e0b"/>
        <circle cx="242" cy="92" r="24" fill="#fef3c7"/><circle cx="242" cy="92" r="16" fill="#78350f"/>
        <rect x="34" y="138" width="80" height="46" rx="6" fill="#e2e8f0"/>
        <rect x="125" y="138" width="80" height="46" rx="6" fill="#e2e8f0"/>
        <rect x="216" y="138" width="80" height="46" rx="6" fill="#e2e8f0"/>
        <rect x="292" y="64" width="86" height="138" rx="14" fill="#0f172a" stroke="#6ee7b7" stroke-opacity=".55" stroke-width="2"/>
        <rect x="300" y="82" width="70" height="42" rx="6" fill="#134e3a"/>
        <circle cx="335" cy="103" r="12" fill="#78350f" stroke="#fef3c7" stroke-width="3"/>
        <rect x="300" y="132" width="70" height="24" rx="5" fill="#1e293b"/>
        <rect x="300" y="162" width="70" height="24" rx="5" fill="#1e293b"/>
      </svg>`
  };

  /* ------------------------------------------------------------------------
     Bilingual Content Dictionary (EN / ID)
     ------------------------------------------------------------------------ */
  const data = {
    en: {
      ui: {
        'nav.home': 'Home', 'nav.about': 'About', 'nav.portfolio': 'Portfolio', 'nav.contact': 'Contact',
        'intro.welcome': 'WELCOME TO MY', 'intro.portfolio': 'PORTFOLIO', 'intro.scroll': 'Scroll to explore',
        'about.title': 'About Me', 'about.greet': 'Hi, I’m', 'about.role': 'Informatics Engineering · Software Engineering',
        'about.cv': 'View CV',
        'about.bio': 'As a fifth-semester Informatics Engineering student at Universitas Pancasila specializing in Software Engineering (GPA 3.79 / 4.00), I focus on building web and full-stack applications that are clean, structured, and impactful.',
        'about.projects': 'View Projects',
        'edu.title': 'Education', 'edu.date': '2024 – Present', 'edu.degree': 'Bachelor of Informatics Engineering',
        'edu.sub': 'Software Engineering Specialization · GPA 3.79 / 4.00',
        'edu.courses': 'Relevant coursework: Software Engineering, Web Programming, Object-Oriented Programming, Algorithms & Data Structures, and Database Systems.',
        'stats.gpa': 'GPA / 4.00', 'stats.mentored': 'Mentored', 'stats.skills': 'Tech Skills',
        'exp.title': 'Experience',
        'folders.projects': 'Projects', 'folders.skills': 'Skills', 'folders.leadership': 'Leadership',
        'port.title': 'Portfolio',
        'tabs.projects': 'Projects', 'tabs.skills': 'Skills', 'tabs.leadership': 'Leadership',
        'contact.bigTitle': 'Get in Touch', 'contact.title': 'Contact',
        'contact.sub': 'Interested in collaborating or have an internship opportunity? Feel free to send a message.',
        'contact.nameLabel': 'Your Name', 'contact.namePh': 'Your Name',
        'contact.emailLabel': 'Your Email', 'contact.emailPh': 'Your Email',
        'contact.msgLabel': 'Your Message', 'contact.msgPh': 'Your Message',
        'contact.send': 'Send Message', 'contact.findTitle': 'Find Me',
        'notes.title': 'Leave a Note', 'notes.nameLabel': 'Name', 'notes.namePh': 'Enter your name',
        'notes.msgLabel': 'Message', 'notes.msgPh': 'Write a note or feedback here...',
        'notes.send': 'Post Note', 'notes.listTitle': 'Comments',
        'notes.localHint': 'Saved locally in your browser (demo guestbook without backend).',
        'notes.empty': 'No notes yet. Be the first to say hi!',
        'btn.details': 'Details', 'modal.highlights': 'Key Highlights', 'modal.tech': 'Tech Stack',
        'modal.open': 'Open Project', 'modal.soon': 'Repository & demo link coming soon',
        'lang.title': 'Languages', 'lang.sub': 'Spoken & written communication',
        'lang.id': 'Native / Fluent', 'lang.en': 'Basic Working Proficiency',
        'toast.copied': 'Copied to clipboard!', 'toast.formErr': 'Please fill in all fields properly.',
        'toast.mail': 'Opening your email app…', 'toast.noteAdded': 'Note posted!'
      },
      timeline: [
        { role: 'Teaching Assistant — Informatics Engineering', org: 'Universitas Pancasila', period: 'Aug 2025 – Present', desc: 'Mentored 100+ students across Algorithms & Programming, Data Structures (linked lists, trees, graphs), and OOP. Ran weekly code review, debugging, and office hours.' },
        { role: 'Vice Chairman', org: 'IMATIKA, Universitas Pancasila', period: '2026 – Present', desc: 'Support executive operations, strategic planning, cross-division coordination, and collaborations with faculty and external partners.' },
        { role: 'Event Coordinator', org: 'PKKMB 2026, University Level', period: '2026', desc: 'Led event concept, scheduling, and cross-division execution for the university-wide new student orientation.' },
        { role: 'Project Leader', org: 'Techno IT 2026, IMATIKA', period: '2026', desc: 'Directed planning, budgeting, committee workflow, and external partnerships for the flagship IT program.' },
        { role: 'Event Chairman', org: 'MAKRAB 2026, UKM KMHD KMUP', period: '2026', desc: 'Led the organizing committee for the annual gathering strengthening member solidarity and teamwork.' }
      ],
      projects: [
        {
          t: 'Coffee Shop Website', r: 'Front-End Developer', tech: ['HTML5', 'CSS3', 'JavaScript'],
          img: 'assets/images/coffe-web/coffee-web-1.jpg',
          images: [
            'assets/images/coffe-web/coffee-web-1.jpg',
            'assets/images/coffe-web/coffee-web-2.jpg',
            'assets/images/coffe-web/coffee-web-3.jpg',
            'assets/images/coffe-web/coffee-web-4.jpg'
          ],
          url: 'https://github.com/kttsumantre/project-teori-dw-coffebean.git', mockup: 'coffeeWeb',
          d: 'Responsive coffee shop showcase website built from scratch for desktop and mobile.',
          p: ['Interactive menu display using semantic HTML5, CSS3 & JS', 'Responsive navigation across desktop and mobile screens']
        },
        {
          t: 'Cinema Management System', r: 'Desktop Developer', tech: ['Java', 'JavaFX'],
          img: 'assets/images/cinema-app-1.jpg',
          images: ['assets/images/cinema-app-1.jpg', 'assets/images/cinema-app-2.jpg'],
          url: '', mockup: 'cinemaApp',
          d: 'Interactive desktop system for film scheduling, seat selection, and ticket pricing.',
          p: ['Interactive seat picker and ticket pricing logic', 'Film scheduling structured with OOP principles', 'Clean graphical user interface built with JavaFX']
        },
        {
          t: 'Coffee Shop Website', r: 'Front-End Developer', tech: ['HTML5', 'CSS3', 'JavaScript'],
          img: 'assets/images/coffee-web-1.jpg',
          images: ['assets/images/coffee-web-1.jpg', 'assets/images/coffee-web-2.jpg'],
          url: '', mockup: 'coffeeWeb',
          d: 'Responsive coffee shop showcase website built from scratch for desktop and mobile.',
          p: ['Interactive menu display using semantic HTML5, CSS3 & JS', 'Responsive navigation across desktop and mobile screens']
        }
      ],
      skills: [
        { name: 'Programming Languages', icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>', items: ['PHP', 'Java', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3', 'C++'] },
        { name: 'Frameworks & Libraries', icon: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>', items: ['Laravel', 'JavaFX', 'Bootstrap', 'Tailwind CSS'] },
        { name: 'Tools & Version Control', icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', items: ['Git', 'GitHub', 'MySQL', 'Postman', 'VS Code'] }
      ],
      leadership: [
        { tag: 'Executive', role: 'Vice Chairman', org: 'IMATIKA, Universitas Pancasila', period: '2026 – Present', desc: 'Overseeing operations, strategic planning, and faculty/partner collaboration.' },
        { tag: 'Orientation', role: 'Event Coordinator', org: 'PKKMB 2026, University Level', period: '2026', desc: 'Designed concept, rundown, and execution for university-wide student orientation.' },
        { tag: 'Flagship IT', role: 'Project Leader', org: 'Techno IT 2026, IMATIKA', period: '2026', desc: 'Led planning, budgeting, committee workflow, and external partnerships.' },
        { tag: 'Annual Event', role: 'Event Chairman', org: 'MAKRAB 2026, UKM KMHD KMUP', period: '2026', desc: 'Directed annual gathering focused on member bonding and solidarity.' }
      ],
      polaroids: [
        { title: 'Teaching Asst.', sub: '100+ Students', code: 'DSA & OOP', img: 'assets/images/polaroid-1.jpg', bg: 'linear-gradient(135deg,#1d4ed8,#0f172a)', rot: '-5deg', off: '10px' },
        { title: 'IMATIKA 2026', sub: 'Vice Chairman', code: 'LEADERSHIP', img: 'assets/images/polaroid-2.jpg', bg: 'linear-gradient(135deg,#0f766e,#111827)', rot: '3deg', off: '-8px' },
        { title: 'Techno IT 2026', sub: 'Project Leader', code: 'FLAGSHIP', img: 'assets/images/polaroid-3.jpg', bg: 'linear-gradient(135deg,#b45309,#1c1917)', rot: '-2deg', off: '14px' },
        { title: 'PKKMB 2026', sub: 'Event Coordinator', code: 'CAMPUS', img: 'assets/images/polaroid-4.jpg', bg: 'linear-gradient(135deg,#be123c,#1f2937)', rot: '4deg', off: '-4px' },
        { title: 'MAKRAB 2026', sub: 'Event Chairman', code: 'GATHERING', img: 'assets/images/polaroid-5.jpg', bg: 'linear-gradient(135deg,#6d28d9,#1e1b4b)', rot: '-3deg', off: '8px' }
      ]
    },
    id: {
      ui: {
        'nav.home': 'Beranda', 'nav.about': 'Tentang', 'nav.portfolio': 'Portofolio', 'nav.contact': 'Kontak',
        'intro.welcome': 'SELAMAT DATANG DI', 'intro.portfolio': 'PORTOFOLIO', 'intro.scroll': 'Gulir ke bawah',
        'about.title': 'Tentang Saya', 'about.greet': 'Halo, saya', 'about.role': 'Teknik Informatika · Software Engineering',
        'about.cv': 'Lihat CV',
        'about.bio': 'Sebagai mahasiswa S1 Teknik Informatika semester 5 di Universitas Pancasila dengan peminatan Software Engineering (IPK 3.79 / 4.00), saya berfokus mengembangkan aplikasi web dan full-stack yang rapi, terstruktur, dan berdampak.',
        'about.projects': 'Lihat Proyek',
        'edu.title': 'Pendidikan', 'edu.date': '2024 – Sekarang', 'edu.degree': 'S1 Teknik Informatika',
        'edu.sub': 'Peminatan Software Engineering · IPK 3.79 / 4.00',
        'edu.courses': 'Mata kuliah relevan: Rekayasa Perangkat Lunak, Pemrograman Web, Pemrograman Berorientasi Objek, Algoritma & Struktur Data, dan Sistem Basis Data.',
        'stats.gpa': 'IPK / 4.00', 'stats.mentored': 'Dibimbing', 'stats.skills': 'Keahlian',
        'exp.title': 'Pengalaman',
        'folders.projects': 'Proyek', 'folders.skills': 'Keahlian', 'folders.leadership': 'Organisasi',
        'port.title': 'Portofolio',
        'tabs.projects': 'Proyek', 'tabs.skills': 'Keahlian', 'tabs.leadership': 'Organisasi',
        'contact.bigTitle': 'Hubungi Saya', 'contact.title': 'Kontak',
        'contact.sub': 'Tertarik berkolaborasi atau memiliki kesempatan magang? Jangan ragu kirim pesan.',
        'contact.nameLabel': 'Nama Anda', 'contact.namePh': 'Nama Anda',
        'contact.emailLabel': 'Email Anda', 'contact.emailPh': 'Email Anda',
        'contact.msgLabel': 'Pesan Anda', 'contact.msgPh': 'Pesan Anda',
        'contact.send': 'Kirim Pesan', 'contact.findTitle': 'Temukan Saya',
        'notes.title': 'Tulis Komentar', 'notes.nameLabel': 'Nama', 'notes.namePh': 'Masukkan nama kamu',
        'notes.msgLabel': 'Komentar', 'notes.msgPh': 'Tulis komentar atau masukan di sini...',
        'notes.send': 'Kirim Komentar', 'notes.listTitle': 'Komentar',
        'notes.localHint': 'Tersimpan lokal di browser Anda (demo guestbook tanpa backend).',
        'notes.empty': 'Belum ada komentar. Jadilah yang pertama menyapa!',
        'btn.details': 'Detail', 'modal.highlights': 'Poin Utama', 'modal.tech': 'Teknologi',
        'modal.open': 'Buka Proyek', 'modal.soon': 'Tautan repositori & demo segera tersedia',
        'lang.title': 'Bahasa', 'lang.sub': 'Komunikasi lisan & tulisan',
        'lang.id': 'Aktif / Fasih', 'lang.en': 'Dasar (Basic Working Proficiency)',
        'toast.copied': 'Disalin ke clipboard!', 'toast.formErr': 'Mohon lengkapi semua kolom dengan benar.',
        'toast.mail': 'Membuka aplikasi email…', 'toast.noteAdded': 'Komentar ditambahkan!'
      },
      timeline: [
        { role: 'Asisten Praktikum — Teknik Informatika', org: 'Universitas Pancasila', period: 'Agu 2025 – Sekarang', desc: 'Membimbing 100+ mahasiswa pada Algoritma & Pemrograman, Struktur Data (linked list, tree, graph), dan OOP. Mengadakan code review, debugging, dan office hours mingguan.' },
        { role: 'Wakil Ketua', org: 'IMATIKA, Universitas Pancasila', period: '2026 – Sekarang', desc: 'Membantu operasional himpunan, perencanaan strategis, koordinasi antardivisi, serta kolaborasi fakultas dan mitra.' },
        { role: 'Koordinator Acara', org: 'PKKMB 2026 Tingkat Universitas', period: '2026', desc: 'Memimpin konsep, jadwal, dan eksekusi rangkaian pengenalan kampus tingkat universitas lintas divisi.' },
        { role: 'Ketua Pelaksana', org: 'Techno IT 2026, IMATIKA', period: '2026', desc: 'Memimpin perencanaan, anggaran, alur kerja panitia, dan kemitraan eksternal program unggulan IT.' },
        { role: 'Ketua Pelaksana', org: 'MAKRAB 2026, UKM KMHD KMUP', period: '2026', desc: 'Memimpin panitia malam keakraban tahunan untuk mempererat solidaritas anggota organisasi.' }
      ],
      projects: [
        {
          t: 'Website Coffee Shop', r: 'Front-End Developer', tech: ['HTML5', 'CSS3', 'JavaScript'],
          img: 'assets/images/coffe-web/coffee-web-1.jpg',
          images: [
            'assets/images/coffe-web/coffee-web-1.jpg',
            'assets/images/coffe-web/coffee-web-2.jpg',
            'assets/images/coffe-web/coffee-web-3.jpg',
            'assets/images/coffe-web/coffee-web-4.jpg'
          ],
          url: 'https://github.com/kttsumantre/project-teori-dw-coffebean.git', mockup: 'coffeeWeb',
          d: 'Website coffee shop responsif dari awal untuk desktop maupun perangkat mobile.',
          p: ['Menu interaktif dengan HTML5 semantik, CSS3, dan JavaScript', 'Navigasi responsif untuk berbagai ukuran layar']
        },
        {
          t: 'Sistem Manajemen Bioskop', r: 'Desktop Developer', tech: ['Java', 'JavaFX'],
          img: 'assets/images/cinema-app-1.jpg',
          images: ['assets/images/cinema-app-1.jpg', 'assets/images/cinema-app-2.jpg'],
          url: '', mockup: 'cinemaApp',
          d: 'Aplikasi desktop interaktif untuk jadwal film, pemilihan kursi, dan harga tiket.',
          p: ['Pemilihan kursi interaktif dan kalkulasi harga tiket', 'Penjadwalan film dengan prinsip OOP', 'Antarmuka grafis desktop yang rapi menggunakan JavaFX']
        },
        {
          t: 'Website Coffee Shop', r: 'Front-End Developer', tech: ['HTML5', 'CSS3', 'JavaScript'],
          img: 'assets/images/coffee-web-1.jpg',
          images: ['assets/images/coffee-web-1.jpg', 'assets/images/coffee-web-2.jpg'],
          url: '', mockup: 'coffeeWeb',
          d: 'Website coffee shop responsif dari awal untuk desktop maupun perangkat mobile.',
          p: ['Menu interaktif dengan HTML5 semantik, CSS3, dan JavaScript', 'Navigasi responsif untuk berbagai ukuran layar']
        }
      ],
      skills: [
        { name: 'Bahasa Pemrograman', icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>', items: ['PHP', 'Java', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3', 'C++'] },
        { name: 'Framework & Library', icon: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>', items: ['Laravel', 'JavaFX', 'Bootstrap', 'Tailwind CSS'] },
        { name: 'Tools & Version Control', icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', items: ['Git', 'GitHub', 'MySQL', 'Postman', 'VS Code'] }
      ],
      leadership: [
        { tag: 'Pengurus Inti', role: 'Wakil Ketua', org: 'IMATIKA, Universitas Pancasila', period: '2026 – Sekarang', desc: 'Mengawasi operasional, perencanaan strategis, dan kolaborasi fakultas/mitra.' },
        { tag: 'Orientasi', role: 'Koordinator Acara', org: 'PKKMB 2026 Tingkat Universitas', period: '2026', desc: 'Merancang konsep, rundown, dan pelaksanaan pengenalan kampus mahasiswa baru.' },
        { tag: 'Program IT', role: 'Ketua Pelaksana', org: 'Techno IT 2026, IMATIKA', period: '2026', desc: 'Memimpin perencanaan, anggaran, panitia, dan kemitraan eksternal.' },
        { tag: 'Tahunan', role: 'Ketua Pelaksana', org: 'MAKRAB 2026, UKM KMHD KMUP', period: '2026', desc: 'Memimpin kegiatan malam keakraban untuk mempererat solidaritas anggota.' }
      ],
      polaroids: [
        { title: 'Asisten Praktikum', sub: '100+ Mahasiswa', code: 'DSA & OOP', img: 'assets/images/polaroid-1.jpg', bg: 'linear-gradient(135deg,#1d4ed8,#0f172a)', rot: '-5deg', off: '10px' },
        { title: 'IMATIKA 2026', sub: 'Wakil Ketua', code: 'ORGANISASI', img: 'assets/images/polaroid-2.jpg', bg: 'linear-gradient(135deg,#0f766e,#111827)', rot: '3deg', off: '-8px' },
        { title: 'Techno IT 2026', sub: 'Ketua Pelaksana', code: 'UNGGULAN', img: 'assets/images/polaroid-3.jpg', bg: 'linear-gradient(135deg,#b45309,#1c1917)', rot: '-2deg', off: '14px' },
        { title: 'PKKMB 2026', sub: 'Koordinator Acara', code: 'KAMPUS', img: 'assets/images/polaroid-4.jpg', bg: 'linear-gradient(135deg,#be123c,#1f2937)', rot: '4deg', off: '-4px' },
        { title: 'MAKRAB 2026', sub: 'Ketua Pelaksana', code: 'TAHUNAN', img: 'assets/images/polaroid-5.jpg', bg: 'linear-gradient(135deg,#6d28d9,#1e1b4b)', rot: '-3deg', off: '8px' }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     State & Helpers
     ------------------------------------------------------------------------ */
  let lang = 'en';
  try {
    const saved = localStorage.getItem('ks_lang');
    if (saved === 'en' || saved === 'id') lang = saved;
  } catch (_) {}

  let activeTab = 'projects';
  const tagsHtml = (arr) => `<div class="tags">${arr.map((x) => `<span>${x}</span>`).join('')}</div>`;
  const previewHtml = (p) => (p.img ? `<img src="${p.img}" alt="${p.t}">` : mockups[p.mockup] || '');
  const escapeHtml = (str) => str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2500);
  }

  /* ------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const host = $('#timeline');
    if (!host) return;
    host.innerHTML = data[lang].timeline.map((item, idx) => `
      <article class="num-item">
        <div class="num-circle">${idx + 1}</div>
        <div class="num-card">
          <div class="num-card-head">
            <h4>${item.role}</h4>
            <span class="num-year mono">${item.period}</span>
          </div>
          <div class="num-org">${item.org}</div>
          <p>${item.desc}</p>
        </div>
      </article>
    `).join('');
  }

  function renderPolaroids() {
    const stage = $('#polaroidStage');
    if (!stage) return;
    stage.innerHTML = data[lang].polaroids.map((item) => `
      <figure class="polaroid" style="--rot:${item.rot};--off:${item.off}">
        <div class="polaroid-art" style="background:${item.bg}">
          ${item.img
            ? `<img src="${item.img}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover;display:block;">`
            : `<span>${item.code}</span>`}
        </div>
        <figcaption>
          <strong>${item.title}</strong>
          <small>${item.sub}</small>
        </figcaption>
      </figure>
    `).join('');
  }

  function renderPortfolio(tab = activeTab, animate = false) {
    activeTab = tab;
    const panel = $('#panel');
    const dict = data[lang];
    const t = dict.ui;

    $$('[role="tab"]').forEach((btn) => btn.setAttribute('aria-selected', String(btn.dataset.tab === tab)));
    panel.setAttribute('aria-labelledby', `tab-${tab}`);

    if (animate) {
      panel.classList.remove('is-switching');
      void panel.offsetWidth;
      panel.classList.add('is-switching');
    }

    if (tab === 'skills') {
      const cards = dict.skills.map((s) => `
        <article class="skill-card">
          <div class="skill-top">
            <span class="skill-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg>
            </span>
            <span class="skill-count">${s.items.length}</span>
          </div>
          <h3>${s.name}</h3>
          ${tagsHtml(s.items)}
        </article>
      `).join('');

      panel.innerHTML = cards + `
        <article class="skill-card lang-banner">
          <div>
            <h3>${t['lang.title']}</h3>
            <p>${t['lang.sub']}</p>
          </div>
          <div class="lang-pills">
            <div class="lang-pill"><strong>Bahasa Indonesia</strong><span>${t['lang.id']}</span></div>
            <div class="lang-pill"><strong>English</strong><span>${t['lang.en']}</span></div>
          </div>
        </article>
      `;
    } else if (tab === 'leadership') {
      panel.innerHTML = `<div class="lead-grid">${dict.leadership.map((l) => `
        <article class="lead-card">
          <div class="lead-head">
            <span class="lead-tag">${l.tag}</span>
            <span class="lead-year">${l.period}</span>
          </div>
          <h3>${l.role}</h3>
          <div class="lead-org">${l.org}</div>
          <p>${l.desc}</p>
        </article>
      `).join('')}</div>`;
    } else {
      panel.innerHTML = dict.projects.map((p, i) => `
        <article class="p-card">
          <div class="p-thumb">${previewHtml(p)}</div>
          <span class="p-role">${p.r}</span>
          <h3>${p.t}</h3>
          <p>${p.d}</p>
          ${tagsHtml(p.tech)}
          <div class="p-actions">
            <button type="button" class="details-btn" data-project="${i}">
              <span>${t['btn.details']}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Notes / Guestbook (Local Browser Storage)
     ------------------------------------------------------------------------ */
  const NOTE_KEY = 'ks_portfolio_notes';
  function getNotes() {
    try {
      const raw = JSON.parse(localStorage.getItem(NOTE_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  }

  function renderNotes() {
    const list = $('#noteList');
    const count = $('#noteCount');
    if (!list || !count) return;
    const notes = getNotes();
    count.textContent = `(${notes.length})`;

    if (!notes.length) {
      list.innerHTML = `<div class="note-empty">${data[lang].ui['notes.empty']}</div>`;
      return;
    }

    list.innerHTML = notes.map((n) => `
      <div class="note-item">
        <div class="note-avatar">${escapeHtml(n.name.charAt(0).toUpperCase())}</div>
        <div>
          <div class="note-item-head">
            <strong>${escapeHtml(n.name)}</strong>
            <time>${escapeHtml(n.date)}</time>
          </div>
          <p>${escapeHtml(n.message)}</p>
        </div>
      </div>
    `).join('');
  }

  const noteForm = $('#noteForm');
  if (noteForm) {
    noteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = $('#nName');
      const msgInput = $('#nMsg');
      const name = nameInput.value.trim();
      const message = msgInput.value.trim();

      nameInput.classList.toggle('is-invalid', !name);
      msgInput.classList.toggle('is-invalid', !message);
      if (!name || !message) {
        showToast(data[lang].ui['toast.formErr']);
        return;
      }

      const date = new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const notes = getNotes();
      notes.unshift({ name, message, date });
      try {
        localStorage.setItem(NOTE_KEY, JSON.stringify(notes.slice(0, 30)));
      } catch (_) {}

      noteForm.reset();
      renderNotes();
      showToast(data[lang].ui['toast.noteAdded']);
    });
  }

  /* ------------------------------------------------------------------------
     Apply Language
     ------------------------------------------------------------------------ */
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = next;
    try { localStorage.setItem('ks_lang', next); } catch (_) {}

    const t = data[lang].ui;
    $$('[data-i18n]').forEach((el) => {
      if (t[el.dataset.i18n]) el.textContent = t[el.dataset.i18n];
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      if (t[el.dataset.i18nPlaceholder]) el.placeholder = t[el.dataset.i18nPlaceholder];
    });
    $$('#langToggle [data-lang]').forEach((s) => s.classList.toggle('is-active', s.dataset.lang === lang));

    renderTimeline();
    renderPolaroids();
    renderPortfolio(activeTab, false);
    renderNotes();
    requestAnimationFrame(onScroll);
  }

  /* ------------------------------------------------------------------------
     Scroll-Zoom Intro, Navbar Pill/Bot & Timeline Illumination
     ------------------------------------------------------------------------ */
  const menu = $('#menu');
  const burger = $('#burger');
  const pill = $('#pill');
  const bot = $('#bot');
  const navLinks = $$('#menu a');
  const introStage = $('#home');
  const introBg = $('#introBg');
  const introFg = $('#introFg');
  const introHeadline = $('#introHeadline');
  const scrollCue = $('#scrollCue');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function movePill(el) {
    if (!el || !pill || !bot || !el.offsetWidth) return;
    pill.style.left = `${el.offsetLeft}px`;
    pill.style.width = `${el.offsetWidth}px`;
    bot.style.left = `${el.offsetLeft + el.offsetWidth / 2 - 15}px`;
  }

  function onScroll() {
    const h = window.innerHeight;
    const y = window.scrollY;

    // 1. Intro fixed framing (no zoom on scroll) + smooth headline & fade transition
    if (introStage && !reducedMotion.matches) {
      const span = Math.max(introStage.offsetHeight - h, 1);
      const p = Math.min(Math.max(y / span, 0), 1);
      const fade = String(1 - Math.max(p - 0.6, 0) * 1.5);
      introBg.style.transform = 'scale(1)';
      introBg.style.opacity = fade;
      if (introFg) {
        introFg.style.transform = 'scale(1)';
        introFg.style.opacity = fade;
      }
      // Keep headline smoothly placed behind the centered person without zooming the photo
      introHeadline.style.transform = `translateY(${(1 - p) * 2 - 8}vh)`;
      introHeadline.style.opacity = String(p > 0.72 ? Math.max(0, 1 - (p - 0.72) / 0.28) : 1);
      if (scrollCue) scrollCue.style.opacity = String(Math.max(0, 1 - p * 4));
    } else if (introHeadline) {
      introHeadline.style.opacity = '1';
      introHeadline.style.transform = 'translateY(-6vh)';
    }

    // 2. Scroll spy & floating pill / robot companion
    const atBottom = Math.ceil(y + h) >= document.documentElement.scrollHeight - 40;
    let cur = navLinks[0];
    if (atBottom) {
      cur = navLinks[navLinks.length - 1];
    } else {
      navLinks.forEach((a) => {
        const target = $(a.hash);
        if (target && target.getBoundingClientRect().top <= h * 0.45) cur = a;
      });
    }
    navLinks.forEach((a) => a.classList.toggle('active', a === cur));
    movePill(cur);

    // 3. Light/dark navbar adaptation
    const portfolio = $('#portfolio');
    if (portfolio) {
      document.body.classList.toggle('on-light', portfolio.getBoundingClientRect().top < 90);
    }

    // 4. Numbered timeline highlight
    $$('.num-item').forEach((item) => {
      const r = item.getBoundingClientRect();
      item.classList.toggle('is-lit', r.top < h * 0.72 && r.bottom > h * 0.2);
    });
  }

  // Fallback if intro images are not available
  const introImg = $('#introImg');
  if (introImg) introImg.addEventListener('error', () => introImg.remove());
  const introPerson = $('#introPerson');
  if (introPerson) introPerson.addEventListener('error', () => introPerson.remove());

  // Mobile menu toggle
  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach((a) => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('click', (e) => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  // Language switcher
  $('#langToggle').addEventListener('click', () => applyLang(lang === 'en' ? 'id' : 'en'));

  // Portfolio tabs & glass folders
  $$('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderPortfolio(btn.dataset.tab, true);
      if (btn.classList.contains('g-folder')) {
        $('#portfolio').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Project details modal + Image Slider
  const modal = $('#modal');
  const modalBody = $('#modalBody');

  function setupModalSlider(slides) {
    if (!slides || slides.length <= 1) return;
    let current = 0;
    const imgEl = modalBody.querySelector('.slider-img');
    const counterEl = modalBody.querySelector('.slider-counter');
    const dots = $$('.slider-dot', modalBody);

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      imgEl.src = slides[current];
      if (counterEl) counterEl.textContent = `${current + 1} / ${slides.length}`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
    }

    const prevBtn = modalBody.querySelector('.slider-prev');
    const nextBtn = modalBody.querySelector('.slider-next');
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
  }

  $('#panel').addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-project]');
    if (!trigger) return;
    const p = data[lang].projects[Number(trigger.dataset.project)];
    if (!p) return;
    const t = data[lang].ui;
    const slides = (p.images && p.images.length) ? p.images : (p.img ? [p.img] : []);

    const previewMarkup = slides.length > 0
      ? `
        <div class="modal-slider">
          <img src="${slides[0]}" alt="${p.t}" class="slider-img">
          ${slides.length > 1 ? `
            <button type="button" class="slider-btn slider-prev" aria-label="Previous image">‹</button>
            <button type="button" class="slider-btn slider-next" aria-label="Next image">›</button>
            <span class="slider-counter">1 / ${slides.length}</span>
            <div class="slider-dots">
              ${slides.map((_, idx) => `<button type="button" class="slider-dot ${idx === 0 ? 'is-active' : ''}" aria-label="Image ${idx + 1}"></button>`).join('')}
            </div>
          ` : ''}
        </div>
      `
      : previewHtml(p);

    modalBody.innerHTML = `
      <div class="modal-preview">${previewMarkup}</div>
      <div class="modal-content">
        <span class="p-role">${p.r}</span>
        <h3>${p.t}</h3>
        <p class="modal-summary">${p.d}</p>
        <div class="modal-label">${t['modal.highlights']}</div>
        <ul class="modal-list">${p.p.map((x) => `<li>${x}</li>`).join('')}</ul>
        <div class="modal-label">${t['modal.tech']}</div>
        ${tagsHtml(p.tech)}
        <div style="margin-top:18px;">
          ${p.url
            ? `<a class="btn btn-blue" href="${p.url}" target="_blank" rel="noopener">${t['modal.open']} ↗</a>`
            : `<span class="modal-soon">${t['modal.soon']}</span>`}
        </div>
      </div>
    `;
    setupModalSlider(slides);
    modal.showModal();
  });
  $('.modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  // Copy buttons
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = btn.dataset.copy;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast(data[lang].ui['toast.copied']);
    });
  });

  // Contact form mailto
  const contactForm = $('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = $$('input, textarea', contactForm);
      let ok = true;
      fields.forEach((f) => {
        const valid = f.checkValidity() && f.value.trim().length > 0;
        f.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) {
        showToast(data[lang].ui['toast.formErr']);
        return;
      }
      const fd = new FormData(contactForm);
      const subject = `Portfolio message from ${fd.get('n').trim()}`;
      const body = `${fd.get('m').trim()}\n\nFrom: ${fd.get('n').trim()} (${fd.get('e').trim()})`;
      showToast(data[lang].ui['toast.mail']);
      window.location.href = `mailto:ketutsumantre06@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
    contactForm.addEventListener('input', (e) => {
      if (e.target.matches('input, textarea')) e.target.classList.remove('is-invalid');
    });
  }

  // Scroll reveal
  document.documentElement.classList.add('js');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.rv').forEach((el) => io.observe(el));
  } else {
    $$('.rv').forEach((el) => el.classList.add('in'));
  }

  // Init
  applyLang(lang);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll);
  onScroll();
})();
