// Pelajaran 6. Format: lihat lesson01.js.
addLesson({
  n: 6,
  vocab: [
    '请问|qǐngwèn|kerja|permisi, boleh tanya',
    '贵姓|guìxìng|benda|marga Anda (sopan)',
    '姓|xìng|kerja|bermarga',
    '叫|jiào|kerja|bernama',
    '名字|míngzi|benda|nama',
    '什么|shénme|ganti|apa',
    '哪|nǎ|ganti|yang mana',
    '国|guó|benda|negara',
    '人|rén|benda|orang',
    '中国|Zhōngguó|benda|Tiongkok',
    '韩国|Hánguó|benda|Korea',
    '印尼|Yìnní|benda|Indonesia',
    '美国|Měiguó|benda|Amerika',
    '学习|xuéxí|kerja|belajar',
    '汉字|Hànzì|benda|karakter Mandarin',
    '发音|fāyīn|benda|pelafalan',
    '认识|rènshi|kerja|kenal',
    '高兴|gāoxìng|sifat|senang',
    '的|de|partikel|(kepemilikan: "-nya")',
    '也|yě|keterangan|juga'
  ],
  grammar: [
    {t:'Menanyakan nama', pat:'您贵姓？ 我姓… / 你叫什么名字？ 我叫…',
     note:'您贵姓 = tanya marga dengan sopan. Jawab 我姓…, bukan 我贵姓. 叫 untuk nama lengkap.',
     ex:['您 贵姓？|Nín guìxìng?|Boleh tahu marga Anda?', '我 姓 张。|Wǒ xìng Zhāng.|Marga saya Zhang.', '你 叫 什么 名字？|Nǐ jiào shénme míngzi?|Siapa namamu?']},
    {t:'Asal negara', pat:'Subjek + 是 + negara + 人',
     note:'Negara + 人 = orang dari negara itu. Tanya dengan 哪国人.',
     ex:['你 是 哪 国 人？|Nǐ shì nǎ guó rén?|Kamu dari negara mana?', '我 是 印尼 人。|Wǒ shì Yìnní rén.|Saya orang Indonesia.']},
    {t:'Kepemilikan dengan 的', pat:'A + 的 + B',
     note:'A 的 B = B milik A. Untuk keluarga, 的 sering dihilangkan: 我妈妈.',
     ex:['这 是 老师 的 茶。|Zhè shì lǎoshī de chá.|Ini teh laoshi.', '我 的 汉语 老师 是 中国 人。|Wǒ de Hànyǔ lǎoshī shì Zhōngguó rén.|Laoshi Mandarin saya orang Tiongkok.']},
    {t:'Bertanya "apa"', pat:'Subjek + kerja + 什么？',
     note:'什么 di posisi jawaban.',
     ex:['你 学习 什么？|Nǐ xuéxí shénme?|Kamu belajar apa?']}
  ],
  sentences: [
    '请问， 您 贵姓？|Qǐngwèn, nín guìxìng?|Permisi, marga Anda apa?',
    '我 姓 李， 叫 李 文。|Wǒ xìng Lǐ, jiào Lǐ Wén.|Marga saya Li, nama saya Li Wen.',
    '你 是 哪 国 人？|Nǐ shì nǎ guó rén?|Kamu dari negara mana?',
    '我 是 印尼 人。|Wǒ shì Yìnní rén.|Saya orang Indonesia.',
    '认识 你 很 高兴。|Rènshi nǐ hěn gāoxìng.|Senang berkenalan denganmu.',
    '汉字 很 难， 发音 不 太 难。|Hànzì hěn nán, fāyīn bú tài nán.|Karakter sulit, pelafalan tidak terlalu.',
    '我 的 汉语 老师 是 中国 人。|Wǒ de Hànyǔ lǎoshī shì Zhōngguó rén.|Laoshi Mandarin saya orang Tiongkok.',
    '你 学习 什么？|Nǐ xuéxí shénme?|Kamu belajar apa?'
  ],
  dialogue: [
    'A|请问， 您 贵姓？|Qǐngwèn, nín guìxìng?|Permisi, marga Anda apa?',
    'B|我 姓 李。 你 叫 什么 名字？|Wǒ xìng Lǐ. Nǐ jiào shénme míngzi?|Marga saya Li. Siapa namamu?',
    'A|我 叫 安娜。|Wǒ jiào Ānnà.|Nama saya Anna.',
    'B|你 是 哪 国 人？|Nǐ shì nǎ guó rén?|Kamu dari mana?',
    'A|我 是 印尼 人。 我 学习 汉语。|Wǒ shì Yìnní rén. Wǒ xuéxí Hànyǔ.|Saya orang Indonesia. Saya belajar bahasa Mandarin.',
    'B|认识 你 很 高兴！|Rènshi nǐ hěn gāoxìng!|Senang berkenalan!',
    'A|认识 您， 我 也 很 高兴。|Rènshi nín, wǒ yě hěn gāoxìng.|Saya juga senang.'
  ],
  chars: [
    '问|wèn|口 mulut di dalam 门 pintu: bertanya',
    '姓|xìng|女 perempuan + 生 lahir: marga',
    '叫|jiào|口 mulut + 丩: memanggil',
    '名|míng|夕 malam + 口: memanggil nama dalam gelap',
    '字|zì|宀 atap + 子 anak: huruf',
    '国|guó|囗 batas + 玉 giok: negara',
    '人|rén|Orang berjalan',
    '中|zhōng|Garis menembus tengah kotak: tengah',
    '认|rèn|讠 bicara + 人 orang: mengenal'
  ],
  speak: {
    task: 'Perkenalkan dirimu kepada laoshi. Isi titik-titik dengan datamu.',
    prompts: [
      '老师 好！ 我 姓 …， 叫 …。|Lǎoshī hǎo! Wǒ xìng …, jiào ….|Halo Laoshi! Marga saya …, nama saya ….',
      '我 是 印尼 人。|Wǒ shì Yìnní rén.|Saya orang Indonesia.',
      '我 学习 汉语。 汉字 很 难。|Wǒ xuéxí Hànyǔ. Hànzì hěn nán.|Saya belajar bahasa Mandarin. Karakternya sulit.',
      '认识 您 很 高兴！|Rènshi nín hěn gāoxìng!|Senang berkenalan dengan Anda!'
    ]
  }
});
