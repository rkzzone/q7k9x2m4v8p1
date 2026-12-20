/* Module 8: Panduan & Simulasi Psikotes Kepribadian (30 Soal + Uji Konsistensi) */
(function () {
  const CORE_VALUES = [
    {
      id: 'Integritas & Etika',
      en: 'Integrity & Honesty',
      color: '#0f294a',
      desc: 'Bekerja sungguh-sungguh, menjunjung tinggi akurasi data dan etika profesional tanpa kompromi.',
      choose: 'Pilih: jujur melaporkan error/anomali data, menjaga etika & akurasi meski di bawah tekanan target.'
    },
    {
      id: 'Kepedulian & Kolaborasi',
      en: 'Care & Collaboration',
      color: '#0d9488',
      desc: 'Empati tinggi pada rekan kerja lintas divisi dan pengguna; mendahulukan keberhasilan tim di atas ego pribadi.',
      choose: 'Pilih: membantu user non-teknis memahami laporan/dashboard, peduli kesuksesan tim lintas fungsi.'
    },
    {
      id: 'Kerendahan Hati',
      en: 'Humility & Openness',
      color: '#1d4ed8',
      desc: 'Terbuka pada kritik, mau belajar dari siapa saja, dan tidak arogan meski menguasai bidang teknis/analitik.',
      choose: 'Pilih: terbuka menerima masukan atas hasil kerja yang dibuat, mengakui keterbatasan & terus belajar.'
    },
    {
      id: 'Ketangguhan',
      en: 'Grit & Resilience',
      color: '#d97706',
      desc: 'Gigih menuntaskan proyek sulit, tahan banting menghadapi kendala teknis berulang dan tenggat waktu ketat.',
      choose: 'Pilih: pantang menyerah menyelesaikan masalah kompleks hingga tuntas, tetap tenang di bawah tekanan.'
    },
    {
      id: 'Inovasi Berkelanjutan',
      en: 'Continuous Innovation',
      color: '#6d28d9',
      desc: 'Proaktif menciptakan solusi baru, otomasi, dan perbaikan sistem demi dampak kerja yang lebih optimal.',
      choose: 'Pilih: suka mengeksplorasi metode baru, menyederhanakan proses manual, dan menciptakan terobosan berbasis data.'
    }
  ];

  const PAPI_MATRIX = [
    { dim: 'R — Theoretical / Analytical', target: 'SANGAT TINGGI', pct: 92, color: '#1d4ed8', role: 'Fondasi peran analitik & data: menelaah akar masalah, pola angka, dan struktur sistem sebelum mengambil kesimpulan.' },
    { dim: 'D — Interest in Details & C — Organized', target: 'SANGAT TINGGI', pct: 90, color: '#0d9488', role: 'Ketelitian dan kerapian kerja: rapi, terstruktur, peka terhadap anomali data serta tertib dokumentasi.' },
    { dim: 'Z — Need for Change (Innovation)', target: 'TINGGI', pct: 85, color: '#6d28d9', role: 'Antusias dengan perubahan positif, teknologi baru, otomasi, dan perbaikan proses kerja berkelanjutan.' },
    { dim: 'A — Achievement & N — Finish Task', target: 'TINGGI', pct: 88, color: '#0f294a', role: 'Berorientasi pada target tinggi dan selalu menuntaskan proyek sampai selesai meski penuh hambatan.' },
    { dim: 'L — Leadership & G — Hard Intense Worker', target: 'TINGGI', pct: 84, color: '#d97706', role: 'Siap mengambil inisiatif memimpin koordinasi proyek lintas fungsi dan bekerja tekun pada tugas berdampak besar.' },
    { dim: 'B — Belonging & O — Closeness (Teamwork)', target: 'TINGGI–MODERAT', pct: 76, color: '#0d9488', role: 'Bukan pekerja penyendiri ekstrem—aktif berkolaborasi menerjemahkan hasil analisis ke tim bisnis/operasional.' },
    { dim: 'I — Decision Making & W — Rules', target: 'SEIMBANG (MODERAT)', pct: 65, color: '#475874', role: 'Keputusan terukur berbasis bukti (tidak impulsif, tidak lamban); patuh prosedur namun tetap fleksibel berinovasi.' },
    { dim: 'K — Defensive / Aggressive & F — Blind Obedience', target: 'RENDAH', pct: 20, color: '#dc2626', role: 'Hindari sikap defensif terhadap kritik dan hindari sikap pasif menunggu perintah tanpa inisiatif sendiri.' }
  ];

  const BIG5_DISC = [
    { label: 'Conscientiousness (Ketelitian & Disiplin)', score: 'Sangat Tinggi (85–95%)', note: 'Akurat, terstruktur, akuntabel pada kualitas hasil kerja & ketepatan waktu.' },
    { label: 'Openness to Experience (Inovasi & Kuriositas)', score: 'Tinggi (80–90%)', note: 'Haus belajar metode baru, terbuka pada ide & pendekatan analitik modern.' },
    { label: 'Agreeableness (Empati & Kerendahan Hati)', score: 'Tinggi (75–85%)', note: 'Kooperatif, rendah hati, mampu berkomunikasi hangat dengan rekan non-teknis.' },
    { label: 'Extraversion (Komunikasi & Kepemimpinan)', score: 'Moderat–Tinggi (65–80%)', note: 'Percaya diri saat presentasi dan memimpin diskusi, namun tetap nyaman bekerja mendalam.' },
    { label: 'Neuroticism (Emosionalitas / Stres)', score: 'Rendah (15–30%)', note: 'Tetap tenang, objektif, dan solutif saat menghadapi kendala mendadak atau jadwal ketat.' },
    { label: 'Profil DISC Optimal', score: 'C-D atau C-S/I', note: 'Conscientiousness (presisi & standar tinggi) + Dominance sehat (inisiatif memimpin) + Steadiness/Influence (kolaboratif & rendah hati).' }
  ];

  const SIM_QUESTIONS = [
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih pernyataan yang PALING menggambarkan diri Anda dalam bekerja:',
      a: 'Saya suka menganalisis pola data secara mendalam untuk menemukan akar masalah sebelum bertindak.',
      b: 'Saya lebih suka langsung mengeksekusi ide secara spontan agar pekerjaan cepat selesai.',
      best: 'a',
      tags: ['Analytical (R)', 'Berbasis Data'],
      reason: 'Untuk peran analitik & teknologi, pendekatan berbasis bukti dan analisis akar masalah (Dimensi R tinggi) jauh lebih kuat dibanding tindakan impulsif tanpa validasi.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih pernyataan yang PALING sesuai dengan preferensi kerja Anda:',
      a: 'Saya lebih nyaman bekerja sendiri di balik layar tanpa banyak berinteraksi dengan divisi lain.',
      b: 'Saya senang berkolaborasi dengan berbagai divisi untuk menerjemahkan temuan data menjadi solusi nyata.',
      best: 'b',
      tags: ['Kolaborasi', 'Kepemimpinan'],
      reason: 'Peran profesional modern membutuhkan kemampuan menjembatani teknis dan bisnis. Profil "penyendiri ekstrem" kurang ideal dibanding pribadi yang analitis sekaligus kolaboratif.'
    },
    {
      type: 'SJT — Integritas Kerja',
      prompt: 'H-1 presentasi ke pimpinan, Anda menemukan bug kecil pada query yang membuat angka pertumbuhan terlihat 4% lebih tinggi dari aslinya. Tidak ada yang menyadarinya. Tindakan terbaik Anda:',
      a: 'Memperbaiki query sekarang juga dan menyampaikan angka sebenarnya beserta rencana perbaikan, meski waktu sempit.',
      b: 'Membiarkannya untuk presentasi besok agar tim terlihat baik, lalu diam-diam memperbaikinya minggu depan.',
      best: 'a',
      tags: ['Integritas', 'Akurasi Data'],
      reason: 'Integritas dan akurasi data adalah hal mutlak. Membiarkan angka keliru demi terlihat bagus merupakan red flag besar dalam asesmen kepribadian.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Mana yang lebih menggambarkan reaksi Anda saat menerima kritik terhadap sistem/laporan yang Anda bangun?',
      a: 'Saya mendengarkan masukan tersebut dengan terbuka dan menjadikannya bahan evaluasi perbaikan.',
      b: 'Saya mempertahankan desain awal saya karena saya yang paling memahami teknis pembuatannya.',
      best: 'a',
      tags: ['Kerendahan Hati', 'Low Defensive (K)'],
      reason: 'Mencerminkan keterbukaan terhadap umpan balik (growth mindset) sekaligus menjaga skor Defensive/Aggressive (K) tetap rendah.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih sikap yang paling mencerminkan cara Anda menghadapi rutinitas kerja:',
      a: 'Saya terus mencari cara kerja baru atau otomasi agar proses yang berulang menjadi lebih efisien.',
      b: 'Saya merasa paling aman jika terus menjalankan prosedur lama tanpa melakukan perubahan apa pun.',
      best: 'a',
      tags: ['Inovasi', 'Need for Change (Z)'],
      reason: 'Orientasi pada perbaikan berkelanjutan dan efisiensi proses menunjukkan skor Need for Change (Z) dan Openness yang positif.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Saat proyek teknis mengalami kendala berulang mendekati tenggat waktu:',
      a: 'Saya tetap tenang, memecah masalah satu per satu, dan terus mengupayakan solusi hingga tuntas.',
      b: 'Saya mudah frustrasi dan memilih menyerahkan bagian tersulitnya kepada rekan lain.',
      best: 'a',
      tags: ['Ketangguhan', 'Finish Task (N)'],
      reason: 'Mengukur ketahanan mental (grit), kestabilan emosi (Low Neuroticism), dan komitmen menuntaskan tugas hingga akhir (Dimensi N).'
    },
    {
      type: 'Forced-Choice (Jebakan 2 Opsi Positif)',
      prompt: 'Keduanya positif—pilih yang paling mencerminkan sikap proaktif:',
      a: 'Saya senang mengambil inisiatif memimpin koordinasi proyek ketika tim belum memiliki arah yang jelas.',
      b: 'Saya lebih suka menunggu instruksi rinci dari atasan sebelum mulai mengerjakan tugas apa pun.',
      best: 'a',
      tags: ['Leadership (L)', 'Ownership'],
      reason: 'Menunjukkan kepemimpinan dan rasa memiliki (ownership) yang baik, sekaligus menghindari sikap terlalu pasif menunggu perintah (Dimensi F rendah).'
    },
    {
      type: 'SJT — Komunikasi Lintas Divisi',
      prompt: 'Tim non-teknis kesulitan memahami model analisis yang Anda buat karena penuh istilah teknis. Apa yang Anda lakukan?',
      a: 'Menyederhanakan visualisasi ke dalam poin yang mudah dicerna dan mendampingi mereka memahami cara pakainya.',
      b: 'Meminta tim tersebut mempelajari dasar teknisnya terlebih dahulu agar diskusi lebih cepat.',
      best: 'a',
      tags: ['Empati', 'Komunikasi'],
      reason: 'Kemampuan komunikasi yang empatik dan rendah hati jauh lebih dihargai daripada sikap kaku atau merasa paling pintar secara teknis.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih kebiasaan kerja yang paling dekat dengan diri Anda:',
      a: 'Saya memeriksa kembali ketelitian angka, format, dan dokumentasi sebelum membagikan laporan.',
      b: 'Saya merasa detail-detail kecil tidak terlalu penting selama gambaran besarnya sudah tersampaikan.',
      best: 'a',
      tags: ['Detail (D)', 'Organized (C)'],
      reason: 'Ketelitian (Detail-oriented) dan keteraturan (Organized) adalah fondasi penting pada tes kepribadian untuk peran berbasis data dan analisis.'
    },
    {
      type: 'Jebakan Validitas (Lie Scale)',
      prompt: 'Pernyataan skala sikap: "Seumur hidup saya, saya TIDAK PERNAH sekali pun merasa lelah, kesal, atau melakukan kesalahan kecil." Jawaban paling tepat:',
      a: 'Sangat Setuju (agar terlihat sempurna).',
      b: 'Tidak Setuju / Kurang Setuju (jujur dan realistis sebagai manusia yang terus belajar).',
      best: 'b',
      tags: ['Validitas Tes', 'Anti-Faking'],
      reason: 'HATI-HATI! Ini adalah item Lie Scale (skala kebohongan). Menjawab "Sangat Setuju" justru memicu indikator ketidakjujuran (faking good) pada sistem psikometri.'
    },
    {
      type: 'Forced-Choice (Keseimbangan Data vs Cepat)',
      prompt: 'Dalam mengambil keputusan penting pada sebuah proyek:',
      a: 'Saya mempertimbangkan fakta, risiko, dan bukti data secara terukur sebelum memutuskan.',
      b: 'Saya mengandalkan firasat pribadi sepenuhnya tanpa perlu mengecek data historis.',
      best: 'a',
      tags: ['Data-Driven (I)', 'Analytical'],
      reason: 'Pengambilan keputusan yang matang selalu bertumpu pada bukti objektif dan pertimbangan risiko yang terukur.'
    },
    {
      type: 'SJT — Kepedulian & Kolaborasi Tim',
      prompt: 'Rekan dari divisi lain kewalahan merapikan data menjelang rapat penting, sementara pekerjaan utama Anda sudah selesai. Sikap Anda:',
      a: 'Menawarkan bantuan untuk membuatkan template/otomatisasi pembersihan data sekaligus mengajarinya agar ke depan lebih cepat.',
      b: 'Fokus pada pekerjaan sendiri saja karena itu bukan bagian dari tanggung jawab pribadi saya.',
      best: 'a',
      tags: ['Kepedulian', 'Inovasi'],
      reason: 'Memadukan empati kolaboratif dengan solusi inovatif yang memberdayakan rekan kerja dalam jangka panjang.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih gaya penetapan target yang paling menggambarkan Anda:',
      a: 'Saya senang menetapkan target yang menantang dan terus mengukur progres peningkatannya.',
      b: 'Saya cukup puas selama memenuhi standar minimum agar tidak mendapat teguran.',
      best: 'a',
      tags: ['Achievement (A)', 'Growth Mindset'],
      reason: 'Menunjukkan dorongan berprestasi tinggi (Need for Achievement) dan orientasi peningkatan kualitas diri.'
    },
    {
      type: 'SJT — Kepatuhan Prosedur vs Kecepatan',
      prompt: 'Seorang rekan meminta akses mentah ke seluruh data pribadi pelanggan lewat file tanpa pengamanan agar cepat diolah. Respons Anda:',
      a: 'Menjelaskan dengan sopan terkait aturan privasi/keamanan data, lalu menyiapkan ringkasan data teragregasi yang aman sesuai kebutuhannya.',
      b: 'Langsung mengirim seluruh data mentah pelanggan agar tidak mengecewakan rekan tersebut.',
      best: 'a',
      tags: ['Tata Kelola (W)', 'Integritas', 'Solutif'],
      reason: 'Menjaga kepatuhan dan etika keamanan data tanpa bersikap kaku—tetap memberi solusi aman yang membantu kebutuhan kerja.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih pernyataan yang paling sesuai saat Anda ditempatkan pada proyek baru di luar latar belakang studi Anda:',
      a: 'Saya antusias mempelajarinya dari nol, bertanya kepada ahli di lapangan, dan cepat beradaptasi.',
      b: 'Saya merasa tidak nyaman jika tugas berada di luar zona nyaman bidang saya.',
      best: 'a',
      tags: ['Adaptabilitas', 'Openness'],
      reason: 'Menunjukkan kelincahan belajar (learning agility), kerendahan hati untuk bertanya, dan kesiapan beradaptasi.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Saat terjadi perbedaan pendapat teknis yang tajam di dalam tim proyek:',
      a: 'Saya mengajak tim membandingkan kedua opsi secara objektif menggunakan data, pengujian, dan dampaknya.',
      b: 'Saya berdebat keras sampai semua anggota tim menyetujui pendapat saya.',
      best: 'a',
      tags: ['Objektivitas', 'Emotional Control (E)'],
      reason: 'Menyelesaikan perbedaan pendapat dengan data dan ketenangan emosi mencerminkan kedewasaan profesional yang tinggi.'
    },
    {
      type: 'Uji Konsistensi (Pasangan Soal #1)',
      prompt: 'Manakah kebiasaan yang lebih sering Anda lakukan saat menghadapi masalah baru yang rumit?',
      a: 'Memetakan faktor penyebab secara sistematis dan mengecek data terkait sebelum memilih solusi.',
      b: 'Mencoba-coba berbagai langkah secara acak tanpa perencanaan agar terlihat cepat bergerak.',
      best: 'a',
      tags: ['Konsistensi', 'Analytical (R)'],
      reason: 'Harus konsisten dengan jawaban soal #1: profil analitis selalu memetakan akar masalah secara sistematis sebelum eksekusi.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Saat jadwal proyek berubah mendadak karena prioritas baru dari manajemen:',
      a: 'Saya segera menyesuaikan rencana kerja, menyusun ulang prioritas, dan mengomunikasikannya ke tim.',
      b: 'Saya mengeluh cukup lama karena rencana awal yang sudah saya buat menjadi berantakan.',
      best: 'a',
      tags: ['Agility', 'Emotional Control (E)'],
      reason: 'Adaptabilitas dan ketenangan menghadapi perubahan prioritas adalah indikator kuat kematangan profesional.'
    },
    {
      type: 'SJT — Kepemimpinan & Akuntabilitas',
      prompt: 'Sebuah proyek kelompok yang Anda koordinasikan terlambat 2 hari karena kesalahan estimasi waktu. Saat evaluasi, sikap Anda:',
      a: 'Mengakui tanggung jawab atas estimasi yang meleset, memaparkan penyebabnya secara objektif, dan membawa rencana pencegahan.',
      b: 'Menjelaskan bahwa keterlambatan sepenuhnya disebabkan satu anggota tim yang bekerja lambat.',
      best: 'a',
      tags: ['Ownership', 'Kerendahan Hati'],
      reason: 'Pemimpin sejati mengambil akuntabilitas (ownership) dan fokus pada solusi perbaikan, bukan menyalahkan orang lain.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih lingkungan kerja yang paling membuat Anda berkembang:',
      a: 'Lingkungan yang mendorong pembelajaran hal baru, kolaborasi erat, dan tantangan peningkatan kualitas.',
      b: 'Lingkungan yang santai, minim target, dan tidak menuntut perubahan cara kerja.',
      best: 'a',
      tags: ['Growth Mindset', 'Achievement (A)'],
      reason: 'Menunjukkan motivasi intrinsik yang tinggi untuk bertumbuh dan memberikan kontribusi maksimal.'
    },
    {
      type: 'Jebakan Validitas (Lie Scale #2)',
      prompt: 'Pernyataan skala sikap: "Saya selalu menyukai 100% setiap orang yang pernah saya temui tanpa pernah berbeda pendapat." Jawaban paling tepat:',
      a: 'Sangat Setuju.',
      b: 'Tidak Setuju / Netral (perbedaan pendapat hal wajar selama dikelola secara profesional).',
      best: 'b',
      tags: ['Validitas Tes', 'Anti-Faking'],
      reason: 'Kalimat absolut ("100%", "selalu", "tidak pernah") adalah perangkap Lie Scale. Jawaban jujur & proporsional menunjukkan integritas psikometri.'
    },
    {
      type: 'SJT — Prioritas Multi-Tugas',
      prompt: 'Anda mendapat 3 permintaan mendesak sekaligus dari 3 divisi berbeda di pagi hari. Langkah paling tepat:',
      a: 'Menilai urgensi & dampak masing-masing, menyepakati ekspektasi waktu secara transparan, lalu mengeksekusi sesuai prioritas.',
      b: 'Mengerjakan ketiganya bersamaan tanpa komunikasi lalu melewatkan tenggat waktu semuanya.',
      best: 'a',
      tags: ['Organized (C)', 'Komunikasi'],
      reason: 'Mengukur manajemen prioritas (C tinggi), transparansi komunikasi, dan keandalan eksekusi di bawah beban tinggi.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Bagaimana cara Anda menjaga kualitas pekerjaan yang bersifat berulang?',
      a: 'Membuat checklist standar atau skrip pengecekan otomatis agar tingkat kesalahan mendekati nol.',
      b: 'Mengandalkan ingatan saja karena merasa sudah sering melakukannya.',
      best: 'a',
      tags: ['Detail (D)', 'Inovasi'],
      reason: 'Memadukan ketelitian tinggi (D) dengan pola pikir sistematis & otomasi (Inovasi).'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Ketika rekan tim berhasil menyelesaikan tugas penting berkat bantuan data dari Anda:',
      a: 'Saya ikut senang atas keberhasilan bersama tim dan tetap menghargai kontribusi seluruh anggota.',
      b: 'Saya menekankan di rapat bahwa keberhasilan itu hampir seluruhnya karena peran saya.',
      best: 'a',
      tags: ['Kerendahan Hati', 'Kepedulian'],
      reason: 'Mencerminkan kerendahan hati (Humility) dan fokus pada keberhasilan tim, bukan mencari pengakuan ego pribadi (Dimensi X rendah/seimbang).'
    },
    {
      type: 'SJT — Eksperimen & Risiko Terukur',
      prompt: 'Anda punya ide otomasi baru yang bisa memangkas waktu laporan dari 4 jam menjadi 15 menit, tetapi belum pernah dicoba tim. Tindakan terbaik:',
      a: 'Membuat prototipe uji coba kecil, memvalidasi akurasi hasilnya dibanding metode lama, lalu mempresentasikannya ke tim.',
      b: 'Langsung mengganti sistem lama secara penuh tanpa pengujian agar cepat terlihat hasilnya.',
      best: 'a',
      tags: ['Inovasi', 'Data-Driven (I)'],
      reason: 'Inovasi yang bertanggung jawab selalu disertai pengujian & validasi akurasi—ideal untuk peran analitik dan teknologi.'
    },
    {
      type: 'Uji Konsistensi (Pasangan Soal #4)',
      prompt: 'Jika hasil kerja Anda mendapat catatan perbaikan yang cukup banyak dari reviewer:',
      a: 'Saya berterima kasih atas detail masukannya, mencatat poin penting, dan segera menyempurnakan hasil kerja.',
      b: 'Saya merasa reviewer terlalu mencari-cari kesalahan kecil pada pekerjaan saya.',
      best: 'a',
      tags: ['Konsistensi', 'Kerendahan Hati'],
      reason: 'Harus konsisten dengan soal #4: tetap rendah hati, tidak defensif, dan melihat kritik sebagai bahan peningkatan kualitas.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih cara Anda menyelesaikan pekerjaan yang mendekati akhir hari namun tinggal sedikit lagi selesai:',
      a: 'Menyelesaikan bagian krusial dan merapikan dokumentasi agar esok hari tim tidak terhambat.',
      b: 'Meninggalkannya begitu saja meski data masih berantakan dan tanpa catatan progres.',
      best: 'a',
      tags: ['Finish Task (N)', 'Organized (C)'],
      reason: 'Menunjukkan rasa tanggung jawab, ketuntasan kerja (N), dan kepedulian terhadap kelancaran kerja rekan lain.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Dalam rapat lintas fungsi, ketika muncul ide bagus dari anggota tim yang paling junior:',
      a: 'Saya mendukung ide tersebut secara objektif dan membantu mematangkannya agar bisa dijalankan.',
      b: 'Saya meremehkannya karena merasa anggota yang lebih senior pasti punya ide lebih baik.',
      best: 'a',
      tags: ['Kerendahan Hati', 'Kolaborasi'],
      reason: 'Menghargai ide berdasarkan kualitas dan data—bukan senioritas—adalah ciri pemimpin modern yang rendah hati.'
    },
    {
      type: 'Uji Konsistensi (Pasangan Soal #6)',
      prompt: 'Saat menghadapi kendala teknis yang solusinya belum ditemukan setelah 2 jam pencarian:',
      a: 'Saya beristirahat sejenak, meninjau ulang hipotesis secara terstruktur, dan berdiskusi dengan rekan yang relevan.',
      b: 'Saya langsung menyerah dan melaporkan bahwa masalah tersebut mustahil diselesaikan.',
      best: 'a',
      tags: ['Konsistensi', 'Ketangguhan'],
      reason: 'Konsisten dengan soal #6: tangguh (grit), terstruktur, dan tidak ragu berkolaborasi secara cerdas saat menemui jalan buntu.'
    },
    {
      type: 'Forced-Choice (PAPI Style)',
      prompt: 'Pilih prinsip kerja yang paling Anda pegang teguh:',
      a: 'Kecepatan kerja penting, namun akurasi, etika, dan kebermanfaatan bagi tim tidak boleh dikorbankan.',
      b: 'Yang terpenting pekerjaan cepat terlihat selesai walau isinya belum diverifikasi kebenarannya.',
      best: 'a',
      tags: ['Integritas', 'Detail (D)'],
      reason: 'Merangkum keseluruhan profil ideal: seimbang antara ketelitian, integritas, dan orientasi dampak nyata.'
    }
  ];

  window.ModPersonality = {
    id: 'personality',
    name: 'Psikotes Kepribadian & Sikap Kerja',
    shortName: 'Tes Kepribadian',
    description: 'Panduan lengkap strategi tes kepribadian profesional: 5 Nilai Kerja Utama, Matriks PAPI Kostick, Big Five, DISC, & Simulasi 30 Soal Forced-Choice, SJT, dan Uji Konsistensi.',
    CORE_VALUES,
    PAPI_MATRIX,
    BIG5_DISC,
    SIM_QUESTIONS
  };
})();
