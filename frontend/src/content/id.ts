/**
 * src/content/id.ts — all website text in Bahasa Indonesia.
 *
 * SOURCE: docs/CONTENT.md (verbatim — no edits, no fixes, no translations).
 * Known typos, mixed English/Indonesian, and original emphasis markers (**bold**, _italic_)
 * are preserved exactly as the client supplied them.
 *
 * Do NOT import this file from components. Use useLanding() instead.
 */
import type { Sections } from '@/types/landing'

export const sections: Sections = {
  // ── Hero ────────────────────────────────────────────────────────────────
  hero: {
    eyebrow: 'SELAMAT DATANG DI MENTARI PAGI',
    title: 'Awal yang Hangat, Bekal untuk Kehidupan',
    subtitle:
      'Sebuah ruang bagi anak untuk tumbuh, menemukan dirinya, dan memulai perjalanan belajar dengan penuh makna.',
    primary_cta_label: 'Jadwalkan Kunjungan',
    secondary_cta_label: 'Kenali Mentari Pagi',
  },

  // ── Our School ──────────────────────────────────────────────────────────
  our_school: {
    eyebrow: 'Our School',
    title: 'Selamat Datang di Mentari Pagi Montessori Preschool',
    tagline: 'Sebuah awal yang indah untuk perjalanan tumbuh anak.',
    paragraphs: [
      'Mentari Pagi Montessori Preschool adalah lingkungan belajar Montessori bagi anak usia 1,5–3 tahun yang berlokasi di Kudus, Jawa Tengah. Melalui Montessori Toddler Program dengan pendekatan _mixed-age classroom_, kami menghadirkan ruang yang hangat, dipersiapkan dengan penuh perhatian dan penghormatan.',
      'Anak belajar melalui pengalaman nyata, memperoleh kesempatan untuk memilih aktivitas dan bergerak bebas dalam batas-batas yang jelas, serta membangun kemandirian.',
    ],
    quote:
      'Terinspirasi dari pemikiran Dr. Maria Montessori, _Education as an Aid to Life_ — pendidikan sebagai bantuan bagi kehidupan',
  },

  // ── Founder ─────────────────────────────────────────────────────────────
  founder: {
    eyebrow: 'Mengenal Founder',
    name: 'Dyah Ayu',
    role: 'Founder & Head Of School',
    paragraphs: [
      'Perjalanan beliau di dunia pendidikan tumbuh dari berbagai peran yang dijalani hingga saat ini. Sebagai seorang ibu, dosen kebidanan, sekaligus peneliti di bidang kesehatan mental ibu dan anak, beliau melihat bahwa setiap anak memiliki cara dan waktunya sendiri untuk berkembang.',
      'Beliau menempuh pendidikan sarjana dan magister di Universitas Aisyiyah Yogyakarta, pendidikan profesi di Semarang, serta Diploma Montessori di Montessori Haus Asia.',
      'Ketertarikan pada Montessori berawal dari pemahaman bahwa anak tidak hanya membutuhkan stimulasi untuk belajar, tetapi juga lingkungan yang terstruktur, pendampingan yang tepat, dan orang tua yang merasa didukung dalam proses pengasuhan.',
      'Ketika mengenal pendekatan Montessori, beliau menemukan banyak hal yang terasa saling melengkapi. Montessori menghormati keunikan setiap anak, memberikan ruang bagi kemandirian yang tumbuh secara bertahap, dan membantu orang tua memahami bahwa di balik setiap perilaku anak, selalu ada kebutuhan dan proses perkembangan yang sedang berlangsung.',
      'Melalui Mentari Pagi Montessori Preschool, beliau ingin menghadirkan lingkungan belajar yang tidak hanya mendampingi anak bertumbuh, tetapi juga menjadi ruang bagi orang tua untuk belajar, memahami, dan menjalani perjalanan pengasuhan dengan lebih bermakna.',
    ],
    quote:
      '\u201CAnak tidak selalu membutuhkan kita untuk melakukan lebih banyak hal bagi mereka. Terkadang, mereka hanya membutuhkan lingkungan yang tepat dan seseorang yang percaya pada kemampuannya untuk tumbuh.\u201D',
  },

  // ── Vision & Mission ────────────────────────────────────────────────────
  vision_mission: {
    eyebrow: 'Visi Misi',
    vision_title: 'Visi',
    vision:
      'Menjadi lingkungan belajar Montessori yang menghormati potensi dan keunikan setiap anak serta mendukung perkembangan alaminya agar tumbuh menjadi pribadi yang mampu bergerak, berkomunikasi, mandiri, dan bertanggung jawab.',
    mission_title: 'Misi',
    missions: [
      'Menyediakan lingkungan belajar yang dipersiapkan dengan baik, aman, dan sesuai dengan kebutuhan serta tahap perkembangan anak.',
      'Mendukung perkembangan gerak dan koordinasi anak melalui kesempatan untuk bergerak, bereksplorasi, dan berinteraksi dengan lingkungan secara bebas dan terarah.',
      'Mengembangkan kemampuan komunikasi anak melalui percakapan, interaksi, dan pengalaman berbahasa dalam kehidupan sehari-hari.',
      'Menumbuhkan kemandirian dan disiplin diri melalui aktivitas nyata, kesempatan untuk memilih, serta pengalaman merawat diri dan lingkungan.',
      'Membangun kemitraan dengan orang tua melalui komunikasi dan kolaborasi yang berkesinambungan dalam mendukung tumbuh kembang anak.',
    ],
    mission_note:
      'Dalam keseharian, misi ini diwujudkan melalui kesempatan anak melakukan aktivitas seperti mengoordinasikan tubuh melalui Practical Life, komunikasi dan mendengarkan dalam interaksi sehari-hari, memilih aktivitas, serta merawat diri dan lingkungan. Kemitraan dengan keluarga dibangun melalui komunikasi berkala dan berbagi hasil observasi mengenai proses perkembangan anak.',
  },

  // ── Curriculum ──────────────────────────────────────────────────────────
  curriculum: {
    eyebrow: 'Curriculum',
    kicker: 'THE MONTESSORI FOUNDATIONS',
    title: 'Hands-on learning builds a thinking mind.',
    areas: [
      {
        slug: 'practical-life',
        title: 'Practical Life',
        description:
          'membangun kemandirian, koordinasi gerak, konsentrasi, serta kemampuan merawat diri dan lingkungan.',
      },
      {
        slug: 'sensorial',
        title: 'Sensorial',
        description:
          'mengembangkan kemampuan mengenali, membedakan, dan mengorganisasi informasi sensorik melalui pengalaman konkret.',
      },
      {
        slug: 'language',
        title: 'Language',
        description:
          'mendukung perkembangan komunikasi, kosakata, kemampuan mendengarkan, dan kesiapan berbahasa.',
      },
      {
        slug: 'early-math',
        title: 'Early Mathematics',
        description:
          'membandingkan ukuran, mengurutkan benda, mengelompokkan objek konkret, dan pengalaman kuantitas dalam rutinitas.',
      },
      {
        slug: 'cultural',
        title: 'Cultural Studies',
        description:
          'memperkenalkan anak pada lingkungan alam, kehidupan, hewan, tumbuhan, dan dunia di sekitarnya.',
      },
    ],
  },

  // ── Art & Craft ─────────────────────────────────────────────────────────
  art_craft: {
    eyebrow: 'Art & Craft',
    title: 'Seni dan Kerajinan',
    paragraphs: [
      'Kegiatan seni dan kerajinan memberikan kesempatan kepada anak untuk mengeksplorasi berbagai media dan bahan melalui pengalaman langsung. Pada usia 1,5–3 tahun, anak sedang mengembangkan koordinasi gerak, kemampuan menggunakan tangan, serta ketertarikan terhadap karakteristik berbagai benda. Kegiatan seni dapat menjadi sarana bagi anak untuk mencoba, mengamati, dan mengekspresikan pengalaman melalui berbagai bentuk karya (Edwards, Gandini, & Forman, 2012).',
      'Dalam kegiatan _Art & Craft_, perhatian utama tidak hanya terletak pada hasil karya yang dihasilkan, tetapi juga pada proses eksplorasi anak. Anak diberikan kesempatan untuk mengenal karakteristik bahan, mencoba berbagai gerakan, memilih media, dan menggunakan alat sesuai kemampuan serta kesiapan perkembangannya.',
      'Aktivitas seni untuk toddler sebaiknya tidak terlalu berorientasi pada hasil akhir yang seragam. Anak tidak harus menghasilkan karya yang sama dengan contoh guru. Sebaliknya, guru memberikan ruang agar anak dapat bereksplorasi sesuai minat dan kemampuannya.',
    ],
  },

  // ── Daily Life ──────────────────────────────────────────────────────────
  daily_life: {
    eyebrow: 'DAILY LIFE',
    title: 'Montessori Learning',
    subtitle: 'Toddler Program (usia 1,5–3 tahun) — durasi sekitar 2 jam per sesi',
    schedule: [
      { time: '0–15 menit',    activity: 'Arrival & Preparation' },
      { time: '15–100 menit',  activity: 'Montessori Work Cycle' },
      { time: '100–115 menit', activity: 'Group Activity' },
      { time: '115–120 menit', activity: 'Closing & Goodbye' },
    ],
    note: 'Daily Routine Class merupakan gambaran alur kegiatan dalam satu sesi. Pelaksanaan dapat menyesuaikan kebutuhan, kesiapan, dan ritme anak, terutama ketika anak sedang berkonsentrasi pada aktivitas yang dipilihnya. Durasi setiap bagian bukan batas kaku yang mengharuskan anak menghentikan pekerjaan yang sedang dilakukan.',
    principles_title: 'Prinsip Pendampingan Anak',
    principles: [
      'Menghormati setiap anak sebagai individu yang memiliki potensi dan ritme perkembangan masing-masing.',
      'Menyediakan lingkungan belajar yang aman, teratur, menarik, dan sesuai kebutuhan perkembangan anak.',
      'Memberikan kesempatan kepada anak untuk membangun kemandirian melalui aktivitas nyata.',
      'Menghargai proses belajar melalui pengulangan, eksplorasi, dan pengalaman langsung.',
      'Menempatkan guru sebagai prepared adult yang mengamati, mempersiapkan lingkungan, memberikan presentasi, dan mendampingi sesuai kebutuhan anak.',
    ],
  },

  // ── Community ───────────────────────────────────────────────────────────
  community: {
    eyebrow: 'Komunitas',
    title: 'A Community Where Families Belong',
    intro:
      'Community building is at the heart of Mentari Pagi Montessori. Throughout the year, we bring families together to build friendships, and create a genuine sense of belonging.',
    activities: [
      {
        slug: 'memetik',
        eyebrow: 'Memetik BUAH atau SAYURAN',
        title: 'Menjelajah Alam',
        description:
          'Anak dan orang tua menikmati keindahan alam, mengenal berbagai buah dan sayuran, serta belajar tentang lingkungan melalui pengalaman langsung. Sebuah kesempatan untuk tumbuh bersama alam dan membuat kenangan di luar hari-hari sekolah.',
      },
      {
        slug: 'open-talk',
        eyebrow: 'RUANG TUMBUH ORANG TUA',
        title: 'Belajar dan Berbagi',
        description:
          'Orang tua berkumpul dalam Open Talk, parenting session, dan diskusi Montessori. Sebuah ruang untuk berbagi pengalaman, memahami perkembangan dan kebutuhan anak, serta menemukan cara mendampingi anak dengan lebih baik.',
      },
      {
        slug: 'family-outing',
        eyebrow: 'FAMILY OUTING',
        title: 'Kebersamaan dan Koneksi',
        description:
          'Keluarga mengikuti kegiatan di luar sekolah untuk mempererat hubungan antara anak dan orang tua, membangun persahabatan antar keluarga, serta menikmati pengalaman bersama di luar lingkungan kelas.',
      },
    ],
    closing:
      'Mentari Pagi Montessori Preschool, percaya bahwa pendidikan anak merupakan perjalanan yang dibangun bersama antara sekolah dan keluarga. Orang tua adalah pendidik pertama dan bagian penting dalam proses tumbuh kembang anak. Oleh karena itu, kami memandang orang tua bukan hanya sebagai pihak yang mempercayakan pendidikan anak kepada sekolah, tetapi sebagai mitra yang berjalan bersama dalam mendampingi setiap tahap perkembangannya',
  },

  // ── Admission ───────────────────────────────────────────────────────────
  admission: {
    eyebrow: 'Admission',
    title: 'Perjalanan Dimulai dengan Sebuah Kunjungan',
    intro:
      'Cara terbaik untuk mengenal Mentari Pagi adalah dengan datang dan merasakannya secara langsung. Kami mengundang orang tua untuk berkunjung, melihat lingkungan belajar yang kami persiapkan, bertemu dengan pendidik, dan mengenal lebih dekat pendekatan Montessori yang kami hadirkan bagi anak.',
    steps: [
      {
        number: '01',
        title: 'Jadwalkan Kunjungan',
        body: [
          'Kami menyambut setiap keluarga untuk mengenal Mentari Pagi melalui kunjungan pribadi. Anda dapat melihat lingkungan belajar, berbincang mengenai kebutuhan dan tahap perkembangan anak, serta mengenal program kami lebih dekat.',
          'Hubungi Miss Ayu untuk mengatur jadwal kunjungan.',
        ],
        cta: { label: 'Jadwalkan Kunjungan melalui WhatsApp', kind: 'whatsapp' },
      },
      {
        number: '02',
        title: 'Lengkapi Formulir Pendaftaran',
        body: [
          'Setelah kunjungan, keluarga melanjutkan proses pendaftaran dapat mengisi formulir pendaftaran yang telah kami sediakan.',
          'Formulir ini membantu kami mengenal anak dan keluarga dengan lebih baik, sehingga proses adaptasi dan pendampingan dapat dipersiapkan dengan penuh perhatian.',
        ],
        cta: { label: 'Isi Formulir Pendaftaran', kind: 'form' },
      },
      {
        number: '03',
        title: 'Konfirmasi Penerimaan dan Penandatanganan Kontrak',
        body: [
          'Setelah proses pendaftaran dan konfirmasi penerimaan, orang tua akan menerima informasi mengenai langkah selanjutnya. Penandatanganan kontrak menjadi bagian dari konfirmasi sekaligus awal dari kemitraan antara keluarga dan sekolah dalam mendampingi perjalanan tumbuh anak.',
        ],
        cta: null,
      },
    ],
  },

  // ── Visit / Kontak ──────────────────────────────────────────────────────
  visit: {
    eyebrow: 'Kontak',
    title: 'Kunjungi Mentari Pagi',
    body: 'Hubungi Miss Ayu untuk mengatur jadwal kunjungan.',
  },

  // ── FAQ ─────────────────────────────────────────────────────────────────
  faq: {
    eyebrow: 'FAQ',
    title: 'Pertanyaan yang Sering Ditanyakan',
    items: [
      {
        question: 'Anak usia berapa yang dapat mengikuti program Mentari Pagi Montessori Preschool?',
        answer:
          'Mentari Pagi Montessori Preschool menyediakan Montessori Toddler Program untuk anak usia 1,5–3 tahun dengan pendekatan mixed-age classroom.',
      },
      {
        question: 'Bagaimana jadwal kegiatan di Mentari Pagi?',
        answer:
          'Kegiatan berlangsung pada hari dan sesi yang telah ditentukan sesuai program. Orang tua dapat menghubungi tim Mentari Pagi untuk mendapatkan informasi jadwal yang tersedia.',
      },
      {
        question: 'Bagaimana proses adaptasi anak di awal program?',
        answer:
          'Setiap anak memiliki proses adaptasi yang berbeda. Tim Mentari Pagi berkomunikasi dengan keluarga untuk memahami kebiasaan, kebutuhan, dan kesiapan anak, serta menyepakati langkah adaptasi yang sesuai.',
      },
      {
        question: 'Bagaimana kegiatan belajar di Mentari Pagi Montessori?',
        answer:
          'Anak belajar melalui pengalaman nyata, menggunakan Aparatus Montessori, serta melakukan aktivitas sehari-hari yang mendukung kemandirian, konsentrasi, koordinasi, dan eksplorasi lingkungan.',
      },
      {
        question: 'Bagaimana cara mendaftarkan anak di Mentari Pagi?',
        answer:
          'Orang tua dapat menghubungi tim Mentari Pagi melalui kontak pendaftaran untuk memperoleh informasi mengenai trial class, ketersediaan program dan proses pendaftaran.',
      },
    ],
  },
}
