// Pelajaran 5. Format: lihat lesson01.js.
addLesson({
  n: 5,
  sounds: {
    notes: [
      '一 berubah nada: yī jika sendiri, yí sebelum nada 4 (一个 yí ge), yì sebelum nada 1, 2, 3 (一天 yì tiān).',
      'Nada netral: 谢谢 xièxie, 客气 kèqi.'
    ],
    drill: [
      '一天,一年,一起,一样|yì tiān,yì nián,yìqǐ,yíyàng',
      '谢谢,客气,老师|xièxie,kèqi,lǎoshī',
      '请进,请坐,请喝茶|qǐng jìn,qǐng zuò,qǐng hē chá'
    ]
  },
  vocab: [
    '这|zhè|ganti|ini',
    '那|nà|ganti|itu',
    '是|shì|kerja|adalah',
    '老师|lǎoshī|benda|laoshi',
    '您|nín|ganti|Anda (sopan)',
    '我们|wǒmen|ganti|kami, kita',
    '你们|nǐmen|ganti|kalian',
    '请|qǐng|kerja|silakan; mengundang',
    '进|jìn|kerja|masuk',
    '坐|zuò|kerja|duduk',
    '喝|hē|kerja|minum',
    '茶|chá|benda|teh',
    '谢谢|xièxie|kerja|terima kasih',
    '不客气|bú kèqi|frasa|sama-sama',
    '工作|gōngzuò|kerja/benda|bekerja; pekerjaan',
    '身体|shēntǐ|benda|badan, kesehatan',
    '王|Wáng|benda|Wang (marga)'
  ],
  grammar: [
    {t:'Ini / itu adalah…', pat:'这 / 那 + 是 + benda',
     note:'是 menghubungkan dua kata benda. Negatif: 不是 (bú shì). Jangan pakai 是 sebelum kata sifat.',
     ex:['这 是 王 老师。|Zhè shì Wáng lǎoshī.|Ini Laoshi Wang.', '这 不 是 茶。|Zhè bú shì chá.|Ini bukan teh.']},
    {t:'Permintaan sopan', pat:'请 + kerja',
     note:'请 di depan = "silakan".',
     ex:['请 进！|Qǐng jìn!|Silakan masuk!', '请 坐！|Qǐng zuò!|Silakan duduk!', '请 喝 茶。|Qǐng hē chá.|Silakan minum teh.']},
    {t:'Memanggil laoshi', pat:'Marga + 老师',
     note:'Laoshi dipanggil marga + 老师, dan disapa dengan 您好.',
     ex:['王 老师， 您 好！|Wáng lǎoshī, nín hǎo!|Halo, Laoshi Wang!']},
    {t:'Menanyakan kabar', pat:'身体 / 工作 + 好吗？ 忙吗？',
     note:'Cara ramah dan sopan menanyakan kabar.',
     ex:['您 身体 好 吗？|Nín shēntǐ hǎo ma?|Apakah Anda sehat?', '你 工作 忙 吗？|Nǐ gōngzuò máng ma?|Kerjaanmu sibuk?']}
  ],
  sentences: [
    '这 是 王 老师。|Zhè shì Wáng lǎoshī.|Ini Laoshi Wang.',
    '王 老师， 您 好！|Wáng lǎoshī, nín hǎo!|Halo, Laoshi Wang!',
    '请 进！ 请 坐！|Qǐng jìn! Qǐng zuò!|Silakan masuk! Silakan duduk!',
    '请 喝 茶。|Qǐng hē chá.|Silakan minum teh.',
    '谢谢 您！|Xièxie nín!|Terima kasih!',
    '不 客气。|Bú kèqi.|Sama-sama.',
    '您 身体 好 吗？|Nín shēntǐ hǎo ma?|Apakah Anda sehat?',
    '我们 工作 很 忙。|Wǒmen gōngzuò hěn máng.|Kerjaan kami sibuk.',
    '那 是 我 妈妈。|Nà shì wǒ māma.|Itu ibu saya.'
  ],
  dialogue: [
    'A|王 老师， 您 好！ 这 是 我 哥哥。|Wáng lǎoshī, nín hǎo! Zhè shì wǒ gēge.|Halo, Laoshi Wang! Ini kakak saya.',
    'Laoshi|你们 好！ 请 进， 请 坐。|Nǐmen hǎo! Qǐng jìn, qǐng zuò.|Halo! Silakan masuk dan duduk.',
    'B|谢谢 您！|Xièxie nín!|Terima kasih!',
    'Laoshi|请 喝 茶。|Qǐng hē chá.|Silakan minum teh.',
    'B|谢谢。|Xièxie.|Terima kasih.',
    'Laoshi|不 客气。 你 工作 忙 吗？|Bú kèqi. Nǐ gōngzuò máng ma?|Sama-sama. Kerjaanmu sibuk?',
    'B|不 太 忙。 您 身体 好 吗？|Bú tài máng. Nín shēntǐ hǎo ma?|Tidak terlalu. Bapak sehat?',
    'Laoshi|很 好， 谢谢。|Hěn hǎo, xièxie.|Sehat, terima kasih.'
  ],
  chars: [
    '这|zhè|辶 berjalan + 文',
    '是|shì|日 di atas + bentuk kaki di bawah',
    '老|lǎo|Orang tua dengan tongkat: tua',
    '师|shī|Laoshi',
    '您|nín|你 + 心 hati: "kamu" dengan hormat',
    '请|qǐng|讠 bicara + 青 (bunyi)',
    '坐|zuò|Dua orang 人人 duduk di tanah 土',
    '茶|chá|艹 rumput di atas, 人 dan 木 di bawah',
    '谢|xiè|讠 bicara + 射'
  ],
  speak: {
    task: 'Bayangkan laoshi-mu berkunjung ke rumah. Sambut dengan sopan.',
    prompts: [
      '老师， 您 好！|Lǎoshī, nín hǎo!|Halo, Laoshi!',
      '请 进！ 请 坐！|Qǐng jìn! Qǐng zuò!|Silakan masuk! Silakan duduk!',
      '请 喝 茶。|Qǐng hē chá.|Silakan minum teh.',
      '您 身体 好 吗？|Nín shēntǐ hǎo ma?|Apakah Anda sehat?',
      '您 工作 忙 吗？|Nín gōngzuò máng ma?|Pekerjaan Anda sibuk?'
    ]
  }
});
