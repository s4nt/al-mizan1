// Mesin & Dataset Ekosistem Tashrif Shorof Offline - Al-Mizan
// Mendukung Tsulatsi Mujarrad Bab 1–6 (Tashrif Ishtilahi & Tashrif Lughawi 14 Dhamir) serta Tsulatsi Mazid populer.

window.ALMIZAN_SHOROF = (function () {
  const FATHAH = "\u064E";
  const DAMMAH = "\u064F";
  const KASRAH = "\u0650";
  const SUKUN = "\u0652";
  const SHADDAH = "\u0651";
  const FATHATAN = "\u064B";
  const DAMMATAN = "\u064C";
  const ALIF = "\u0627";
  const WAW = "\u0648";
  const YA = "\u064A";
  const TA_MARBUTAH = "\u0629";
  const HAMZAH_WASL = "\u0627";

  const PRESETS = [
    { root: "علم", label: "ع ل م", arti: "Mengetahui / Ilmu", bab: 4 },
    { root: "كتب", label: "ك ت ب", arti: "Menulis / Kitab", bab: 1 },
    { root: "نصر", label: "ن ص ر", arti: "Menolong", bab: 1 },
    { root: "ضرب", label: "ض ر ب", arti: "Memukul / Membuat Contoh", bab: 2 },
    { root: "فتح", label: "ف ت ح", arti: "Membuka", bab: 3 },
    { root: "فعل", label: "ف ع ل", arti: "Mengerjakan (Wazan Induk)", bab: 3 },
    { root: "كرم", label: "ك ر م", arti: "Mulia / Dermawan", bab: 5 },
    { root: "حسب", label: "ح س ب", arti: "Mengira / Menghitung", bab: 6 },
    { root: "قرأ", label: "ق ر أ", arti: "Membaca", bab: 3 },
    { root: "جلس", label: "ج ل س", arti: "Duduk", bab: 2 },
    { root: "سمع", label: "س م ع", arti: "Mendengar", bab: 4 },
    { root: "عبد", label: "ع ب د", arti: "Menyembah / Beribadah", bab: 1 }
  ];

  // 6 Bab Tsulatsi Mujarrad + 4 Wazan Tsulatsi Mazid populer
  const WAZANS = [
    {
      id: "bab-1",
      group: "Tsulatsi Mujarrad",
      name: "Bab 1: فَعَلَ - يَفْعُلُ",
      mauzun: "نَصَرَ - يَنْصُرُ",
      madhiAin: FATHAH,
      mudhariAin: DAMMAH,
      amarPrefix: HAMZAH_WASL + DAMMAH,
      amarAin: DAMMAH,
      mashdarPattern: "فَعْلًا",
      isimMakanAin: FATHAH
    },
    {
      id: "bab-2",
      group: "Tsulatsi Mujarrad",
      name: "Bab 2: فَعَلَ - يَفْعِلُ",
      mauzun: "ضَرَبَ - يَضْرِبُ",
      madhiAin: FATHAH,
      mudhariAin: KASRAH,
      amarPrefix: HAMZAH_WASL + KASRAH,
      amarAin: KASRAH,
      mashdarPattern: "فَعْلًا",
      isimMakanAin: KASRAH
    },
    {
      id: "bab-3",
      group: "Tsulatsi Mujarrad",
      name: "Bab 3: فَعَلَ - يَفْعَلُ",
      mauzun: "فَتَحَ - يَفْتَحُ",
      madhiAin: FATHAH,
      mudhariAin: FATHAH,
      amarPrefix: HAMZAH_WASL + KASRAH,
      amarAin: FATHAH,
      mashdarPattern: "فَعْلًا",
      isimMakanAin: FATHAH
    },
    {
      id: "bab-4",
      group: "Tsulatsi Mujarrad",
      name: "Bab 4: فَعِلَ - يَفْعَلُ",
      mauzun: "عَلِمَ - يَعْلَمُ",
      madhiAin: KASRAH,
      mudhariAin: FATHAH,
      amarPrefix: HAMZAH_WASL + KASRAH,
      amarAin: FATHAH,
      mashdarPattern: "فِعْلًا",
      isimMakanAin: FATHAH
    },
    {
      id: "bab-5",
      group: "Tsulatsi Mujarrad",
      name: "Bab 5: فَعُلَ - يَفْعُلُ",
      mauzun: "كَرُمَ - يَكْرُمُ",
      madhiAin: DAMMAH,
      mudhariAin: DAMMAH,
      amarPrefix: HAMZAH_WASL + DAMMAH,
      amarAin: DAMMAH,
      mashdarPattern: "فَعَالَةً",
      isimMakanAin: FATHAH
    },
    {
      id: "bab-6",
      group: "Tsulatsi Mujarrad",
      name: "Bab 6: فَعِلَ - يَفْعِلُ",
      mauzun: "حَسِبَ - يَحْسِبُ",
      madhiAin: KASRAH,
      mudhariAin: KASRAH,
      amarPrefix: HAMZAH_WASL + KASRAH,
      amarAin: KASRAH,
      mashdarPattern: "فُعْلَانًا",
      isimMakanAin: KASRAH
    },
    {
      id: "mazid-afala",
      group: "Tsulatsi Mazid",
      name: "Bab If'al: أَفْعَلَ - يُفْعِلُ",
      mauzun: "أَكْرَمَ - يُكْرِمُ",
      type: "afala"
    },
    {
      id: "mazid-faala",
      group: "Tsulatsi Mazid",
      name: "Bab Taf'il: فَعَّلَ - يُفَعِّلُ",
      mauzun: "عَلَّمَ - يُعَلِّمُ",
      type: "faala"
    },
    {
      id: "mazid-tafaala",
      group: "Tsulatsi Mazid",
      name: "Bab Tafa''ul: تَفَعَّلَ - يَتَفَعَّلُ",
      mauzun: "تَعَلَّمَ - يَتَعَلَّمُ",
      type: "tafaala"
    },
    {
      id: "mazid-istafala",
      group: "Tsulatsi Mazid",
      name: "Bab Istif'al: اِسْتَفْعَلَ - يَسْتَفْعِلُ",
      mauzun: "اِسْتَغْفَرَ - يَسْتَغْفِرُ",
      type: "istafala"
    }
  ];

  function parseLetters(raw) {
    const cleaned = (raw || "")
      .replace(/[\u064B-\u065F\u0670\s\-_.,]/g, "")
      .trim();
    const chars = Array.from(cleaned);
    if (chars.length >= 3) {
      return { f: chars[0], a: chars[1], l: chars[2] };
    }
    if (chars.length === 2) {
      return { f: chars[0], a: chars[1], l: chars[1] }; // mudha'af fallback
    }
    return { f: "ف", a: "ع", l: "ل" };
  }

  function buildIshtilahi(rootStr, wazanId) {
    const { f, a, l } = parseLetters(rootStr);
    const wazan = WAZANS.find((w) => w.id === wazanId) || WAZANS[0];

    if (wazan.type === "afala") {
      return [
        { sighat: "Fi'il Madhi", arab: `أَ${f}${SUKUN}${a}${FATHAH}${l}${FATHAH}`, arti: "Telah (meng-/mem-...kan)" },
        { sighat: "Fi'il Mudhari'", arab: `يُ${f}${SUKUN}${a}${KASRAH}${l}${DAMMAH}`, arti: "Sedang / Akan" },
        { sighat: "Mashdar", arab: `إِ${f}${SUKUN}${a}${FATHAH}ا${l}${FATHATAN}ا`, arti: "Hal / Perbuatan" },
        { sighat: "Isim Fa'il", arab: `مُ${f}${SUKUN}${a}${KASRAH}${l}${DAMMATAN}`, arti: "Yang melakukan" },
        { sighat: "Isim Maf'ul", arab: `مُ${f}${SUKUN}${a}${FATHAH}${l}${DAMMATAN}`, arti: "Yang dikenai" },
        { sighat: "Fi'il Amar", arab: `أَ${f}${SUKUN}${a}${KASRAH}${l}${SUKUN}`, arti: "Lakukanlah!" },
        { sighat: "Fi'il Nahi", arab: `لَا تُ${f}${SUKUN}${a}${KASRAH}${l}${SUKUN}`, arti: "Jangan lakukan!" },
        { sighat: "Madhi Majhul", arab: `أُ${f}${SUKUN}${a}${KASRAH}${l}${FATHAH}`, arti: "Telah di-...kan" },
        { sighat: "Mudhari' Majhul", arab: `يُ${f}${SUKUN}${a}${FATHAH}${l}${DAMMAH}`, arti: "Sedang di-...kan" }
      ];
    }

    if (wazan.type === "faala") {
      return [
        { sighat: "Fi'il Madhi", arab: `${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${FATHAH}`, arti: "Telah (intensif/mengajarkan)" },
        { sighat: "Fi'il Mudhari'", arab: `يُ${f}${FATHAH}${a}${SHADDAH}${KASRAH}${l}${DAMMAH}`, arti: "Sedang / Akan" },
        { sighat: "Mashdar", arab: `تَ${f}${SUKUN}${a}${KASRAH}يْ${l}${FATHATAN}ا`, arti: "Pengajaran / Proses" },
        { sighat: "Isim Fa'il", arab: `مُ${f}${FATHAH}${a}${SHADDAH}${KASRAH}${l}${DAMMATAN}`, arti: "Pengajar / Pelaku" },
        { sighat: "Isim Maf'ul", arab: `مُ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${DAMMATAN}`, arti: "Yang diajar / Objek" },
        { sighat: "Fi'il Amar", arab: `${f}${FATHAH}${a}${SHADDAH}${KASRAH}${l}${SUKUN}`, arti: "Lakukanlah!" },
        { sighat: "Fi'il Nahi", arab: `لَا تُ${f}${FATHAH}${a}${SHADDAH}${KASRAH}${l}${SUKUN}`, arti: "Jangan lakukan!" },
        { sighat: "Madhi Majhul", arab: `${f}${DAMMAH}${a}${SHADDAH}${KASRAH}${l}${FATHAH}`, arti: "Telah di-..." },
        { sighat: "Mudhari' Majhul", arab: `يُ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${DAMMAH}`, arti: "Sedang di-..." }
      ];
    }

    if (wazan.type === "tafaala") {
      return [
        { sighat: "Fi'il Madhi", arab: `تَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${FATHAH}`, arti: "Telah mempelajari / ber-..." },
        { sighat: "Fi'il Mudhari'", arab: `يَتَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${DAMMAH}`, arti: "Sedang / Akan" },
        { sighat: "Mashdar", arab: `تَ${f}${FATHAH}${a}${SHADDAH}${DAMMAH}${l}${FATHATAN}ا`, arti: "Pembelajaran" },
        { sighat: "Isim Fa'il", arab: `مُتَ${f}${FATHAH}${a}${SHADDAH}${KASRAH}${l}${DAMMATAN}`, arti: "Pelajar / Pelaku" },
        { sighat: "Isim Maf'ul", arab: `مُتَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${DAMMATAN}`, arti: "Yang dipelajari" },
        { sighat: "Fi'il Amar", arab: `تَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${SUKUN}`, arti: "Pelajarilah!" },
        { sighat: "Fi'il Nahi", arab: `لَا تَتَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${SUKUN}`, arti: "Jangan lakukan!" },
        { sighat: "Madhi Majhul", arab: `تُ${f}${DAMMAH}${a}${SHADDAH}${KASRAH}${l}${FATHAH}`, arti: "Telah dipelajari" },
        { sighat: "Mudhari' Majhul", arab: `يُتَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}${l}${DAMMAH}`, arti: "Sedang dipelajari" }
      ];
    }

    if (wazan.type === "istafala") {
      return [
        { sighat: "Fi'il Madhi", arab: `اِسْتَ${f}${SUKUN}${a}${FATHAH}${l}${FATHAH}`, arti: "Telah memohon / meminta" },
        { sighat: "Fi'il Mudhari'", arab: `يَسْتَ${f}${SUKUN}${a}${KASRAH}${l}${DAMMAH}`, arti: "Sedang / Akan memohon" },
        { sighat: "Mashdar", arab: `اِسْتِ${f}${SUKUN}${a}${FATHAH}ا${l}${FATHATAN}ا`, arti: "Permohonan" },
        { sighat: "Isim Fa'il", arab: `مُسْتَ${f}${SUKUN}${a}${KASRAH}${l}${DAMMATAN}`, arti: "Yang memohon" },
        { sighat: "Isim Maf'ul", arab: `مُسْتَ${f}${SUKUN}${a}${FATHAH}${l}${DAMMATAN}`, arti: "Yang dimohon" },
        { sighat: "Fi'il Amar", arab: `اِسْتَ${f}${SUKUN}${a}${KASRAH}${l}${SUKUN}`, arti: "Mohonlah!" },
        { sighat: "Fi'il Nahi", arab: `لَا تَسْتَ${f}${SUKUN}${a}${KASRAH}${l}${SUKUN}`, arti: "Jangan memohon!" },
        { sighat: "Madhi Majhul", arab: `اُسْتُ${f}${SUKUN}${a}${KASRAH}${l}${FATHAH}`, arti: "Telah dimohon" },
        { sighat: "Mudhari' Majhul", arab: `يُسْتَ${f}${SUKUN}${a}${FATHAH}${l}${DAMMAH}`, arti: "Sedang dimohon" }
      ];
    }

    // Tsulatsi Mujarrad Bab 1 - 6
    let mashdar = `${f}${FATHAH}${a}${SUKUN}${l}${FATHATAN}ا`;
    if (wazan.id === "bab-4") {
      mashdar = `${f}${KASRAH}${a}${SUKUN}${l}${FATHATAN}ا`;
    } else if (wazan.id === "bab-5") {
      mashdar = `${f}${FATHAH}${a}${FATHAH}${ALIF}${l}${FATHAH}${TA_MARBUTAH}${FATHATAN}`;
    } else if (wazan.id === "bab-6") {
      mashdar = `${f}${DAMMAH}${a}${SUKUN}${l}${FATHAH}${ALIF}${l}${FATHATAN}ا`;
    }

    return [
      { sighat: "Fi'il Madhi", arab: `${f}${FATHAH}${a}${wazan.madhiAin}${l}${FATHAH}`, arti: "Telah melakukan (Lampau)" },
      { sighat: "Fi'il Mudhari'", arab: `يَ${f}${SUKUN}${a}${wazan.mudhariAin}${l}${DAMMAH}`, arti: "Sedang / Akan melakukan" },
      { sighat: "Mashdar", arab: mashdar, arti: "Kata benda abstrak (Perbuatan)" },
      { sighat: "Isim Fa'il", arab: `${f}${FATHAH}${ALIF}${a}${KASRAH}${l}${DAMMATAN}`, arti: "Subjek pelaku" },
      { sighat: "Isim Maf'ul", arab: `مَ${f}${SUKUN}${a}${DAMMAH}${WAW}${l}${DAMMATAN}`, arti: "Objek yang dikenai" },
      { sighat: "Fi'il Amar", arab: `${wazan.amarPrefix}${f}${SUKUN}${a}${wazan.amarAin}${l}${SUKUN}`, arti: "Perintah (Lakukanlah!)" },
      { sighat: "Fi'il Nahi", arab: `لَا تَ${f}${SUKUN}${a}${wazan.mudhariAin}${l}${SUKUN}`, arti: "Larangan (Jangan!)" },
      { sighat: "Isim Zaman / Makan", arab: `مَ${f}${SUKUN}${a}${wazan.isimMakanAin}${l}${DAMMATAN}`, arti: "Waktu / Tempat" },
      { sighat: "Isim Alat", arab: `مِ${f}${SUKUN}${a}${FATHAH}${l}${DAMMATAN}`, arti: "Alat untuk melakukan" }
    ];
  }

  function buildLughawi(rootStr, wazanId) {
    const { f, a, l } = parseLetters(rootStr);
    const wazan = WAZANS.find((w) => w.id === wazanId) || WAZANS[0];
    const madhiAin = wazan.madhiAin || FATHAH;
    const mudhariAin = wazan.mudhariAin || FATHAH;

    // Untuk Tsulatsi Mazid kita gunakan stem masing-masing untuk Madhi & Mudhari'
    if (wazan.type) {
      let mStem = "";
      let dStem = "";
      if (wazan.type === "afala") {
        mStem = `أَ${f}${SUKUN}${a}${FATHAH}`;
        dStem = `${f}${SUKUN}${a}${KASRAH}`;
      } else if (wazan.type === "faala") {
        mStem = `${f}${FATHAH}${a}${SHADDAH}${FATHAH}`;
        dStem = `${f}${FATHAH}${a}${SHADDAH}${KASRAH}`;
      } else if (wazan.type === "tafaala") {
        mStem = `تَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}`;
        dStem = `تَ${f}${FATHAH}${a}${SHADDAH}${FATHAH}`;
      } else {
        mStem = `اِسْتَ${f}${SUKUN}${a}${FATHAH}`;
        dStem = `سْتَ${f}${SUKUN}${a}${KASRAH}`;
      }
      const dPre = wazan.type === "afala" || wazan.type === "faala" ? DAMMAH : FATHAH;
      return [
        { dhamir: "هُوَ (Dia Lk 1)", madhi: `${mStem}${l}${FATHAH}`, mudhari: `ي${dPre}${dStem}${l}${DAMMAH}` },
        { dhamir: "هُمَا (Dia Lk 2)", madhi: `${mStem}${l}${FATHAH}${ALIF}`, mudhari: `ي${dPre}${dStem}${l}${FATHAH}${ALIF}نِ` },
        { dhamir: "هُمْ (Mereka Lk)", madhi: `${mStem}${l}${DAMMAH}${WAW}${ALIF}`, mudhari: `ي${dPre}${dStem}${l}${DAMMAH}${WAW}نَ` },
        { dhamir: "هِيَ (Dia Pr 1)", madhi: `${mStem}${l}${FATHAH}تْ`, mudhari: `ت${dPre}${dStem}${l}${DAMMAH}` },
        { dhamir: "هُمَا (Dia Pr 2)", madhi: `${mStem}${l}${FATHAH}تَا`, mudhari: `ت${dPre}${dStem}${l}${FATHAH}${ALIF}نِ` },
        { dhamir: "هُنَّ (Mereka Pr)", madhi: `${mStem}${l}${SUKUN}نَ`, mudhari: `ي${dPre}${dStem}${l}${SUKUN}نَ` },
        { dhamir: "أَنْتَ (Kamu Lk 1)", madhi: `${mStem}${l}${SUKUN}تَ`, mudhari: `ت${dPre}${dStem}${l}${DAMMAH}` },
        { dhamir: "أَنْتُمَا (Kamu 2)", madhi: `${mStem}${l}${SUKUN}تُمَا`, mudhari: `ت${dPre}${dStem}${l}${FATHAH}${ALIF}نِ` },
        { dhamir: "أَنْتُمْ (Kalian Lk)", madhi: `${mStem}${l}${SUKUN}تُمْ`, mudhari: `ت${dPre}${dStem}${l}${DAMMAH}${WAW}نَ` },
        { dhamir: "أَنْتِ (Kamu Pr 1)", madhi: `${mStem}${l}${SUKUN}تِ`, mudhari: `ت${dPre}${dStem}${l}${KASRAH}${YA}نَ` },
        { dhamir: "أَنْتُنَّ (Kalian Pr)", madhi: `${mStem}${l}${SUKUN}تُنَّ`, mudhari: `ت${dPre}${dStem}${l}${SUKUN}نَ` },
        { dhamir: "أَنَا (Saya)", madhi: `${mStem}${l}${SUKUN}تُ`, mudhari: `أ${dPre}${dStem}${l}${DAMMAH}` },
        { dhamir: "نَحْنُ (Kami)", madhi: `${mStem}${l}${SUKUN}نَا`, mudhari: `ن${dPre}${dStem}${l}${DAMMAH}` }
      ];
    }

    const baseMadhi = `${f}${FATHAH}${a}${madhiAin}`;
    const baseMudhari = `${f}${SUKUN}${a}${mudhariAin}`;

    return [
      { dhamir: "هُوَ (Dia Lk 1)", madhi: `${baseMadhi}${l}${FATHAH}`, mudhari: `يَ${baseMudhari}${l}${DAMMAH}` },
      { dhamir: "هُمَا (Dia Lk 2)", madhi: `${baseMadhi}${l}${FATHAH}${ALIF}`, mudhari: `يَ${baseMudhari}${l}${FATHAH}${ALIF}نِ` },
      { dhamir: "هُمْ (Mereka Lk)", madhi: `${baseMadhi}${l}${DAMMAH}${WAW}${ALIF}`, mudhari: `يَ${baseMudhari}${l}${DAMMAH}${WAW}نَ` },
      { dhamir: "هِيَ (Dia Pr 1)", madhi: `${baseMadhi}${l}${FATHAH}تْ`, mudhari: `تَ${baseMudhari}${l}${DAMMAH}` },
      { dhamir: "هُمَا (Dia Pr 2)", madhi: `${baseMadhi}${l}${FATHAH}تَا`, mudhari: `تَ${baseMudhari}${l}${FATHAH}${ALIF}نِ` },
      { dhamir: "هُنَّ (Mereka Pr)", madhi: `${baseMadhi}${l}${SUKUN}نَ`, mudhari: `يَ${baseMudhari}${l}${SUKUN}نَ` },
      { dhamir: "أَنْتَ (Kamu Lk 1)", madhi: `${baseMadhi}${l}${SUKUN}تَ`, mudhari: `تَ${baseMudhari}${l}${DAMMAH}` },
      { dhamir: "أَنْتُمَا (Kamu 2)", madhi: `${baseMadhi}${l}${SUKUN}تُمَا`, mudhari: `تَ${baseMudhari}${l}${FATHAH}${ALIF}نِ` },
      { dhamir: "أَنْتُمْ (Kalian Lk)", madhi: `${baseMadhi}${l}${SUKUN}تُمْ`, mudhari: `تَ${baseMudhari}${l}${DAMMAH}${WAW}نَ` },
      { dhamir: "أَنْتِ (Kamu Pr 1)", madhi: `${baseMadhi}${l}${SUKUN}تِ`, mudhari: `تَ${baseMudhari}${l}${KASRAH}${YA}نَ` },
      { dhamir: "أَنْتُنَّ (Kalian Pr)", madhi: `${baseMadhi}${l}${SUKUN}تُنَّ`, mudhari: `تَ${baseMudhari}${l}${SUKUN}نَ` },
      { dhamir: "أَنَا (Saya)", madhi: `${baseMadhi}${l}${SUKUN}تُ`, mudhari: `أَ${baseMudhari}${l}${DAMMAH}` },
      { dhamir: "نَحْنُ (Kami)", madhi: `${baseMadhi}${l}${SUKUN}نَا`, mudhari: `نَ${baseMudhari}${l}${DAMMAH}` }
    ];
  }

  return {
    PRESETS,
    WAZANS,
    parseLetters,
    buildIshtilahi,
    buildLughawi
  };
})();
