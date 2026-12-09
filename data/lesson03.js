// Pelajaran 3. Format: lihat lesson01.js.
addLesson({
  n: 3,
  sounds: {
    notes: [
      'z c s: lidah di belakang gigi. zh ch sh r: ujung lidah ditekuk ke atas.',
      'Setelah z c s zh ch sh r, huruf i tidak dibaca "i" (zì, shì).',
      'Setelah j q x, huruf u sebenarnya ü: 去 qù.'
    ],
    drill: [
      '资,次,四|zī,cì,sì',
      '知,吃,是,日|zhī,chī,shì,rì',
      '鸡,七,西|jī,qī,xī',
      '家,去,学|jiā,qù,xué'
    ]
  },
  vocab: [
    '学|xué|kerja|belajar',
    '英语|Yīngyǔ|benda|bahasa Inggris',
    '日语|Rìyǔ|benda|bahasa Jepang',
    '法语|Fǎyǔ|benda|bahasa Prancis',
    '德语|Déyǔ|benda|bahasa Jerman',
    '韩语|Hányǔ|benda|bahasa Korea',
    '阿拉伯语|Ālābóyǔ|benda|bahasa Arab',
    '见|jiàn|kerja|bertemu',
    '明天|míngtiān|benda|besok',
    '去|qù|kerja|pergi',
    '北京|Běijīng|benda|Beijing',
    '银行|yínháng|benda|bank',
    '取|qǔ|kerja|mengambil',
    '钱|qián|benda|uang',
    '对|duì|sifat|benar',
    '再见|zàijiàn|frasa|sampai jumpa'
  ],
  grammar: [
    {t:'Belajar bahasa', pat:'Subjek + 学 + bahasa',
     note:'Nama bahasa biasanya berakhiran 语.',
     ex:['我 学 汉语。|Wǒ xué Hànyǔ.|Saya belajar bahasa Mandarin.', '你 学 日语 吗？|Nǐ xué Rìyǔ ma?|Kamu belajar bahasa Jepang?']},
    {t:'Pergi ke…', pat:'Subjek + 去 + tempat',
     note:'Tempat langsung setelah 去. Tidak perlu kata "ke".',
     ex:['我 去 银行。|Wǒ qù yínháng.|Saya pergi ke bank.']},
    {t:'Kata waktu di depan', pat:'Waktu + Subjek + Kerja / Subjek + Waktu + Kerja',
     note:'Kata waktu selalu sebelum kata kerja. Tidak boleh di akhir kalimat.',
     ex:['明天 我 去 银行。|Míngtiān wǒ qù yínháng.|Besok saya ke bank.', '我 明天 去 北京。|Wǒ míngtiān qù Běijīng.|Saya besok ke Beijing.']},
    {t:'Sampai jumpa…', pat:'Waktu + 见',
     note:'Waktu + 见 = sampai jumpa (waktu itu).',
     ex:['明天 见！|Míngtiān jiàn!|Sampai jumpa besok!']}
  ],
  sentences: [
    '我 学 汉语。|Wǒ xué Hànyǔ.|Saya belajar bahasa Mandarin.',
    '你 学 英语 吗？|Nǐ xué Yīngyǔ ma?|Kamu belajar bahasa Inggris?',
    '她 不 学 法语， 她 学 德语。|Tā bù xué Fǎyǔ, tā xué Déyǔ.|Dia tidak belajar bahasa Prancis, dia belajar bahasa Jerman.',
    '明天 我 去 银行 取 钱。|Míngtiān wǒ qù yínháng qǔ qián.|Besok saya ke bank ambil uang.',
    '对， 我 去 北京。|Duì, wǒ qù Běijīng.|Benar, saya ke Beijing.',
    '明天 见！|Míngtiān jiàn!|Sampai jumpa besok!'
  ],
  dialogue: [
    'A|你 学 英语 吗？|Nǐ xué Yīngyǔ ma?|Kamu belajar bahasa Inggris?',
    'B|不， 我 学 汉语。|Bù, wǒ xué Hànyǔ.|Tidak, saya belajar bahasa Mandarin.',
    'A|汉语 难 吗？|Hànyǔ nán ma?|Sulit?',
    'B|不 太 难。 明天 你 去 银行 吗？|Bú tài nán. Míngtiān nǐ qù yínháng ma?|Tidak terlalu. Besok kamu ke bank?',
    'A|对， 我 去 取 钱。|Duì, wǒ qù qǔ qián.|Ya, saya mau ambil uang.',
    'B|好， 明天 见！|Hǎo, míngtiān jiàn!|Oke, sampai jumpa besok!'
  ],
  chars: [
    '学|xué|Atap 冖 dan 子 anak di bawah: anak belajar',
    '明|míng|日 matahari + 月 bulan = terang',
    '天|tiān|一 di atas 大 (orang): langit',
    '见|jiàn|Mata di atas kaki: melihat',
    '去|qù|土 + 厶',
    '钱|qián|钅 logam di kiri + 戋',
    '英|yīng|艹 rumput di atas + 央',
    '北|běi|Dua orang saling membelakangi: utara',
    '京|jīng|Bangunan tinggi: ibu kota'
  ],
  speak: {
    task: 'Sebutkan bahasa yang kamu pelajari dan rencanamu besok.',
    prompts: [
      '我 学 汉语。|Wǒ xué Hànyǔ.|Saya belajar bahasa Mandarin.',
      '你 学 英语 吗？|Nǐ xué Yīngyǔ ma?|Kamu belajar bahasa Inggris?',
      '明天 我 去 银行 取 钱。|Míngtiān wǒ qù yínháng qǔ qián.|Besok saya ke bank ambil uang.',
      '明天 见！|Míngtiān jiàn!|Sampai jumpa besok!'
    ]
  }
});
