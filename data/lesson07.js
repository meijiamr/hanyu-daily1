// Pelajaran 7. Format: lihat lesson01.js.
addLesson({
  n: 7,
  vocab: [
    '吃|chī|kerja|makan',
    '米饭|mǐfàn|benda|nasi',
    '馒头|mántou|benda|bakpao polos',
    '包子|bāozi|benda|bakpao isi',
    '饺子|jiǎozi|benda|pangsit, jiaozi',
    '面条儿|miàntiáor|benda|mi',
    '要|yào|kerja|mau, pesan',
    '个|gè|penggolong|(kata penggolong umum)',
    '碗|wǎn|benda|mangkuk',
    '鸡蛋|jīdàn|benda|telur ayam',
    '汤|tāng|benda|sup',
    '酒|jiǔ|benda|minuman beralkohol',
    '啤酒|píjiǔ|benda|bir',
    '还|hái|keterangan|juga, masih',
    '二|èr|bilangan|dua',
    '两|liǎng|bilangan|dua (sebelum penggolong)',
    '三|sān|bilangan|tiga',
    '四|sì|bilangan|empat'
  ],
  grammar: [
    {t:'Menghitung benda', pat:'Angka + penggolong + benda',
     note:'Seperti "sebuah", "semangkuk". Angka tidak boleh langsung sebelum benda. 个 paling umum, dibaca ringan: ge.',
     ex:['一 个 馒头|yí ge mántou|satu bakpao', '两 碗 米饭|liǎng wǎn mǐfàn|dua mangkuk nasi', '三 个 包子|sān ge bāozi|tiga bakpao isi']},
    {t:'二 atau 两?', pat:'两 + penggolong / 二 saat berhitung',
     note:'Berhitung: 一, 二, 三. Sebelum penggolong: 两.',
     ex:['我 要 两 个 鸡蛋。|Wǒ yào liǎng ge jīdàn.|Saya mau dua telur.']},
    {t:'Menambah dengan 还', pat:'Subjek + 还 + kerja',
     note:'还 = juga / masih mau, sebelum kata kerja.',
     ex:['你 还 要 什么？|Nǐ hái yào shénme?|Mau apa lagi?']},
    {t:'Berapa? (angka kecil)', pat:'几 + penggolong + benda？',
     note:'几 untuk jumlah kecil (di bawah 10).',
     ex:['你 要 几 个 包子？|Nǐ yào jǐ ge bāozi?|Mau berapa bakpao?']}
  ],
  sentences: [
    '你 吃 什么？|Nǐ chī shénme?|Kamu makan apa?',
    '我 吃 饺子。|Wǒ chī jiǎozi.|Saya makan jiaozi.',
    '你 要 几 个 馒头？|Nǐ yào jǐ ge mántou?|Mau berapa bakpao?',
    '我 要 两 个 包子。|Wǒ yào liǎng ge bāozi.|Saya mau dua bakpao isi.',
    '你 喝 什么？|Nǐ hē shénme?|Kamu minum apa?',
    '我 不 喝 酒， 我 喝 汤。|Wǒ bù hē jiǔ, wǒ hē tāng.|Saya tidak minum alkohol, saya makan sup.',
    '我 还 要 一 碗 面条儿。|Wǒ hái yào yì wǎn miàntiáor.|Saya juga mau semangkuk mi.'
  ],
  dialogue: [
    'A|你 吃 什么？|Nǐ chī shénme?|Kamu makan apa?',
    'B|我 要 一 碗 米饭。|Wǒ yào yì wǎn mǐfàn.|Semangkuk nasi.',
    'A|我 要 四 个 包子。 你 喝 什么？|Wǒ yào sì ge bāozi. Nǐ hē shénme?|Saya empat bakpao. Kamu minum apa?',
    'B|我 要 一 碗 鸡蛋 汤。 你 喝 啤酒 吗？|Wǒ yào yì wǎn jīdàn tāng. Nǐ hē píjiǔ ma?|Sup telur. Kamu minum bir?',
    'A|不， 我 不 喝 酒。|Bù, wǒ bù hē jiǔ.|Tidak, saya tidak minum alkohol.',
    'B|你 还 要 什么？|Nǐ hái yào shénme?|Mau apa lagi?',
    'A|我 还 要 两 碗 面条儿。|Wǒ hái yào liǎng wǎn miàntiáor.|Dua mangkuk mi juga.'
  ],
  chars: [
    '吃|chī|口 mulut + 乞: makan',
    '饭|fàn|饣 makanan di kiri + 反',
    '要|yào|覀 di atas + 女 di bawah: mau',
    '个|gè|Atap 人 di atas satu garis',
    '碗|wǎn|石 batu + 宛: mangkuk',
    '鸡|jī|又 + 鸟 burung: ayam',
    '汤|tāng|氵 air di kiri: sup',
    '酒|jiǔ|氵 cairan + 酉 guci arak',
    '两|liǎng|Dua (sebelum penggolong)'
  ],
  speak: {
    task: 'Pesan makanan. Sebutkan mau makan dan minum apa, pakai angka dan penggolong.',
    prompts: [
      '我 要 两 个 包子。|Wǒ yào liǎng ge bāozi.|Saya mau dua bakpao isi.',
      '我 还 要 一 碗 汤。|Wǒ hái yào yì wǎn tāng.|Saya juga mau semangkuk sup.',
      '我 不 喝 酒。|Wǒ bù hē jiǔ.|Saya tidak minum alkohol.',
      '你 吃 什么？|Nǐ chī shénme?|Kamu makan apa? (jawab)'
    ]
  }
});
