# CONTENT.md — Mentari Pagi Montessori Studio

Source: the client's requirement document (website.docx). The website text below is copied verbatim, including spelling and the mix of English and Indonesian. Agents must not change, tidy, or translate it. Emphasis (**bold**, _italic_) follows the original document.

Only the notes and labels in English, such as this paragraph, are for the team.

Field names in each section match the keys of the `sections` object in `frontend/src/content/id.ts` (Phase 3).

## hero

- **eyebrow:** SELAMAT DATANG DI MENTARI PAGI
- **title:** Awal yang Hangat, Bekal untuk Kehidupan
- **subtitle:** Sebuah ruang bagi anak untuk tumbuh, menemukan dirinya, dan memulai perjalanan belajar dengan penuh makna.
- **primary_cta_label:** Jadwalkan Kunjungan  (taken from Admission step 01)
- **secondary_cta_label:** Kenali Mentari Pagi  (DRAFT, not from the client)

## our_school

- **eyebrow:** Our School
- **title:** Selamat Datang di Mentari Pagi Montessori Studio
- **tagline:** Sebuah awal yang indah untuk perjalanan tumbuh anak.
- **paragraphs:**
  1. Mentari Pagi Montessori Studio adalah lingkungan belajar Montessori bagi anak usia 1,5–3 tahun yang berlokasi di Kudus, Jawa Tengah. Melalui Montessori Toddler Program dengan pendekatan _mixed-age classroom_, kami menghadirkan ruang yang hangat, dipersiapkan dengan penuh perhatian dan penghormatan.
  1. Anak belajar melalui pengalaman nyata, memperoleh kesempatan untuk memilih aktivitas dan bergerak bebas dalam batas-batas yang jelas, serta membangun kemandirian.
- **quote:** Terinspirasi dari pemikiran Dr. Maria Montessori, _Education as an Aid to Life_ — pendidikan sebagai bantuan bagi kehidupan

## founder

- **eyebrow:** Mengenal Founder
- **name:** Dyah Ayu
- **role:** Founder & Head Of School
- **paragraphs:**
  1. Perjalanan beliau di dunia pendidikan tumbuh dari berbagai peran yang dijalani hingga saat ini. Sebagai seorang ibu, dosen kebidanan, sekaligus peneliti di bidang kesehatan mental ibu dan anak, beliau melihat bahwa setiap anak memiliki cara dan waktunya sendiri untuk berkembang.
  1. Beliau menempuh pendidikan sarjana dan magister di Universitas Aisyiyah Yogyakarta, pendidikan profesi di Semarang, serta Diploma Montessori di Montessori Haus Asia.
  1. Ketertarikan pada Montessori berawal dari pemahaman bahwa anak tidak hanya membutuhkan stimulasi untuk belajar, tetapi juga lingkungan yang terstruktur, pendampingan yang tepat, dan orang tua yang merasa didukung dalam proses pengasuhan.
  1. Ketika mengenal pendekatan Montessori, beliau menemukan banyak hal yang terasa saling melengkapi. Montessori menghormati keunikan setiap anak, memberikan ruang bagi kemandirian yang tumbuh secara bertahap, dan membantu orang tua memahami bahwa di balik setiap perilaku anak, selalu ada kebutuhan dan proses perkembangan yang sedang berlangsung.
  1. Melalui Mentari Pagi Montessori Studio, beliau ingin menghadirkan lingkungan belajar yang tidak hanya mendampingi anak bertumbuh, tetapi juga menjadi ruang bagi orang tua untuk belajar, memahami, dan menjalani perjalanan pengasuhan dengan lebih bermakna.
- **quote:** “Anak tidak selalu membutuhkan kita untuk melakukan lebih banyak hal bagi mereka. Terkadang, mereka hanya membutuhkan lingkungan yang tepat dan seseorang yang percaya pada kemampuannya untuk tumbuh.”

## vision_mission

- **eyebrow:** Visi Misi
- **vision_title:** Visi
- **vision:** Menjadi lingkungan belajar Montessori yang menghormati potensi dan keunikan setiap anak serta mendukung perkembangan alaminya agar tumbuh menjadi pribadi yang mampu bergerak, berkomunikasi, mandiri, dan bertanggung jawab.
- **mission_title:** Misi
- **missions:**
  1. Menyediakan lingkungan belajar yang dipersiapkan dengan baik, aman, dan sesuai dengan kebutuhan serta tahap perkembangan anak.
  1. Mendukung perkembangan gerak dan koordinasi anak melalui kesempatan untuk bergerak, bereksplorasi, dan berinteraksi dengan lingkungan secara bebas dan terarah.
  1. Mengembangkan kemampuan komunikasi anak melalui percakapan, interaksi, dan pengalaman berbahasa dalam kehidupan sehari-hari.
  1. Menumbuhkan kemandirian dan disiplin diri melalui aktivitas nyata, kesempatan untuk memilih, serta pengalaman merawat diri dan lingkungan.
  1. Membangun kemitraan dengan orang tua melalui komunikasi dan kolaborasi yang berkesinambungan dalam mendukung tumbuh kembang anak.
- **mission_note:** Dalam keseharian, misi ini diwujudkan melalui kesempatan anak melakukan aktivitas seperti mengoordinasikan tubuh melalui Practical Life, komunikasi dan mendengarkan dalam interaksi sehari-hari, memilih aktivitas, serta merawat diri dan lingkungan. Kemitraan dengan keluarga dibangun melalui komunikasi berkala dan berbagi hasil observasi mengenai proses perkembangan anak.

## curriculum

- **eyebrow:** Curriculum
- **kicker:** THE MONTESSORI FOUNDATIONS
- **title:** Hands-on learning builds a thinking mind.
- **areas:**
  - slug: practical-life
    title: Practical Life
    description: membangun kemandirian, koordinasi gerak, konsentrasi, serta kemampuan merawat diri dan lingkungan.
  - slug: sensorial
    title: Sensorial
    description: mengembangkan kemampuan mengenali, membedakan, dan mengorganisasi informasi sensorik melalui pengalaman konkret.
  - slug: language
    title: Language
    description: mendukung perkembangan komunikasi, kosakata, kemampuan mendengarkan, dan kesiapan berbahasa.
  - slug: early-math
    title: Early Mathematics
    description: membandingkan ukuran, mengurutkan benda, mengelompokkan objek konkret, dan pengalaman kuantitas dalam rutinitas.
  - slug: cultural
    title: Cultural Studies
    description: memperkenalkan anak pada lingkungan alam, kehidupan, hewan, tumbuhan, dan dunia di sekitarnya.

## daily_life

- **eyebrow:** DAILY LIFE
- **title:** Montessori Learning
- **subtitle:** Toddler Program (usia 1,5–3 tahun) — durasi sekitar 2 jam per sesi
- **schedule:**
  - time: 0–15 menit
    activity: Arrival & Preparation
  - time: 15–100 menit
    activity: Montessori Work Cycle
  - time: 100–115 menit
    activity: Group Activity
  - time: 115–120 menit
    activity: Closing & Goodbye
- **note:** Daily Routine Class merupakan gambaran alur kegiatan dalam satu sesi. Pelaksanaan dapat menyesuaikan kebutuhan, kesiapan, dan ritme anak, terutama ketika anak sedang berkonsentrasi pada aktivitas yang dipilihnya. Durasi setiap bagian bukan batas kaku yang mengharuskan anak menghentikan pekerjaan yang sedang dilakukan.
- **principles_title:** Prinsip Pendampingan Anak
- **principles:**
  1. Menghormati setiap anak sebagai individu yang memiliki potensi dan ritme perkembangan masing-masing.
  1. Menyediakan lingkungan belajar yang aman, teratur, menarik, dan sesuai kebutuhan perkembangan anak.
  1. Memberikan kesempatan kepada anak untuk membangun kemandirian melalui aktivitas nyata.
  1. Menghargai proses belajar melalui pengulangan, eksplorasi, dan pengalaman langsung.
  1. Menempatkan guru sebagai prepared adult yang mengamati, mempersiapkan lingkungan, memberikan presentasi, dan mendampingi sesuai kebutuhan anak.

## community

- **eyebrow:** Komunitas
- **title:** A Community Where Families Belong
- **intro:** Community building is at the heart of Mentari Pagi Montessori. Throughout the year, we bring families together to build friendships, and create a genuine sense of belonging.
- **activities:**
  - slug: memetik
    eyebrow: Memetik BUAH atau SAYURAN
    title: Menjelajah Alam
    description: Anak dan orang tua menikmati keindahan alam, mengenal berbagai buah dan sayuran, serta belajar tentang lingkungan melalui pengalaman langsung. Sebuah kesempatan untuk tumbuh bersama alam dan membuat kenangan di luar hari-hari sekolah.
  - slug: open-talk
    eyebrow: RUANG TUMBUH ORANG TUA
    title: Belajar dan Berbagi
    description: Orang tua berkumpul dalam Open Talk, parenting session, dan diskusi Montessori. Sebuah ruang untuk berbagi pengalaman, memahami perkembangan dan kebutuhan anak, serta menemukan cara mendampingi anak dengan lebih baik.
  - slug: family-outing
    eyebrow: FAMILY OUTING
    title: Kebersamaan dan Koneksi
    description: Keluarga mengikuti kegiatan di luar sekolah untuk mempererat hubungan antara anak dan orang tua, membangun persahabatan antar keluarga, serta menikmati pengalaman bersama di luar lingkungan kelas.
- **closing:** Mentari Pagi Montessori Studio, percaya bahwa pendidikan anak merupakan perjalanan yang dibangun bersama antara sekolah dan keluarga. Orang tua adalah pendidik pertama dan bagian penting dalam proses tumbuh kembang anak. Oleh karena itu, kami memandang orang tua bukan hanya sebagai pihak yang mempercayakan pendidikan anak kepada sekolah, tetapi sebagai mitra yang berjalan bersama dalam mendampingi setiap tahap perkembangannya

## admission

- **eyebrow:** Admission
- **title:** Perjalanan Dimulai dengan Sebuah Kunjungan
- **intro:** Cara terbaik untuk mengenal Mentari Pagi adalah dengan datang dan merasakannya secara langsung. Kami mengundang orang tua untuk berkunjung, melihat lingkungan belajar yang kami persiapkan, bertemu dengan pendidik, dan mengenal lebih dekat pendekatan Montessori yang kami hadirkan bagi anak.
- **steps:**
  - number: 01
    title: Jadwalkan Kunjungan
    body:
      1. Kami menyambut setiap keluarga untuk mengenal Mentari Pagi melalui kunjungan pribadi. Anda dapat melihat lingkungan belajar, berbincang mengenai kebutuhan dan tahap perkembangan anak, serta mengenal program kami lebih dekat.
      1. Hubungi **Miss Ayu** untuk mengatur jadwal kunjungan.
    cta: { label: "Jadwalkan Kunjungan melalui WhatsApp", kind: whatsapp }
  - number: 02
    title: Lengkapi Formulir Pendaftaran
    body:
      1. Setelah kunjungan, keluarga melanjutkan proses pendaftaran dapat mengisi formulir pendaftaran yang telah kami sediakan.
      1. Formulir ini membantu kami mengenal anak dan keluarga dengan lebih baik, sehingga proses adaptasi dan pendampingan dapat dipersiapkan dengan penuh perhatian.
    cta: { label: "Isi Formulir Pendaftaran", kind: form }
  - number: 03
    title: Konfirmasi Penerimaan dan Penandatanganan Kontrak
    body:
      1. Setelah proses pendaftaran dan konfirmasi penerimaan, orang tua akan menerima informasi mengenai langkah selanjutnya. Penandatanganan kontrak menjadi bagian dari konfirmasi sekaligus awal dari kemitraan antara keluarga dan sekolah dalam mendampingi perjalanan tumbuh anak.
    cta: null

Client note in the docx (not website text): the step 01 button must link straight to WhatsApp. The step 02 button goes to the registration form.

## visit  (DRAFT: not in the docx, needs client confirmation)

- **eyebrow:** Kontak
- **title:** Kunjungi Mentari Pagi
- **body:** Hubungi Miss Ayu untuk mengatur jadwal kunjungan.

## UI labels (draft)

Interface labels that are not in the docx. All are drafts that need client confirmation, except the one marked as coming from the docx. The labels themselves are website text, so they stay in Indonesian.

| Where | Label |
| --- | --- |
| Menu items | Our School, Founder, Visi Misi, Curriculum, Daily Life, Community, Admission, Instagram |
| Header button | Jadwalkan Kunjungan (from the docx) |
| Hero secondary button | Kenali Mentari Pagi |
| Map button | Lihat peta |
| Disabled button helper text | Segera tersedia |
| Momen section: title | Momen Sehari-hari |
| Momen section: button | Ikuti di Instagram |
| Skip link | Lewati ke konten |
| 404 page | Message: Halaman tidak ditemukan. Button: Kembali ke beranda |
| Footer | © <year> Mentari Pagi Montessori Studio |
