import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, RefreshCw, ChevronRight, Play, FastForward, RotateCcw, Volume2, VolumeX, Save, Activity, Wind, FileText, Lock, Feather, Archive, X, Map, FileWarning, Book as BookIcon } from 'lucide-react';

// =====================================================================
// 🎵 SISTEM PENGATURAN AUDIO & TEMPO OTOMATIS (SUPER MUDAH) 🎵
// =====================================================================
const AUDIO_CONFIG = {
  bgm: {
    main:       { url: "", volume: 0.4, tempo: 1.0, typingSpeed: 20 },
    authentic:  { url: "", volume: 0.5, tempo: 1.0, typingSpeed: 25 },
    love_will:  { url: "", volume: 0.5, tempo: 1.0, typingSpeed: 22 },
    loss:       { url: "", volume: 0.6, tempo: 0.8, typingSpeed: 35 },
    daimonic:   { url: "", volume: 0.6, tempo: 1.3, typingSpeed: 10 },
  },
  sfx: {
    blip:   { url: "", volume: 0.15, tempo: 1.0 },
    gasp:   { url: "", volume: 0.80, tempo: 1.0 },
    unlock: { url: "", volume: 0.60, tempo: 1.0 },
    crash:  { url: "", volume: 0.50, tempo: 1.0 },
  }
};

// --- REKAM MEDIS KLINIS DR. MAY ---
const conceptsDict = {
  "Dasar Ontologis": { title: "LOG #01: Distorsi Dasein", desc: "Observasi: Pasien (P) datang dengan keterasingan akut. Ia gagal melihat dirinya sebagai subjek yang utuh. Dunianya (Umwelt), relasinya (Mitwelt), dan kesadaran batinnya (Eigenwelt) terpecah belah." },
  "Kelumpuhan Kehendak": { title: "LOG #02: Paralysis of Will", desc: "Analisis: P mengeluh tidak bisa membuat keputusan untuk pergi. Ini bukan sekadar kelemahan, melainkan kelumpuhan kehendak absolut. Otaknya merasionalisasi ketidakmampuan ini sebagai 'rasa iba'." },
  "Kecemasan Neurotik": { title: "LOG #03: Kecemasan Neurotik", desc: "Catatan Sesi: Ia mengalami kecemasan neurotik karena menolak menghadapi kebebasannya sendiri. Ia lebih memilih penderitaan yang familiar (disakiti) daripada ketidakpastian." },
  "Daimonic": { title: "LOG #04: Represi Daimonic", desc: "Peringatan: Ada energi dan amarah luar biasa yang ditekan oleh P. Energi 'Daimonic' ini bergolak di bawah sadarnya. Jika tidak diintegrasikan, energi ini akan meledak dan menghancurkannya." },
  "Non-being": { title: "LOG #05: Teror Ketiadaan", desc: "Diagnosa Inti: P mempertahankan hubungan toksiknya karena ia diteror oleh 'Non-being' (ketiadaan makna). Menjadi objek pelampiasan orang lain lebih menenangkan baginya daripada kesunyian mutlak." },
  "Mitwelt": { title: "LOG #06: Mitwelt sbg Penjara", desc: "Observasi Relasional: P mereduksi seluruh eksistensinya pada dunia interpersonal (Mitwelt). Prinsip batinnya yang rusak: 'Saya hanya memiliki harga diri jika saya berguna untuk orang yang menghancurkan saya.'" },
  "Existential Vacuum": { title: "LOG #07: Existential Vacuum", desc: "Fenomena Era Modern: Saat P merasa hampa, ia lari pada kebisingan algoritma dan validasi digital. Ia mencoba mengisi 'lubang hitam' di jiwanya dengan angka dan atensi." },
  "Powerlessness": { title: "LOG #08: Kompensasi Kuasa", desc: "Observasi Pertahanan Diri: P mencoba membangun mitos bahwa kekayaan dan status melindunginya. Rasa kerdil dan tidak berdaya (powerlessness) di dalam dirinya memaksanya membangun tembok kesombongan." },
  "Kecemasan Normal": { title: "LOG #09: Transisi Positif", desc: "Perkembangan: Hari ini P merasakan sesak di dadanya saat menolak untuk lari. Saya katakan: Itu adalah kecemasan normal. Itu adalah rasa sakit alami akibat tumbuhnya sayap kebebasan dan otonomi." },
  "Kebebasan & Takdir": { title: "LOG #10: Kebebasan & Takdir", desc: "Refleksi: Kita tidak bisa memilih takdir kita. Namun kebebasan terletak pada BAGAIMANA kita merespons takdir tersebut. P harus berhenti menyalahkan masa lalunya." },
  "Love and Will": { title: "LOG #11: Penyatuan Love & Will", desc: "Prognosis: Kematangan P akan tercapai jika ia mampu menyatukan Cinta dan Kehendak. Mencintai tanpa mau dikendalikan, dan berkehendak tanpa memanipulasi orang lain." }
};

// --- DAFTAR SELURUH ENDING (MAIN & SMALL) ---
const endingsList = [
  { id: "ending_authentic", title: "Fajar Eksistensial", type: "Main" },
  { id: "ending_love_will", title: "Penyatuan Love & Will", type: "Main" },
  { id: "ending_paralysis", title: "Kelumpuhan Permanen", type: "Main" },
  { id: "ending_digital", title: "Hantu Algoritma", type: "Main" },
  { id: "ending_power", title: "Benteng Ilusi", type: "Main" },
  { id: "ending_daimonic", title: "Ledakan Daimonic", type: "Main" },
  { id: "early_end_apathy", title: "Apatis Total", type: "Small" },
  { id: "early_end_rage", title: "Ego Yang Pecah", type: "Small" },
  { id: "early_end_coward", title: "Pelarian Medis", type: "Small" }
];

// --- ASSET VISUAL ---
const visuals = {
  bg: {
    room_dark: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1920&q=80",
    clinic_moody: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=1920&q=80",
    memory_blur: "https://images.unsplash.com/photo-1604079628040-94301bb21b91?auto=format&fit=crop&w=1920&q=80",
    endingGood: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1920&q=80", 
    endingBad: "https://images.unsplash.com/photo-1505506874110-6a7a6c9924cb?auto=format&fit=crop&w=1920&q=80",
    office_clean: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80",
    digital: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80", 
    city: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1920&q=80" 
  },
  chars: {
    philip: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    drMay: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    mother: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    narrator: null
  }
};

// --- ALUR CERITA ---
const story = {
  awakening: {
    bgImage: visuals.bg.office_clean, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Philip? Detak jantungmu berpacu keras. Tarik napas. Ruangan ini nyata, sofa yang kau duduki ini nyata. Apa yang baru saja terjadi di dalam kepalamu?",
    choices: [{ text: "Hanya... sebuah lorong panjang yang gelap, Dok.", next: "intro_1" }]
  },
  intro_1: {
    bgImage: visuals.bg.room_dark, characterImage: visuals.chars.philip, theme: "loss",
    character: "Philip (Monolog Batin)",
    text: "Hujan turun menderas memukul jendela apartemenku. Pukul 02:14 pagi. Layar ponselku menyala, merobek kegelapan kamar. Sebuah nama muncul di layar: Nicole.",
    choices: [{ text: "[Lanjutkan]", next: "intro_2" }]
  },
  intro_2: {
    bgImage: visuals.bg.room_dark, characterImage: visuals.chars.philip, theme: "loss",
    character: "Philip (Monolog Batin)",
    text: "Pesan itu hanya berisi tiga kata: 'Aku butuh kamu.' Jantungku serasa diremas. Aku tahu ini adalah siklus. Ia akan menangis, menghancurkan barang, menyalahkanku, lalu memohon padaku untuk tetap tinggal.",
    choices: [
      { text: "Aku tidak tahan. Aku harus ke sana menolongnya.", next: "route_nicole_1", statChanges: { autonomy: -10, anxiety: +5 } },
      { text: "Aku membuang ponsel itu ke dinding. Cukup.", next: "route_isolate_1", statChanges: { autonomy: +15, anxiety: +10 } },
      { text: "Aku abaikan pesannya, membuka sosial media untuk lari.", next: "route_digital_1", statChanges: { autonomy: -5, anxiety: +10 } },
      { text: "Tarik selimut. Biarkan dunia hancur. Aku akan tidur selamanya.", next: "early_end_apathy", statChanges: { autonomy: -20, anxiety: -20 } }
    ]
  },

  // --- RUTE 1: NICOLE ---
  route_nicole_1: {
    bgImage: visuals.bg.room_dark, characterImage: null, theme: "loss",
    character: "Narator",
    text: "Malam itu kamu mengendarai mobil seperti orang gila. Setibanya di sana, pecahan gelas berserakan. Nicole memakimu, menuduhmu tidak pernah benar-benar mencintainya. Dan kamu? Kamu hanya diam membeku.",
    choices: [{ text: "Bawa kehancuran batin ini ke sesi terapi esok hari.", next: "route_nicole_2" }]
  },
  route_nicole_2: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Philip, mengapa kau terus meminum racun yang sama? Kau mengeluh tidak bisa meninggalkannya, tapi kakimu sendiri yang melangkah ke apartemennya. Itu bukan kelemahan, itu Kelumpuhan Kehendak.",
    choices: [
      { text: "Tapi dia membutuhkanku, Dok. Kalau aku pergi, dia hancur.", next: "route_nicole_3", conceptUnlocked: "Kelumpuhan Kehendak" },
      { text: "Anda menghinaku, Dok! Anda tidak tahu apa-apa! Saya pergi!", next: "early_end_rage", statChanges: { autonomy: -10, anxiety: +30 } }
    ]
  },
  route_nicole_3: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Kau bersembunyi di balik kata 'cinta'. Sebenarnya, kau menggunakan rasa sakitnya agar kau merasa hidup. Kau telah memenjarakan dirimu sendiri dalam 'Mitwelt' (Dunia Relasi) yang busuk.",
    choices: [{ text: "Lalu mengapa dada ini terasa sangat sesak?", next: "route_nicole_4", conceptUnlocked: "Mitwelt" }]
  },
  route_nicole_4: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Itu Kecemasan Neurotik. Penolakan atas kebebasanmu sendiri. Kau membiarkan dirimu disakiti karena disakiti jauh lebih menenangkan daripada harus menghadapi 'Non-being' (Kesendirian mutlak).",
    choices: [
      { text: "Bantu aku memutus rantai ini. Aku akan menghadapi Nicole.", next: "route_nicole_end_good", conceptUnlocked: "Non-being" },
      { text: "Aku belum siap sendirian. Aku akan kembali memohon padanya.", next: "route_nicole_end_bad", conceptUnlocked: "Kecemasan Neurotik" }
    ]
  },
  route_nicole_end_good: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Keberanian bukanlah ketiadaan rasa takut, Philip. Melainkan kemampuan untuk melangkah maju meski ketakutan itu ada. Temui dia. Gunakan kehendakmu.",
    choices: [{ text: "[Tuju Konklusi Analisis]", next: "ending_love_will" }]
  },
  route_nicole_end_bad: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "loss",
    character: "Dr. Rollo May",
    text: "Jika itu pilihanmu, aku tidak bisa memaksamu. Tapi ingatlah, setiap kali kau kembali kepadanya, kau membunuh sebagian dari jiwamu sendiri.",
    choices: [{ text: "[Tuju Konklusi Analisis]", next: "ending_paralysis" }]
  },

  // --- RUTE 2: KESUNYIAN ---
  route_isolate_1: {
    bgImage: visuals.bg.room_dark, characterImage: visuals.chars.philip, theme: "authentic",
    character: "Philip (Monolog Batin)",
    text: "Ponsel itu hancur. Dan tiba-tiba... hening. Kesunyian kamar ini terasa memekakkan telinga. Tanpa masalah Nicole untuk diselesaikan, aku terpaksa menatap ke dalam diriku sendiri. Kosong.",
    choices: [{ text: "Diskusikan malam yang mencekam itu dengan Dr. May.", next: "route_isolate_2" }]
  },
  route_isolate_2: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Kengerian yang kau rasakan semalam itu adalah momen kebangkitan ontologismu. Saat pelarianmu dihancurkan, kau dipaksa berhadapan dengan kedaulatan batinmu sendiri (Eigenwelt).",
    choices: [{ text: "Rasanya aku ingin mati saja, Dok. Sangat mencemaskan.", next: "route_isolate_3", conceptUnlocked: "Dasar Ontologis" }]
  },
  route_isolate_3: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Jangan lari dari rasa sesak itu! Itu adalah Kecemasan Normal. Rasa sakit dari sayap kebebasanmu yang sedang menembus kepompongnya. Ini adalah bukti bahwa kau hidup.",
    choices: [{ text: "Tapi rasa bersalah karena membiarkan Nicole menderita...", next: "route_isolate_4", conceptUnlocked: "Kecemasan Normal" }]
  },
  route_isolate_4: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Itu mengingatkanmu pada ibumu, bukan? Kau tidak bisa menyelamatkan penyakit ibumu—itu takdirnya. Kebebasanmu adalah melangkah pergi dan hidup.",
    choices: [
      { text: "Ya. Aku harus belajar menerima kesunyian ini.", next: "route_isolate_end_good", conceptUnlocked: "Kebebasan & Takdir" },
      { text: "Aku tidak kuat, Dok. Semuanya terlalu gelap. Beri aku obat penenang saja.", next: "early_end_coward", statChanges: { autonomy: -40, anxiety: -30 } }
    ]
  },
  route_isolate_end_good: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Benar. Berdirilah di atas kedua kakimu sendiri. Saat kau tidak lagi takut pada kesendirian, kau tak akan pernah bisa diperbudak oleh siapapun lagi.",
    choices: [{ text: "[Tuju Konklusi Analisis]", next: "ending_authentic" }]
  },

  // --- RUTE 3: DIGITAL VACUUM ---
  route_digital_1: {
    bgImage: visuals.bg.digital, characterImage: visuals.chars.philip, theme: "daimonic",
    character: "Philip (Monolog Batin)",
    text: "Aku membuat sebuah unggahan provokatif. Dalam hitungan detik, ribuan pasang mata anonim memberikan respons. Selama angka notifikasi ini naik, aku tidak perlu memikirkan kekosonganku.",
    choices: [{ text: "[Lanjutkan menyusuri linimasa]", next: "route_digital_2" }]
  },
  route_digital_2: {
    bgImage: visuals.bg.digital, characterImage: visuals.chars.philip, theme: "loss",
    character: "Philip (Monolog Batin)",
    text: "Jam 4 pagi. Baterai ponsel mati. Layar berubah gelap, memantulkan wajahku yang lelah. Saat 'penontonku' hilang, aku menyadari bahwa aku sama sekali tidak mengenali diriku sendiri.",
    choices: [{ text: "Bawa kehampaan absurd ini ke sesi terapi.", next: "route_digital_3" }]
  },
  route_digital_3: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Kau sedang menari di atas jurang 'Existential Vacuum', Philip. Kau tidak punya makna, maka kau membius dirimu dengan atensi murahan dari dunia maya.",
    choices: [{ text: "Tapi saat aku viral, aku merasa aku ini nyata, Dok.", next: "route_digital_4", conceptUnlocked: "Existential Vacuum" }]
  },
  route_digital_4: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Itu ilusi. Diabaikan oleh algoritma terasa lebih mengerikan bagimu karena kau telah menggadaikan jiwamu pada validasi publik. Kau harus mencabut dirimu dari matriks itu.",
    choices: [
      { text: "Matikan segalanya. Aku harus kembali ke dunia nyata.", next: "ending_authentic" },
      { text: "Tidak. Di sana aku adalah dewa. Aku akan terus mengejar 'clout'.", next: "ending_digital" }
    ]
  },

  // --- RUTE 4: POWERLESSNESS ---
  route_power_1: {
    bgImage: visuals.bg.city, characterImage: visuals.chars.philip, theme: "daimonic",
    character: "Philip (Monolog Batin)",
    text: "Aku memfokuskan mataku pada grafik investasiku. Aku telah menghasilkan puluhan ribu dolar malam ini saja. Uang adalah satu-satunya beton yang bisa melindungiku.",
    choices: [{ text: "[Nikmati ilusi kontrol tersebut]", next: "route_power_2" }]
  },
  route_power_2: {
    bgImage: visuals.bg.city, characterImage: visuals.chars.philip, theme: "loss",
    character: "Philip (Monolog Batin)",
    text: "Aku bisa membeli apartemen baru untuknya. Tapi anehnya, menatap kerlip lampu kota dari penthouse ini... kenapa aku merasa sangat kerdil dan lemah?",
    choices: [{ text: "Pertanyakan ironi ini pada Dr. May.", next: "route_power_3" }]
  },
  route_power_3: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Karena itu hanyalah Mitos Kemakmuran. Kau mengejar uang dengan obsesif justru karena batinmu dipenuhi oleh 'Powerlessness' (Rasa tidak berdaya).",
    choices: [{ text: "Aku hanya tidak ingin diinjak seperti dulu, Dok!", next: "route_power_4", conceptUnlocked: "Powerlessness" }]
  },
  route_power_4: {
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.drMay, theme: "main",
    character: "Dr. Rollo May",
    text: "Rasa tertindas itu telah bermutasi menjadi 'Daimonic'. Dorongan gelap untuk menguasai dunia agar dunia tidak menelanmu. Lepaskan zirah itu, Philip. Keberanian sejati adalah berani menjadi rentan.",
    choices: [
      { text: "Aku akan mencoba menjalin relasi tanpa uang sebagai senjata.", next: "ending_love_will", conceptUnlocked: "Daimonic" },
      { text: "Omong kosong! Kekuasaan adalah segalanya. Aku akan membeli kebahagiaanku.", next: "ending_power" }
    ]
  },

  // =====================================================================
  // KUMPULAN ENDING (MAIN & SMALL)
  // =====================================================================
  early_end_apathy: {
    isEnding: true,
    bgImage: visuals.bg.room_dark, characterImage: visuals.chars.narrator, theme: "loss",
    character: "Kesimpulan Medis",
    title: "SMALL ENDING: APATIS TOTAL",
    epilog: "Alih-alih membuat pilihan, Philip menarik selimut dan menolak realitas. Ia mematikan ponselnya, mengunci pintunya berhari-hari, dan menolak makan. Penolakan total terhadap eksistensi membawanya pada depresi klinis (Apathy) yang dalam. Ia tak pernah kembali ke sesi terapi, membusuk perlahan dalam kamarnya sendiri."
  },
  early_end_rage: {
    isEnding: true,
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.philip, theme: "daimonic",
    character: "Kesimpulan Medis",
    title: "SMALL ENDING: EGO YANG PECAH",
    epilog: "Tidak terima egonya dikoyak oleh kebenaran dari Dr. May, Philip membanting pintu dan pergi. Ia lari dari terapi karena tak sanggup menatap cermin batinnya sendiri. Ia melanjutkan hidupnya dalam kebohongan, terus menerus menyalahkan dunia atas penderitaannya tanpa pernah mau bertanggung jawab atas dirinya sendiri."
  },
  early_end_coward: {
    isEnding: true,
    bgImage: visuals.bg.clinic_moody, characterImage: visuals.chars.philip, theme: "loss",
    character: "Kesimpulan Medis",
    title: "SMALL ENDING: PELARIAN MEDIS",
    epilog: "Menghadapi kesunyian batin (Non-being) ternyata terlalu mengerikan bagi Philip. Ia memohon obat penenang dosis tinggi pada psikiater lain dan menolak terapi psikologis. Ia mematikan rasa sakitnya dengan bahan kimia, memilih menjadi zombi secara emosional seumur hidupnya."
  },
  ending_authentic: {
    isEnding: true,
    bgImage: visuals.bg.white, characterImage: visuals.chars.philip, theme: "authentic",
    character: "Catatan Akhir",
    title: "ENDING 01: FAJAR EKSISTENSIAL",
    epilog: "Philip menghabiskan waktunya dalam kesunyian (solitude) yang menyembuhkan. Ia merancang sebuah katedral yang memenangkan penghargaan, karya yang mengekspresikan jiwanya secara utuh. Ia telah memutus kontak dengan masa lalunya. Ia belum sepenuhnya bebas dari rasa takut, tapi ia memegang kendali penuh atas hidupnya. Kesendirian kini menjadi kanvas, bukan lagi kekosongan."
  },
  ending_love_will: {
    isEnding: true,
    bgImage: visuals.bg.endingGood, characterImage: visuals.chars.philip, theme: "love_will",
    character: "Catatan Akhir",
    title: "ENDING 02: PENYATUAN LOVE & WILL",
    epilog: "Philip akhirnya menyatukan 'Cinta dan Kehendak'. Meskipun hubungan dengan Nicole akhirnya berakhir, perpisahan itu terjadi secara damai dan sadar. Philip memaafkan ibunya dan berhenti menghukum dirinya sendiri. Kini ia membangun relasi-relasi baru yang berlandaskan kemerdekaan batin, saling menghormati, dan keaslian eksistensial."
  },
  ending_paralysis: {
    isEnding: true,
    bgImage: visuals.bg.endingBad, characterImage: visuals.chars.narrator, theme: "loss",
    character: "Catatan Akhir",
    title: "ENDING 03: KELUMPUHAN PERMANEN",
    epilog: "Ketakutan akan ketiadaan (Non-being) menang telak. Philip kembali ke apartemen Nicole, membiarkan dirinya dilumat habis oleh siklus toksik agar ia tak perlu memikul beban tanggung jawab. Bertahun-tahun kemudian, ia hidup layaknya hantu di balik jas mahalnya, terperangkap selamanya dalam pelarian neurotik yang ia pilih sendiri."
  },
  ending_digital: {
    isEnding: true,
    bgImage: visuals.bg.digital, characterImage: visuals.chars.narrator, theme: "daimonic",
    character: "Catatan Akhir",
    title: "ENDING 04: HANTU ALGORITMA",
    epilog: "Philip menukar satu penjara dengan penjara lainnya. Ia menjadi budak atensi, melakukan segala cara untuk tetap relevan di dunia maya demi menambal kehampaan (Existential Vacuum). Ketika tren berubah dan ia dilupakan oleh algoritma, Philip mengalami kehancuran mental yang sangat parah. Ia tak ubahnya seperti baris kode yang usang."
  },
  ending_power: {
    isEnding: true,
    bgImage: visuals.bg.city, characterImage: visuals.chars.philip, theme: "loss",
    character: "Catatan Akhir",
    title: "ENDING 05: BENTENG ILUSI",
    epilog: "Philip mendedikasikan hidupnya murni untuk menumpuk harta, mencoba mengkompensasi rasa tidak berdayanya (Powerlessness). Ia menjadi miliarder yang ditakuti. Namun, ia luar biasa paranoid, dingin, dan teralienasi dari semua orang. Ia sukses menutupi lukanya dengan tumpukan materi, namun jiwanya mati kelaparan di balik dinding emas tersebut."
  },
  ending_daimonic: {
    isEnding: true,
    bgImage: visuals.bg.memory_blur, characterImage: visuals.chars.philip, theme: "daimonic",
    character: "Catatan Akhir",
    title: "ENDING 06: LEDAKAN DAIMONIC",
    epilog: "Energi Daimonic yang tak terintegrasi meledak dan membakar habis kehidupan Philip. Ia memutus terapi dan menjadi pribadi yang sangat agresif, sinis, dan pendendam. Ia menghancurkan karirnya sendiri dan menyakiti siapapun yang mencoba mendekatinya. Ia mengira ia telah menemukan kebebasan, padahal ia sedang diperbudak oleh kebenciannya sendiri."
  }
};

// =====================================================================
// AUDIO ENGINE (FILE-BASED + SYNTH FALLBACK)
// =====================================================================
let audioCtx = null;
let activeBgmElement = null; 
let isEngineMuted = false;
let currentBGMTheme = null;
let currentOscillators = []; 

const initAudio = () => {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
};

const setEngineMute = (mute) => {
  isEngineMuted = mute;
  if (audioCtx) {
    if (mute) audioCtx.suspend();
    else audioCtx.resume();
  }
  if (activeBgmElement) {
    activeBgmElement.muted = mute;
  }
};

const stopSynthBGM = () => {
  currentOscillators.forEach(osc => {
    try { osc.stop(); } catch(e){}
    try { osc.disconnect(); } catch(e){}
  });
  currentOscillators = [];
};

const playSynthBGM = (theme, volMultiplier, tempoMultiplier) => {
  stopSynthBGM();
  
  const createOsc = (type, freq, vol) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq * tempoMultiplier; 
    
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(vol * volMultiplier, audioCtx.currentTime + 3);

    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    currentOscillators.push(osc, gain);
    return { osc, gain };
  };

  if (theme === 'main') {
    createOsc('sine', 55, 0.012);
    createOsc('sine', 165, 0.003);
  } else if (theme === 'authentic') {
    createOsc('sine', 432, 0.008);
    createOsc('sine', 528, 0.004);
  } else if (theme === 'love_will') {
    createOsc('triangle', 261.63, 0.008); 
    createOsc('triangle', 329.63, 0.008); 
  } else if (theme === 'loss') {
    createOsc('sine', 40, 0.02); 
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.type = 'sine'; lfo.frequency.value = 0.2 * tempoMultiplier; lfoGain.gain.value = 5;
    const target = createOsc('sine', 85, 0.015);
    lfo.connect(lfoGain).connect(target.osc.frequency);
    lfo.start(); currentOscillators.push(lfo);
  } else if (theme === 'daimonic') {
    createOsc('sawtooth', 65, 0.008); 
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.type = 'sine'; lfo.frequency.value = 2 * tempoMultiplier; lfoGain.gain.value = 10;
    const target = createOsc('sawtooth', 130, 0.005);
    lfo.connect(lfoGain).connect(target.osc.frequency);
    lfo.start(); currentOscillators.push(lfo);
  }
};

const playSynthSFX = (type, volMultiplier, tempoMultiplier) => {
  if (!audioCtx || audioCtx.state === 'suspended') return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const durationModifier = 1 / tempoMultiplier; 

  if (type === 'gasp') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + (0.6 * durationModifier));
    gain.gain.setValueAtTime(0.03 * volMultiplier, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (0.8 * durationModifier));
    osc.start();
    osc.stop(audioCtx.currentTime + (0.8 * durationModifier));
  } else if (type === 'blip') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.0015 * volMultiplier, audioCtx.currentTime); 
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (0.04 * durationModifier));
    osc.start();
    osc.stop(audioCtx.currentTime + (0.04 * durationModifier));
  } else if (type === 'unlock') {
    [392.00, 493.88, 587.33].forEach((f, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.connect(g).connect(audioCtx.destination);
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0, audioCtx.currentTime);
      g.gain.linearRampToValueAtTime(0.01 * volMultiplier, audioCtx.currentTime + (0.1 + (i * 0.1)) * durationModifier);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5 * durationModifier);
      o.start(audioCtx.currentTime + (i * 0.15) * durationModifier);
      o.stop(audioCtx.currentTime + 1.6 * durationModifier);
    });
  } else if (type === 'crash') { 
    osc.type = 'square';
    osc.frequency.setValueAtTime(80, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + (0.6 * durationModifier));
    gain.gain.setValueAtTime(0.05 * volMultiplier, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (0.6 * durationModifier));
    osc.start();
    osc.stop(audioCtx.currentTime + (0.6 * durationModifier));
  }
};

const playBGM = (theme) => {
  if (currentBGMTheme === theme) return;
  currentBGMTheme = theme;
  
  if (activeBgmElement) {
    activeBgmElement.pause();
    activeBgmElement = null;
  }
  stopSynthBGM();

  const config = AUDIO_CONFIG.bgm[theme] || AUDIO_CONFIG.bgm.main;
  
  if (config.url) {
    activeBgmElement = new Audio(config.url);
    activeBgmElement.loop = true;
    activeBgmElement.volume = config.volume;
    activeBgmElement.playbackRate = config.tempo;
    activeBgmElement.muted = isEngineMuted;
    activeBgmElement.play().catch(e => console.log("Audio BGM Play Failed (Usually browser policy):", e));
  } else {
    playSynthBGM(theme, config.volume, config.tempo);
  }
};

const playSFX = (type) => {
  if (isEngineMuted) return;
  const config = AUDIO_CONFIG.sfx[type];
  if (!config) return;

  if (config.url) {
    const sfx = new Audio(config.url);
    sfx.volume = config.volume;
    sfx.playbackRate = config.tempo;
    sfx.play().catch(e => console.log("SFX Play Failed:", e));
  } else {
    playSynthSFX(type, config.volume, config.tempo);
  }
};

// --- FRAMER MOTION VARIANTS ---
const fadeVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
};
const choiceContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};
const choiceItem = {
  hidden: { opacity: 0, x: -15 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

const daimonicShake = {
  shake: { x: [0, -3, 3, -3, 3, 0], y: [0, 3, -3, 3, -3, 0], transition: { duration: 0.8, repeat: Infinity, repeatType: "mirror" } },
  normal: { x: 0, y: 0 }
};

const breatheAnimation = {
  animate: { y: [0, -8, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } }
};

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasSaveData, setHasSaveData] = useState(false);

  const [currentScene, setCurrentScene] = useState("intro_1");
  const [unlockedConcepts, setUnlockedConcepts] = useState([]);
  
  const [unlockedEndings, setUnlockedEndings] = useState([]);
  const [activeSidebarTab, setActiveSidebarTab] = useState('teori'); 
  const [activeArchiveModal, setActiveArchiveModal] = useState(null);

  const [anxietyStat, setAnxietyStat] = useState(70); 
  const [autonomyStat, setAutonomyStat] = useState(15); 
  const [showPopup, setShowPopup] = useState(null);
  
  const [pendingNextScene, setPendingNextScene] = useState(null);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const typingIntervalRef = useRef(null);
  const scene = story[currentScene] || story.intro_1;

  const getOverlayClass = (theme) => {
    switch(theme) {
      case 'authentic': return "bg-[#eaddcf]/5 backdrop-brightness-110 backdrop-contrast-110";
      case 'love_will': return "bg-[#d4af37]/5 mix-blend-overlay";
      case 'loss': return "bg-[#050505]/95 grayscale backdrop-blur-md";
      case 'daimonic': return "bg-[#7a1010]/30 mix-blend-multiply";
      default: return "bg-gradient-to-t from-[#030303] via-[#030303]/80 to-[#030303]/40";
    }
  };

  useEffect(() => {
    if (hasStarted && scene.theme && !isMuted) {
      playBGM(scene.theme);
      if (scene.theme === 'daimonic') playSFX('crash');
    }
  }, [currentScene, hasStarted, isMuted, scene.theme]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('rolloMayProSaveV4');
      if (saved) {
        JSON.parse(saved); 
        setHasSaveData(true);
      }
    } catch (e) {
      localStorage.removeItem('rolloMayProSaveV4');
    }
  }, []);

  useEffect(() => {
    if (hasStarted) {
      const sceneToSave = scene.isEnding ? "intro_1" : currentScene;
      const saveData = {
        currentScene: sceneToSave, 
        unlockedConcepts, anxietyStat, autonomyStat, unlockedEndings
      };
      localStorage.setItem('rolloMayProSaveV4', JSON.stringify(saveData));
    }
  }, [currentScene, unlockedConcepts, anxietyStat, autonomyStat, unlockedEndings, hasStarted, scene.isEnding]);

  const startGame = (loadFromSave = false) => {
    initAudio();
    if (loadFromSave) {
      try {
        const saved = JSON.parse(localStorage.getItem('rolloMayProSaveV4'));
        if (saved && story[saved.currentScene]) {
          setCurrentScene(saved.currentScene);
          setUnlockedConcepts(saved.unlockedConcepts || []);
          setAnxietyStat(saved.anxietyStat || 70);
          setAutonomyStat(saved.autonomyStat || 15);
          setUnlockedEndings(saved.unlockedEndings || []);
        } else {
          setCurrentScene("intro_1");
        }
      } catch (e) {
        setCurrentScene("intro_1");
      }
    } else {
      setCurrentScene("intro_1");
      setUnlockedConcepts([]);
      setAnxietyStat(70);
      setAutonomyStat(15);
    }
    setHasStarted(true);
    playSFX('blip');
  };

  const restartFromEnding = () => {
    playSFX('blip');
    setCurrentScene("intro_1");
    setAnxietyStat(70);
    setAutonomyStat(15);
  };

  const handleMuteToggle = () => {
    const newMuteState = !isMuted;
    setIsMuted(newMuteState);
    setEngineMute(newMuteState);
  };

  useEffect(() => {
    if (!hasStarted || showPopup || !scene || scene.isEnding) return;

    const fullText = scene.text || "";
    let i = 0;
    setDisplayedText("");
    setIsTyping(true);
    
    if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);

    const configSpeed = AUDIO_CONFIG.bgm[scene.theme]?.typingSpeed || 20;

    typingIntervalRef.current = setInterval(() => {
      setDisplayedText(fullText.slice(0, i + 1));
      if (i % 6 === 0) playSFX('blip'); 
      i++;
      if (i >= fullText.length) {
        clearInterval(typingIntervalRef.current);
        setIsTyping(false);
      }
    }, configSpeed); 

    return () => clearInterval(typingIntervalRef.current);
  }, [currentScene, hasStarted, showPopup, scene]);

  const skipTyping = () => {
    if (isTyping && scene && !scene.isEnding) {
      if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
      setDisplayedText(scene.text || "");
      setIsTyping(false);
    }
  };

  const handleChoice = (nextSceneId, conceptKey, statChanges) => {
    playSFX('blip');
    
    if (statChanges) {
      setAnxietyStat(prev => Math.min(100, Math.max(0, prev + (statChanges.anxiety || 0))));
      setAutonomyStat(prev => Math.min(100, Math.max(0, prev + (statChanges.autonomy || 0))));
    }

    if (story[nextSceneId] && story[nextSceneId].isEnding) {
      if (!unlockedEndings.includes(nextSceneId)) {
        setUnlockedEndings(prev => [...prev, nextSceneId]);
      }
      playSFX('gasp'); 
    }

    if (conceptKey && !unlockedConcepts.includes(conceptKey)) {
      setUnlockedConcepts([...unlockedConcepts, conceptKey]);
      setShowPopup(conceptsDict[conceptKey]);
      setPendingNextScene(nextSceneId); 
      playSFX('unlock');
    } else {
      setCurrentScene(nextSceneId);
    }
  };

  const closePopup = () => {
    playSFX('blip');
    setShowPopup(null);
    if (pendingNextScene) {
      setCurrentScene(pendingNextScene);
      setPendingNextScene(null);
    }
  };

  const openArchiveModal = (endingId) => {
    playSFX('unlock');
    setActiveArchiveModal(story[endingId]);
  };

  const FilmGrain = () => (
    <div className="pointer-events-none absolute inset-0 z-50 opacity-[0.04] mix-blend-overlay" 
         style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.75%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'}}>
    </div>
  );

  // --- LAYAR AWAL ---
  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-[#030303] flex flex-col items-center justify-center relative overflow-hidden text-[#eaddcf] p-6 font-serif">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20 grayscale blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/60 via-[#030303]/90 to-[#030303]"></div>
        <FilmGrain />
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.5, ease: "easeOut" }} className="z-10 text-center max-w-3xl px-6">
          <div className="text-[10px] uppercase tracking-[0.6em] text-[#8c7861] mb-8 flex justify-center items-center gap-4 opacity-80">
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#8c7861]"></div>
            Studi Kasus Klinis
            <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#8c7861]"></div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-light tracking-widest text-[#d4af37] mb-8 drop-shadow-[0_0_40px_rgba(212,175,55,0.2)]" style={{ fontFamily: '"Playfair Display", serif' }}>
            EKSISTENSI
          </h1>
          
          <p className="text-[#a89987] mb-16 leading-relaxed text-base md:text-lg max-w-xl mx-auto font-light tracking-wide">
            "Kecemasan adalah harga yang kita bayar untuk kebebasan." <br/>
            <span className="text-xs text-[#5c544d] mt-4 block uppercase tracking-widest">Berdasarkan Catatan Klinis Rollo May</span>
          </p>
          
          <div className="flex flex-col gap-5 max-w-sm mx-auto">
            {hasSaveData && (
              <motion.button whileHover={{ scale: 1.02, backgroundColor: "rgba(212, 175, 55, 0.08)", boxShadow: "0 0 20px rgba(212,175,55,0.1)" }} whileTap={{ scale: 0.98 }} onClick={() => startGame(true)} 
                className="group bg-transparent text-[#d4af37] py-4 rounded-md border border-[#d4af37]/30 transition-all flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.25em]">
                <Archive size={16} strokeWidth={1.5} /> Lanjutkan Sesi Terapi
              </motion.button>
            )}
            <motion.button whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }} whileTap={{ scale: 0.98 }} onClick={() => startGame(false)} 
              className="group bg-[#141210] hover:bg-[#1f1c19] text-[#eaddcf] py-5 rounded-md shadow-2xl transition-all border border-[#2a2622] hover:border-[#3f3934] flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.25em]">
              <Play size={16} strokeWidth={1.5} className="text-[#d4af37] group-hover:scale-110 transition-transform" /> Mulai Analisis Kasus
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      variants={daimonicShake}
      animate={scene.theme === 'daimonic' ? "shake" : "normal"}
      className="min-h-screen bg-[#030303] font-serif text-[#eaddcf] flex flex-col md:flex-row overflow-x-hidden selection:bg-[#d4af37]/30 selection:text-[#030303]"
    >
      <FilmGrain />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(212, 175, 55, 0.5); }
      `}</style>

      {/* ========================================================= */}
      {/* AREA KIRI: VISUAL NOVEL (TRUE FULL-SCREEN SCROLL) */}
      {/* ========================================================= */}
      <div className="relative w-full md:w-[70%] lg:w-[75%] min-h-[100dvh] md:h-screen md:overflow-y-auto custom-scrollbar flex flex-col z-10">
        
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="sticky top-0 w-full h-[100dvh] md:h-screen overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div 
                key={scene.bgImage + scene.theme} 
                initial={{ opacity: 0, filter: "blur(5px)", scale: 1.02 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${scene.bgImage})` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#030303]/60 to-[#030303] opacity-90"></div>
                <div className={`absolute inset-0 transition-colors duration-[3000ms] ${getOverlayClass(scene.theme)}`}></div>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {scene.characterImage && !scene.isEnding && (
                <motion.div 
                  key={scene.characterImage}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: scene.character && scene.character.includes("Batin") ? 0.35 : 0.7, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute bottom-[25%] left-1/2 -translate-x-1/2 z-10 pointer-events-none"
                >
                  <motion.div variants={breatheAnimation} animate="animate" className={`w-72 h-72 md:w-[450px] md:h-[450px] rounded-full overflow-hidden shadow-[0_0_120px_rgba(0,0,0,1)] mask-image: radial-gradient(circle, black 35%, transparent 70%)
                    ${scene.theme === 'daimonic' ? 'mix-blend-color-dodge filter sepia-[50%] hue-rotate-180' : 'mix-blend-luminosity'}
                  `}>
                    <img src={scene.characterImage} alt="Character" className="w-full h-full object-cover grayscale-[50%] brightness-[0.5] contrast-125" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent pointer-events-none"></div>
          </div>
        </div>

        <div className="sticky top-0 left-0 w-full p-6 md:p-8 z-50 flex justify-between items-center pointer-events-none">
          <div className="flex items-center gap-6">
            <h1 className="text-[11px] md:text-xs uppercase tracking-[0.4em] text-[#d4af37]/80 font-light drop-shadow-lg">Eksistensi</h1>
            <div className="h-[1px] w-20 bg-gradient-to-r from-[#d4af37]/40 to-transparent hidden md:block"></div>
            <span className="text-[10px] uppercase tracking-widest text-[#8c7861] hidden md:block font-mono opacity-70">FILE_REF: 494-P</span>
          </div>
          <div className="flex gap-4 pointer-events-auto bg-[#030303]/40 backdrop-blur-md rounded-full p-1 border border-[#ffffff]/5">
            <button onClick={handleMuteToggle} className="text-[#8c7861] hover:text-[#d4af37] transition-colors p-2 rounded-full hover:bg-[#ffffff]/5">
              {isMuted ? <VolumeX size={16} strokeWidth={1.5} /> : <Volume2 size={16} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {scene.isEnding ? (
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 0.5 }}
            className="relative z-30 flex items-center justify-center p-4 md:p-12 min-h-[100dvh] py-20"
          >
            <div className="max-w-3xl w-full border border-[#3f3934] bg-[#0a0a0a]/90 backdrop-blur-xl p-8 md:p-16 shadow-[0_0_80px_rgba(0,0,0,0.9)] relative overflow-hidden my-auto">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-60"></div>
              
              <div className="text-center mb-10">
                <span className="inline-block border border-[#991b1b] text-[#991b1b] px-4 py-1 text-[10px] uppercase tracking-[0.4em] font-bold mb-6 rotate-[-2deg]">
                  STATUS KASUS: DITUTUP
                </span>
                <h2 className="text-2xl md:text-5xl text-[#eaddcf] font-light tracking-widest mb-4 leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                  {scene.title}
                </h2>
                <div className="flex justify-center items-center gap-4 text-[#8c7861] text-[10px] uppercase tracking-widest font-mono">
                  <span>Rute Selesai</span>
                  <div className="w-12 h-[1px] bg-[#3f3934]"></div>
                  <span className="text-[#d4af37]">{unlockedEndings.length} / {endingsList.length}</span>
                </div>
              </div>

              <div className="bg-[#141210] p-6 md:p-8 border-l-2 border-[#d4af37] mb-12">
                <p className="text-[10px] text-[#d4af37] uppercase tracking-[0.3em] mb-4 flex items-center gap-2"><Feather size={14}/> Laporan Akhir Pasien</p>
                <p className="text-sm md:text-base text-[#a89987] leading-relaxed font-light text-justify">
                  {scene.epilog}
                </p>
              </div>

              <div className="flex justify-center">
                <button onClick={restartFromEnding} className="group bg-[#d4af37]/10 hover:bg-[#d4af37] text-[#d4af37] hover:text-[#030303] px-6 md:px-8 py-4 border border-[#d4af37]/50 transition-all text-[10px] md:text-[11px] uppercase tracking-[0.3em] flex items-center gap-3">
                  <RotateCcw size={16} /> Mulai Sesi Baru
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="relative z-20 flex flex-col w-full max-w-5xl mx-auto p-4 pb-10 md:p-10 pt-24 min-h-[100dvh] pointer-events-none">
            
            {/* Box Dialog Terapis/Pasien dengan mt-auto agar selalu menekan ke bawah layar */}
            <div className={`mt-auto pointer-events-auto shrink-0 bg-[#0a0a0a]/80 backdrop-blur-2xl border border-[#ffffff]/10 rounded-2xl p-6 md:p-10 shadow-[0_-10px_60px_rgba(0,0,0,0.8)] relative cursor-pointer group transition-colors duration-1000
              ${scene.theme === 'daimonic' ? 'border-red-900/30 shadow-[0_0_50px_rgba(122,16,16,0.1)]' : ''}`} 
              onClick={skipTyping}
            >
              <div className="absolute top-0 right-0 p-6 opacity-[0.03] text-[#d4af37]"><Feather size={60} strokeWidth={0.5} /></div>
              
              {scene.character && (
                <div className="mb-4 md:mb-6 flex items-center gap-4">
                  <div className={`w-1.5 h-1.5 rounded-full ${scene.theme === 'daimonic' ? 'bg-red-500' : scene.character.includes("Dr. Rollo May") ? 'bg-[#d4af37]' : 'bg-[#8c7861]'}`}></div>
                  <span className={`text-[10px] md:text-xs uppercase tracking-[0.35em] font-medium
                    ${scene.theme === 'daimonic' ? 'text-red-400' : scene.character.includes("Dr. Rollo May") ? 'text-[#d4af37]' : 'text-[#a89987]'}`}>
                    {scene.character}
                  </span>
                </div>
              )}
              
              <div className="min-h-[80px] flex items-start">
                <p className={`text-lg md:text-3xl leading-[1.8] font-light tracking-wide
                  ${scene.character && scene.character.includes("Batin") ? 'italic text-[#c2b5a3]' : 'text-[#f4f0eb]'}`}>
                  "{displayedText}"
                  {isTyping && <span className="inline-block w-1.5 h-5 ml-2 bg-[#d4af37]/60 animate-pulse align-middle rounded-full"></span>}
                </p>
              </div>
            </div>

            {/* Kotak Pilihan Jawaban - Bebas Tumbuh dan Bisa Di-Scroll Secara Penuh (Full Page) */}
            {!isTyping && !showPopup && scene.choices && (
              <motion.div variants={choiceContainer} initial="hidden" animate="show" 
                className="mt-6 flex flex-col gap-3 pointer-events-auto shrink-0 pb-10"
              >
                {scene.choices.map((choice, index) => {
                  return (
                    <motion.button
                      variants={choiceItem} key={index}
                      onClick={() => handleChoice(choice.next, choice.conceptUnlocked, choice.statChanges)}
                      className="w-full text-left px-6 py-5 md:px-8 md:py-6 rounded-xl border flex items-center justify-between transition-all duration-300 group overflow-hidden relative border-[#ffffff]/5 bg-[#0a0a0a]/90 backdrop-blur-md hover:border-[#d4af37]/50 hover:bg-[#141210] text-[#a89987] hover:text-[#f4f0eb] hover:shadow-[0_0_30px_rgba(212,175,55,0.05)] shrink-0"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ffffff]/5 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out"></div>
                      <span className="text-sm md:text-lg tracking-wide font-light flex items-center gap-4 relative z-10 shrink pr-4">
                        <ChevronRight size={18} strokeWidth={1.5} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#d4af37] shrink-0" />
                        {choice.text}
                      </span>
                      {choice.conceptUnlocked && !unlockedConcepts.includes(choice.conceptUnlocked) && (
                        <span className="text-[9px] text-[#030303] bg-gradient-to-r from-[#d4af37] to-[#eaddcf] px-3 py-1.5 rounded-sm uppercase tracking-[0.2em] flex items-center gap-1.5 font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)] relative z-10 shrink-0">
                          <Lock size={10} strokeWidth={2.5} /> Data Baru
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </div>
        )}

        <AnimatePresence>
          {showPopup && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#030303]/90 backdrop-blur-2xl">
              <motion.div 
                initial={{ scale: 0.95, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, opacity: 0, y: -20 }} 
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-gradient-to-b from-[#141210] to-[#0a0a0a] border border-[#3f3934] p-8 md:p-16 max-w-2xl w-full rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,1)] relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-50"></div>
                <div className="absolute -right-10 -top-10 opacity-5 text-[#d4af37]"><Activity size={200} strokeWidth={0.5} /></div>
                <button onClick={closePopup} className="absolute top-4 right-4 md:top-6 md:right-6 text-[#8c7861] hover:text-[#d4af37] transition-colors"><X size={24} strokeWidth={1} /></button>

                <div className="border-b border-[#ffffff]/10 pb-6 mb-6 md:pb-8 md:mb-8 relative z-10 mt-4">
                  <div className="flex items-center gap-4 mb-4">
                    <FileText className="text-[#d4af37]" size={20} strokeWidth={1.5} />
                    <h2 className="text-[9px] md:text-[10px] text-[#8c7861] uppercase tracking-[0.4em] font-mono">Rekam Medis Terapis</h2>
                  </div>
                  <h3 className="text-2xl md:text-3xl text-[#f4f0eb] font-light tracking-wide drop-shadow-md" style={{ fontFamily: '"Playfair Display", serif' }}>{showPopup.title}</h3>
                </div>
                <p className="text-[#c2b5a3] text-sm md:text-lg leading-[1.8] md:leading-[2] mb-8 md:mb-10 font-light font-serif relative z-10 text-justify">
                  {showPopup.desc}
                </p>
                {pendingNextScene && (
                  <div className="flex justify-end relative z-10">
                    <button onClick={closePopup} className="group bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-[#d4af37] hover:text-[#ffffff] text-[9px] md:text-[10px] uppercase tracking-[0.3em] flex items-center gap-3 transition-all px-6 py-3 md:px-8 md:py-4 rounded-lg border border-[#d4af37]/30">
                      Simpan & Lanjutkan <ChevronRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {activeArchiveModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#030303]/90 backdrop-blur-2xl">
              <motion.div 
                initial={{ scale: 0.95, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, opacity: 0, y: -20 }} 
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-gradient-to-b from-[#1a1212] to-[#0a0a0a] border border-[#522929] p-8 md:p-16 max-w-2xl w-full rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,1)] relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#991b1b] to-transparent opacity-70"></div>
                <div className="absolute -right-10 -top-10 opacity-5 text-[#991b1b]"><FileWarning size={200} strokeWidth={0.5} /></div>
                <button onClick={() => setActiveArchiveModal(null)} className="absolute top-4 right-4 md:top-6 md:right-6 text-[#8c7861] hover:text-[#991b1b] transition-colors"><X size={24} strokeWidth={1} /></button>

                <div className="border-b border-[#ffffff]/10 pb-6 mb-6 md:pb-8 md:mb-8 relative z-10 mt-4">
                  <div className="flex items-center gap-4 mb-4">
                    <FileWarning className="text-[#991b1b]" size={20} strokeWidth={1.5} />
                    <h2 className="text-[9px] md:text-[10px] text-[#8c7861] uppercase tracking-[0.4em] font-mono">Arsip Kasus Ditutup</h2>
                  </div>
                  <h3 className="text-2xl md:text-3xl text-[#f4f0eb] font-light tracking-wide drop-shadow-md" style={{ fontFamily: '"Playfair Display", serif' }}>{activeArchiveModal.title}</h3>
                </div>
                <p className="text-[#c2b5a3] text-sm md:text-lg leading-[1.8] md:leading-[2] mb-8 md:mb-10 font-light font-serif relative z-10 text-justify">
                  {activeArchiveModal.epilog}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ========================================================= */}
      {/* AREA KANAN: SIDEBAR JURNAL (TABS) */}
      {/* ========================================================= */}
      <div className="w-full md:w-[30%] lg:w-[25%] bg-[#080707] min-h-[100dvh] md:h-screen md:overflow-y-auto border-l border-[#1f1c1a] flex flex-col relative z-30 shadow-[-30px_0_60px_rgba(0,0,0,0.9)] custom-scrollbar">
        
        <div className="flex border-b border-[#1f1c1a] shrink-0 sticky top-0 bg-[#080707] z-10">
          <button 
            onClick={() => {setActiveSidebarTab('teori'); playSFX('blip');}} 
            className={`flex-1 py-5 text-[10px] uppercase tracking-[0.3em] transition-colors flex justify-center items-center gap-2
            ${activeSidebarTab === 'teori' ? 'text-[#d4af37] bg-[#141210] border-t-2 border-[#d4af37]' : 'text-[#5c544d] hover:text-[#8c7861]'}`}>
            <BookOpen size={12} strokeWidth={2}/> Teori
          </button>
          <button 
            onClick={() => {setActiveSidebarTab('ending'); playSFX('blip');}} 
            className={`flex-1 py-5 text-[10px] uppercase tracking-[0.3em] transition-colors flex justify-center items-center gap-2
            ${activeSidebarTab === 'ending' ? 'text-[#991b1b] bg-[#141210] border-t-2 border-[#991b1b]' : 'text-[#5c544d] hover:text-[#8c7861]'}`}>
            <Archive size={12} strokeWidth={2}/> Endings
          </button>
        </div>

        {activeSidebarTab === 'teori' && (
          <div className="flex-1 flex flex-col p-6 md:p-8">
            <div className="mb-10 shrink-0">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[10px] font-bold text-[#8c7861] uppercase tracking-[0.3em] flex items-center gap-3"><Activity size={14} strokeWidth={2} /> Profil Klinis</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[10px] mb-2 uppercase tracking-[0.2em] text-[#a89987] font-mono"><span>Kecemasan</span><span className="text-[#991b1b]">{anxietyStat}%</span></div>
                  <div className="h-[2px] bg-[#1f1c1a] w-full rounded-full overflow-hidden">
                    <motion.div animate={{ width: `${anxietyStat}%` }} transition={{ duration: 1.5, ease: "easeOut" }} className="h-full bg-gradient-to-r from-[#5a1010] to-[#b91c1c] shadow-[0_0_15px_rgba(185,28,28,0.5)]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] mb-2 uppercase tracking-[0.2em] text-[#a89987] font-mono"><span>Otonomi Dir</span><span className="text-[#d4af37]">{autonomyStat}%</span></div>
                  <div className="h-[2px] bg-[#1f1c1a] w-full rounded-full overflow-hidden">
                    <motion.div animate={{ width: `${autonomyStat}%` }} transition={{ duration: 1.5, ease: "easeOut" }} className="h-full bg-gradient-to-r from-[#7a621e] to-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.4)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between border-b border-[#26221f] pb-4 mb-6">
                <h2 className="text-[10px] font-bold text-[#8c7861] uppercase tracking-[0.3em]">Arsip Observasi</h2>
                <span className="text-[9px] text-[#d4af37] font-mono bg-[#d4af37]/10 px-2 py-1 rounded">{unlockedConcepts.length} / {Object.keys(conceptsDict).length}</span>
              </div>
              
              <div className="space-y-4 pb-6">
                {Object.keys(conceptsDict).map((key, i) => {
                  const unlocked = unlockedConcepts.includes(key);
                  const data = conceptsDict[key];
                  return (
                    <div key={i} 
                        onClick={() => { if(unlocked) { setShowPopup(conceptsDict[key]); playSFX('blip'); } }}
                        className={`p-5 rounded-xl border transition-all duration-500 relative overflow-hidden group
                      ${unlocked ? 'border-[#d4af37]/30 bg-gradient-to-br from-[#141210] to-[#0a0a0a] shadow-[0_5px_20px_rgba(0,0,0,0.5)] cursor-pointer hover:border-[#d4af37]' : 'border-[#1f1c1a] bg-[#0a0a0a]/50 opacity-40 cursor-not-allowed'}`}>
                      
                      {unlocked && <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#d4af37]/50 to-transparent group-hover:from-[#d4af37] transition-all"></div>}
                      
                      <div className="flex items-start gap-4">
                        <span className={`text-[9px] font-mono mt-1 ${unlocked ? 'text-[#d4af37]' : 'text-[#4a433d]'}`}>{i+1 < 10 ? `0${i+1}` : i+1}</span>
                        <div className="w-full">
                          <h4 className={`text-[11px] uppercase tracking-widest mb-2 font-medium ${unlocked ? 'text-[#eaddcf] group-hover:text-[#d4af37] transition-colors' : 'text-[#5c544d]'}`}>
                            {unlocked ? data.title.split(":")[0] : "DATA TERENKRIPSI"}
                          </h4>
                          {unlocked && (
                            <p className="text-[10px] text-[#a89987] leading-relaxed font-light line-clamp-2 group-hover:text-[#c2b5a3] transition-colors">
                              {data.desc}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeSidebarTab === 'ending' && (
          <div className="flex-1 flex flex-col p-6 md:p-8 bg-[#050505]">
            <div className="flex items-center justify-between border-b border-[#26221f] pb-4 mb-6">
              <h2 className="text-[10px] font-bold text-[#8c7861] uppercase tracking-[0.3em]">Koleksi Rute</h2>
              <span className="text-[9px] text-[#991b1b] font-mono bg-[#991b1b]/10 px-2 py-1 rounded">{unlockedEndings.length} / {endingsList.length}</span>
            </div>

            <div className="space-y-4 pb-6">
              {endingsList.map((ending, i) => {
                const isUnlocked = unlockedEndings.includes(ending.id);
                return (
                  <div key={i} 
                       onClick={() => { if(isUnlocked) openArchiveModal(ending.id); }}
                       className={`p-5 rounded-xl border transition-all duration-500 relative overflow-hidden group
                    ${isUnlocked ? 'border-[#991b1b]/40 bg-gradient-to-br from-[#1c0f0f] to-[#0a0a0a] cursor-pointer hover:border-[#991b1b]' : 'border-[#1f1c1a] bg-[#0a0a0a]/50 opacity-40 cursor-not-allowed'}`}>
                    
                    {isUnlocked && <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#991b1b]/60 to-transparent group-hover:from-[#991b1b] transition-all"></div>}
                    
                    <div className="flex items-center gap-4">
                      <Map size={16} className={isUnlocked ? 'text-[#991b1b]' : 'text-[#4a433d]'} />
                      <div className="w-full">
                        <div className="flex justify-between items-center mb-1">
                           <span className={`text-[8px] uppercase tracking-[0.2em] font-mono ${isUnlocked ? 'text-[#a89987]' : 'text-[#4a433d]'}`}>{ending.type} END</span>
                        </div>
                        <h4 className={`text-[11px] uppercase tracking-widest font-medium ${isUnlocked ? 'text-[#eaddcf] group-hover:text-[#ffb3b3] transition-colors' : 'text-[#5c544d]'}`}>
                          {isUnlocked ? ending.title : "RUTE MISTERI"}
                        </h4>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        
        <div className="mt-auto p-6 md:p-8 border-t border-[#1f1c1a] bg-[#080707] shrink-0">
          <button onClick={() => { localStorage.removeItem('rolloMayProSaveV4'); window.location.reload(); }} className="w-full text-[9px] text-[#4a433d] hover:text-[#991b1b] flex items-center justify-center gap-2 transition-colors uppercase tracking-[0.2em]">
            <RotateCcw size={10} /> Hapus Seluruh Ingatan
          </button>
        </div>

      </div>

    </motion.div>
  );
}