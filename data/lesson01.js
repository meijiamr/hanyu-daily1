// FORMAT FILE PELAJARAN (semua pelajaran sama). Ditulis untuk situs ini, bukan salinan buku.
// vocab:     'hanzi|pinyin|jenis kata|arti'
// sentences: 'kata dipisah spasi|pinyin|arti'   (spasi memisahkan kata untuk kuis susun kalimat)
// dialogue:  'Pembicara|kata dipisah spasi|pinyin|arti'
// grammar:   {t:judul, pat:pola, note:penjelasan singkat, ex:[kalimat seperti di atas]}
// chars:     'karakter|pinyin|cara mengingat'
// sounds:    {notes:[...], drill:['hanzi,hanzi|pinyin,pinyin']}   (opsional; latihan pelafalan)
// speak:     {task:'apa yang direkam', prompts:[kalimat]}   (voice note untuk laoshi)
addLesson({
  n: 1,
  sounds: {
    notes: [
      'Satu suku kata = awal (b, m, d…) + akhir (a, ou, ai…) + nada.',
      'Nada 1 (ā) tinggi datar. Nada 2 (á) naik. Nada 3 (ǎ) turun lalu naik. Nada 4 (à) turun tajam.',
      'Dua nada 3 berurutan: yang pertama dibaca nada 2. 你好 nǐ hǎo → ní hǎo.'
    ],
    drill: [
      '妈,麻,马,骂|mā,má,mǎ,mà',
      '八,拔,把,爸|bā,bá,bǎ,bà',
      '一,姨,以,意|yī,yí,yǐ,yì',
      '屋,无,五,物|wū,wú,wǔ,wù',
      '迂,鱼,雨,玉|yū,yú,yǔ,yù',
      '波,婆,摸,佛|bō,pó,mō,fó',
      '哥,科,喝|gē,kē,hē'
    ]
  },
  vocab: [
    '你|nǐ|ganti|kamu',
    '好|hǎo|sifat|baik',
    '你好|nǐ hǎo|frasa|halo',
    '您好|nín hǎo|frasa|halo (sopan)',
    '一|yī|bilangan|satu',
    '五|wǔ|bilangan|lima',
    '八|bā|bilangan|delapan',
    '大|dà|sifat|besar',
    '不|bù|keterangan|tidak',
    '口|kǒu|benda|mulut',
    '白|bái|sifat|putih',
    '女|nǚ|benda|perempuan',
    '马|mǎ|benda|kuda'
  ],
  grammar: [
    {t:'Menyapa', pat:'你好！ / 您好！',
     note:'你好 untuk siapa saja. 您 = "Anda", untuk laoshi dan orang yang lebih tua. Jawabnya cukup 你好.',
     ex:['你 好！|Nǐ hǎo!|Halo!', '老师， 您 好！|Lǎoshī, nín hǎo!|Halo, Laoshi!']},
    {t:'Dua nada 3 berurutan', pat:'nada 3 + nada 3 → nada 2 + nada 3',
     note:'Nada 3 pertama dibaca naik (nada 2). Tulisan tandanya tetap.',
     ex:['你 好|nǐ hǎo (baca: ní hǎo)|halo', '很 好|hěn hǎo (baca: hén hǎo)|sangat baik']},
    {t:'Letak tanda nada', pat:'a → o / e → huruf terakhir i, u',
     note:'Tanda nada di a. Kalau tidak ada a, di o atau e. Pada iu dan ui, di huruf kedua (liù, guì).',
     ex:[]}
  ],
  sentences: [
    '你 好！|Nǐ hǎo!|Halo!',
    '您 好！|Nín hǎo!|Halo! (sopan)',
    '大 马|dà mǎ|kuda besar',
    '白 马|bái mǎ|kuda putih',
    '不 大|bú dà|tidak besar',
    '一， 五， 八|yī, wǔ, bā|satu, lima, delapan'
  ],
  dialogue: [
    'A|你 好！|Nǐ hǎo!|Halo!',
    'B|你 好！|Nǐ hǎo!|Halo!',
    'A|老师， 您 好！|Lǎoshī, nín hǎo!|Halo, Laoshi!',
    'Laoshi|你 好！|Nǐ hǎo!|Halo!'
  ],
  chars: [
    '你|nǐ|亻 (orang) di kiri + 尔 di kanan',
    '好|hǎo|女 perempuan + 子 anak = baik',
    '一|yī|Satu garis mendatar',
    '五|wǔ|Angka lima',
    '八|bā|Dua garis yang membuka',
    '大|dà|Orang 人 merentangkan tangan: besar',
    '口|kǒu|Kotak = mulut; garis bawah ditulis terakhir',
    '女|nǚ|Perempuan; juga bagian kiri 好 dan 妈',
    '马|mǎ|Kuda; juga bagian kanan 吗 dan 妈'
  ],
  speak: {
    task: 'Baca tiap baris dengan pelan dan jelas. Laoshi akan mendengar nadamu.',
    prompts: [
      '妈 麻 马 骂|mā má mǎ mà|empat nada',
      '八 拔 把 爸|bā bá bǎ bà|empat nada',
      '你 好！|Nǐ hǎo!|Halo!',
      '老师， 您 好！|Lǎoshī, nín hǎo!|Halo, Laoshi!'
    ]
  }
});
