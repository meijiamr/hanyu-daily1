// Pelajaran 4. Format: lihat lesson01.js.
addLesson({
  n: 4,
  sounds: {
    notes: [
      'Akhiran -r (儿化): 哪儿 dibaca satu suku kata, nǎr. Lidah ditekuk di akhir.',
      'Nada 3 sebelum nada lain cukup turun saja, tidak naik lagi (北京 Běijīng).'
    ],
    drill: [
      '哪儿,那儿,这儿,一点儿|nǎr,nàr,zhèr,yìdiǎnr',
      '北京,很忙,很大|Běijīng,hěn máng,hěn dà',
      '星期一,星期二,星期三|xīngqīyī,xīngqī\'èr,xīngqīsān'
    ]
  },
  vocab: [
    '今天|jīntiān|benda|hari ini',
    '昨天|zuótiān|benda|kemarin',
    '星期|xīngqī|benda|minggu (7 hari)',
    '星期一|xīngqīyī|benda|Senin',
    '星期二|xīngqī\'èr|benda|Selasa',
    '星期三|xīngqīsān|benda|Rabu',
    '星期四|xīngqīsì|benda|Kamis',
    '星期五|xīngqīwǔ|benda|Jumat',
    '星期六|xīngqīliù|benda|Sabtu',
    '星期天|xīngqītiān|benda|Minggu',
    '几|jǐ|ganti|berapa (angka kecil)',
    '哪儿|nǎr|ganti|di mana, ke mana',
    '那儿|nàr|ganti|di sana',
    '回|huí|kerja|kembali, pulang',
    '学校|xuéxiào|benda|sekolah',
    '邮局|yóujú|benda|kantor pos',
    '寄|jì|kerja|mengirim (pos)',
    '信|xìn|benda|surat',
    '天安门|Tiān\'ānmén|benda|Tian\'anmen'
  ],
  grammar: [
    {t:'Bertanya "ke mana"', pat:'Subjek + 去 + 哪儿？',
     note:'Kata tanya di posisi jawaban. Jangan tambah 吗.',
     ex:['你 去 哪儿？|Nǐ qù nǎr?|Kamu mau ke mana?', '我 去 邮局。|Wǒ qù yóujú.|Saya ke kantor pos.']},
    {t:'Pergi ke suatu tempat untuk…', pat:'去 + tempat + kerja',
     note:'Bagian pertama: ke mana. Bagian kedua: untuk apa.',
     ex:['我 去 邮局 寄 信。|Wǒ qù yóujú jì xìn.|Saya ke kantor pos kirim surat.', '他 去 银行 取 钱。|Tā qù yínháng qǔ qián.|Dia ke bank ambil uang.']},
    {t:'Nama hari', pat:'星期 + 一 … 六 / 天',
     note:'Senin = 星期一 (hari ke-1). Minggu = 星期天. Tidak perlu 是.',
     ex:['今天 星期 几？|Jīntiān xīngqī jǐ?|Hari ini hari apa?', '今天 星期三。|Jīntiān xīngqīsān.|Hari ini Rabu.']}
  ],
  sentences: [
    '你 去 哪儿？|Nǐ qù nǎr?|Kamu mau ke mana?',
    '我 去 天安门， 你 去 吗？|Wǒ qù Tiān\'ānmén, nǐ qù ma?|Saya ke Tian\'anmen. Kamu ikut?',
    '我 不 去， 我 回 学校。|Wǒ bú qù, wǒ huí xuéxiào.|Tidak, saya kembali ke sekolah.',
    '我 去 邮局 寄 信。|Wǒ qù yóujú jì xìn.|Saya ke kantor pos kirim surat.',
    '今天 星期 几？|Jīntiān xīngqī jǐ?|Hari ini hari apa?',
    '今天 星期五。|Jīntiān xīngqīwǔ.|Hari ini Jumat.',
    '明天 星期六， 我 不 去 学校。|Míngtiān xīngqīliù, wǒ bú qù xuéxiào.|Besok Sabtu, saya tidak ke sekolah.'
  ],
  dialogue: [
    'A|今天 星期 几？|Jīntiān xīngqī jǐ?|Hari ini hari apa?',
    'B|今天 星期四。|Jīntiān xīngqīsì.|Kamis.',
    'A|你 去 哪儿？|Nǐ qù nǎr?|Kamu mau ke mana?',
    'B|我 去 邮局 寄 信。 你 去 邮局 吗？|Wǒ qù yóujú jì xìn. Nǐ qù yóujú ma?|Ke kantor pos kirim surat. Kamu ikut?',
    'A|不 去， 我 回 学校。|Bú qù, wǒ huí xuéxiào.|Tidak, saya kembali ke sekolah.',
    'B|好， 明天 见！|Hǎo, míngtiān jiàn!|Oke, sampai jumpa besok!'
  ],
  chars: [
    '今|jīn|Atap 人 di atas: sekarang',
    '星|xīng|日 matahari + 生: bintang',
    '期|qī|其 + 月: periode waktu',
    '哪|nǎ|口 mulut + 那: yang mana?',
    '儿|ér|Dua kaki: anak; akhiran -r',
    '回|huí|Kotak dalam kotak: kembali',
    '校|xiào|木 kayu + 交',
    '邮|yóu|由 + 阝 di kanan',
    '信|xìn|亻 orang + 言 kata: orang menepati kata'
  ],
  speak: {
    task: 'Ceritakan hari ini hari apa dan kamu mau ke mana.',
    prompts: [
      '今天 星期 几？|Jīntiān xīngqī jǐ?|Hari ini hari apa? (jawab)',
      '你 去 哪儿？|Nǐ qù nǎr?|Kamu mau ke mana? (jawab)',
      '我 去 邮局 寄 信。|Wǒ qù yóujú jì xìn.|Saya ke kantor pos kirim surat.',
      '明天 我 去 银行 取 钱。|Míngtiān wǒ qù yínháng qǔ qián.|Besok saya ke bank ambil uang.'
    ]
  }
});
