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
        'polaroid.title': 'Moments & Highlights', 'polaroid.hint': 'Scroll down to slide · Click to zoom', 'polaroid.view': 'View ↗',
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
          t: 'Coffee Shop Web App', r: 'Full-Stack Developer', tech: ['Laravel', 'PHP', 'MySQL'],
          img: 'assets/images/coffe-app/coffee-app-1.jpg',
          images: [
            'assets/images/coffe-app/coffee-app-1.jpg',
            'assets/images/coffe-app/coffee-app-2.jpg',
            'assets/images/coffe-app/coffee-app-3.jpg',
            'assets/images/coffe-app/coffee-app-4.jpg',
            'assets/images/coffe-app/coffee-app-5.jpg',
            'assets/images/coffe-app/coffee-app-6.jpg'
          ],
          url: 'https://github.com/kttsumantre/project-pbw-teori-web-coffe.git', mockup: 'coffeeApp',
          d: 'Dynamic web app for product catalog management, ordering, and relational database storage.',
          p: ['Product catalog and dynamic ordering workflow', 'MVC architecture for clean, maintainable backend logic', 'Version control and collaboration with Git & GitHub']
        },
        {
          t: 'Cinema Management System', r: 'Desktop Developer', tech: ['Java', 'JavaFX'],
          img: 'assets/images/bioskop-dekstop/bioskop-dekstop-1.png',
          images: [
            'assets/images/bioskop-dekstop/bioskop-dekstop-1.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-2.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-3.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-4.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-5.png'
          ],
          url: 'https://github.com/kttsumantre/project-si-bioskop.git', mockup: 'cinemaApp',
          d: 'Interactive desktop system for film scheduling, real-time seat selection, ticketing, and backoffice admin management.',
          p: ['Interactive studio seat picker and automatic ticket pricing', 'Movie catalog, schedule, and authentication built with OOP principles', 'Admin backoffice dashboard for revenue summary, transactions & film CRUD']
        },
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
        { title: 'Teaching Asst.', sub: '100+ Students', code: 'DSA & OOP', img: 'assets/images/polaroid/polaroid-1.jpg', pos: 'center 75%', bg: 'linear-gradient(135deg,#1d4ed8,#0f172a)', rot: '-4deg', off: '8px' },
        { title: 'IMATIKA 2026', sub: 'Vice Chairman', code: 'LEADERSHIP', img: 'assets/images/polaroid/polaroid-2.jpg', pos: 'center 32%', bg: 'linear-gradient(135deg,#0f766e,#111827)', rot: '3deg', off: '-8px' },
        { title: 'Techno IT 2026', sub: 'Project Leader', code: 'FLAGSHIP', img: 'assets/images/polaroid/polaroid-3.jpg', pos: 'center 65%', bg: 'linear-gradient(135deg,#b45309,#1c1917)', rot: '-2deg', off: '10px' },
        { title: 'PKKMB 2026', sub: 'Event Coordinator', code: 'CAMPUS', img: 'assets/images/polaroid/polaroid-4.jpg', pos: 'center 58%', bg: 'linear-gradient(135deg,#be123c,#1f2937)', rot: '3deg', off: '-5px' },
        { title: 'MAKRAB 2026', sub: 'Event Chairman', code: 'GATHERING', img: 'assets/images/polaroid/polaroid-5.jpg', pos: 'center 68%', bg: 'linear-gradient(135deg,#6d28d9,#1e1b4b)', rot: '-3deg', off: '6px' },
        { title: 'Lab Mentoring', sub: 'Computer Lab Class', code: 'PRACTICUM', img: 'assets/images/polaroid/polaroid-6.jpg', pos: 'center 62%', bg: 'linear-gradient(135deg,#0369a1,#0f172a)', rot: '2.5deg', off: '-7px' },
        { title: 'Career Fest UP ’26', sub: 'Event Committee', code: 'CAREER FEST', img: 'assets/images/polaroid/polaroid-7.jpg', pos: 'center 48%', bg: 'linear-gradient(135deg,#1d4ed8,#1e1b4b)', rot: '-3deg', off: '9px' },
        { title: 'PKKMB Committee', sub: 'University Orientation', code: 'TEAMWORK', img: 'assets/images/polaroid/polaroid-8.jpg', pos: 'center 58%', bg: 'linear-gradient(135deg,#0f766e,#0f172a)', rot: '2.5deg', off: '-6px' },
        { title: 'Public Speaking', sub: 'Session Speaker', code: 'SPEAKING', img: 'assets/images/polaroid/polaroid-9.jpg', pos: 'center 20%', bg: 'linear-gradient(135deg,#9333ea,#1e1b4b)', rot: '-2.5deg', off: '7px' }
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
        'polaroid.title': 'Momen & Dokumentasi', 'polaroid.hint': 'Scroll ke bawah untuk geser · Klik foto', 'polaroid.view': 'Lihat ↗',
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
          t: 'Aplikasi Web Coffee Shop', r: 'Full-Stack Developer', tech: ['Laravel', 'PHP', 'MySQL'],
          img: 'assets/images/coffe-app/coffee-app-1.jpg',
          images: [
            'assets/images/coffe-app/coffee-app-1.jpg',
            'assets/images/coffe-app/coffee-app-2.jpg',
            'assets/images/coffe-app/coffee-app-3.jpg',
            'assets/images/coffe-app/coffee-app-4.jpg',
            'assets/images/coffe-app/coffee-app-5.jpg',
            'assets/images/coffe-app/coffee-app-6.jpg'
          ],
          url: 'https://github.com/kttsumantre/project-pbw-teori-web-coffe.git', mockup: 'coffeeApp',
          d: 'Aplikasi web dinamis untuk katalog produk, pemesanan, dan basis data relasional.',
          p: ['Katalog produk dan sistem pemesanan dinamis', 'Arsitektur MVC agar logika backend terstruktur dan rapi', 'Version control dan kolaborasi menggunakan Git & GitHub']
        },
        {
          t: 'Sistem Manajemen Bioskop', r: 'Desktop Developer', tech: ['Java', 'JavaFX'],
          img: 'assets/images/bioskop-dekstop/bioskop-dekstop-1.png',
          images: [
            'assets/images/bioskop-dekstop/bioskop-dekstop-1.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-2.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-3.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-4.png',
            'assets/images/bioskop-dekstop/bioskop-dekstop-5.png'
          ],
          url: 'https://github.com/kttsumantre/project-si-bioskop.git', mockup: 'cinemaApp',
          d: 'Aplikasi desktop interaktif untuk katalog film, pemilihan kursi real-time, pemesanan tiket, dan manajemen backoffice admin.',
          p: ['Pemilihan kursi studio interaktif dan kalkulasi harga tiket otomatis', 'Katalog film, jadwal tayang, dan autentikasi berbasis prinsip OOP', 'Dashboard admin backoffice untuk rekap pendapatan, transaksi & CRUD film']
        },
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
        { title: 'Asisten Praktikum', sub: '100+ Mahasiswa', code: 'DSA & OOP', img: 'assets/images/polaroid/polaroid-1.jpg', pos: 'center 75%', bg: 'linear-gradient(135deg,#1d4ed8,#0f172a)', rot: '-4deg', off: '8px' },
        { title: 'IMATIKA 2026', sub: 'Wakil Ketua', code: 'ORGANISASI', img: 'assets/images/polaroid/polaroid-2.jpg', pos: 'center 32%', bg: 'linear-gradient(135deg,#0f766e,#111827)', rot: '3deg', off: '-8px' },
        { title: 'Techno IT 2026', sub: 'Ketua Pelaksana', code: 'UNGGULAN', img: 'assets/images/polaroid/polaroid-3.jpg', pos: 'center 65%', bg: 'linear-gradient(135deg,#b45309,#1c1917)', rot: '-2deg', off: '10px' },
        { title: 'PKKMB 2026', sub: 'Koordinator Acara', code: 'KAMPUS', img: 'assets/images/polaroid/polaroid-4.jpg', pos: 'center 58%', bg: 'linear-gradient(135deg,#be123c,#1f2937)', rot: '3deg', off: '-5px' },
        { title: 'MAKRAB 2026', sub: 'Ketua Pelaksana', code: 'TAHUNAN', img: 'assets/images/polaroid/polaroid-5.jpg', pos: 'center 68%', bg: 'linear-gradient(135deg,#6d28d9,#1e1b4b)', rot: '-3deg', off: '6px' },
        { title: 'Kelas Praktikum', sub: 'Pendampingan Lab Komputer', code: 'PRAKTIKUM', img: 'assets/images/polaroid/polaroid-6.jpg', pos: 'center 62%', bg: 'linear-gradient(135deg,#0369a1,#0f172a)', rot: '2.5deg', off: '-7px' },
        { title: 'Career Fest UP ’26', sub: 'Panitia Acara', code: 'CAREER FEST', img: 'assets/images/polaroid/polaroid-7.jpg', pos: 'center 48%', bg: 'linear-gradient(135deg,#1d4ed8,#1e1b4b)', rot: '-3deg', off: '9px' },
        { title: 'Panitia PKKMB', sub: 'Orientasi Universitas', code: 'KOLABORASI', img: 'assets/images/polaroid/polaroid-8.jpg', pos: 'center 58%', bg: 'linear-gradient(135deg,#0f766e,#0f172a)', rot: '2.5deg', off: '-6px' },
        { title: 'Public Speaking', sub: 'Pembicara Sesi', code: 'SPEAKING', img: 'assets/images/polaroid/polaroid-9.jpg', pos: 'center 55%', bg: 'linear-gradient(135deg,#9333ea,#1e1b4b)', rot: '-2.5deg', off: '7px' }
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
        <div class="num-card" data-spotlight>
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

  // Sticky Scroll-Driven Horizontal Polaroid State
  const polaroidState = {
    curX: 0,
    targetX: 0,
    maxX: 0,
    rafId: 0,
    initialized: false
  };

  function layoutPolaroidRunway() {
    const runway = $('#polaroidRunway');
    const viewport = $('#polaroidViewport');
    const stage = $('#polaroidStage');
    if (!runway || !viewport || !stage) return;
    if (reducedMotion.matches) {
      runway.style.height = 'auto';
      polaroidState.maxX = 0;
      stage.style.transform = '';
      return;
    }
    const maxX = Math.max(0, stage.scrollWidth - viewport.clientWidth);
    polaroidState.maxX = maxX;
    runway.style.height = `${Math.round(window.innerHeight + maxX * 1.05)}px`;
    syncPolaroidScroll(true);
  }

  function updatePolaroidControls(progress) {
    const prev = $('#polaroidPrev');
    const next = $('#polaroidNext');
    const bar = $('#polaroidProgress');
    const viewport = $('#polaroidViewport');
    const stage = $('#polaroidStage');
    const clamped = Math.min(Math.max(progress, 0), 1);
    if (prev) prev.disabled = clamped <= 0.01;
    if (next) next.disabled = polaroidState.maxX <= 4 || clamped >= 0.99;
    if (bar && viewport && stage) {
      const thumbPct = polaroidState.maxX > 0
        ? Math.max(18, Math.round((viewport.clientWidth / stage.scrollWidth) * 100))
        : 100;
      bar.style.width = `${thumbPct}%`;
      bar.style.transform = `translateX(${((100 - thumbPct) / thumbPct) * clamped * 100}%)`;
    }
  }

  function renderPolaroidScroll() {
    polaroidState.rafId = 0;
    const stage = $('#polaroidStage');
    if (!stage || reducedMotion.matches) return;

    const delta = polaroidState.targetX - polaroidState.curX;
    polaroidState.curX += delta * 0.14;
    if (Math.abs(delta) < 0.25) polaroidState.curX = polaroidState.targetX;

    stage.style.transform = `translate3d(${polaroidState.curX.toFixed(2)}px, 0, 0)`;

    // Subtle physical sway proportional to horizontal scroll speed
    const sway = Math.max(-2.6, Math.min(2.6, delta * 0.018));
    stage.style.setProperty('--sway', `${sway.toFixed(2)}deg`);

    const progress = polaroidState.maxX > 0 ? (-polaroidState.curX / polaroidState.maxX) : 1;
    updatePolaroidControls(progress);

    if (Math.abs(polaroidState.targetX - polaroidState.curX) >= 0.25 || Math.abs(sway) > 0.02) {
      polaroidState.rafId = requestAnimationFrame(renderPolaroidScroll);
    } else {
      stage.style.setProperty('--sway', '0deg');
    }
  }

  function syncPolaroidScroll(snap = false) {
    const runway = $('#polaroidRunway');
    const stage = $('#polaroidStage');
    if (!runway || !stage || reducedMotion.matches) return;
    const rect = runway.getBoundingClientRect();
    const span = Math.max(runway.offsetHeight - window.innerHeight, 1);
    const p = Math.min(Math.max(-rect.top / span, 0), 1);
    polaroidState.targetX = -p * polaroidState.maxX;

    if (snap || !polaroidState.initialized) {
      polaroidState.curX = polaroidState.targetX;
      polaroidState.initialized = true;
      stage.style.transform = `translate3d(${polaroidState.curX.toFixed(2)}px, 0, 0)`;
      stage.style.setProperty('--sway', '0deg');
      updatePolaroidControls(p);
      return;
    }

    if (!polaroidState.rafId) {
      polaroidState.rafId = requestAnimationFrame(renderPolaroidScroll);
    }
  }

  function renderPolaroids() {
    const stage = $('#polaroidStage');
    if (!stage) return;
    const items = data[lang].polaroids;
    const viewLabel = data[lang].ui['polaroid.view'];
    const countEl = $('#polaroidCount');
    if (countEl) countEl.textContent = String(items.length);

    stage.innerHTML = items.map((item, idx) => `
      <figure class="polaroid" tabindex="0" role="button" data-polaroid="${idx}" style="--rot:${item.rot};--off:${item.off};--pos:${item.pos || 'center center'}" aria-label="${item.title} — ${item.sub}">
        <div class="polaroid-art" style="background:${item.bg}">
          ${item.img
            ? `<img src="${item.img}" alt="${item.title}" loading="eager" decoding="async" draggable="false">`
            : `<span>${item.code}</span>`}
          <span class="polaroid-zoom-pill" aria-hidden="true">${viewLabel}</span>
        </div>
        <figcaption class="polaroid-meta">
          <div>
            <strong>${item.title}</strong>
            <small>${item.sub}</small>
          </div>
          <span class="polaroid-num">${String(idx + 1).padStart(2, '0')}</span>
        </figcaption>
      </figure>
    `).join('');

    requestAnimationFrame(layoutPolaroidRunway);
  }

  function moveSegIndicator() {
    const indicator = $('#segIndicator');
    const activeBtn = $('#segTabs [aria-selected="true"]');
    if (!indicator || !activeBtn || !activeBtn.offsetWidth) return;
    indicator.style.left = `${activeBtn.offsetLeft}px`;
    indicator.style.width = `${activeBtn.offsetWidth}px`;
  }

  function renderPortfolio(tab = activeTab, animate = false) {
    activeTab = tab;
    const panel = $('#panel');
    const dict = data[lang];
    const t = dict.ui;

    $$('[role="tab"]').forEach((btn) => btn.setAttribute('aria-selected', String(btn.dataset.tab === tab)));
    panel.setAttribute('aria-labelledby', `tab-${tab}`);
    requestAnimationFrame(moveSegIndicator);

    if (animate) {
      panel.classList.remove('is-switching');
      void panel.offsetWidth;
      panel.classList.add('is-switching');
    }

    if (tab === 'skills') {
      const cards = dict.skills.map((s, idx) => `
        <article class="skill-card" style="--idx:${idx}">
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
        <article class="skill-card lang-banner" style="--idx:${dict.skills.length}">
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
      panel.innerHTML = `<div class="lead-grid">${dict.leadership.map((l, idx) => `
        <article class="lead-card" style="--idx:${idx}">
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
      const photoWord = lang === 'id' ? 'Foto' : 'Photos';
      panel.innerHTML = dict.projects.map((p, i) => `
        <article class="p-card" style="--idx:${i}">
          <div class="p-thumb">
            ${previewHtml(p)}
            ${p.images && p.images.length > 1 ? `<span class="p-thumb-badge">${p.images.length} ${photoWord}</span>` : ''}
          </div>
          <span class="p-role">${p.r}</span>
          <h3>${p.t}</h3>
          <p>${p.d}</p>
          ${tagsHtml(p.tech)}
          <div class="p-actions">
            <button type="button" class="details-btn" data-project="${i}">
              <span>${t['btn.details']}</span>
              <span aria-hidden="true">→</span>
            </button>
            ${p.url ? `
              <a class="repo-icon-btn" href="${p.url}" target="_blank" rel="noopener" aria-label="GitHub ${p.t}" title="GitHub Repository">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.01c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
              </a>
            ` : ''}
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
      const charCountEl = $('#noteCharCount');
      if (charCountEl) charCountEl.textContent = '0 / 240';
      renderNotes();
      showToast(data[lang].ui['toast.noteAdded']);
    });

    const nMsg = $('#nMsg');
    const charCountEl = $('#noteCharCount');
    if (nMsg && charCountEl) {
      nMsg.addEventListener('input', () => {
        charCountEl.textContent = `${nMsg.value.length} / 240`;
      });
    }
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
     Multi-Layer Aesthetic Parallax Intro, Navbar Pill/Bot & Timeline
     ------------------------------------------------------------------------ */
  const menu = $('#menu');
  const burger = $('#burger');
  const pill = $('#pill');
  const bot = $('#bot');
  const navLinks = $$('#menu a');
  const introStage = $('#home');
  const introSticky = $('#introSticky');
  const introBg = $('#introBg');
  const introAtmo = $('#introAtmo');
  const introFg = $('#introFg');
  const introHeadline = $('#introHeadline');
  const introParticles = $('#introParticles');
  const introFadeVeil = $('#introFadeVeil');
  const scrollCue = $('#scrollCue');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Smooth spring/lerp parallax state (scroll + mouse depth)
  const px = {
    curP: 0, targetP: 0,
    curMx: 0, targetMx: 0,
    curMy: 0, targetMy: 0,
    rafId: 0,
    initialized: false
  };

  function renderHeroParallax() {
    px.rafId = 0;
    if (!introStage || reducedMotion.matches) return;

    const ease = 0.095;
    px.curP += (px.targetP - px.curP) * 0.16;
    px.curMx += (px.targetMx - px.curMx) * ease;
    px.curMy += (px.targetMy - px.curMy) * ease;

    const p = px.curP;
    const mx = px.curMx;
    const my = px.curMy;

    // Layer 1 & 4: Scenic photo & person cutout locked in exact sync (zero ghosting!)
    const camScale = 1.04 + p * 0.12;
    const camX = mx * -10;
    const camY = my * -6;
    const camScrollY = -p * 3.2;
    const camTransform = `translate3d(${camX.toFixed(2)}px, calc(${camScrollY.toFixed(3)}vh + ${camY.toFixed(2)}px), 0) scale(${camScale.toFixed(4)})`;
    if (introBg) introBg.style.transform = camTransform;
    if (introFg) introFg.style.transform = camTransform;

    // Layer 2: Atmosphere (sun halo, rays, clouds, shimmer) moves at independent sky depth
    if (introAtmo) {
      const atmoX = mx * 16;
      const atmoY = my * 10;
      const atmoScrollY = -p * 7.5;
      const atmoScale = 1 + p * 0.06;
      introAtmo.style.transform = `translate3d(${atmoX.toFixed(2)}px, calc(${atmoScrollY.toFixed(3)}vh + ${atmoY.toFixed(2)}px), 0) scale(${atmoScale.toFixed(4)})`;
    }

    // Layer 3: Headline glides downward behind the person's silhouette + subtle 3D cursor shift
    if (introHeadline) {
      const headX = mx * 24;
      const headY = my * 14;
      const headScrollY = -10 + p * 27;
      const headScale = 1 - p * 0.09;
      const rotY = mx * 3.2;
      const rotX = my * -2.2;
      const headOpacity = p > 0.56 ? Math.max(0, 1 - (p - 0.56) / 0.34) : 1;
      introHeadline.style.transform = `translate3d(${headX.toFixed(2)}px, calc(${headScrollY.toFixed(3)}vh + ${headY.toFixed(2)}px), 0) scale(${headScale.toFixed(4)}) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      introHeadline.style.opacity = headOpacity.toFixed(3);
    }

    // Layer 5: Foreground bokeh particles move fastest for unmistakable depth
    if (introParticles) {
      const partX = mx * 38;
      const partY = my * 24;
      const partScrollY = -p * 18;
      introParticles.style.transform = `translate3d(${partX.toFixed(2)}px, calc(${partScrollY.toFixed(3)}vh + ${partY.toFixed(2)}px), 0)`;
      introParticles.style.opacity = String(Math.max(0, 1 - Math.max(p - 0.55, 0) * 2.2));
    }

    // Layer 6: Seamless dark ocean fade into #about
    if (introFadeVeil) {
      const veil = Math.min(1, Math.max(0, (p - 0.5) / 0.48));
      introFadeVeil.style.opacity = veil.toFixed(3);
    }

    if (scrollCue) {
      const cueOpacity = Math.max(0, 1 - p * 4.5);
      scrollCue.style.opacity = cueOpacity.toFixed(3);
      scrollCue.style.transform = `translate3d(0, ${(p * 28).toFixed(1)}px, 0)`;
    }

    const settled =
      Math.abs(px.targetP - px.curP) < 0.0005 &&
      Math.abs(px.targetMx - px.curMx) < 0.0008 &&
      Math.abs(px.targetMy - px.curMy) < 0.0008;

    if (!settled) {
      px.rafId = requestAnimationFrame(renderHeroParallax);
    }
  }

  function kickParallax() {
    if (!px.rafId && !reducedMotion.matches) {
      px.rafId = requestAnimationFrame(renderHeroParallax);
    }
  }

  if (introSticky && finePointer.matches && !reducedMotion.matches) {
    introSticky.addEventListener('pointermove', (e) => {
      const rect = introSticky.getBoundingClientRect();
      px.targetMx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      px.targetMy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      kickParallax();
    }, { passive: true });

    introSticky.addEventListener('pointerleave', () => {
      px.targetMx = 0;
      px.targetMy = 0;
      kickParallax();
    });
  }

  function movePill(el) {
    if (!el || !pill || !bot || !el.offsetWidth) return;
    pill.style.left = `${el.offsetLeft}px`;
    pill.style.width = `${el.offsetWidth}px`;
    bot.style.left = `${el.offsetLeft + el.offsetWidth / 2 - 15}px`;
  }

  function onScroll() {
    const h = window.innerHeight;
    const y = window.scrollY;

    // 1. Update scroll progress for multi-layer parallax hero
    if (introStage && !reducedMotion.matches) {
      const span = Math.max(introStage.offsetHeight - h, 1);
      px.targetP = Math.min(Math.max(y / span, 0), 1);
      if (!px.initialized) {
        px.curP = px.targetP;
        px.initialized = true;
      }
      kickParallax();
    } else if (introHeadline) {
      introHeadline.style.opacity = '1';
      introHeadline.style.transform = 'translateY(-8vh)';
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

    // 3. Light/dark navbar adaptation + dark-to-light sheet morph + global progress
    const scrollProgress = $('#scrollProgress');
    const maxDocScroll = Math.max(document.documentElement.scrollHeight - h, 1);
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${Math.min(Math.max(y / maxDocScroll, 0), 1).toFixed(4)})`;
    }

    const backToTop = $('#backToTop');
    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > h * 0.9);
    }

    const portfolio = $('#portfolio');
    if (portfolio) {
      const pTop = portfolio.getBoundingClientRect().top;
      document.body.classList.toggle('on-light', pTop < 140);
    }

    // 4. Numbered timeline highlight & glowing progress fill
    const timelineEl = $('#timeline');
    if (timelineEl) {
      const tlRect = timelineEl.getBoundingClientRect();
      const tlProgress = Math.min(Math.max((h * 0.68 - tlRect.top) / Math.max(tlRect.height, 1), 0), 1);
      timelineEl.style.setProperty('--tl-p', tlProgress.toFixed(3));
    }
    $$('.num-item').forEach((item) => {
      const r = item.getBoundingClientRect();
      item.classList.toggle('is-lit', r.top < h * 0.72 && r.bottom > h * 0.2);
    });

    // 5. Sticky scroll-driven horizontal polaroid gallery
    syncPolaroidScroll(false);
    moveSegIndicator();
  }

  // Fallback if intro images are not available
  const introImg = $('#introImg');
  if (introImg) introImg.addEventListener('error', () => introImg.remove());
  const introPerson = $('#introPerson');
  if (introPerson) introPerson.addEventListener('error', () => introPerson.remove());

  // Mobile menu toggle with backdrop & Escape support
  const navBackdrop = $('#navBackdrop');
  function setMobileMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    if (navBackdrop) navBackdrop.classList.toggle('is-open', open);
  }

  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    setMobileMenu(!menu.classList.contains('open'));
  });
  navLinks.forEach((a) => a.addEventListener('click', () => setMobileMenu(false)));
  if (navBackdrop) navBackdrop.addEventListener('click', () => setMobileMenu(false));
  document.addEventListener('click', (e) => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) {
      setMobileMenu(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) setMobileMenu(false);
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

  let projectSlideGo = null;

  function setupModalSlider(slides) {
    projectSlideGo = null;
    if (!slides || slides.length <= 1) return;
    let current = 0;
    const imgEl = modalBody.querySelector('.slider-img');
    const backdropEl = modalBody.querySelector('.slider-backdrop');
    const counterEl = modalBody.querySelector('.slider-counter');
    const dots = $$('.slider-dot', modalBody);

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      const nextSrc = slides[current];
      imgEl.classList.add('is-fading');
      requestAnimationFrame(() => {
        imgEl.src = nextSrc;
        if (backdropEl) backdropEl.src = nextSrc;
        setTimeout(() => imgEl.classList.remove('is-fading'), 90);
      });
      if (counterEl) counterEl.textContent = `${current + 1} / ${slides.length}`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
    }

    projectSlideGo = (step) => goTo(current + step);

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
          <img src="${slides[0]}" alt="" class="slider-backdrop" aria-hidden="true">
          <div class="slider-stage">
            <img src="${slides[0]}" alt="${p.t}" class="slider-img">
          </div>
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

    modal.classList.remove('is-polaroid');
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

  // Interactive Sticky Scroll-Driven Polaroid Gallery (3D Hover Tilt, Arrows & Lightbox)
  const polaroidStage = $('#polaroidStage');
  const polaroidRunway = $('#polaroidRunway');
  const polaroidPrev = $('#polaroidPrev');
  const polaroidNext = $('#polaroidNext');
  let activePolaroidIdx = -1;

  function openPolaroidLightbox(index) {
    const items = data[lang].polaroids;
    if (!items.length) return;
    activePolaroidIdx = (index + items.length) % items.length;
    const item = items[activePolaroidIdx];

    modal.classList.add('is-polaroid');
    modalBody.innerHTML = `
      <div class="polaroid-lightbox-media">
        <img src="${item.img}" alt="${item.title}">
        <button type="button" class="slider-btn slider-prev" aria-label="Previous photo">‹</button>
        <button type="button" class="slider-btn slider-next" aria-label="Next photo">›</button>
        <span class="slider-counter">${activePolaroidIdx + 1} / ${items.length}</span>
      </div>
      <div class="polaroid-lightbox-bar">
        <div>
          <h3>${item.title}</h3>
          <p>${item.sub}</p>
        </div>
        <span class="polaroid-lightbox-tag">${item.code}</span>
      </div>
    `;

    const prevBtn = modalBody.querySelector('.slider-prev');
    const nextBtn = modalBody.querySelector('.slider-next');
    if (prevBtn) prevBtn.addEventListener('click', () => openPolaroidLightbox(activePolaroidIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => openPolaroidLightbox(activePolaroidIdx + 1));
    if (!modal.open) modal.showModal();
  }

  function stepPolaroidGallery(direction) {
    if (!polaroidRunway || !polaroidStage) return;
    if (reducedMotion.matches) {
      const vp = $('#polaroidViewport');
      if (vp) vp.scrollBy({ left: direction * 340, behavior: 'smooth' });
      return;
    }
    const runwayTop = polaroidRunway.getBoundingClientRect().top + window.scrollY;
    const span = Math.max(polaroidRunway.offsetHeight - window.innerHeight, 1);
    const stepPx = Math.max(280, Math.round(span / 4));
    const clampedCurrent = Math.min(Math.max(window.scrollY, runwayTop), runwayTop + span);
    const targetY = Math.min(Math.max(clampedCurrent + direction * stepPx, runwayTop), runwayTop + span);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  if (polaroidStage) {
    // Subtle 3D tilt on hover per card (desktop fine pointer)
    if (finePointer.matches && !reducedMotion.matches) {
      polaroidStage.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.polaroid');
        if (!card) return;
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--ry', `${(nx * 12).toFixed(1)}deg`);
        card.style.setProperty('--rx', `${(-ny * 10).toFixed(1)}deg`);
      }, { passive: true });

      polaroidStage.addEventListener('pointerout', (e) => {
        const card = e.target.closest('.polaroid');
        if (card && !card.contains(e.relatedTarget)) {
          card.style.setProperty('--ry', '0deg');
          card.style.setProperty('--rx', '0deg');
        }
      });
    }

    polaroidStage.addEventListener('click', (e) => {
      const card = e.target.closest('[data-polaroid]');
      if (card) openPolaroidLightbox(Number(card.dataset.polaroid));
    });

    polaroidStage.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-polaroid]');
      if (!card) return;
      e.preventDefault();
      openPolaroidLightbox(Number(card.dataset.polaroid));
    });

    window.addEventListener('resize', layoutPolaroidRunway);
  }

  if (polaroidPrev) polaroidPrev.addEventListener('click', () => stepPolaroidGallery(-1));
  if (polaroidNext) polaroidNext.addEventListener('click', () => stepPolaroidGallery(1));

  document.addEventListener('keydown', (e) => {
    if (!modal.open) return;
    if (modal.classList.contains('is-polaroid')) {
      if (e.key === 'ArrowLeft') openPolaroidLightbox(activePolaroidIdx - 1);
      if (e.key === 'ArrowRight') openPolaroidLightbox(activePolaroidIdx + 1);
    } else if (projectSlideGo) {
      if (e.key === 'ArrowLeft') projectSlideGo(-1);
      if (e.key === 'ArrowRight') projectSlideGo(1);
    }
  });

  $('.modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => {
    modal.classList.remove('is-polaroid');
    projectSlideGo = null;
  });

  // Interactive Spotlight Glow, Portrait Tilt, 3D Folder Tilt & Back-to-Top
  const backToTopBtn = $('#backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  }

  if (finePointer.matches && !reducedMotion.matches) {
    document.addEventListener('pointermove', (e) => {
      const spot = e.target.closest('[data-spotlight]');
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        spot.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      }

      const folder = e.target.closest('.g-folder');
      if (folder) {
        const r = folder.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        folder.style.setProperty('--fry', `${(nx * 10).toFixed(1)}deg`);
        folder.style.setProperty('--frx', `${(-ny * 8).toFixed(1)}deg`);
      }
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      const folder = e.target.closest('.g-folder');
      if (folder && !folder.contains(e.relatedTarget)) {
        folder.style.setProperty('--fry', '0deg');
        folder.style.setProperty('--frx', '0deg');
      }
    });

    const portraitWrap = $('#photo');
    if (portraitWrap) {
      portraitWrap.addEventListener('pointermove', (e) => {
        const r = portraitWrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        portraitWrap.style.setProperty('--pry', `${(nx * 8).toFixed(1)}deg`);
        portraitWrap.style.setProperty('--prx', `${(-ny * 6).toFixed(1)}deg`);
      }, { passive: true });
      portraitWrap.addEventListener('pointerleave', () => {
        portraitWrap.style.setProperty('--pry', '0deg');
        portraitWrap.style.setProperty('--prx', '0deg');
      });
    }
  }

  // Animated Count-Up Stats when entering view
  const statsContainer = $('#quickStats');
  if (statsContainer && !reducedMotion.matches && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        $$('[data-count]', statsContainer).forEach((el) => {
          const target = Number(el.dataset.count);
          const decimals = Number(el.dataset.decimals || 0);
          const suffix = el.dataset.suffix || '';
          const duration = 950;
          const start = performance.now();
          function tick(now) {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = target * eased;
            el.textContent = `${decimals ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
            if (t < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
        obs.unobserve(en.target);
      });
    }, { threshold: 0.35 });
    statObserver.observe(statsContainer);
  }

  // Copy buttons with checkmark feedback
  const checkIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  $$('[data-copy]').forEach((btn) => {
    const origHtml = btn.innerHTML;
    let resetTimer = null;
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
      btn.classList.add('is-copied');
      btn.innerHTML = checkIconSvg;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.classList.remove('is-copied');
        btn.innerHTML = origHtml;
      }, 1600);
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

  // Interactive Cursor-Responsive Constellation & Aurora Background Canvases
  function initInteractiveBackgrounds() {
    const canvases = $$('.bg-canvas');
    if (!canvases.length) return;

    const pointer = { x: -9999, y: -9999, active: false };
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });
    document.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    const instances = canvases.map((canvas) => {
      const ctx = canvas.getContext('2d');
      const isDark = canvas.dataset.bgTheme === 'dark';
      const host = canvas.parentElement;
      const state = {
        canvas, ctx, host, isDark,
        w: 0, h: 0,
        visible: false,
        mx: -9999, my: -9999,
        nodes: [],
        ripples: []
      };

      function seedNodes() {
        const area = state.w * state.h;
        const count = Math.max(24, Math.min(68, Math.round(area / 21000)));
        state.nodes = Array.from({ length: count }, () => {
          const speed = 0.22 + Math.random() * 0.34;
          const angle = Math.random() * Math.PI * 2;
          return {
            x: Math.random() * state.w,
            y: Math.random() * state.h,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            ox: 0, oy: 0,
            r: 1.3 + Math.random() * 1.9,
            alpha: 0.28 + Math.random() * 0.42,
            phase: Math.random() * Math.PI * 2
          };
        });
      }

      function resize() {
        const rect = host.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        state.w = Math.max(1, Math.round(rect.width));
        state.h = Math.max(1, Math.round(rect.height));
        canvas.width = Math.round(state.w * dpr);
        canvas.height = Math.round(state.h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (!state.nodes.length || Math.abs(state.nodes.length - Math.round((state.w * state.h) / 21000)) > 14) {
          seedNodes();
        }
      }

      state.resize = resize;
      resize();
      return state;
    });

    // Click ripple across whichever background is under the pointer
    window.addEventListener('pointerdown', (e) => {
      if (reducedMotion.matches) return;
      instances.forEach((st) => {
        if (!st.visible) return;
        const r = st.host.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          st.ripples.push({
            x: e.clientX - r.left,
            y: e.clientY - r.top,
            radius: 6,
            maxRadius: 210,
            alpha: st.isDark ? 0.42 : 0.28
          });
          if (st.ripples.length > 4) st.ripples.shift();
        }
      });
    }, { passive: true });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => instances.forEach((st) => st.resize()), 120);
    });

    function drawInstance(st, time, animate) {
      const { ctx, w, h, isDark, nodes, ripples } = st;
      ctx.clearRect(0, 0, w, h);

      const rect = st.host.getBoundingClientRect();
      const inside = pointer.active &&
        pointer.x >= rect.left - 80 && pointer.x <= rect.right + 80 &&
        pointer.y >= rect.top - 80 && pointer.y <= rect.bottom + 80;

      if (inside) {
        const tx = pointer.x - rect.left;
        const ty = pointer.y - rect.top;
        if (st.mx < -5000) {
          st.mx = tx;
          st.my = ty;
        } else {
          st.mx += (tx - st.mx) * 0.14;
          st.my += (ty - st.my) * 0.14;
        }
      } else if (st.mx > -5000) {
        st.mx = -9999;
        st.my = -9999;
      }

      const hasCursor = st.mx > -5000;

      // 1. Soft interactive aurora spotlight following the cursor
      if (hasCursor) {
        const glowR = isDark ? 340 : 300;
        const grad = ctx.createRadialGradient(st.mx, st.my, 0, st.mx, st.my, glowR);
        if (isDark) {
          grad.addColorStop(0, 'rgba(47, 107, 255, 0.24)');
          grad.addColorStop(0.42, 'rgba(56, 189, 248, 0.09)');
          grad.addColorStop(1, 'rgba(47, 107, 255, 0)');
        } else {
          grad.addColorStop(0, 'rgba(47, 107, 255, 0.11)');
          grad.addColorStop(0.45, 'rgba(56, 189, 248, 0.045)');
          grad.addColorStop(1, 'rgba(47, 107, 255, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Update nodes (drift + elastic cursor repulsion + ripple push)
      const cursorRadius = 185;
      const linkDist = 138;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          if (n.y > h + 20) n.y = -20;

          let targetOx = 0;
          let targetOy = 0;
          if (hasCursor) {
            const dx = n.x - st.mx;
            const dy = n.y - st.my;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.01 && dist < cursorRadius) {
              const force = (1 - dist / cursorRadius) * 34;
              targetOx += (dx / dist) * force;
              targetOy += (dy / dist) * force;
            }
          }

          for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
            const rp = ripples[rIdx];
            const dx = n.x - rp.x;
            const dy = n.y - rp.y;
            const dist = Math.hypot(dx, dy);
            const band = Math.abs(dist - rp.radius);
            if (dist > 0.01 && band < 34) {
              const push = (1 - band / 34) * 24 * rp.alpha;
              targetOx += (dx / dist) * push;
              targetOy += (dy / dist) * push;
            }
          }

          n.ox += (targetOx - n.ox) * 0.14;
          n.oy += (targetOy - n.oy) * 0.14;
        }
        n.px = n.x + n.ox;
        n.py = n.y + n.oy;
      }

      // 3. Draw constellation lines between neighboring nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            let boost = 1;
            if (hasCursor) {
              const midDist = Math.hypot((a.px + b.px) * 0.5 - st.mx, (a.py + b.py) * 0.5 - st.my);
              if (midDist < cursorRadius) boost = 1 + (1 - midDist / cursorRadius) * 2.1;
            }
            const op = (1 - dist / linkDist) * (isDark ? 0.16 : 0.13) * boost;
            ctx.strokeStyle = isDark
              ? `rgba(125, 211, 252, ${Math.min(0.55, op).toFixed(3)})`
              : `rgba(47, 107, 255, ${Math.min(0.42, op).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // 4. Draw direct luminous links from cursor to nearby nodes + draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let near = 0;
        if (hasCursor) {
          const dist = Math.hypot(n.px - st.mx, n.py - st.my);
          if (dist < cursorRadius) {
            near = 1 - dist / cursorRadius;
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${(near * 0.42).toFixed(3)})`
              : `rgba(47, 107, 255, ${(near * 0.3).toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(st.mx, st.my);
            ctx.lineTo(n.px, n.py);
            ctx.stroke();
          }
        }

        const pulse = animate ? (0.85 + Math.sin(time * 0.0018 + n.phase) * 0.15) : 1;
        const radius = n.r + near * 1.9;
        const alpha = Math.min(1, n.alpha * pulse + near * 0.55);
        ctx.fillStyle = isDark
          ? (near > 0.25 ? `rgba(186, 230, 253, ${alpha.toFixed(3)})` : `rgba(147, 180, 251, ${alpha.toFixed(3)})`)
          : (near > 0.25 ? `rgba(47, 107, 255, ${alpha.toFixed(3)})` : `rgba(100, 116, 139, ${(alpha * 0.65).toFixed(3)})`);
        ctx.beginPath();
        ctx.arc(n.px, n.py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Draw expanding click ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 5.2;
        rp.alpha *= 0.945;
        if (rp.radius >= rp.maxRadius || rp.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = isDark
          ? `rgba(56, 189, 248, ${rp.alpha.toFixed(3)})`
          : `rgba(47, 107, 255, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    if (reducedMotion.matches) {
      instances.forEach((st) => drawInstance(st, 0, false));
      return;
    }

    let rafId = 0;
    function tick(time) {
      let anyVisible = false;
      for (let i = 0; i < instances.length; i++) {
        if (instances[i].visible) {
          anyVisible = true;
          drawInstance(instances[i], time, true);
        }
      }
      rafId = anyVisible ? requestAnimationFrame(tick) : 0;
    }

    if ('IntersectionObserver' in window) {
      const bgIo = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          const st = instances.find((item) => item.host.parentElement === en.target);
          if (st) st.visible = en.isIntersecting;
        });
        if (!rafId && instances.some((st) => st.visible)) {
          rafId = requestAnimationFrame(tick);
        }
      }, { rootMargin: '120px 0px' });
      instances.forEach((st) => bgIo.observe(st.host.parentElement));
    } else {
      instances.forEach((st) => { st.visible = true; });
      rafId = requestAnimationFrame(tick);
    }
  }

  // Init
  applyLang(lang);
  initInteractiveBackgrounds();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll);
  onScroll();
})();
