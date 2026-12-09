// Pelajaran 8. Format: lihat lesson01.js.
addLesson({
  n: 8,
  vocab: [
    '买|mǎi|kerja|membeli',
    '卖|mài|kerja|menjual',
    '水果|shuǐguǒ|benda|buah',
    '苹果|píngguǒ|benda|apel',
    '橘子|júzi|benda|jeruk',
    '斤|jīn|penggolong|jin (setengah kilo)',
    '多少|duōshao|ganti|berapa',
    '块|kuài|penggolong|yuan (lisan)',
    '毛|máo|penggolong|0,1 yuan (lisan)',
    '分|fēn|penggolong|0,01 yuan',
    '十|shí|bilangan|sepuluh',
    '贵|guì|sifat|mahal',
    '便宜|piányi|sifat|murah',
    '一点儿|yìdiǎnr|frasa|sedikit',
    '怎么|zěnme|ganti|bagaimana',
    '一共|yígòng|keterangan|semuanya, total',
    '给|gěi|kerja|memberi',
    '找|zhǎo|kerja|memberi kembalian; mencari',
    '别的|biéde|ganti|yang lain'
  ],
  grammar: [
    {t:'Menanyakan harga', pat:'Barang + 一斤 + 多少钱？ / Barang + 怎么卖？',
     note:'多少钱 = berapa harganya. 怎么卖 = "dijual berapa?", umum di pasar.',
     ex:['苹果 一 斤 多少 钱？|Píngguǒ yì jīn duōshao qián?|Apel sejin berapa?', '橘子 怎么 卖？|Júzi zěnme mài?|Jeruk berapa?']},
    {t:'Menyebut uang', pat:'… 块 … 毛 … 分',
     note:'Lisan pakai 块 / 毛 / 分. Satuan terakhir boleh dihilangkan: ¥5,30 = 五块三.',
     ex:['五 块 三|wǔ kuài sān|5,30 yuan', '两 块 五|liǎng kuài wǔ|2,50 yuan']},
    {t:'Sedikit lebih…', pat:'Kata sifat + 一点儿',
     note:'Untuk menawar: 便宜一点儿 = lebih murah sedikit.',
     ex:['便宜 一点儿 吧。|Piányi yìdiǎnr ba.|Kurangi sedikit, ya.']},
    {t:'Memberi sesuatu kepada orang', pat:'Subjek + 给 / 找 + orang + barang',
     note:'Orang dulu, lalu barangnya.',
     ex:['我 给 你 十 块。|Wǒ gěi nǐ shí kuài.|Saya kasih kamu 10 yuan.', '我 找 你 两 块。|Wǒ zhǎo nǐ liǎng kuài.|Kembaliannya 2 yuan.']}
  ],
  sentences: [
    '你 买 什么？|Nǐ mǎi shénme?|Mau beli apa?',
    '我 买 水果。|Wǒ mǎi shuǐguǒ.|Saya beli buah.',
    '苹果 一 斤 多少 钱？|Píngguǒ yì jīn duōshao qián?|Apel sejin berapa?',
    '一 斤 四 块 五。|Yì jīn sì kuài wǔ.|Sejin 4,50.',
    '太 贵 了， 便宜 一点儿 吧。|Tài guì le, piányi yìdiǎnr ba.|Terlalu mahal, kurangi sedikit.',
    '你 还 要 别的 吗？|Nǐ hái yào biéde ma?|Ada lagi?',
    '一共 十 块。|Yígòng shí kuài.|Totalnya 10 yuan.',
    '给 你 钱。|Gěi nǐ qián.|Ini uangnya.'
  ],
  dialogue: [
    'Penjual|你 要 什么？|Nǐ yào shénme?|Mau apa?',
    'Pembeli|苹果 一 斤 多少 钱？|Píngguǒ yì jīn duōshao qián?|Apel sejin berapa?',
    'Penjual|三 块 五。|Sān kuài wǔ.|3,50.',
    'Pembeli|太 贵 了！ 便宜 一点儿 吧。|Tài guì le! Piányi yìdiǎnr ba.|Mahal! Kurangi sedikit.',
    'Penjual|三 块 吧。 你 要 几 斤？|Sān kuài ba. Nǐ yào jǐ jīn?|Oke, 3 yuan. Mau berapa jin?',
    'Pembeli|两 斤。 橘子 怎么 卖？|Liǎng jīn. Júzi zěnme mài?|Dua jin. Jeruk berapa?',
    'Penjual|两 块 一 斤。|Liǎng kuài yì jīn.|2 yuan sejin.',
    'Pembeli|也 要 两 斤。 一共 多少 钱？|Yě yào liǎng jīn. Yígòng duōshao qián?|Dua jin juga. Totalnya berapa?',
    'Penjual|一共 十 块。|Yígòng shí kuài.|Totalnya 10 yuan.',
    'Pembeli|给 你 二十 块。|Gěi nǐ èrshí kuài.|Ini 20 yuan.',
    'Penjual|找 你 十 块。|Zhǎo nǐ shí kuài.|Kembaliannya 10 yuan.'
  ],
  chars: [
    '买|mǎi|Membeli',
    '卖|mài|买 dengan 十 di atas: menjual',
    '苹|píng|艹 rumput di atas + 平',
    '果|guǒ|田 sawah di atas 木 pohon: buah',
    '多|duō|Dua 夕 bertumpuk: banyak',
    '少|shǎo|Sedikit',
    '块|kuài|土 tanah + 夬: bongkah; yuan',
    '贵|guì|贝 kerang (uang kuno) di bawah: mahal',
    '钱|qián|钅 logam + 戋: uang'
  ],
  speak: {
    task: 'Main peran belanja buah di pasar: tanya harga, tawar, dan bayar.',
    prompts: [
      '苹果 一 斤 多少 钱？|Píngguǒ yì jīn duōshao qián?|Apel sejin berapa?',
      '太 贵 了， 便宜 一点儿 吧。|Tài guì le, piányi yìdiǎnr ba.|Terlalu mahal, kurangi sedikit.',
      '我 要 两 斤。|Wǒ yào liǎng jīn.|Saya mau dua jin.',
      '一共 多少 钱？|Yígòng duōshao qián?|Totalnya berapa?'
    ]
  }
});
