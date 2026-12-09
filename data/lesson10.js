// Pelajaran 10. Format: lihat lesson01.js.
addLesson({
  n: 10,
  vocab: [
    '住|zhù|kerja|tinggal',
    '在|zài|depan/kerja|di; berada',
    '楼|lóu|benda|gedung; lantai',
    '号|hào|benda|nomor',
    '房间|fángjiān|benda|kamar',
    '电话|diànhuà|benda|telepon',
    '号码|hàomǎ|benda|nomor',
    '手机|shǒujī|benda|HP',
    '知道|zhīdao|kerja|tahu',
    '宿舍|sùshè|benda|asrama',
    '办公室|bàngōngshì|benda|kantor',
    '家|jiā|benda|rumah, keluarga',
    '和|hé|sambung|dan',
    '朋友|péngyou|benda|teman',
    '一起|yìqǐ|keterangan|bersama',
    '零|líng|bilangan|nol'
  ],
  grammar: [
    {t:'Tinggal di…', pat:'Subjek + 住在 + tempat',
     note:'Dalam percakapan, 在 sering dihilangkan: 他住哪儿？',
     ex:['他 住 在 九 号 楼。|Tā zhù zài jiǔ hào lóu.|Dia tinggal di Gedung 9.', '你 住 在 哪儿？|Nǐ zhù zài nǎr?|Kamu tinggal di mana?']},
    {t:'Berada di…', pat:'Orang / benda + 在 + tempat',
     note:'在 sendiri bisa jadi kata kerja: "berada di". Negatif: 不在.',
     ex:['王 老师 在 办公室。|Wáng lǎoshī zài bàngōngshì.|Laoshi Wang ada di kantor.', '我 朋友 不 在 家。|Wǒ péngyou bú zài jiā.|Teman saya tidak di rumah.']},
    {t:'Nomor kamar dan HP', pat:'Dibaca per angka; 1 → yāo',
     note:'Nomor dibaca satu per satu. Angka 1 sering dibaca yāo agar tidak tertukar dengan 7 (qī).',
     ex:['三 二 零 一 房间|sān èr líng yāo fángjiān|kamar 3201', '你 的 手机 号码 是 多少？|Nǐ de shǒujī hàomǎ shì duōshao?|Nomor HP-mu berapa?']},
    {t:'Kata 和', pat:'A + 和 + B',
     note:'和 hanya untuk menyambung kata benda, bukan kalimat.',
     ex:['爸爸 和 妈妈|bàba hé māma|ayah dan ibu', '我 和 我 朋友 一起 住。|Wǒ hé wǒ péngyou yìqǐ zhù.|Saya tinggal bersama teman.']}
  ],
  sentences: [
    '你 知道 他 住 哪儿 吗？|Nǐ zhīdao tā zhù nǎr ma?|Kamu tahu dia tinggal di mana?',
    '他 住 在 学校 宿舍。|Tā zhù zài xuéxiào sùshè.|Dia tinggal di asrama sekolah.',
    '他 住 几 号 楼？|Tā zhù jǐ hào lóu?|Dia di gedung nomor berapa?',
    '他 住 五 号 楼 二 一 四 房间。|Tā zhù wǔ hào lóu èr yāo sì fángjiān.|Dia di Gedung 5, kamar 214.',
    '你 的 电话 号码 是 多少？|Nǐ de diànhuà hàomǎ shì duōshao?|Nomor teleponmu berapa?',
    '王 老师 在 办公室 吗？|Wáng lǎoshī zài bàngōngshì ma?|Laoshi Wang ada di kantor?',
    '我 和 朋友 一起 去 银行。|Wǒ hé péngyou yìqǐ qù yínháng.|Saya dan teman ke bank bersama.'
  ],
  dialogue: [
    'A|请问， 你 知道 李 文 住 哪儿 吗？|Qǐngwèn, nǐ zhīdao Lǐ Wén zhù nǎr ma?|Permisi, kamu tahu Li Wen tinggal di mana?',
    'B|知道。 他 住 在 学校 宿舍。|Zhīdao. Tā zhù zài xuéxiào sùshè.|Tahu. Di asrama sekolah.',
    'A|几 号 楼？|Jǐ hào lóu?|Gedung berapa?',
    'B|七 号 楼。|Qī hào lóu.|Gedung 7.',
    'A|多少 号 房间？|Duōshao hào fángjiān?|Kamar berapa?',
    'B|三 零 八 房间。|Sān líng bā fángjiān.|Kamar 308.',
    'A|你 知道 他 的 手机 号码 吗？|Nǐ zhīdao tā de shǒujī hàomǎ ma?|Kamu tahu nomor HP-nya?',
    'B|不 知道。|Bù zhīdao.|Tidak tahu.',
    'A|谢谢 你！|Xièxie nǐ!|Terima kasih!',
    'B|不 客气。|Bú kèqi.|Sama-sama.'
  ],
  chars: [
    '住|zhù|亻 orang + 主 tuan: tempat orang tinggal',
    '在|zài|Berada di',
    '楼|lóu|木 kayu + 米 + 女: gedung',
    '号|hào|口 di atas: nomor',
    '房|fáng|户 pintu + 方: kamar, rumah',
    '间|jiān|日 matahari di 门 pintu: ruang',
    '电|diàn|Kilat: listrik',
    '话|huà|讠 bicara + 舌 lidah: ucapan',
    '家|jiā|宀 atap di atas 豕 babi: rumah',
    '朋|péng|Dua 月 berdampingan: teman'
  ],
  speak: {
    task: 'Ceritakan kamu tinggal di mana, lalu baca nomor HP per angka (boleh nomor karangan).',
    prompts: [
      '我 住 在 …。|Wǒ zhù zài ….|Saya tinggal di ….',
      '我 的 手机 号码 是 …。|Wǒ de shǒujī hàomǎ shì ….|Nomor HP saya ….',
      '我 和 朋友 一起 学习 汉语。|Wǒ hé péngyou yìqǐ xuéxí Hànyǔ.|Saya belajar bahasa Mandarin bersama teman.',
      '王 老师 在 办公室 吗？|Wáng lǎoshī zài bàngōngshì ma?|Laoshi Wang ada di kantor?'
    ]
  }
});
