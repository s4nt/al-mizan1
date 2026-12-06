// Dataset Kaidah Nahwu & I'rab - Al-Mizan Offline

window.ALMIZAN_NAHWU = [
  {
    id: "nahwu-kalam",
    kategori: "MUQADDIMAH",
    lapis: 1,
    judulArab: "الْكَلَامُ وَأَقْسَامُ الْكَلِمَةِ",
    judul: "Al-Kalam & Pembagian Kalimah",
    rumus: "اَلْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ",
    kodeGandul: "م (Utawi), خ (Iku)",
    ringkasan: "Kalam adalah lafaz yang tersusun (minimal dua kata), memahamkan makna sempurna, dan disengaja dalam bahasa Arab. Kalimah terbagi tiga: Isim, Fi'il, dan Huruf.",
    syarat: [
      "Lafaz (ucapan bersuara huruf hijaiyah)",
      "Murakkab (tersusun minimal musnad & musnad ilaih)",
      "Mufid (memberikan faedah sempurna sehingga pendengar tidak menunggu lanjutan)",
      "Bil-Wadh'i (disengaja sesuai kaidah Arab)"
    ],
    contohArab: "الْعِلْمُ نُورٌ — قَامَ زَيْدٌ",
    contohArti: "Utawi ilmu iku pepadhang — Wus ngadeg sopo Zaid.",
    irabAnalisis: "الْعِلْمُ (Mubtada') + نُورٌ (Khabar) = Jumlah Ismiyah. قَامَ (Fi'il) + زَيْدٌ (Fa'il) = Jumlah Fi'liyah.",
    alfiyahRefId: "alfiyah-8"
  },
  {
    id: "nahwu-irab",
    kategori: "MUQADDIMAH",
    lapis: 1,
    judulArab: "الْإِعْرَابُ وَعَلَامَاتُهُ",
    judul: "I'rab dan Empat Pembagiannya",
    rumus: "أَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَجَزْمٌ",
    kodeGandul: "Tanda Asli: ُ (Rafa'), َ (Nashab), ِ (Jar), ْ (Jazm)",
    ringkasan: "I'rab adalah perubahan akhir kalimat karena perbedaan amil yang masuk, baik secara lafaz maupun kira-kira (taqdiri). Rafa' dan Nashab masuk pada Isim & Fi'il; Khafadh/Jar khusus Isim; Jazm khusus Fi'il.",
    syarat: [
      "Rafa': tanda asli Dhammah (pengganti: Wawu, Alif, Nun)",
      "Nashab: tanda asli Fathah (pengganti: Alif, Kasrah, Ya', Hadzfun-Nun)",
      "Khafadh/Jar: tanda asli Kasrah (pengganti: Ya', Fathah untuk Ghairu Munsharif)",
      "Jazm: tanda asli Sukun (pengganti: Hadzfu Harfil 'Illah, Hadzfun-Nun)"
    ],
    contohArab: "جَاءَ الْمُسْلِمُونَ — رَأَيْتُ الْمُسْلِمِينَ",
    contohArti: "Wus teko sopo piro-piro wong Islam — Wus ningali sopo ingsun ing piro-piro wong Islam.",
    irabAnalisis: "الْمُسْلِمُونَ: Fa'il marfu' bil-wawu; الْمُسْلِمِينَ: Maf'ul bih manshub bil-ya' (Jamak Mudzakkar Salim).",
    alfiyahRefId: "alfiyah-18"
  },
  {
    id: "nahwu-mubtada-khabar",
    kategori: "MARFU'AT",
    lapis: 1,
    judulArab: "الْمُبْتَدَأُ وَالْخَبَرُ",
    judul: "Mubtada' dan Khabar",
    rumus: "اَلْمُبْتَدَأُ مَرْفُوعٌ عَارٍ عَنِ الْعَوَامِلِ اللَّفْظِيَّةِ",
    kodeGandul: "م (Utawi) untuk Mubtada' • خ (Iku) untuk Khabar",
    ringkasan: "Mubtada' adalah isim marfu' yang sunyi dari amil lafzhi (sebagai pokok kalimat). Khabar adalah bagian yang menyempurnakan faedah bersama mubtada', wajib sesuai dalam jumlah (mufrad/tatsniyah/jamak) dan jenis (mudzakkar/mu'annats).",
    syarat: [
      "Mubtada' pada asalnya Ma'rifat, kecuali ada musawwigh (pemboleh nakirah)",
      "Khabar Mufrad: bukan jumlah dan bukan syibhul jumlah",
      "Khabar Jumlah (Ismiyah / Fi'liyah): wajib ada dhamir rabith",
      "Khabar Syibhul Jumlah: berupa Jar-Majrur atau Zharaf"
    ],
    contohArab: "الْكِتَابُ مُفِيدٌ — الطَّالِبَانِ مُجْتَهِدَانِ",
    contohArti: "Utawi kitab iku migunani — Utawi santri loro iku wong kang temen-temen loro.",
    irabAnalisis: "الْكِتَابُ (Mubtada' marfu' bil-dhammah) + مُفِيدٌ (Khabar marfu' bil-dhammah).",
    alfiyahRefId: "alfiyah-113"
  },
  {
    id: "nahwu-fail",
    kategori: "MARFU'AT",
    lapis: 1,
    judulArab: "الْفَاعِلُ وَأَحْكَامُهُ",
    judul: "Fa'il (Subjek Pelaku) & Kaidahnya",
    rumus: "اَلْفَاعِلُ اسْمٌ مَرْفُوعٌ مَذْكُورٌ قَبْلَهُ فِعْلُهُ",
    kodeGandul: "فا (Sopo / Sapa untuk berakal, Opo / Apa untuk non-akal)",
    ringkasan: "Fa'il adalah isim marfu' yang disebutkan setelah fi'il ma'lum (kata kerja aktif) atau syibhul fi'il, sebagai pelaku atau yang disifati oleh pekerjaan tersebut.",
    syarat: [
      "Wajib Marfu' dan posisinya setelah Fi'il",
      "Fi'il tetap Mufrad walaupun Fa'il-nya Tatsniyah atau Jamak",
      "Fi'il wajib mu'annats (ditambah ta' ta'nits) jika Fa'il mu'annats haqiqi bersambung"
    ],
    contohArab: "كَتَبَ الطُّلَّابُ الدَّرْسَ — قَرَأَتْ فَاطِمَةُ",
    contohArti: "Wus nulis sopo piro-piro santri ing pelajaran — Wus maca sopo Fatimah.",
    irabAnalisis: "الطُّلَّابُ: Fa'il marfu' bil-dhammah (Jamak Taksir), fi'il كَتَبَ tetap mufrad.",
    alfiyahRefId: "alfiyah-227"
  },
  {
    id: "nahwu-naibul-fail",
    kategori: "MARFU'AT",
    lapis: 2,
    judulArab: "نَائِبُ الْفَاعِلِ",
    judul: "Na'ibul Fa'il (Pengganti Fa'il / Pasif)",
    rumus: "يَنُوبُ الْمَفْعُولُ بِهِ عَنِ الْفَاعِلِ بَعْدَ حَذْفِهِ",
    kodeGandul: "نف (Sopo / Opo setelah fi'il majhul 'den...')",
    ringkasan: "Ketika Fa'il dibuang karena sudah maklum, tidak diketahui, atau tujuan balaghah, maka Maf'ul Bih menggantikan posisinya dan berubah i'rabnya menjadi Marfu', sedangkan fi'ilnya diubah menjadi bentuk Majhul (فُعِلَ / يُفْعَلُ).",
    syarat: [
      "Fi'il Madhi Majhul: dhammah awal, kasrah sebelum akhir (كُتِبَ)",
      "Fi'il Mudhari' Majhul: dhammah awal, fathah sebelum akhir (يُكْتَبُ)",
      "Na'ibul Fa'il mengambil seluruh hukum Fa'il (wajib rafa')"
    ],
    contohArab: "كُتِبَ عَلَيْكُمُ الصِّيَامُ",
    contohArti: "Wus den wajibake ing atase sira kabeh opo poso.",
    irabAnalisis: "كُتِبَ: Fi'il madhi mabni majhul; الصِّيَامُ: Na'ibul fa'il marfu' bil-dhammah.",
    alfiyahRefId: "alfiyah-246"
  },
  {
    id: "nahwu-kana",
    kategori: "NAWASIKH",
    lapis: 2,
    judulArab: "كَانَ وَأَخَوَاتُهَا",
    judul: "Kana wa Akhawatuha (Amil Nasikh)",
    rumus: "تَرْفَعُ الِاسْمَ وَتَنْصِبُ الْخَبَرَ",
    kodeGandul: "كان (Ana opo/sopo... iku...) • ليس (Ora ana...)",
    ringkasan: "Kana dan saudara-saudaranya (أصبح، أضحى، ظل، بات، صار، ليس، ما زال...) masuk pada susunan Mubtada' & Khabar, lalu merafa'kan Mubtada' sebagai Isim Kana dan menashabkan Khabar sebagai Khabar Kana.",
    syarat: [
      "Merafa'kan Isimnya dan menashabkan Khabarnya",
      "Khabar Kana boleh mufrad, jumlah, atau syibhul jumlah",
      "Sebagiannya mutasharrif (dapat ditashrif) seperti كَانَ - يَكُونُ - كُنْ"
    ],
    contohArab: "كَانَ الْعَالِمُ وَرِعًا",
    contohArti: "Ana sopo wong alim iku wira'i (ngati-ati).",
    irabAnalisis: "الْعَالِمُ: Isim Kana marfu'; وَرِعًا: Khabar Kana manshub bil-fathah.",
    alfiyahRefId: "alfiyah-142"
  },
  {
    id: "nahwu-inna",
    kategori: "NAWASIKH",
    lapis: 2,
    judulArab: "إِنَّ وَأَخَوَاتُهَا",
    judul: "Inna wa Akhawatuha (Huruf Taukid)",
    rumus: "تَنْصِبُ الِاسْمَ وَتَرْفَعُ الْخَبَرَ",
    kodeGandul: "إنّ (Saktemene) • لكنّ (Tetapi) • لعلّ (Muga-muga)",
    ringkasan: "Enam huruf musyabbahah bil-fi'li (إِنَّ، أَنَّ، كَأَنَّ، لٰكِنَّ، لَيْتَ، لَعَلَّ) menashabkan Mubtada' sebagai Isimnya dan merafa'kan Khabar sebagai Khabarnya—kebalikan dari amal Kana.",
    syarat: [
      "Menashabkan Isim dan merafa'kan Khabar",
      "Jika bersambung dengan مَا Zaidah (إِنَّمَا), amalnya batal (Kaffah wa Makfufah)",
      "Wajib mendahulukan khabar jika berupa jar-majrur dan isimnya nakirah (إِنَّ فِي ذٰلِكَ لَعِبْرَةً)"
    ],
    contohArab: "إِنَّ الْعِلْمَ نَافِعٌ",
    contohArti: "Saktemene ilmu iku migunani.",
    irabAnalisis: "الْعِلْمَ: Isim Inna manshub bil-fathah; نَافِعٌ: Khabar Inna marfu' bil-dhammah.",
    alfiyahRefId: "alfiyah-172"
  },
  {
    id: "nahwu-maful-bih",
    kategori: "MANSHUBAT",
    lapis: 1,
    judulArab: "الْمَفْعُولُ بِهِ",
    judul: "Maf'ul Bih (Objek Penderita)",
    rumus: "اَلْمَفْعُولُ بِهِ اسْمٌ مَنْصُوبٌ وَقَعَ عَلَيْهِ فِعْلُ الْفَاعِلِ",
    kodeGandul: "مف (Ing / Marang)",
    ringkasan: "Maf'ul Bih adalah isim manshub yang menjadi sasaran pekerjaan fa'il, baik berupa isim zhahir maupun isim dhamir muttashil/munfashil.",
    syarat: [
      "Hanya dimiliki oleh Fi'il Muta'addi (transitif)",
      "Wajib Manshub (fathah / ya' / kasrah pada jamak mu'annats / alif pada asma'ul khamsah)",
      "Bisa mendahului fa'il jika ada qarinah yang jelas"
    ],
    contohArab: "قَرَأَ الطَّالِبُ الْكِتَابَ",
    contohArti: "Wus maca sopo santri ing kitab.",
    irabAnalisis: "الْكِتَابَ: Maf'ul bih manshub dengan fathah zhahirah.",
    alfiyahRefId: "alfiyah-263"
  },
  {
    id: "nahwu-idhafah",
    kategori: "MAJFUDHAT",
    lapis: 2,
    judulArab: "الْإِضَافَةُ (الْمُضَافُ وَالْمُضَافُ إِلَيْهِ)",
    judul: "Idhafah (Penyandaran Kata)",
    rumus: "نِسْبَةٌ تَقْيِيدِيَّةٌ بَيْنَ اسْمَيْنِ تَقْتَضِي جَرَّ الثَّانِي",
    kodeGandul: "مض / إض (Kaya makna: -e / kagungane / saking / ing dalem)",
    ringkasan: "Idhafah adalah menyandarkan kata pertama (Mudhaf) ke kata kedua (Mudhaf Ilaih). Mudhaf tidak boleh bertanwin dan tidak beralif-lam (pada idhafah ma'nawiyah), sedangkan Mudhaf Ilaih wajib Majrur selamanya.",
    syarat: [
      "Mudhaf wajib membuang Tanwin dan Nun Tatsniyah/Jamak Mudzakkar",
      "Mudhaf Ilaih wajib Majrur selamanya",
      "Menyimpan makna huruf jar: مِنْ (jenis), فِي (tempat/waktu), atau لِـ (kepemilikan)"
    ],
    contohArab: "طَالِبُ الْعِلْمِ مُكَرَّمٌ",
    contohArti: "Utawi wong kang golek ilmu iku den mulyakake.",
    irabAnalisis: "طَالِبُ: Mubtada' marfu' (mudhaf, tanpa tanwin); الْعِلْمِ: Mudhaf ilaih majrur bil-kasrah.",
    alfiyahRefId: "alfiyah-385"
  },
  {
    id: "nahwu-naat",
    kategori: "TAWABI'",
    lapis: 2,
    judulArab: "النَّعْتُ وَالْمَنْعُوتُ",
    judul: "Na'at (Sifat) & Man'ut",
    rumus: "اَلنَّعْتُ تَابِعٌ يُوضِحُ مَتْبُوعَهُ فِي الْإِعْرَابِ وَالتَّعْرِيفِ وَالتَّنْكِيرِ",
    kodeGandul: "نع (Kang / Sing)",
    ringkasan: "Na'at haqiqi adalah kata sifat yang mengikuti Man'ut (yang disifati) dalam 4 dari 10 perkara: I'rab (rafa'/nashab/jar), Ta'rif/Tankir (ma'rifat/nakirah), Nau' (mudzakkar/mu'annats), dan 'Adad (mufrad/tatsniyah/jamak).",
    syarat: [
      "Mengikuti i'rab Man'ut (Rafa', Nashab, atau Jar)",
      "Sama dalam Ma'rifat atau Nakirah-nya",
      "Sama dalam Mudzakkar/Mu'annats dan Mufrad/Tatsniyah/Jamak (untuk Na'at Haqiqi)"
    ],
    contohArab: "قَرَأْتُ كِتَابًا مُفِيدًا",
    contohArti: "Wus maca sopo ingsun ing kitab kang migunani.",
    irabAnalisis: "كِتَابًا: Maf'ul bih manshub; مُفِيدًا: Na'at bagi كِتَابًا ikut manshub bil-fathah.",
    alfiyahRefId: "alfiyah-512"
  }
];
