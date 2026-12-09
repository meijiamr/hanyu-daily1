// Pelajaran 9. Format: lihat lesson01.js.
addLesson({
  n: 9,
  vocab: [
    '换|huàn|kerja|menukar',
    '人民币|Rénmínbì|benda|RMB (uang Tiongkok)',
    '美元|Měiyuán|benda|dolar AS',
    '营业员|yíngyèyuán|benda|petugas, pramuniaga',
    '小姐|xiǎojiě|benda|Nona',
    '先生|xiānsheng|benda|Tuan, Bapak',
    '百|bǎi|bilangan|ratus',
    '千|qiān|bilangan|ribu',
    '有|yǒu|kerja|punya, ada',
    '没有|méiyǒu|kerja|tidak punya',
    '时间|shíjiān|benda|waktu',
    '上午|shàngwǔ|benda|pagi',
    '下午|xiàwǔ|benda|siang, sore',
    '等|děng|kerja|menunggu',
    '一会儿|yíhuìr|frasa|sebentar',
    '数|shǔ|kerja|menghitung',
    '写|xiě|kerja|menulis',
    '吧|ba|partikel|(melunakkan ajakan)'
  ],
  grammar: [
    {t:'Punya / tidak punya', pat:'Subjek + 有 / 没有 + benda',
     note:'Negatif 有 selalu 没有, bukan 不有.',
     ex:['你 有 人民币 吗？|Nǐ yǒu Rénmínbì ma?|Kamu punya RMB?', '我 没有 时间。|Wǒ méiyǒu shíjiān.|Saya tidak ada waktu.']},
    {t:'Angka besar', pat:'… 千 … 百 … 十 …',
     note:'Dari satuan terbesar. Nol di tengah dibaca 零: 1.005 = 一千零五.',
     ex:['三百五十|sānbǎi wǔshí|350', '两千|liǎngqiān|2.000', '一千零五|yìqiān líng wǔ|1.005']},
    {t:'Ajakan halus dengan 吧', pat:'Kalimat + 吧',
     note:'吧 di akhir = "ya", "yuk", "deh".',
     ex:['你 等 一会儿 吧。|Nǐ děng yíhuìr ba.|Tunggu sebentar, ya.', '我们 下午 去 吧。|Wǒmen xiàwǔ qù ba.|Kita pergi sore saja, yuk.']},
    {t:'Melakukan sebentar', pat:'V 一 V / VV',
     note:'Kata kerja diulang = melakukan sebentar.',
     ex:['请 数 一 数。|Qǐng shǔ yi shǔ.|Silakan dihitung.']}
  ],
  sentences: [
    '我 换 人民币。|Wǒ huàn Rénmínbì.|Saya mau tukar ke RMB.',
    '先生， 您 换 多少？|Xiānsheng, nín huàn duōshao?|Pak, mau tukar berapa?',
    '我 换 五百 美元。|Wǒ huàn wǔbǎi Měiyuán.|Saya tukar 500 dolar.',
    '请 写 您 的 名字。|Qǐng xiě nín de míngzi.|Silakan tulis nama Anda.',
    '请 等 一会儿。|Qǐng děng yíhuìr.|Mohon tunggu sebentar.',
    '请 数 一 数。|Qǐng shǔ yi shǔ.|Silakan dihitung.',
    '下午 你 有 时间 吗？|Xiàwǔ nǐ yǒu shíjiān ma?|Sore ini kamu ada waktu?',
    '我 没有 时间， 明天 吧。|Wǒ méiyǒu shíjiān, míngtiān ba.|Saya tidak ada waktu, besok saja.'
  ],
  dialogue: [
    'Nasabah|小姐， 我 换 钱。|Xiǎojiě, wǒ huàn qián.|Mbak, saya mau tukar uang.',
    'Petugas|您 换 什么 钱？|Nín huàn shénme qián?|Uang apa?',
    'Nasabah|美元 换 人民币。|Měiyuán huàn Rénmínbì.|Dolar ke RMB.',
    'Petugas|换 多少？|Huàn duōshao?|Berapa?',
    'Nasabah|两百 美元。|Liǎngbǎi Měiyuán.|200 dolar.',
    'Petugas|请 写 您 的 名字。 请 等 一会儿。|Qǐng xiě nín de míngzi. Qǐng děng yíhuìr.|Tulis nama Anda, lalu tunggu sebentar.',
    'Petugas|先生， 给 您 钱。 请 数 一 数。|Xiānsheng, gěi nín qián. Qǐng shǔ yi shǔ.|Pak, ini uangnya. Silakan dihitung.',
    'Nasabah|对， 谢谢！|Duì, xièxie!|Pas, terima kasih!'
  ],
  chars: [
    '换|huàn|扌 tangan di kiri: menukar',
    '民|mín|Rakyat',
    '币|bì|Mata uang',
    '美|měi|羊 domba di atas 大 besar: indah',
    '元|yuán|Yuan; pertama',
    '百|bǎi|一 di atas 白: ratus',
    '千|qiān|Ribu',
    '等|děng|⺮ bambu di atas + 寺: menunggu',
    '有|yǒu|Tangan memegang 月 daging: punya',
    '没|méi|氵 + 殳: tidak ada'
  ],
  speak: {
    task: 'Main peran tukar uang di bank, lalu buat janji untuk sore.',
    prompts: [
      '我 换 人民币。|Wǒ huàn Rénmínbì.|Saya mau tukar ke RMB.',
      '我 换 三百 美元。|Wǒ huàn sānbǎi Měiyuán.|Saya tukar 300 dolar.',
      '下午 你 有 时间 吗？|Xiàwǔ nǐ yǒu shíjiān ma?|Sore ini kamu ada waktu?',
      '我 没有 时间， 明天 吧。|Wǒ méiyǒu shíjiān, míngtiān ba.|Saya tidak ada waktu, besok saja.'
    ]
  }
});
