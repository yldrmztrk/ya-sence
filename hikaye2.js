// Ya Sence? - Son Vapur. Metinler: tr = Türkçe, en = İngilizce. Satır başındaki [k=d]: yalnız k. kararda d seçildiyse görünür. {Ad}: o satırı kim söylüyor. Resimler v/NN.jpg, İngilizce yazılı halleri v/en/NN.jpg.
const EN_RESIM2=[0,4,5,15,21,22,23,26,35,41,57,58,59,60,70,80,85,90,93,96];
const HIKAYE2={
 "tr": {
  "ad": "Son Vapur",
  "kapak": [
   "Yılın son vapuru. Üç yolcu bindi.",
   "Sen dört kişi sayıyorsun.",
   "Kader senin ellerinde."
  ],
  "ipucu": {
   "A": "Ya paltoyu ona vermeseydin?",
   "B": "Ya pazarlığı kabul etmeseydin?",
   "C": "Ya paltoyu atmasaydın?",
   "D": "Ya Tarık’ı annesine götürmeseydin?"
  },
  "evren": {
   "A": "Bu evrende paltonu verdin. O indi. Sen kaldın.",
   "B": "Bu evrende pazarlık ettin. Çaycı vapurda kaldı. Bir anne, oğlunun indiğini hiç bilmeyecek.",
   "C": "Bu evrende paltoyu denize attın. Sır gitti sandın. Palto döndü. Seneye sen de döneceksin.",
   "D": "Bu evrende bir kapıyı açtın. Üç yıllık yolculuk bitti. Anne de oğlu da artık beklemiyor."
  },
  "gercek": [
   "Üç yıl önce, yılın son gecesi. Son vapurda radyo büyük ikramiyenin numarasını okudu. Bilet Tarık’taydı.",
   "Çaycı numarayı bir fişin arkasına yazdı, sevinsin diye uzattı. Tarık fişi biletine katlayıp paltosunun astarına koydu.",
   "Sırada bir adam titriyordu. Tarık paltosunu ona verdi. “Birazdan alırım.”",
   "Annesini aramak için arka güverteye çıktı. Çaycı iki bardak çayla peşinden gitti. “Bilet nerede?” dedi. “Paltomda.”",
   "Çaycı onu denize itti, bileti almaya döndü. İki bardak götürmüştü, bir bardakla geldi. Ama vapur yanaşmış, palto inmişti.",
   "Adam gördüğünü sakladı. Çaycı “Onunla hiç konuşmadım,” dedi. Bir yıl sonra ikramiyenin süresi doldu. Tarık boşuna ölmüştü.",
   "Palto üç yıl bir ambarda bekledi. Sonra bit pazarında, senin elini tuttu."
  ],
  "kisa": {
 "G2": "Bavullu adam gözünü paltondan ayırmıyor.",
 "G3": "Vapurda üç yolcu olmalıydı. Ama dışarıda biri daha var.",
 "G4": "Paltonu bit pazarından aldın. Eski sahibi üç yıl önce bu vapurda kaybolmuş.",
 "G5": "Bileti olmayan vapurda kalacak. Senin biletin kayıp.",
 "2": "Dördüncü yolcu bu genç. Paltonu istiyor ama “verme” diyor.",
 "3": "Dışarıdan biri cama dokundu. Bavullu adam bavulunu bırakıp kayboldu.",
 "2b": "Gencin adı Tarık. Palto eskiden onunmuş. O gece biri ona biletini sormuş.",
 "3b": "Bavullu adam üç yıldır senin üstündeki paltoyu arıyor.",
 "4": "Tarık üç yıl önce ölmüş. Bileti paltosunda kaldığı için vapurdan inemiyor. Örgücü teyze onun annesi.",
 "5": "Arka güvertedeki genç üç yıl önce öldü. Bileti senin paltonda, bu yüzden inemiyor. O gece çaycı peşinden gitmiş.",
 "6": "Palto, örgücü teyzenin oğlunun. Oğlu üç yıl önce bu vapurda kaybolmuş.",
 "4b": "Tarık’ı bileti için denize iten çaycıymış. Kanıtı paltonun içindeki fiş. Çaycı bu yüzden paltoyu istiyor.",
 "5b": "Genci bileti için denize iten çaycıymış. Kanıtı paltonun içindeki fiş. Çaycı bu yüzden paltoyu istiyor.",
 "6b": "Arka güvertedeki Tarık. Onu bileti için denize iten çaycıymış. Kanıtı paltonun içindeki fiş. Çaycı bu yüzden paltoyu istiyor."
},
  "sahne": {
   "2": {
    "ad": "Arka güverte",
    "k": [
     [
      [
       28,
       "23.33",
       "Kapı ağır. Soğuk yüzüne çarpıyor.\nSisin içinde yalnız bir ampul var.\nVe o."
      ]
     ],
     [
      [
       29,
       "23.34",
       "Yirmi beşinde ancak. Gömleği sırılsıklam.\nYağmur yağmıyor."
      ]
     ],
     [
      [
       30,
       "23.35",
       "Dönüp sana bakıyor. Sonra paltona.\n{Genç adam}“Nihayet.”"
      ]
     ],
     [
      [
       31,
       "23.36",
       "Bir adım geri atıyorsun.\n{Genç adam}“Korkma. Ben yalnız bekliyorum.”\nAyaklarının altı kupkuru. Onun durduğu yerde su birikmiş."
      ]
     ],
     [
      [
       32,
       "23.37",
       "{Genç adam}“Paltonu bana verme. Ne kadar istersem isteyeyim, verme.”\nDişleri birbirine vuruyor."
      ]
     ]
    ],
    "s": [
     [
      "“Adın ne?” de",
      "2b"
     ],
     [
      "Eldivenini uzat",
      "2b"
     ]
    ]
   },
   "3": {
    "ad": "İçeride",
    "k": [
     [
      [
       39,
       "23.33",
       "Çıkmıyorsun. Paltona sarılıyorsun.\nArka kapının camına bir el dayanıyor. Dışarıdan.\nAvucu sırılsıklam."
      ]
     ],
     [
      [
       40,
       "23.34",
       "El çekiliyor. İzi camda kalıyor.\nİz içeride."
      ]
     ],
     [
      [
       41,
       "23.35",
       "Paltonun yakasında kumaş bir etiket var.\n{Etiket}“Kayıp Eşya. 31 Aralık.”\nBiri bu paltoyu bir vapurda bırakmış."
      ]
     ],
     [
      [
       42,
       "23.36",
       "Bavullu adam yanındaki sıraya geçmiş.\nBavulun kilidinden bir kumaş ucu sarkıyor.\nDeve tüyü. Senin paltonun rengi."
      ]
     ],
     [
      [
       43,
       "23.37",
       "Işıklar bir an sönüyor. Geri geliyor.\nAdam yok. Bavul orada."
      ]
     ]
    ],
    "s": [
     [
      "“Bavulda ne var?” diye seslen",
      "3b"
     ],
     [
      "Bavulu kendin aç",
      "3b"
     ]
    ]
   },
   "4": {
    "ad": "Tarık",
    "k": [
     [
      [
       50,
       "23.43",
       "{Genç Tarık}“Annem içeride, örgü örüyor. Cihazı kapalı, kimseyi duymuyor.”\nSen konuşunca ağzından buhar çıkıyor.\nOnunkinden çıkmıyor."
      ]
     ],
     [
      [
       51,
       "23.44",
       "{Genç Tarık}“İçeride üşüyen bir adam vardı. Paltomu ona verdim, birazdan alırım dedim.”\nBaşıyla camdaki şapkalı gölgeyi gösteriyor.\n{Genç Tarık}“Her yıl geri vermeye geliyor.”"
      ]
     ],
     [
      [
       52,
       "23.45",
       "{Genç Tarık}“Üç yıldır iskeleyi görüyorum ama inemiyorum. Bilet soruyorlar. Biletim paltomda kaldı.”\nGülüyor.\n{Genç Tarık}“Komik, değil mi?”"
      ]
     ],
     [
      [
       53,
       "23.46",
       "{Sen}“Sen de benim gibi misin? Ben de öldüm mü?”\nTarık elini senin göğsüne koyuyor.\n{Genç Tarık}“Hayır. Seninki atıyor.”"
      ]
     ],
     [
      [
       54,
       "23.47",
       "İçeriden bir ses geliyor. Yaklaşıyor.\nTın. Tın.\nTarık korkuluğa doğru geriliyor."
      ]
     ]
    ],
    "s": [
     [
      "“Seni kim itti?” de",
      "4b"
     ],
     [
      "“Paltonu istiyor musun?” de",
      "4b"
     ]
    ]
   },
   "5": {
    "ad": "Bavullu adam",
    "k": [
     [
      [
       61,
       "23.43",
       "Şapkasını dizine koyuyor.\n{Bavullu adam}“O gece bu vapurdaydım. Titriyordum. Bir genç paltosunu bana verdi.”\n[5=0]Bavulu açıyor. İçi palto dolu.\n[5=0]{Bavullu adam}“Üç yıldır geri vermek için arıyorum.”"
      ]
     ],
     [
      [
       62,
       "23.44",
       "{Bavullu adam}“Isınınca uyumuşum. Uyandım, iskeledeyiz. İndim. Palto üstümde kalmış.”"
      ]
     ],
     [
      [
       63,
       "23.45",
       "{Bavullu adam}“Ertesi gün gazetede okudum. Denize düşmüş, dediler. Paltoyu kayıp eşyaya bıraktım. Kaçtım.”\n{Bavullu adam}“Şimdi her yılbaşı arka güvertede bekliyor. Bileti bu paltoda kaldı. Biletsiz inemiyor.”"
      ]
     ],
     [
      [
       64,
       "23.46",
       "Sesini alçaltıyor.\n{Bavullu adam}“Uyumadan önce bir şey gördüm. Çaycı arkaya iki bardak çay götürdü. Bir bardakla döndü.”"
      ]
     ],
     [
      [
       65,
       "23.47",
       "Duvardaki personel fotoğrafı üç yıl öncesinden. Çaycı ortada, gülümsüyor.\nOysa sana iki yıldır buradayım demişti."
      ]
     ]
    ],
    "s": [
     [
      "“Neden sustun?” de",
      "5b"
     ],
     [
      "Paltonun astarını yokla",
      "5b"
     ]
    ]
   },
   "6": {
    "ad": "Örgücü teyze",
    "k": [
     [
      [
       69,
       "23.43",
       "{Örgücü teyze}“Kusura bakma evladım. Cihaz kapalıyken dünyayı duymam.”\nDemek seni bu yüzden duymamış.\nRahat bir nefes alıyorsun."
      ]
     ],
     [
      [
       70,
       "23.44",
       "{Örgücü teyze}“Her yılbaşı bu vapura binerim. Hep iki bilet alırım.”\nYanındaki boş yeri düzeltiyor.\n{Örgücü teyze}“Biri oğlum için.”"
      ]
     ],
     [
      [
       73,
       "23.45",
       "{Örgücü teyze}“Son vapurdan beni aradı. ‘Anne, bir müjdem var,’ dedi. Sonra hat kesildi.”"
      ]
     ],
     [
      [
       74,
       "23.46",
       "{Örgücü teyze}“Telefonda arkadan bir ses geliyordu. Üç yıldır kulağımda.”\nKaşığı alıp bardağına vuruyor.\nTın. Tın."
      ]
     ],
     [
      [
       75,
       "23.47",
       "Büfedeki ses de tam o anda duruyor.\nÖrgücü teyze paltona bakıyor. Yüzü değişiyor.\n{Örgücü teyze}“O düğmeyi ben dikmiştim.”"
      ]
     ]
    ],
    "s": [
     [
      "“Oğlunuzun mu?” de",
      "6b"
     ],
     [
      "Paltoyu ona ver, baksın",
      "6b"
     ]
    ]
   },
   "G1": {
    "ad": "Son vapur",
    "k": [
     [
      [
       1,
       "22.50",
       "Yılın son gecesi. Sis iskeleyi yutmuş.\nSon vapur tek başına bekliyor. Adı Yakamoz."
      ]
     ],
     [
      [
       2,
       "22.52",
       "Turnikeden geçiyorsun. Sayaç üçü gösteriyor.\nSenden önce iki kişi binmiş. Senden sonra kapıyı kilitliyorlar."
      ]
     ],
     [
      [
       3,
       "22.55",
       "Paltonu geçen hafta bit pazarından aldın. Eski ama sıcak.\nİlk kez giyiyorsun."
      ]
     ],
     [
      [
       4,
       "23.00",
       "Biletini yanına, sıranın üstüne koyuyorsun.\nVapur kalkıyor. İskele üç saniyede kayboluyor."
      ]
     ],
     [
      [
       5,
       "23.03",
       "Çaycı tepsisini biletinin yanına bırakıyor.\n{Çaycı}“Hoş geldin. Palton ıslanmış. Ver, sobanın yanında kurusun.”\nVermiyorsun.\n{Çaycı}“Çay bari al.”"
      ]
     ]
    ],
    "s": [
     [
      "Çayı al",
      "G2"
     ],
     [
      "“İstemem” de",
      "G2"
     ]
    ]
   },
   "G2": {
    "ad": "Üç yolcu",
    "k": [
     [
      [
       6,
       "23.04",
       "Bardak sıcak. İki şeker, sen söylemeden.\nTepsiyi kaldırıp gidiyor.\nTın. Tın. Kaşık bardağa vuruyor."
      ],
      [
       7,
       "23.04",
       "{Sen}“İstemem.”\n{Çaycı}“Keyfin bilir.”\nGülümsemesi yerinde duruyor. Tepsiyi kaldırıp gidiyor.\nTın. Tın. Kaşık bardağa vuruyor."
      ]
     ],
     [
      [
       8,
       "23.06",
       "Salonda iki yolcu daha var.\nPencere kenarında yaşlı bir kadın kırmızı bir kazak örüyor.\nEn arkada bavullu bir adam oturuyor."
      ]
     ],
     [
      [
       9,
       "23.08",
       "Bavullu adam sana bakmıyor.\nPaltona bakıyor."
      ]
     ],
     [
      [
       10,
       "23.10",
       "{Çaycı}“İki yıldır bu vapurdayım, böyle sis görmedim.”\nArkasındaki duvarda küçük bir personel fotoğrafı var."
      ]
     ],
     [
      [
       11,
       "23.11",
       "Bavullu adam ayağa kalkıyor. Sıra sıra yaklaşıyor.\nBavulu göğsüne bastırmış."
      ]
     ]
    ],
    "s": [
     [
      "“Tanışıyor muyuz?” de",
      "G3"
     ],
     [
      "Kalk, yerini değiştir",
      "G3"
     ]
    ]
   },
   "G3": {
    "ad": "Yaşlı kadın",
    "k": [
     [
      [
       12,
       "23.12",
       "{Sen}“Tanışıyor muyuz?”\n{Bavullu adam}“Hayır. O palto… nereden?”\nCevabı beklemeden geri dönüyor."
      ],
      [
       13,
       "23.12",
       "Kalkıyorsun. O da duruyor.\nBoşalttığın yere oturuyor, avucunu sıranın üstünde gezdiriyor.\nBir şey arıyor."
      ]
     ],
     [
      [
       14,
       "23.14",
       "Örgü ören teyzeye iyi akşamlar diyorsun.\nBaşını kaldırmıyor. Bir daha söylüyorsun.\nSanki burada değilsin."
      ]
     ],
     [
      [
       15,
       "23.16",
       "Kadının yanındaki yer boş ama önünde iki bilet duruyor.\nİki de bardak."
      ]
     ],
     [
      [
       16,
       "23.17",
       "Camda kendini arıyorsun.\nSalon görünüyor, sıralar görünüyor.\nSen görünmüyorsun."
      ]
     ],
     [
      [
       17,
       "23.18",
       "Dışarıda, arka güvertede biri duruyor.\nÜstünde yalnız bir gömlek var.\nBu havada."
      ]
     ]
    ],
    "s": [
     [
      "Örgücü teyzenin yanına otur",
      "G4"
     ],
     [
      "Camdaki buğuyu sil",
      "G4"
     ]
    ]
   },
   "G4": {
    "ad": "Bilet",
    "k": [
     [
      [
       18,
       "23.19",
       "Sana bakmadan örgüsünü sayıyor.\n{Örgücü teyze}“Bir ters, bir düz. Üç yıldır bitiremedim. Kolları hep kısa kalıyor.”"
      ],
      [
       19,
       "23.19",
       "Elinle siliyorsun. Bir an yüzün geliyor, rahatlıyorsun.\nHemen arkanda ıslak saçlı bir genç duruyor.\nDönüyorsun. Kimse yok."
      ]
     ],
     [
      [
       20,
       "23.21",
       "Yeniden sayıyorsun. Örgücü teyze. Bavullu adam. Sen.\nBir de dışarıdaki.\nTurnike üç demişti."
      ]
     ],
     [
      [
       21,
       "23.23",
       "Biletine bakmak istiyorsun. Sıranın üstünde yok.\nPaltonun cebine sokuyorsun elini.\nBir bilet var."
      ]
     ],
     [
      [
       22,
       "23.24",
       "Kağıdı sararmış. Tarihi üç yıl öncesinin.\n31 Aralık. Son sefer. Yakamoz.\nKenarı hiç koparılmamış."
      ]
     ],
     [
      [
       23,
       "23.26",
       "Büfenin yanında bir ilan asılı.\n{İlan}“31 Aralık gecesi son vapurda kayboldu. Bileni varsa arasın.”\nFotoğrafın üstü ıslanıp akmış. Yalnız palto seçiliyor.\nSenin palton."
      ]
     ]
    ],
    "s": [
     [
      "Kaptana haber ver",
      "G5"
     ],
     [
      "Kimseye söyleme",
      "G5"
     ]
    ]
   },
   "G5": {
    "ad": "Sayım",
    "k": [
     [
      [
       71,
       "23.28",
       "Kaptan köşkünün kapısını vuruyorsun. Kaptan dönmüyor.\n{Kaptan}“Fazla yolcuyu biliyorum. Üç yıldır her yılbaşı aynı duyuruyu yapıyorum.”"
      ],
      [
       72,
       "23.28",
       "Bileti cebine geri koyuyorsun.\nBaşını kaldırınca çaycıyla göz göze geliyorsun.\nHâlâ aynı bardağı siliyor."
      ]
     ],
     [
      [
       24,
       "23.30",
       "Hoparlör cızırdıyor.\n{Kaptan (hoparlör)}“Turnikeden üç yolcu geçti. Vapurda dört yolcu var.”"
      ]
     ],
     [
      [
       25,
       "23.30",
       "{Kaptan (hoparlör)}“Gece yarısı yanaşacağız. Herkes biletini göstersin.”\nCızırtı.\n{Kaptan (hoparlör)}“Bileti olmayan vapurda kalır.”"
      ]
     ],
     [
      [
       26,
       "23.31",
       "Kendi biletin hiçbir yerde yok.\nCebindeki bilet üç yıllık."
      ]
     ],
     [
      [
       27,
       "23.32",
       "Çaycı kulağının dibinde konuşuyor.\n{Çaycı}“Arka güverteye çıkma. Kaygandır. Üç yıl önce biri düştü.”\nTın. Tın."
      ]
     ]
    ],
    "s": [
     [
      "Arka güverteye çık",
      "2"
     ],
     [
      "İçeride kal",
      "3"
     ]
    ]
   },
   "2b": {
    "ad": "İki bardak",
    "k": [
     [
      [
       33,
       "23.38",
       "{Sen}“Adın ne?”\n{Genç Tarık}“Tarık.”\nSanki uzun zamandır kimse sormamış.\n{Genç Tarık}“Senin biletin var mı?”"
      ],
      [
       34,
       "23.38",
       "Eldiveni alıyor. Bir an elin eline değiyor. Buz.\n{Genç Tarık}“Adım Tarık. Senin biletin var mı?”"
      ]
     ],
     [
      [
       35,
       "23.39",
       "Cebindekini gösteriyorsun.\n{Genç Tarık}“O benim biletim. Seninkini başkası aldı.”"
      ]
     ],
     [
      [
       36,
       "23.40",
       "Korkuluğun dibinde bir çay bardağı duruyor. İçine yosun tutmuş.\n{Genç Tarık}“O gece iki bardak çay gelmişti. Bu onlardan biri.”"
      ]
     ],
     [
      [
       37,
       "23.41",
       "{Genç Tarık}“Annemi arayacaktım. Müjdem vardı.”\nAvucunu açıyor. Boş.\n{Genç Tarık}“Biri bana biletimi sordu. Paltomda, dedim. Keşke demeseydim.”"
      ]
     ],
     [
      [
       38,
       "23.42",
       "Salonun camında bir gölge beliriyor. Şapkalı. Elinde bavul.\nSizi izliyor."
      ]
     ]
    ],
    "s": [
     [
      "Onun yanında kal",
      "4"
     ],
     [
      "İçeri dön, bavullu adamı bul",
      "5"
     ]
    ]
   },
   "3b": {
    "ad": "Bavul",
    "k": [
     [
      [
       44,
       "23.38",
       "{Sen}“Bavulda ne var?”\n{Bavullu adam}“Açma.”\nSesi yalvarıyor. Kilidi kendi açıyor. Elleri titriyor."
      ],
      [
       45,
       "23.38",
       "Kilit kolay açılıyor. Kapağı kaldırıyorsun. Bir el bileğini tutuyor.\n{Bavullu adam}“Bana sorsaydın gösterirdim.”"
      ]
     ],
     [
      [
       46,
       "23.39",
       "Bavul palto dolu.\nHepsi aynı renk.\nHepsi seninkine benziyor."
      ]
     ],
     [
      [
       47,
       "23.40",
       "{Bavullu adam}“Üç yıldır arıyorum. Pazarları, eskicileri…”\nYutkunuyor.\n{Bavullu adam}“Aradığım palto senin üstündeymiş.”"
      ]
     ],
     [
      [
       48,
       "23.41",
       "Radyoda piyango numaraları okunuyor.\nBüfede bir bardak kırılıyor.\nÇaycı hâlâ gülümsüyor."
      ]
     ],
     [
      [
       49,
       "23.42",
       "Örgücü teyze ilk kez başını kaldırıyor. Kulağındaki cihazı düzeltiyor.\n{Örgücü teyze}“Radyoda çekiliş başlayınca cihazımı açarım. O geceden beri böyle.”"
      ]
     ]
    ],
    "s": [
     [
      "Bavullu adamla konuş",
      "5"
     ],
     [
      "Örgücü teyzeyle konuş",
      "6"
     ]
    ]
   },
   "4b": {
    "ad": "Tepsi",
    "k": [
     [
      [
       55,
       "23.48",
       "{Sen}“Seni kim itti?”\nCevap vermiyor. Kapıya bakıyor.\nSen de onun baktığı yere bakıyorsun."
      ],
      [
       56,
       "23.48",
       "{Sen}“Paltonu istiyor musun?”\n{Genç Tarık}“Çok. Ama verirsen ben inerim. Sen ne olursun, onu düşün.”"
      ]
     ],
     [
      [
       57,
       "23.50",
       "Paltonun astarında bir sertlik var. Dikişi açıyorsun.\nBir piyango bileti. Üstüne bir büfe fişi katlanmış."
      ]
     ],
     [
      [
       58,
       "23.51",
       "Fişin arkasında aceleyle yazılmış bir numara. Biletteki numaranın aynısı.\nAltında: “Büyük ikramiye! Sabri.”\nSabri, çaycının adı. Tarık’ın kazandığını bir tek o biliyormuş. Bileti almak için onu denize itmiş."
      ]
     ],
     [
      [
       59,
       "23.52",
       "{Çaycı Sabri}“Polise, o gençle hiç konuşmadım demiştim. Bu fiş yalanımı ortaya çıkarır.”\nTepside tek bardak var, yanında senin biletin.\n{Çaycı Sabri}“Paltoyu ver. Biletini al. İkimiz de evimize gidelim.”"
      ]
     ],
     [
      [
       60,
       "23.54",
       "Sis aralanıyor. İskelenin ışıkları yaklaşıyor.\nTarık hiçbir şey istemiyor.\nYalnız titriyor."
      ]
     ]
    ],
    "s": [
     [
      "Paltoyu Tarık’a giydir",
      "A"
     ],
     [
      "Paltoyu çaycıya ver",
      "B"
     ]
    ]
   },
   "5b": {
    "ad": "Fiş",
    "k": [
     [
      [
       66,
       "23.48",
       "{Sen}“Neden sustun?”\n{Bavullu adam}“Ölen gencin paltosu benim üstümdeydi. Bana kim inanırdı?”\nPaltoları okşuyor.\n{Bavullu adam}“Her pazar bir palto aldım. Hiçbiri o değildi.”"
      ],
      [
       67,
       "23.48",
       "Parmağın bir sertliğe değiyor. Bavullu adamın yüzü bembeyaz oluyor.\n{Bavullu adam}“Bu paltoyu bir gece giydim. İçinde bir şey olduğunu hiç fark etmedim.”"
      ]
     ],
     [
      [
       57,
       "23.50",
       "Dikişi açıyorsun.\nBir piyango bileti. Üstüne bir büfe fişi katlanmış."
      ]
     ],
     [
      [
       58,
       "23.51",
       "Fişin arkasında aceleyle yazılmış bir numara. Biletteki numaranın aynısı.\nAltında: “Büyük ikramiye! Sabri.”\nSabri, çaycının adı. Gencin kazandığını bir tek o biliyormuş. Bileti almak için onu denize itmiş."
      ]
     ],
     [
      [
       59,
       "23.52",
       "Tın. Tın.\n{Çaycı Sabri}“O fişte benim yazım var. Polise, o gençle hiç konuşmadım demiştim. Yalanım ortaya çıkar.”\nTepside senin biletin var.\n{Çaycı Sabri}“Paltoyu ver. Biletini al.”"
      ]
     ],
     [
      [
       68,
       "23.54",
       "Bavullu adam yere bakıyor. Yine susacak.\nPencereyi açıyorsun. Buğu gidince camda kendi yüzünü görüyorsun.\nİskele yaklaşıyor."
      ]
     ]
    ],
    "s": [
     [
      "Paltoyu çaycıya ver",
      "B"
     ],
     [
      "Paltoyu denize at",
      "C"
     ]
    ]
   },
   "6b": {
    "ad": "Kırmızı iplik",
    "k": [
     [
      [
       76,
       "23.48",
       "{Sen}“Oğlunuzun mu?”\n{Örgücü teyze}“Tarık’ımın.”\nArka kapının camına bakıyor. Uzun uzun.\n{Örgücü teyze}“Üşüyordur.”"
      ],
      [
       77,
       "23.48",
       "Paltoyu kucağına alıyor, yüzünü gömüyor. Sonra astarını yokluyor. Kaşları çatılıyor.\n{Örgücü teyze}“Tarık’ımın paltosu. Ama bu dikiş benim değil.”"
      ]
     ],
     [
      [
       57,
       "23.50",
       "Astarın dikişini açıyorsunuz.\nBir piyango bileti. Üstüne bir büfe fişi katlanmış."
      ]
     ],
     [
      [
       58,
       "23.51",
       "Fişin arkasında aceleyle yazılmış bir numara. Biletteki numaranın aynısı.\nAltında: “Büyük ikramiye! Sabri.” Sabri, çaycının adı.\n{Örgücü teyze}“Müjde buymuş.”\n{Örgücü teyze}“Bunu bir tek o biliyordu. Oğlumu o itti.”"
      ]
     ],
     [
      [
       59,
       "23.52",
       "Tın. Tın.\n{Çaycı Sabri}“Teyzeyi üzme. O fişte benim yazım var. Polise, oğluyla hiç konuşmadım demiştim.”\nTepside senin biletin var.\n{Çaycı Sabri}“Paltoyu ver. Biletini al.”"
      ]
     ],
     [
      [
       78,
       "23.54",
       "Paltoyu geri alıp giyiyorsun.\nÖrgücü teyze kazağın son ilmeğini atıyor. Kolları bu kez tam.\nArka kapının camında ıslak bir avuç izi var.\nDışarıda bekleyen, Tarık. Bileti üç yıldır bu paltoda. Biletsiz inemiyor."
      ]
     ]
    ],
    "s": [
     [
      "Paltoyu denize at",
      "C"
     ],
     [
      "Tarık’ı annesine getir",
      "D"
     ]
    ]
   },
   "A": {
    "ad": "Biletsiz",
    "k": [
     [
      [
       79,
       "23.56",
       "Paltoyu omuzlarına koyuyorsun. Kollarını geçiriyor. Titremesi duruyor.\n{Genç Tarık}“Verme demiştim.”\nAğzından buhar çıkıyor."
      ]
     ],
     [
      [
       80,
       "23.58",
       "Çaycı tepsiye bakıyor. Sonra senin biletine. Sonra sana.\nBiletini denize bırakıyor.\n{Çaycı Sabri}“Sen seçtin.”"
      ]
     ],
     [
      [
       81,
       "00.00",
       "Vapur yanaşıyor. Tarık cebinden biletini çıkarıyor. Biletçi kenarını koparıyor.\n{Biletçi}“Hoş geldiniz.”\nÜç yolcu iniyor."
      ]
     ],
     [
      [
       82,
       "00.01",
       "Sen de adım atıyorsun. Ayağın yine güverteye basıyor.\nBir daha. Yine güverte.\n[1=0]Bardağındaki çay hâlâ sıcak. Hep sıcak kalacak.\n[1=1]Çaycı sana bir bardak uzatıyor. Artık istemem diyemiyorsun."
      ]
     ],
     [
      [
       83,
       "22.52",
       "Bir yıl sonra. Sis. Turnike üçü gösteriyor.\nArka güvertedesin, üstünde yalnız gömleğin var.\nCamdan bir yolcu bakıyor. Parmaklarıyla sayıyor.\nDörtte duruyor. Dördüncü sensin."
      ]
     ]
    ],
    "s": null,
    "son": 1
   },
   "B": {
    "ad": "Soğuk Çay",
    "k": [
     [
      [
       84,
       "23.56",
       "Paltoyu alıyor, sana biletini uzatıyor.\nPazarlık temiz.\nFişi çıkarıp sobaya atıyor. Gülümsüyor."
      ]
     ],
     [
      [
       85,
       "23.58",
       "Paltoyu sırtına geçiriyor.\n{Çaycı Sabri}“Yakıştı mı?”\nArkasında ıslak saçlı bir genç duruyor. Elinde sararmış biletiyle.\n{Genç adam}“Bu paltoyu giyen, bileti yoksa vapurdan inemez. Senin biletin nerede?”"
      ]
     ],
     [
      [
       86,
       "00.00",
       "Vapur yanaşıyor. Bilet kesiliyor. Bir, iki, üç.\nDördüncü de gösteriyor biletini. Üç yıllık.\nÇaycı ceplerini arıyor. Hiç bilet almamış.\nBileti olmayan vapurda kalır."
      ]
     ],
     [
      [
       87,
       "00.04",
       "İskelede arkana dönüyorsun. Vapur çaycıyla birlikte sise giriyor.\nGenç adam örgücü teyzeye sesleniyor.\n{Genç adam}“Anne.”\nTeyzenin cihazı kapalı. Duymuyor.\n[2=0]Bavullu adam ağzını açıyor, kapatıyor. Yine sustu. Sen de.\n[2=1]Bavullu adam boş avucuna bakıyor. Yine sustu. Sen de."
      ]
     ],
     [
      [
       88,
       "09.10",
       "Sabah gazetesi: “Son vapurun çaycısı kayıp.” Kimse nedenini bilmeyecek.\n[3=0]Örgücü teyze kazağın kollarını yine söküyor.\n[3=1]Örgücü teyze gelecek yıla yine iki bilet almış.\nKapının önünde bir bardak çay duruyor. Buz gibi."
      ]
     ]
    ],
    "s": null,
    "son": 1
   },
   "C": {
    "ad": "Askı",
    "k": [
     [
      [
       89,
       "23.56",
       "Paltoyu pencereden atıyorsun.\nBir an sisin üstünde duruyor, kollarını açmış gibi.\nSonra yok."
      ]
     ],
     [
      [
       90,
       "23.57",
       "Çaycı uzun uzun denize bakıyor. Omuzları gevşiyor. Biletini avucuna koyuyor.\n{Çaycı Sabri}“Aferin. Şimdi hepimiz unuturuz.”"
      ]
     ],
     [
      [
       91,
       "00.00",
       "Arka güvertedeki genç sana bakıyor. Kızgın değil.\nİskele yanaşıyor. Üç bilet, üç yolcu.\nOnun bileti denizde."
      ]
     ],
     [
      [
       92,
       "00.03",
       "{Çaycı Sabri}“Seneye görüşürüz.”\n[4=0]Hoparlör cızırdıyor.\n[4=0]{Kaptan (hoparlör)}“Aynı yolcu yine inemedi. Üç yıl oldu dört.”\n[4=1]Kimseye söylemedin. Söylemek artık daha da zor.\nTın. Tın."
      ]
     ],
     [
      [
       93,
       "00.40",
       "Evine giriyorsun. Işığı yakıyorsun.\nPalto askıda. Altında su birikmiş.\nCebinde bir bilet var. Tarihi gelecek yılın.\n31 Aralık. Son sefer. Seneye yine bineceksin."
      ]
     ]
    ],
    "s": null,
    "son": 1
   },
   "D": {
    "ad": "İki Bilet",
    "k": [
     [
      [
       94,
       "23.55",
       "Kapıyı açıyorsun. Sis salona doluyor.\n{Sen}“Tarık. Annen burada.”\nÇaycının tepsisi elinden düşüyor."
      ]
     ],
     [
      [
       95,
       "23.56",
       "Örgücü teyze ayağa kalkıyor. Kazağı başından geçiriyor. Kolları tam geliyor.\n{Genç Tarık}“Anne. Bir müjdem vardı.”\n{Örgücü teyze}“Söyledin ya evladım.”"
      ]
     ],
     [
      [
       96,
       "23.58",
       "Paltonun cebinden eski bileti alıp Tarık’a veriyorsun.\nÖrgücü teyze ikinci biletini senin avucuna koyuyor.\n{Örgücü teyze}“Oğlumun kendi bileti varmış. Bu da senin olsun.”"
      ]
     ],
     [
      [
       97,
       "00.00",
       "Kaptan telsizle haber vermiş. İskelede iki polis var. Fişi uzatıyorsun.\n[2=0]{Bavullu adam}“Ben de gördüm. O gün sorduğunda söyleyemedim.”\n[2=1]{Bavullu adam}“Ben de gördüm. Bu kez susmayacağım.”\nÇaycı ilk kez gülümsemiyor."
      ]
     ],
     [
      [
       98,
       "00.10",
       "Ana oğul kol kola siste yürüyor. Islak yerde tek kişilik ayak izi var. Seninki.\nDönüp vapura bakıyorsun. Örgücü teyze hâlâ pencerenin yanında.\n[3=0]Yanındaki boş yer ıslak.\n[3=1]Camın buğusunda iki el izi yan yana.\nBir daha uyanmayacak. Ama artık beklemiyor."
      ]
     ]
    ],
    "s": null,
    "son": 1
   }
  },
  "ozet": {
   "A": [
    "Güvertedeki genç adam Tarık’tı. Üç yıl önce büyük ikramiyeyi kazandı, çaycı Sabri bileti almak için onu denize itti.",
    "Bu vapurda paltoyu giyen ve bileti olan iner. Paltoyu ona verdin, bileti de cebindeydi. Üç yıl sonra ilk kez o indi.",
    "Çaycı senin biletini denize attı. Tarık’ın yerine vapurda artık sen bekliyorsun."
   ],
   "B": [
    "Paltonun sahibi genç adam Tarık’tı. Üç yıl önce büyük ikramiyeyi kazandı, çaycı Sabri bileti almak için onu denize itti.",
    "Paltoyu çaycıya verdin, o da kanıtı yaktı. Ama palto artık onun üstündeydi ve bileti yoktu. Bu yüzden vapurda o kaldı.",
    "Tarık sonunda indi. Annesi, örgücü teyzeydi. Onu duymadı. Sen de bavullu adam da gerçeği kimseye söylemediniz."
   ],
   "C": [
    "Paltonun sahibi genç adam Tarık’tı. Üç yıl önce büyük ikramiyeyi kazandı, çaycı Sabri bileti almak için onu denize itti.",
    "Paltoyu denize atınca kanıt da gitti, Tarık’ın bileti de. Çaycı kurtuldu, Tarık vapurda kaldı.",
    "Ama palto evine geri geldi. Cebinde gelecek yılın bileti var. Gerçeği bilip sustuğun için yolculuk artık senin."
   ],
   "D": [
    "Paltonun sahibi Tarık’tı. Üç yıl önce büyük ikramiyeyi kazandı, çaycı Sabri bileti almak için onu denize itti.",
    "Fişi polise verdin, çaycı yakalandı. Tarık üç yıl sonra annesine, örgücü teyzeye kavuştu.",
    "Örgücü teyze o gece vapurda uykusunda öldü. Oğluyla kol kola yürüyen onun ruhuydu. Yerde yalnız senin ayak izin bu yüzden vardı."
   ]
  }
 },
 "en": {
  "ad": "The Last Ferry",
  "kapak": [
   "The last ferry of the year. Three passengers boarded.",
   "You count four.",
   "Fate is in your hands."
  ],
  "ipucu": {
   "A": "What if you hadn’t given him the coat?",
   "B": "What if you had refused the deal?",
   "C": "What if you hadn’t thrown the coat away?",
   "D": "What if you hadn’t brought Tarık to his mother?"
  },
  "evren": {
   "A": "In this universe you gave away your coat. He got off. You stayed.",
   "B": "In this universe you made a deal. The tea man stayed on the ferry. A mother will never know that her son got off.",
   "C": "In this universe you threw the coat into the sea. You thought the secret was gone. The coat came back. Next year, so will you.",
   "D": "In this universe you opened a door. A three-year journey came to an end. Mother and son are no longer waiting."
  },
  "gercek": [
   "Three years ago, the last night of the year. On the last ferry, the radio read out the jackpot number. Tarık had the ticket.",
   "The tea man wrote the number on the back of a receipt and handed it to him, to share the joy. Tarık folded it around his ticket and tucked it into the lining of his coat.",
   "On a bench, a man was shivering. Tarık gave him the coat. “I’ll be back for it in a minute.”",
   "He went out on the aft deck to call his mother. The tea man followed with two glasses of tea. “Where’s the ticket?” he said. “In my coat.”",
   "The tea man pushed him into the sea and went back for the ticket. He had taken two glasses out. He came back with one. But the ferry had docked, and the coat had already gone ashore.",
   "The man kept what he saw to himself. The tea man said, “I never spoke to him.” A year later the prize expired. Tarık had died for nothing.",
   "For three years the coat waited in a storeroom. Then, at a flea market, it took your hand."
  ],
  "kisa": {
 "G2": "The man with the suitcase can’t take his eyes off your coat.",
 "G3": "There should be three passengers. But there’s someone else outside.",
 "G4": "You bought your coat at a flea market. Its old owner went missing on this ferry three years ago.",
 "G5": "Anyone without a ticket stays on the ferry. Yours is missing.",
 "2": "This young man is the fourth passenger. He wants your coat, but he tells you not to give it.",
 "3": "Someone touched the glass from outside. The man with the suitcase left it behind and disappeared.",
 "2b": "The young man is Tarık. The coat used to be his. That night, someone asked him for his ticket.",
 "3b": "For three years, the man with the suitcase has been looking for the coat you’re wearing.",
 "4": "Tarık died three years ago. His ticket was left in his coat, so he can’t get off. The knitting lady is his mother.",
 "5": "The young man on the aft deck died three years ago. His ticket is in your coat, so he can’t get off. The tea man had followed him out that night.",
 "6": "The coat belongs to the knitting lady’s son. He went missing on this ferry three years ago.",
 "4b": "The tea man pushed Tarık into the sea for his ticket. The receipt in the coat proves it. That’s why he wants the coat.",
 "5b": "The tea man pushed the young man into the sea for his ticket. The receipt in the coat proves it. That’s why he wants the coat.",
 "6b": "The one on the aft deck is Tarık. The tea man pushed him into the sea for his ticket. The receipt in the coat proves it, so he wants the coat."
},
  "sahne": {
   "2": {
    "ad": "The aft deck",
    "k": [
     [
      [
       28,
       "23:33",
       "The door is heavy. The cold hits your face.\nIn the fog there is one bare bulb.\nAnd him."
      ]
     ],
     [
      [
       29,
       "23:34",
       "He can’t be more than twenty-five. His shirt is soaked through.\nIt isn’t raining."
      ]
     ],
     [
      [
       30,
       "23:35",
       "He turns and looks at you. Then at the coat.\n{Young man}“At last.”"
      ]
     ],
     [
      [
       31,
       "23:36",
       "You take a step back.\n{Young man}“Don’t be afraid. I’m only waiting.”\nThe boards under your feet are dry. Where he stands, there’s a pool of water."
      ]
     ],
     [
      [
       32,
       "23:37",
       "{Young man}“Don’t give me the coat. However much I ask for it, don’t.”\nHis teeth are chattering."
      ]
     ]
    ],
    "s": [
     [
      "Say “What’s your name?”",
      "2b"
     ],
     [
      "Offer him your glove",
      "2b"
     ]
    ]
   },
   "3": {
    "ad": "Inside",
    "k": [
     [
      [
       39,
       "23:33",
       "You stay in. You pull the coat tight around you.\nA hand presses against the glass of the back door. From outside.\nThe palm is dripping wet."
      ]
     ],
     [
      [
       40,
       "23:34",
       "The hand is gone. The print stays on the glass.\nThe print is on the inside."
      ]
     ],
     [
      [
       41,
       "23:35",
       "There’s a cloth label inside the collar.\n{Label}“Lost Property. December 31.”\nSomeone left this coat on a ferry."
      ]
     ],
     [
      [
       42,
       "23:36",
       "The man with the suitcase has moved to the bench beside you.\nA bit of cloth is sticking out by the lock.\nCamel. The color of your coat."
      ]
     ],
     [
      [
       43,
       "23:37",
       "For a second the lights go out. They come back.\nThe man is gone. The suitcase is still there."
      ]
     ]
    ],
    "s": [
     [
      "Call out “What’s in the suitcase?”",
      "3b"
     ],
     [
      "Open the suitcase yourself",
      "3b"
     ]
    ]
   },
   "4": {
    "ad": "Tarık",
    "k": [
     [
      [
       50,
       "23:43",
       "{Young Tarık}“My mother’s inside, knitting. Her hearing aid is off. She can’t hear anyone.”\nWhen you speak, your breath turns to mist.\nHis doesn’t."
      ]
     ],
     [
      [
       51,
       "23:44",
       "{Young Tarık}“There was a man inside, freezing. I gave him my coat. I said I’d be back for it in a minute.”\nHe nods at the shadow in the hat.\n{Young Tarık}“He comes every year to give it back.”"
      ]
     ],
     [
      [
       52,
       "23:45",
       "{Young Tarık}“For three years I’ve seen the pier, but I can’t get off. They ask for my ticket. I left it in my coat.”\nHe laughs.\n{Young Tarık}“Funny, isn’t it?”"
      ]
     ],
     [
      [
       53,
       "23:46",
       "{You}“Are you like me? Am I dead, too?”\nTarık lays his hand on your chest.\n{Young Tarık}“No. Yours is beating.”"
      ]
     ],
     [
      [
       54,
       "23:47",
       "A sound from inside. Coming closer.\nClink. Clink.\nTarık backs away toward the railing."
      ]
     ]
    ],
    "s": [
     [
      "Say “Who pushed you?”",
      "4b"
     ],
     [
      "Say “Do you want your coat?”",
      "4b"
     ]
    ]
   },
   "5": {
    "ad": "The man with the suitcase",
    "k": [
     [
      [
       61,
       "23:43",
       "He puts his hat on his knee.\n{Suitcase man}“I was on this ferry that night. I was shivering. A young man gave me his coat.”\n[5=0]He opens the suitcase. It’s full of coats.\n[5=0]{Suitcase man}“I’ve been searching for three years, to give it back.”"
      ]
     ],
     [
      [
       62,
       "23:44",
       "{Suitcase man}“Once I was warm, I fell asleep. I woke up and we were at the pier. I got off with the coat still on.”"
      ]
     ],
     [
      [
       63,
       "23:45",
       "{Suitcase man}“I read it in the paper the next day. Fell overboard, they said. I left the coat at lost property. And I ran.”\n{Suitcase man}“Now he waits on the aft deck every New Year’s Eve. His ticket was in this coat. He can’t get off without it.”"
      ]
     ],
     [
      [
       64,
       "23:46",
       "He lowers his voice.\n{Suitcase man}“Before I fell asleep, I saw something. The tea man took two glasses of tea out to the back. He came back with one.”"
      ]
     ],
     [
      [
       65,
       "23:47",
       "The crew photo on the wall is three years old. There’s the tea man in the middle, smiling.\nBut he told you he’d been here two years."
      ]
     ]
    ],
    "s": [
     [
      "Say “Why did you keep silent?”",
      "5b"
     ],
     [
      "Feel the lining of the coat",
      "5b"
     ]
    ]
   },
   "6": {
    "ad": "The knitting lady",
    "k": [
     [
      [
       69,
       "23:43",
       "{Knitting lady}“Forgive me, dear. With my hearing aid off, the world goes silent.”\nSo that’s why she didn’t hear you.\nYou breathe out."
      ]
     ],
     [
      [
       70,
       "23:44",
       "{Knitting lady}“I take this ferry every New Year’s Eve. I always buy two tickets.”\nShe smooths the empty seat beside her.\n{Knitting lady}“One is for my son.”"
      ]
     ],
     [
      [
       73,
       "23:45",
       "{Knitting lady}“He called me from the last ferry. ‘Mom, I have good news,’ he said. Then the line went dead.”"
      ]
     ],
     [
      [
       74,
       "23:46",
       "{Knitting lady}“There was a sound behind him on the phone. I’ve been hearing it for three years.”\nShe picks up her spoon and taps the glass.\nClink. Clink."
      ]
     ],
     [
      [
       75,
       "23:47",
       "At that very moment, the sound at the counter stops.\nThe knitting lady looks at your coat. Her face changes.\n{Knitting lady}“I sewed that button on.”"
      ]
     ]
    ],
    "s": [
     [
      "Say “Is it your son’s?”",
      "6b"
     ],
     [
      "Give her the coat, let her look",
      "6b"
     ]
    ]
   },
   "G1": {
    "ad": "The last ferry",
    "k": [
     [
      [
       1,
       "22:50",
       "The last night of the year. Fog has swallowed the pier.\nThe last ferry waits alone. Her name is Yakamoz."
      ]
     ],
     [
      [
       2,
       "22:52",
       "You go through the turnstile. The counter says three.\nTwo people boarded before you. They lock the gate behind you."
      ]
     ],
     [
      [
       3,
       "22:55",
       "You bought your coat at a flea market last week. Old, but warm.\nTonight is the first time you’ve worn it."
      ]
     ],
     [
      [
       4,
       "23:00",
       "You put your ticket down on the bench beside you.\nThe ferry pulls away. In three seconds the pier is gone."
      ]
     ],
     [
      [
       5,
       "23:03",
       "The tea man sets his tray down next to your ticket.\n{Tea man}“Welcome aboard. Your coat’s wet. Give it here, I’ll dry it by the stove.”\nYou don’t.\n{Tea man}“Some tea, at least.”"
      ]
     ]
    ],
    "s": [
     [
      "Take the tea",
      "G2"
     ],
     [
      "Say “No, thanks”",
      "G2"
     ]
    ]
   },
   "G2": {
    "ad": "Three passengers",
    "k": [
     [
      [
       6,
       "23:04",
       "The glass is warm. Two sugars, though you never said.\nHe picks up his tray and goes.\nClink. Clink. A spoon against a glass."
      ],
      [
       7,
       "23:04",
       "{You}“No, thanks.”\n{Tea man}“Suit yourself.”\nHis smile stays where it is. He picks up his tray and goes.\nClink. Clink. A spoon against a glass."
      ]
     ],
     [
      [
       8,
       "23:06",
       "There are two more passengers in the cabin.\nBy the window, an old woman is knitting a red sweater.\nAt the very back sits a man with a suitcase."
      ]
     ],
     [
      [
       9,
       "23:08",
       "The man with the suitcase isn’t looking at you.\nHe’s looking at your coat."
      ]
     ],
     [
      [
       10,
       "23:10",
       "{Tea man}“Two years I’ve worked this ferry, and I’ve never seen fog like this.”\nOn the wall behind him hangs a small photo of the crew."
      ]
     ],
     [
      [
       11,
       "23:11",
       "The man with the suitcase stands up. He comes closer, row by row.\nHe’s holding the suitcase tight against his chest."
      ]
     ]
    ],
    "s": [
     [
      "Say “Do we know each other?”",
      "G3"
     ],
     [
      "Get up and change seats",
      "G3"
     ]
    ]
   },
   "G3": {
    "ad": "The old woman",
    "k": [
     [
      [
       12,
       "23:12",
       "{You}“Do we know each other?”\n{Suitcase man}“No. That coat… where did you get it?”\nHe turns back before you can answer."
      ],
      [
       13,
       "23:12",
       "You get up. He stops.\nHe sits down where you were sitting and runs his palm over the bench.\nHe’s looking for something."
      ]
     ],
     [
      [
       14,
       "23:14",
       "You say good evening to the knitting lady.\nShe doesn’t look up. You say it again.\nAs if you weren’t here."
      ]
     ],
     [
      [
       15,
       "23:16",
       "The seat beside her is empty, but there are two tickets in front of her.\nAnd two glasses."
      ]
     ],
     [
      [
       16,
       "23:17",
       "You look for yourself in the window.\nYou can see the cabin. You can see the benches.\nYou can’t see you."
      ]
     ],
     [
      [
       17,
       "23:18",
       "Someone is standing outside, on the aft deck.\nHe’s wearing nothing but a shirt.\nIn this weather."
      ]
     ]
    ],
    "s": [
     [
      "Sit down beside the knitting lady",
      "G4"
     ],
     [
      "Wipe the mist off the window",
      "G4"
     ]
    ]
   },
   "G4": {
    "ad": "The ticket",
    "k": [
     [
      [
       18,
       "23:19",
       "She counts her stitches without looking at you.\n{Knitting lady}“Knit one, purl one. Three years and I can’t finish it. The sleeves always come out short.”"
      ],
      [
       19,
       "23:19",
       "You wipe it with your hand. For a second your face is there, and you breathe again.\nRight behind you stands a young man with wet hair.\nYou turn around. No one."
      ]
     ],
     [
      [
       20,
       "23:21",
       "You count again. The knitting lady. The man with the suitcase. You.\nAnd the one outside.\nThe turnstile said three."
      ]
     ],
     [
      [
       21,
       "23:23",
       "You want to check your ticket. It’s not on the bench.\nYou put your hand in your coat pocket.\nThere is a ticket."
      ]
     ],
     [
      [
       22,
       "23:24",
       "The paper has yellowed. The date is three years old.\nDecember 31. Last ferry. Yakamoz.\nThe stub was never torn off."
      ]
     ],
     [
      [
       23,
       "23:26",
       "There’s a notice beside the counter.\n{Notice}“Missing since the last ferry on December 31. If you know anything, please call.”\nThe photo has run in the damp. Only the coat is clear.\nYour coat."
      ]
     ]
    ],
    "s": [
     [
      "Tell the captain",
      "G5"
     ],
     [
      "Tell no one",
      "G5"
     ]
    ]
   },
   "G5": {
    "ad": "The count",
    "k": [
     [
      [
       71,
       "23:28",
       "You knock at the wheelhouse door. The captain doesn’t turn around.\n{Captain}“I know about the extra passenger. Three years now, every New Year’s Eve, I make the same announcement.”"
      ],
      [
       72,
       "23:28",
       "You put the ticket back in your pocket.\nWhen you look up, the tea man is looking right at you.\nHe’s still wiping the same glass."
      ]
     ],
     [
      [
       24,
       "23:30",
       "The loudspeaker crackles.\n{Captain (loudspeaker)}“Three passengers came through the turnstile. There are four on board.”"
      ]
     ],
     [
      [
       25,
       "23:30",
       "{Captain (loudspeaker)}“We dock at midnight. Have your tickets ready.”\nA crackle.\n{Captain (loudspeaker)}“Anyone without a ticket stays on the ferry.”"
      ]
     ],
     [
      [
       26,
       "23:31",
       "Your own ticket is nowhere.\nThe one in your pocket is three years old."
      ]
     ],
     [
      [
       27,
       "23:32",
       "The tea man speaks right by your ear.\n{Tea man}“Don’t go out on the aft deck. It’s slippery. A man fell, three years ago.”\nClink. Clink."
      ]
     ]
    ],
    "s": [
     [
      "Go out on the aft deck",
      "2"
     ],
     [
      "Stay inside",
      "3"
     ]
    ]
   },
   "2b": {
    "ad": "Two glasses",
    "k": [
     [
      [
       33,
       "23:38",
       "{You}“What’s your name?”\n{Young Tarık}“Tarık.”\nAs if no one had asked in a long time.\n{Young Tarık}“Do you have your ticket?”"
      ],
      [
       34,
       "23:38",
       "He takes the glove. For a moment his hand touches yours. Ice.\n{Young Tarık}“I’m Tarık. Do you have your ticket?”"
      ]
     ],
     [
      [
       35,
       "23:39",
       "You show him the one from your pocket.\n{Young Tarık}“That one’s my ticket. Someone else took yours.”"
      ]
     ],
     [
      [
       36,
       "23:40",
       "At the foot of the railing there’s a tea glass. Moss has grown inside it.\n{Young Tarık}“Two glasses of tea were brought out that night. This is one of them.”"
      ]
     ],
     [
      [
       37,
       "23:41",
       "{Young Tarık}“I was going to call my mother. I had good news.”\nHe opens his hand. It’s empty.\n{Young Tarık}“Someone asked me for my ticket. In my coat, I said. I wish I hadn’t.”"
      ]
     ],
     [
      [
       38,
       "23:42",
       "A shadow appears in the cabin window. A hat. A suitcase.\nHe’s watching you both."
      ]
     ]
    ],
    "s": [
     [
      "Stay with him",
      "4"
     ],
     [
      "Go in, find the man with the suitcase",
      "5"
     ]
    ]
   },
   "3b": {
    "ad": "The suitcase",
    "k": [
     [
      [
       44,
       "23:38",
       "{You}“What’s in the suitcase?”\n{Suitcase man}“Don’t open it.”\nHe’s almost pleading. He opens the lock himself. His hands are shaking."
      ],
      [
       45,
       "23:38",
       "The lock opens easily. You lift the lid. A hand closes around your wrist.\n{Suitcase man}“If you’d asked, I would have shown you.”"
      ]
     ],
     [
      [
       46,
       "23:39",
       "The suitcase is full of coats.\nAll the same color.\nThey all look like yours."
      ]
     ],
     [
      [
       47,
       "23:40",
       "{Suitcase man}“Three years I’ve been searching. The markets, the junk shops…”\nHe swallows.\n{Suitcase man}“And the coat I was looking for is the one you’re wearing.”"
      ]
     ],
     [
      [
       48,
       "23:41",
       "On the radio they’re reading the lottery numbers.\nAt the counter a glass breaks.\nThe tea man is still smiling."
      ]
     ],
     [
      [
       49,
       "23:42",
       "For the first time, the knitting lady lifts her head. She adjusts the hearing aid in her ear.\n{Knitting lady}“I turn my hearing aid on when the lottery starts on the radio. Ever since that night.”"
      ]
     ]
    ],
    "s": [
     [
      "Talk to the man with the suitcase",
      "5"
     ],
     [
      "Talk to the knitting lady",
      "6"
     ]
    ]
   },
   "4b": {
    "ad": "The tray",
    "k": [
     [
      [
       55,
       "23:48",
       "{You}“Who pushed you?”\nHe doesn’t answer. He’s looking at the door.\nYou look where he is looking."
      ],
      [
       56,
       "23:48",
       "{You}“Do you want your coat?”\n{Young Tarık}“So much. But if you give it to me, I’m the one who gets off. Think about what happens to you.”"
      ]
     ],
     [
      [
       57,
       "23:50",
       "There’s something stiff in the lining of the coat. You open the seam.\nA lottery ticket. A receipt from the tea counter is folded around it."
      ]
     ],
     [
      [
       58,
       "23:51",
       "On the back of the receipt, a number in a hurried hand. The same number as the ticket.\nBelow it: “Jackpot! Sabri.”\nSabri is the tea man’s name. He was the only one who knew Tarık had won. He pushed him into the sea to get the ticket."
      ]
     ],
     [
      [
       59,
       "23:52",
       "{Tea man Sabri}“I told the police I never spoke to that young man. This receipt proves I lied.”\nOne glass on the tray. Beside it, your ticket.\n{Tea man Sabri}“Give me the coat. Take your ticket. We both go home.”"
      ]
     ],
     [
      [
       60,
       "23:54",
       "The fog is lifting. The lights of the pier are getting closer.\nTarık doesn’t ask for anything.\nHe only shivers."
      ]
     ]
    ],
    "s": [
     [
      "Put the coat on Tarık",
      "A"
     ],
     [
      "Give the coat to the tea man",
      "B"
     ]
    ]
   },
   "5b": {
    "ad": "The receipt",
    "k": [
     [
      [
       66,
       "23:48",
       "{You}“Why did you keep silent?”\n{Suitcase man}“I was wearing the dead boy’s coat. Who would have believed me?”\nHe strokes the coats.\n{Suitcase man}“Every Sunday I bought another one. It was never the right one.”"
      ],
      [
       67,
       "23:48",
       "Your finger finds something stiff. The man with the suitcase turns white.\n{Suitcase man}“I wore this coat for a whole night. I never noticed there was something in it.”"
      ]
     ],
     [
      [
       57,
       "23:50",
       "You open the seam.\nA lottery ticket. A receipt from the tea counter is folded around it."
      ]
     ],
     [
      [
       58,
       "23:51",
       "On the back of the receipt, a number in a hurried hand. The same number as the ticket.\nBelow it: “Jackpot! Sabri.”\nSabri is the tea man’s name. He was the only one who knew the young man had won. He pushed him into the sea to get the ticket."
      ]
     ],
     [
      [
       59,
       "23:52",
       "Clink. Clink.\n{Tea man Sabri}“That’s my handwriting on the receipt. I told the police I never spoke to that young man. It proves I lied.”\nYour ticket is on his tray.\n{Tea man Sabri}“Give me the coat. Take your ticket.”"
      ]
     ],
     [
      [
       68,
       "23:54",
       "The man with the suitcase stares at the floor. He’s going to stay silent again.\nYou open the window. The mist clears, and you see your own face in the glass.\nThe pier is getting closer."
      ]
     ]
    ],
    "s": [
     [
      "Give the coat to the tea man",
      "B"
     ],
     [
      "Throw the coat into the sea",
      "C"
     ]
    ]
   },
   "6b": {
    "ad": "Red thread",
    "k": [
     [
      [
       76,
       "23:48",
       "{You}“Is it your son’s?”\n{Knitting lady}“My Tarık’s.”\nShe looks at the glass in the back door. For a long, long time.\n{Knitting lady}“He must be so cold.”"
      ],
      [
       77,
       "23:48",
       "She takes the coat in her lap and buries her face in it. Then she feels along the lining. She frowns.\n{Knitting lady}“This is my Tarık’s coat. But this isn’t my stitching.”"
      ]
     ],
     [
      [
       57,
       "23:50",
       "Together you open the seam in the lining.\nA lottery ticket. A receipt from the tea counter is folded around it."
      ]
     ],
     [
      [
       58,
       "23:51",
       "On the back of the receipt, a number in a hurried hand. The same number as the ticket.\nBelow it: “Jackpot! Sabri.” Sabri is the tea man’s name.\n{Knitting lady}“So that was the good news.”\n{Knitting lady}“He was the only one who knew. He pushed my son.”"
      ]
     ],
     [
      [
       59,
       "23:52",
       "Clink. Clink.\n{Tea man Sabri}“Don’t upset the lady. That’s my handwriting on the receipt. I told the police I never spoke to her son.”\nYour ticket is on his tray.\n{Tea man Sabri}“Give me the coat. Take your ticket.”"
      ]
     ],
     [
      [
       78,
       "23:54",
       "You take the coat back and put it on.\nThe knitting lady ties off the last stitch. This time the sleeves are long enough.\nOn the glass of the back door there’s a wet handprint.\nThe one waiting outside is Tarık. His ticket has been in this coat for three years. He can’t get off without it."
      ]
     ]
    ],
    "s": [
     [
      "Throw the coat into the sea",
      "C"
     ],
     [
      "Bring Tarık to his mother",
      "D"
     ]
    ]
   },
   "A": {
    "ad": "No Ticket",
    "k": [
     [
      [
       79,
       "23:56",
       "You put the coat around his shoulders. You guide his arms into the sleeves. The shivering stops.\n{Young Tarık}“I told you not to.”\nHis breath turns to mist."
      ]
     ],
     [
      [
       80,
       "23:58",
       "The tea man looks at the tray. At your ticket. At you.\nHe drops your ticket into the sea.\n{Tea man Sabri}“You chose.”"
      ]
     ],
     [
      [
       81,
       "00:00",
       "The ferry docks. Tarık takes his ticket out of his pocket. The ticket man tears off the stub.\n{Ticket man}“Welcome.”\nThree passengers get off."
      ]
     ],
     [
      [
       82,
       "00:01",
       "You take a step, too. Your foot lands on the deck.\nAgain. The deck again.\n[1=0]The tea in your glass is still warm. It will always be warm.\n[1=1]The tea man holds out a glass. This time you can’t say no."
      ]
     ],
     [
      [
       83,
       "22:52",
       "A year later. Fog. The turnstile says three.\nYou’re on the aft deck, in nothing but your shirt.\nA passenger looks out through the glass, counting on their fingers.\nThey stop at four. The fourth is you."
      ]
     ]
    ],
    "s": null,
    "son": 1
   },
   "B": {
    "ad": "Cold Tea",
    "k": [
     [
      [
       84,
       "23:56",
       "He takes the coat and hands you your ticket.\nA clean deal.\nHe pulls out the receipt and drops it in the stove. He smiles."
      ]
     ],
     [
      [
       85,
       "23:58",
       "He slips the coat on.\n{Tea man Sabri}“Does it suit me?”\nBehind him stands a young man with wet hair, holding a yellowed ticket.\n{Young man}“Whoever wears this coat can’t leave the ferry without a ticket. Where’s yours?”"
      ]
     ],
     [
      [
       86,
       "00:00",
       "The ferry docks. Tickets are torn. One, two, three.\nThe fourth passenger shows his, too. It’s three years old.\nThe tea man searches his pockets. He never bought a ticket.\nAnyone without a ticket stays on the ferry."
      ]
     ],
     [
      [
       87,
       "00:04",
       "On the pier you look back. The ferry slips into the fog, and the tea man with it.\nThe young man calls out to the knitting lady.\n{Young man}“Mom.”\nHer hearing aid is off. She doesn’t hear.\n[2=0]The man with the suitcase opens his mouth and closes it. Silent again. So are you.\n[2=1]The man with the suitcase looks at his empty palm. Silent again. So are you."
      ]
     ],
     [
      [
       88,
       "09:10",
       "The morning paper: “Tea man missing from last ferry.” No one will ever know why.\n[3=0]The knitting lady is unpicking the sleeves again.\n[3=1]The knitting lady has bought two tickets for next year again.\nOutside your door stands a glass of tea. Ice cold."
      ]
     ]
    ],
    "s": null,
    "son": 1
   },
   "C": {
    "ad": "The Coat Hook",
    "k": [
     [
      [
       89,
       "23:56",
       "You throw the coat out of the window.\nFor a moment it hangs above the fog, as if its arms were open.\nThen it’s gone."
      ]
     ],
     [
      [
       90,
       "23:57",
       "The tea man looks at the sea for a long time. His shoulders drop. He puts your ticket in your palm.\n{Tea man Sabri}“Good. Now we can all forget.”"
      ]
     ],
     [
      [
       91,
       "00:00",
       "The young man on the aft deck looks at you. He isn’t angry.\nThe pier comes alongside. Three tickets, three passengers.\nHis ticket is in the sea."
      ]
     ],
     [
      [
       92,
       "00:03",
       "{Tea man Sabri}“See you next year.”\n[4=0]The loudspeaker crackles.\n[4=0]{Captain (loudspeaker)}“The same passenger couldn’t get off again. Three years, now four.”\n[4=1]You told no one. Now it’s even harder to tell.\nClink. Clink."
      ]
     ],
     [
      [
       93,
       "00:40",
       "You get home. You turn on the light.\nThe coat is on its hook. There’s a pool of water under it.\nThere’s a ticket in the pocket. It’s for next year.\nDecember 31. Last ferry. Next year you’ll be on it again."
      ]
     ]
    ],
    "s": null,
    "son": 1
   },
   "D": {
    "ad": "Two Tickets",
    "k": [
     [
      [
       94,
       "23:55",
       "You open the door. Fog pours into the cabin.\n{You}“Tarık. Your mother is here.”\nThe tea man’s tray falls from his hand."
      ]
     ],
     [
      [
       95,
       "23:56",
       "The knitting lady gets to her feet. She pulls the sweater over his head. The sleeves are just right.\n{Young Tarık}“Mom. I had good news.”\n{Knitting lady}“You told me, dear.”"
      ]
     ],
     [
      [
       96,
       "23:58",
       "You take the old ticket out of the coat pocket and give it to Tarık.\nThe knitting lady puts her second ticket in your palm.\n{Knitting lady}“My son had his own ticket all along. You can have this one.”"
      ]
     ],
     [
      [
       97,
       "00:00",
       "The captain has radioed ahead. Two police officers are waiting on the pier. You hand them the receipt.\n[2=0]{Suitcase man}“I saw it, too. When you asked me earlier, I couldn’t say it.”\n[2=1]{Suitcase man}“I saw it, too. This time I won’t stay silent.”\nFor the first time, the tea man isn’t smiling."
      ]
     ],
     [
      [
       98,
       "00:10",
       "Mother and son walk arm in arm into the fog. On the wet ground there’s only one set of footprints. Yours.\nYou look back at the ferry. The knitting lady is still there by the window.\n[3=0]The empty seat beside her is wet.\n[3=1]Two handprints, side by side, in the mist on the glass.\nShe won’t wake up again. But she isn’t waiting anymore."
      ]
     ]
    ],
    "s": null,
    "son": 1
   }
  },
  "ozet": {
   "A": [
    "The young man on the deck was Tarık. Three years ago he won the jackpot, and Sabri the tea man pushed him into the sea to get the ticket.",
    "On this ferry, whoever has the coat and a ticket gets off. You gave him the coat, with his ticket in the pocket. After three years, he finally got off.",
    "The tea man threw your ticket into the sea. Now you are waiting on the ferry in Tarık’s place."
   ],
   "B": [
    "The coat belonged to the young man, Tarık. Three years ago he won the jackpot, and Sabri the tea man pushed him into the sea to get the ticket.",
    "You gave the tea man the coat and he burned the proof. But now he was wearing the coat, and he had no ticket. So he was the one who stayed on the ferry.",
    "Tarık got off at last. His mother was the knitting lady. She didn’t hear him. You and the man with the suitcase never told anyone the truth."
   ],
   "C": [
    "The coat belonged to the young man, Tarık. Three years ago he won the jackpot, and Sabri the tea man pushed him into the sea to get the ticket.",
    "When you threw away the coat, the proof was gone, and so was Tarık’s ticket. The tea man got away. Tarık stayed on the ferry.",
    "But the coat came back to your home, with next year’s ticket in the pocket. You knew the truth and kept silent, so the journey is yours now."
   ],
   "D": [
    "The coat belonged to Tarık. Three years ago he won the jackpot, and Sabri the tea man pushed him into the sea to get the ticket.",
    "You gave the receipt to the police and the tea man was caught. After three years, Tarık was back with his mother, the knitting lady.",
    "The knitting lady died in her sleep on the ferry that night. It was her spirit walking arm in arm with her son. That’s why the only footprints were yours."
   ]
  }
 }
};
