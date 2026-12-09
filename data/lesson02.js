// Pelajaran 2. Format: lihat lesson01.js.
addLesson({
  n: 2,
  sounds: {
    notes: [
      'Nada netral: ringan dan pendek, tanpa tanda. 爸爸 bàba, 吗 ma.',
      '不 biasanya bù. Sebelum nada 4 menjadi bú: 不太 bú tài.',
      'Akhiran -n di depan mulut, -ng di belakang: an/ang, en/eng.'
    ],
    drill: [
      '爸爸,妈妈,哥哥,弟弟|bàba,māma,gēge,dìdi',
      '不忙,不难,不好,不太|bù máng,bù nán,bù hǎo,bú tài',
      '班,帮,分,风,东|bān,bāng,fēn,fēng,dōng'
    ]
  },
  vocab: [
    '汉语|Hànyǔ|benda|bahasa Mandarin',
    '难|nán|sifat|sulit',
    '太|tài|keterangan|terlalu',
    '不太|bú tài|frasa|tidak terlalu',
    '忙|máng|sifat|sibuk',
    '吗|ma|partikel|(penanda pertanyaan)',
    '很|hěn|keterangan|sangat',
    '我|wǒ|ganti|saya',
    '他|tā|ganti|dia (laki-laki)',
    '她|tā|ganti|dia (perempuan)',
    '爸爸|bàba|benda|ayah',
    '妈妈|māma|benda|ibu',
    '哥哥|gēge|benda|kakak laki-laki',
    '弟弟|dìdi|benda|adik laki-laki',
    '妹妹|mèimei|benda|adik perempuan',
    '男|nán|sifat|laki-laki'
  ],
  grammar: [
    {t:'Bertanya dengan 吗', pat:'Kalimat + 吗？',
     note:'Tambah 吗 di akhir kalimat untuk pertanyaan ya/tidak. Urutan kata tetap.',
     ex:['汉语 难 吗？|Hànyǔ nán ma?|Bahasa Mandarin sulit?', '你 忙 吗？|Nǐ máng ma?|Kamu sibuk?']},
    {t:'Kata sifat', pat:'Subjek + 很 + kata sifat',
     note:'Tidak perlu "adalah". 很 biasanya dipakai, artinya sering hanya netral.',
     ex:['我 很 忙。|Wǒ hěn máng.|Saya sibuk.', '汉语 很 难。|Hànyǔ hěn nán.|Bahasa Mandarin sulit.']},
    {t:'Tidak / tidak terlalu', pat:'Subjek + 不 / 不太 + kata sifat',
     note:'不 = tidak. 不太 = tidak terlalu. Jangan pakai 很 bersama 不 di sini.',
     ex:['汉语 不 太 难。|Hànyǔ bú tài nán.|Bahasa Mandarin tidak terlalu sulit.', '我 不 忙。|Wǒ bù máng.|Saya tidak sibuk.']}
  ],
  sentences: [
    '你 忙 吗？|Nǐ máng ma?|Kamu sibuk?',
    '我 很 忙。|Wǒ hěn máng.|Saya sibuk.',
    '汉语 难 吗？|Hànyǔ nán ma?|Bahasa Mandarin sulit?',
    '汉语 不 太 难。|Hànyǔ bú tài nán.|Bahasa Mandarin tidak terlalu sulit.',
    '你 爸爸 妈妈 好 吗？|Nǐ bàba māma hǎo ma?|Ayah ibumu sehat?',
    '我 爸爸 妈妈 很 好。|Wǒ bàba māma hěn hǎo.|Ayah ibu saya sehat.',
    '她 妹妹 不 忙。|Tā mèimei bù máng.|Adik perempuannya tidak sibuk.',
    '我 弟弟 很 忙。|Wǒ dìdi hěn máng.|Adik laki-laki saya sibuk.'
  ],
  dialogue: [
    'A|你 好！|Nǐ hǎo!|Halo!',
    'B|你 好！ 你 忙 吗？|Nǐ hǎo! Nǐ máng ma?|Halo! Kamu sibuk?',
    'A|我 不 太 忙。|Wǒ bú tài máng.|Tidak terlalu.',
    'B|汉语 难 吗？|Hànyǔ nán ma?|Bahasa Mandarin sulit?',
    'A|不 太 难。|Bú tài nán.|Tidak terlalu sulit.',
    'B|你 爸爸 妈妈 好 吗？|Nǐ bàba māma hǎo ma?|Ayah ibumu sehat?',
    'A|他们 很 好。|Tāmen hěn hǎo.|Mereka sehat.'
  ],
  chars: [
    '汉|hàn|氵 air di kiri + 又',
    '语|yǔ|讠 bicara di kiri + 吾',
    '难|nán|又 + 隹 (burung)',
    '忙|máng|忄 hati di kiri + 亡',
    '吗|ma|口 mulut + 马 (bunyi)',
    '妈|mā|女 perempuan + 马 (bunyi)',
    '很|hěn|彳 langkah + 艮',
    '他|tā|亻 orang + 也',
    '她|tā|女 perempuan + 也'
  ],
  speak: {
    task: 'Jawab tiga pertanyaan pertama tentang dirimu, lalu baca dua baris terakhir.',
    prompts: [
      '你 忙 吗？|Nǐ máng ma?|Kamu sibuk?',
      '汉语 难 吗？|Hànyǔ nán ma?|Bahasa Mandarin sulit?',
      '你 爸爸 妈妈 好 吗？|Nǐ bàba māma hǎo ma?|Ayah ibumu sehat?',
      '汉语 不 太 难。|Hànyǔ bú tài nán.|Bahasa Mandarin tidak terlalu sulit.',
      '我 弟弟 很 忙。|Wǒ dìdi hěn máng.|Adik laki-laki saya sibuk.'
    ]
  }
});
