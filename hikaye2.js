// Ya Sence? - Son Vapur. Metinler: tr = Türkçe, en = İngilizce. Satır başındaki [k=d]: yalnız k. kararda d seçildiyse görünür. Resimler v/NN.jpg, İngilizce yazılı halleri v/en/NN.jpg.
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
   "A": "“Paltonu bana verme,” dedi. Seni kimden koruyordu?",
   "B": "Kanıt sobada yandı. Peki o fişi bir kişi daha okumuştu. Kim?",
   "C": "Arkaya iki bardak çay çıkmıştı. Bir bardak döndü. Öbürü nerede?",
   "D": "Mualla Hanım her yıl iki bilet aldı. Bu gece vapurdan kaç kişi indi?"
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
   "Bir bardak geri döndü. Ama vapur yanaşmış, palto inmişti.",
   "Adam gördüğünü sakladı. Çaycı “Onunla hiç konuşmadım,” dedi. Bir yıl sonra ikramiyenin süresi doldu. Tarık boşuna ölmüştü.",
   "Palto üç yıl bir ambarda bekledi. Sonra bit pazarında, senin elini tuttu."
  ],
  "sahne": {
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
       "Çaycı tepsisini biletinin yanına bırakıyor.\n“Hoş geldin. Palton ıslanmış,” diyor. “Ver, sobanın yanında kurusun.”\nVermiyorsun. “Çay bari al.”"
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
       "“Keyfin bilir,” diyor. Gülümsemesi yerinde duruyor.\nTepsiyi kaldırıp gidiyor.\nTın. Tın. Kaşık bardağa vuruyor."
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
       "“İki yıldır bu vapurdayım,” diyor çaycı büfeden, “böyle sis görmedim.”\nArkasındaki duvarda küçük bir personel fotoğrafı var."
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
       "“Hayır,” diyor. Çok çabuk söylüyor.\n“O palto… nereden?”\nCevabı beklemeden geri dönüyor."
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
       "Yaşlı kadına iyi akşamlar diyorsun.\nBaşını kaldırmıyor. Bir daha söylüyorsun.\nSanki burada değilsin."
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
      "Yaşlı kadının yanına otur",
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
       "Kadın örgüsünü sayıyor: “Bir ters, bir düz.”\nSonra sana bakmadan: “Üç yıldır bitiremedim. Kolları hep kısa kalıyor.”"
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
       "Yeniden sayıyorsun. Yaşlı kadın. Bavullu adam. Sen.\nBir de dışarıdaki.\nTurnike üç demişti."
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
       "Büfenin yanında bir ilan asılı. Biri her yıl yenisini asıyor.\n“31 Aralık gecesi son vapurda kayboldu. Bileni varsa arasın.”\nFotoğrafın üstü ıslanıp akmış. Yalnız palto seçiliyor.\nSenin palton."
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
       "Kaptan köşkünün kapısını vuruyorsun. Kaptan dönmüyor.\n“Biliyorum,” diyor. “Üç yıldır her yılbaşı aynı duyuruyu yapıyorum.”"
      ],
      [
       72,
       "23.28",
       "Bileti cebine geri koyuyorsun.\nBaşını kaldırınca çaycıyla göz göze geliyorsun.\nAynı bardağı siliyor. Demin de onu siliyordu."
      ]
     ],
     [
      [
       24,
       "23.30",
       "Hoparlör cızırdıyor.\n“Turnikeden üç yolcu geçti. Vapurda dört yolcu var.”"
      ]
     ],
     [
      [
       25,
       "23.30",
       "“Gece yarısı yanaşacağız. Herkes biletini göstersin.”\nCızırtı.\n“Bileti olmayan vapurda kalır.”"
      ]
     ],
     [
      [
       26,
       "23.31",
       "Kendi biletin hiçbir yerde yok.\nCebindeki bilet üç yıllık.\nBinerken kapıyı sana kim açmıştı? Hatırlamaya çalışıyorsun."
      ]
     ],
     [
      [
       27,
       "23.32",
       "“Arka güverteye çıkma,” diyor çaycı kulağının dibinde.\n“Kaygandır. Üç yıl önce biri düştü.”\nTın. Tın."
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
       "Dönüp sana bakıyor. Sonra paltona.\n“Nihayet,” diyor."
      ]
     ],
     [
      [
       31,
       "23.36",
       "Bir adım geri atıyorsun.\n“Korkma,” diyor. “Ben yalnız bekliyorum.”\nAyaklarının altı kupkuru. Onun durduğu yerde su birikmiş."
      ]
     ],
     [
      [
       32,
       "23.37",
       "“Paltonu bana verme,” diyor.\n“Ne kadar istersem isteyeyim, verme.”\nDişleri birbirine vuruyor."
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
   "2b": {
    "ad": "İki bardak",
    "k": [
     [
      [
       33,
       "23.38",
       "“Tarık,” diyor.\nSanki uzun zamandır kimse sormamış.\n“Senin biletin var mı?” diyor sonra."
      ],
      [
       34,
       "23.38",
       "Eldiveni alıyor. Bir an elin eline değiyor.\nBuz.\n“Adım Tarık,” diyor. “Senin biletin var mı?”"
      ]
     ],
     [
      [
       35,
       "23.39",
       "Cebindekini gösteriyorsun.\n“O benim,” diyor. “Senin biletin başkasında.”"
      ]
     ],
     [
      [
       36,
       "23.40",
       "Korkuluğun dibinde bir çay bardağı duruyor.\nİçine yosun tutmuş.\n“O gece iki taneydi,” diyor."
      ]
     ],
     [
      [
       37,
       "23.41",
       "“Annemi arayacaktım. Müjdem vardı.”\nAvucunu açıyor. Boş.\n“Bilet paltomda dedim. Keşke demeseydim.”"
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
       "Paltonun yakasında kumaş bir etiket var. Dikişi sökülmüş, sen yeni fark ediyorsun.\n“Kayıp Eşya. 31 Aralık.”\nBiri bu paltoyu bir vapurda bırakmış."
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
   "3b": {
    "ad": "Bavul",
    "k": [
     [
      [
       44,
       "23.38",
       "“Açma,” diyor arkandan. Sesi yalvarıyor.\nKilidi kendi açıyor. Elleri titriyor."
      ],
      [
       45,
       "23.38",
       "Kilit kolay açılıyor. Kapağı kaldırıyorsun.\nBir el bileğini tutuyor.\n“Bana sorsaydın gösterirdim.”"
      ]
     ],
     [
      [
       46,
       "23.39",
       "Bavul palto dolu.\nHepsi aynı renk. Hepsinin düğmesi iri.\nHiçbirinin astarı bordo değil."
      ]
     ],
     [
      [
       47,
       "23.40",
       "“Üç yıldır arıyorum,” diyor. “Pazarları, eskicileri…”\nYutkunuyor.\n“Doğrusu sendeymiş.”"
      ]
     ],
     [
      [
       48,
       "23.41",
       "Radyoda yılbaşı programı başlıyor. Piyango numaraları okunuyor.\nBüfede bir bardak kırılıyor.\nÇaycı hâlâ gülümsüyor."
      ]
     ],
     [
      [
       49,
       "23.42",
       "Yaşlı kadın ilk kez başını kaldırıyor.\nKulağındaki cihazı düzeltiyor.\n“Radyoyu duyunca açarım,” diyor. “O geceden beri.”"
      ]
     ]
    ],
    "s": [
     [
      "Bavullu adamla konuş",
      "5"
     ],
     [
      "Yaşlı kadınla konuş",
      "6"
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
       "“Annem içeride,” diyor. “Cihazını kapatmış, camı duymuyor. Seni de duymamıştır.”\nSen konuşunca ağzından buhar çıkıyor.\nOnunkinden çıkmıyor."
      ]
     ],
     [
      [
       51,
       "23.44",
       "“İçeride üşüyen bir adam vardı,” diyor. “Paltomu ona verdim, birazdan alırım dedim.”\nBaşıyla camdaki şapkalı gölgeyi gösteriyor. “Her yıl geri vermeye geliyor.”"
      ]
     ],
     [
      [
       52,
       "23.45",
       "“Üç yıldır iskeleyi görüyorum. Bilet soruyorlar. Biletim paltomda.”\nGülüyor.\n“Komik, değil mi?”"
      ]
     ],
     [
      [
       53,
       "23.46",
       "“Sen de benim gibi misin?” diye soruyorsun.\n“Ben de öldüm mü?”\nTarık elini senin göğsüne koyuyor. “Hayır,” diyor. “Seninki atıyor.”"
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
   "4b": {
    "ad": "Tepsi",
    "k": [
     [
      [
       55,
       "23.48",
       "Cevap vermiyor.\nKapıya bakıyor.\nSen de onun baktığı yere bakıyorsun."
      ],
      [
       56,
       "23.48",
       "“Çok,” diyor. “Ama verirsen ben inerim.”\n“Sen ne olursun, onu düşün.”"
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
       "Fişin arkasında aceleyle yazılmış bir numara. Biletteki numaranın aynısı.\nAltında: “Büyük ikramiye! Sabri.”\nO gece ona müjdeyi çaycı vermiş."
      ]
     ],
     [
      [
       59,
       "23.52",
       "“Polise onunla hiç konuşmadım demiştim,” diyor çaycı.\nTepside tek bardak var, yanında senin biletin.\n“Paltoyu ver. Biletini al. İkimiz de evimize gidelim.”"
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
   "5": {
    "ad": "Bavullu adam",
    "k": [
     [
      [
       61,
       "23.43",
       "Adı Fikret. Şapkasını dizine koyuyor.\n“O gece bu vapurdaydım,” diyor. “Titriyordum. Bir genç paltosunu bana verdi.”\n[5=0]Bavulu açıyor. İçi palto dolu. “Üç yıldır geri vermek için arıyorum.”"
      ]
     ],
     [
      [
       62,
       "23.44",
       "“Isınınca uyumuşum. Uyandım, iskeledeyiz. İndim.”\n“Palto üstümde kalmış.”"
      ]
     ],
     [
      [
       63,
       "23.45",
       "“Ertesi gün gazetede okudum. Denize düşmüş, dediler.”\n“Paltoyu kayıp eşyaya bıraktım. Kaçtım.”"
      ]
     ],
     [
      [
       64,
       "23.46",
       "“Uyumadan önce bir şey gördüm,” diyor.\nSesini alçaltıyor.\n“Arkaya iki bardak çay çıktı. Bir bardak döndü.”"
      ]
     ],
     [
      [
       65,
       "23.47",
       "Büfeye bakıyorsun. Kimse yok.\nDuvardaki personel fotoğrafı üç yıl öncesinin.\nÇaycı ortada, gülümsüyor. Hani iki yıldır buradaydı?"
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
   "5b": {
    "ad": "Fiş",
    "k": [
     [
      [
       66,
       "23.48",
       "“Palto bendeydi,” diyor. “Kim inanırdı?”\nBavulun kapağını okşuyor.\n“Her pazar bir palto aldım. Hiçbiri o değildi.”"
      ],
      [
       67,
       "23.48",
       "Parmağın bir sertliğe değiyor.\nFikret’in yüzü bembeyaz oluyor.\n“Ben onu bir gece giydim,” diyor. “Hiç fark etmedim.”"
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
       "Fişin arkasında aceleyle yazılmış bir numara. Biletteki numaranın aynısı.\nAltında: “Büyük ikramiye! Sabri.”\nİkramiyenin süresi iki yıl önce dolmuş."
      ]
     ],
     [
      [
       59,
       "23.52",
       "Tın. Tın.\n“Para için değil,” diyor çaycı. “O yazı benim. Polise onunla hiç konuşmadım demiştim.”\nTepside senin biletin var. “Paltoyu ver. Biletini al.”"
      ]
     ],
     [
      [
       68,
       "23.54",
       "Fikret bavuluna sarılmış, yere bakıyor. Yine susacak.\nPencereyi açıyorsun. Buğu çekiliyor, camda kendi yüzün. Baştan beri buradaymışsın.\nDışarıda deniz kapkara. İskele yaklaşıyor."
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
   "6": {
    "ad": "Mualla Hanım",
    "k": [
     [
      [
       69,
       "23.43",
       "“Mualla,” diyor. “Kusura bakma evladım. Cihaz kapalıyken dünyayı duymam.”\nDemek seni bu yüzden duymamış.\nRahat bir nefes alıyorsun."
      ]
     ],
     [
      [
       70,
       "23.44",
       "“Her yılbaşı bu vapura binerim. Hep iki bilet alırım.”\nYanındaki boş yeri düzeltiyor.\n“Biri yolcum için.”"
      ]
     ],
     [
      [
       73,
       "23.45",
       "“Son vapurdan beni aradı. ‘Anne, bir müjdem var,’ dedi.”\n“Sonra hat kesildi.”"
      ]
     ],
     [
      [
       74,
       "23.46",
       "“Arkadan bir ses geliyordu,” diyor. “Üç yıldır kulağımda.”\nKaşığı alıp bardağına vuruyor.\nTın. Tın."
      ]
     ],
     [
      [
       75,
       "23.47",
       "Büfedeki ses de tam o anda duruyor.\nMualla Hanım paltona bakıyor. Yüzü değişiyor.\n“O düğmeyi ben dikmiştim,” diyor."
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
   "6b": {
    "ad": "Kırmızı iplik",
    "k": [
     [
      [
       76,
       "23.48",
       "“Tarık’ımın,” diyor.\nArka kapının camına bakıyor. Uzun uzun.\n“Üşüyordur,” diyor."
      ],
      [
       77,
       "23.48",
       "Paltoyu kucağına alıyor, yüzünü gömüyor.\nSonra astarını yokluyor. Kaşları çatılıyor.\n“Benim dikişim değil bu,” diyor."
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
       "Fişin arkasında aceleyle yazılmış bir numara. Biletteki numaranın aynısı.\nAltında: “Büyük ikramiye! Sabri.”\n“Müjde buymuş,” diyor Mualla Hanım."
      ]
     ],
     [
      [
       59,
       "23.52",
       "Tın. Tın.\n“Teyzeyi üzme,” diyor çaycı. “O yazı benim. Polise onunla hiç konuşmadım demiştim.”\nTepside senin biletin var. “Paltoyu ver. Biletini al.”"
      ]
     ],
     [
      [
       78,
       "23.54",
       "Paltoyu geri alıp giyiyorsun. Çaycı kapıyla arana giriyor.\nMualla Hanım kazağın son ilmeğini atıyor. Kolları bu kez tam.\nArka kapının camında ıslak bir avuç izi var."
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
       "Paltoyu omuzlarına koyuyorsun. Kollarını geçiriyor.\nTitremesi duruyor.\n“Verme demiştim,” diyor. Ağzından buhar çıkıyor."
      ]
     ],
     [
      [
       80,
       "23.58",
       "Çaycı tepsiye bakıyor. Sonra senin biletine. Sonra sana.\nBiletini denize bırakıyor.\n“Sen seçtin,” diyor."
      ]
     ],
     [
      [
       81,
       "00.00",
       "Vapur yanaşıyor. Tarık cebinden biletini çıkarıyor.\nBiletçi kenarını koparıyor. “Hoş geldiniz.”\nÜç yolcu iniyor."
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
       "Paltoyu sırtına geçiriyor. “Yakıştı mı?”\nArkasında ıslak saçlı bir genç duruyor. Elinde sararmış biletiyle.\n“Paltoyu giyen yolcudur,” diyor. “Senin biletin nerede?”"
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
       "İskelede arkana dönüyorsun. Vapur çaycıyla birlikte sise giriyor. Tın. Tın.\n“Anne,” diyor genç, yaşlı kadına. Kadının cihazı kapalı. Duymuyor.\n[2=0]Fikret ağzını açıyor, kapatıyor. Yine sustu.\n[2=1]Fikret boş avucuna bakıyor. Yine sustu.\nSen de susuyorsun."
      ]
     ],
     [
      [
       88,
       "09.10",
       "Sabah gazetesi: “Son vapurun çaycısı kayıp.” Kimse nedenini bilmeyecek.\n[3=0]Mualla Hanım kazağın kollarını yine söküyor.\n[3=1]Mualla Hanım gelecek yıla iki bilet almış.\nKapının önünde bir bardak çay duruyor. Buz gibi."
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
       "Çaycı uzun uzun denize bakıyor. Omuzları gevşiyor.\nBiletini avucuna koyuyor.\n“Aferin,” diyor. “Şimdi hepimiz unuturuz.”"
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
       "“Seneye görüşürüz,” diyor çaycı.\n[4=0]Hoparlör cızırdıyor: “Üç yıl oldu dört,” diyor kaptan, yavaşça.\n[4=1]Kimseye söylemedin. Söylemek artık daha da zor.\nTın. Tın."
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
       "Kapıyı açıyorsun. Sis salona doluyor.\n“Tarık,” diyorsun. “Annen burada.”\nÇaycının tepsisi elinden düşüyor."
      ]
     ],
     [
      [
       95,
       "23.56",
       "Mualla Hanım ayağa kalkıyor. Kazağı başından geçiriyor.\nKolları tam geliyor.\n“Anne,” diyor Tarık. “Bir müjdem vardı.”\n“Söyledin ya evladım.”"
      ]
     ],
     [
      [
       96,
       "23.58",
       "Paltonun cebinden eski bileti alıp Tarık’a veriyorsun.\nMualla Hanım ikinci biletini senin avucuna koyuyor.\n“Onunki varmış,” diyor. “Bu senin.”"
      ]
     ],
     [
      [
       97,
       "00.00",
       "Kaptan telsizle haber vermiş. İskelede iki polis var. Fişi uzatıyorsun.\n[2=0]“Ben de gördüm,” diyor Fikret. “O gün sorduğunda söyleyemedim.”\n[2=1]“Ben de gördüm,” diyor Fikret. Bu kez susmuyor.\nÇaycı ilk kez gülümsemiyor."
      ]
     ],
     [
      [
       98,
       "00.10",
       "Ana oğul kol kola siste yürüyor. Islak yerde tek kişilik ayak izi var. Seninki.\nDönüp vapura bakıyorsun. Mualla Hanım hâlâ pencerenin yanında. Örgüsü dizinden düşmüş.\n[3=0]Yanındaki boş yer ıslak.\n[3=1]Camın buğusunda iki el izi yan yana.\nBir daha uyanmayacak. Ama artık beklemiyor."
      ]
     ]
    ],
    "s": null,
    "son": 1
   }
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
   "A": "“Don’t give me the coat,” he said. Who was he protecting you from?",
   "B": "The proof burned in the stove. But one other person had read that receipt. Who?",
   "C": "Two glasses of tea went out to the back. One came back. Where is the other?",
   "D": "Mrs. Mualla bought two tickets every year. How many people got off the ferry tonight?"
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
   "One glass came back. But the ferry had docked, and the coat had already gone ashore.",
   "The man kept what he saw to himself. The tea man said, “I never spoke to him.” A year later the prize expired. Tarık had died for nothing.",
   "For three years the coat waited in a storeroom. Then, at a flea market, it took your hand."
  ],
  "sahne": {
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
       "The tea man sets his tray down next to your ticket.\n“Welcome aboard. Your coat’s wet,” he says. “Give it here, I’ll dry it by the stove.”\nYou don’t. “Some tea, at least.”"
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
       "“Suit yourself,” he says. His smile stays where it is.\nHe picks up his tray and goes.\nClink. Clink. A spoon against a glass."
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
       "“Two years I’ve worked this ferry,” the tea man says from his counter, “and I’ve never seen fog like this.”\nOn the wall behind him hangs a small photo of the crew."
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
       "“No,” he says. Much too quickly.\n“That coat… where did you get it?”\nHe turns back before you can answer."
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
       "You say good evening to the old woman.\nShe doesn’t look up. You say it again.\nAs if you weren’t here."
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
      "Sit down beside the old woman",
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
       "She’s counting stitches. “Knit one, purl one.”\nThen, without looking at you: “Three years and I can’t finish it. The sleeves always come out short.”"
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
       "You count again. The old woman. The man with the suitcase. You.\nAnd the one outside.\nThe turnstile said three."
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
       "There’s a notice beside the counter. Someone puts up a new one every year.\n“Missing since the last ferry on December 31. If you know anything, please call.”\nThe photo has run in the damp. Only the coat is clear.\nYour coat."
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
       "You knock at the wheelhouse door. The captain doesn’t turn around.\n“I know,” he says. “Three years now, every New Year’s Eve, I make the same announcement.”"
      ],
      [
       72,
       "23:28",
       "You put the ticket back in your pocket.\nWhen you look up, the tea man is looking right at you.\nHe’s wiping a glass. The same glass as before."
      ]
     ],
     [
      [
       24,
       "23:30",
       "The loudspeaker crackles.\n“Three passengers came through the turnstile. There are four on board.”"
      ]
     ],
     [
      [
       25,
       "23:30",
       "“We dock at midnight. Have your tickets ready.”\nA crackle.\n“Anyone without a ticket stays on the ferry.”"
      ]
     ],
     [
      [
       26,
       "23:31",
       "Your own ticket is nowhere.\nThe one in your pocket is three years old.\nWho opened the gate for you tonight? You try to remember."
      ]
     ],
     [
      [
       27,
       "23:32",
       "“Don’t go out on the aft deck,” says the tea man, right by your ear.\n“It’s slippery. A man fell, three years ago.”\nClink. Clink."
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
       "He turns and looks at you. Then at the coat.\n“At last,” he says."
      ]
     ],
     [
      [
       31,
       "23:36",
       "You take a step back.\n“Don’t be afraid,” he says. “I’m only waiting.”\nThe boards under your feet are dry. Where he stands, there’s a pool of water."
      ]
     ],
     [
      [
       32,
       "23:37",
       "“Don’t give me the coat,” he says.\n“However much I ask for it, don’t.”\nHis teeth are chattering."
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
   "2b": {
    "ad": "Two glasses",
    "k": [
     [
      [
       33,
       "23:38",
       "“Tarık,” he says.\nAs if no one had asked in a long time.\nThen: “Do you have your ticket?”"
      ],
      [
       34,
       "23:38",
       "He takes the glove. For a moment his hand touches yours.\nIce.\n“I’m Tarık,” he says. “Do you have your ticket?”"
      ]
     ],
     [
      [
       35,
       "23:39",
       "You show him the one from your pocket.\n“That one’s mine,” he says. “Someone else has yours.”"
      ]
     ],
     [
      [
       36,
       "23:40",
       "At the foot of the railing there’s a tea glass.\nMoss has grown inside it.\n“There were two of them that night,” he says."
      ]
     ],
     [
      [
       37,
       "23:41",
       "“I was going to call my mother. I had good news.”\nHe opens his hand. It’s empty.\n“I said the ticket was in my coat. I wish I hadn’t.”"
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
       "There’s a cloth label inside the collar. The stitching has come loose. You’ve only just noticed it.\n“Lost Property. December 31.”\nSomeone left this coat on a ferry."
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
   "3b": {
    "ad": "The suitcase",
    "k": [
     [
      [
       44,
       "23:38",
       "“Don’t,” he says behind you. He’s almost pleading.\nHe opens the lock himself. His hands are shaking."
      ],
      [
       45,
       "23:38",
       "The lock opens easily. You lift the lid.\nA hand closes around your wrist.\n“If you’d asked, I would have shown you.”"
      ]
     ],
     [
      [
       46,
       "23:39",
       "The suitcase is full of coats.\nAll the same color. All with big buttons.\nNot one has a burgundy lining."
      ]
     ],
     [
      [
       47,
       "23:40",
       "“Three years I’ve been searching,” he says. “The markets, the junk shops…”\nHe swallows.\n“And you had the right one.”"
      ]
     ],
     [
      [
       48,
       "23:41",
       "On the radio, the New Year’s show begins. They’re reading the lottery numbers.\nAt the counter a glass breaks.\nThe tea man is still smiling."
      ]
     ],
     [
      [
       49,
       "23:42",
       "For the first time, the old woman lifts her head.\nShe adjusts the hearing aid in her ear.\n“I turn it on when the radio starts,” she says. “Ever since that night.”"
      ]
     ]
    ],
    "s": [
     [
      "Talk to the man with the suitcase",
      "5"
     ],
     [
      "Talk to the old woman",
      "6"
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
       "“My mother’s inside,” he says. “Her hearing aid is off. She can’t hear me at the window. She won’t have heard you, either.”\nWhen you speak, your breath turns to mist.\nHis doesn’t."
      ]
     ],
     [
      [
       51,
       "23:44",
       "“There was a man inside, freezing,” he says. “I gave him my coat. I said I’d be back for it in a minute.”\nHe nods at the shadow in the hat. “He comes every year to give it back.”"
      ]
     ],
     [
      [
       52,
       "23:45",
       "“For three years I’ve seen the pier. They ask for my ticket. My ticket’s in my coat.”\nHe laughs.\n“Funny, isn’t it?”"
      ]
     ],
     [
      [
       53,
       "23:46",
       "“Are you like me?” you ask.\n“Am I dead, too?”\nTarık lays his hand on your chest. “No,” he says. “Yours is beating.”"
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
   "4b": {
    "ad": "The tray",
    "k": [
     [
      [
       55,
       "23:48",
       "He doesn’t answer.\nHe’s looking at the door.\nYou look where he is looking."
      ],
      [
       56,
       "23:48",
       "“So much,” he says. “But if you give it to me, I’m the one who gets off.”\n“Think about what happens to you.”"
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
       "On the back of the receipt, a number in a hurried hand. The same number as the ticket.\nBelow it: “Jackpot! Sabri.”\nSo it was the tea man who gave him the good news that night."
      ]
     ],
     [
      [
       59,
       "23:52",
       "“I told the police I never spoke to him,” says the tea man.\nOne glass on the tray. Beside it, your ticket.\n“Give me the coat. Take your ticket. We both go home.”"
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
   "5": {
    "ad": "The man with the suitcase",
    "k": [
     [
      [
       61,
       "23:43",
       "His name is Fikret. He puts his hat on his knee.\n“I was on this ferry that night,” he says. “I was shivering. A young man gave me his coat.”\n[5=0]He opens the suitcase. It’s full of coats. “I’ve been searching for three years, to give it back.”"
      ]
     ],
     [
      [
       62,
       "23:44",
       "“Once I was warm, I fell asleep. I woke up and we were at the pier. I got off.”\n“I still had the coat on.”"
      ]
     ],
     [
      [
       63,
       "23:45",
       "“I read it in the paper the next day. Fell overboard, they said.”\n“I left the coat at lost property. And I ran.”"
      ]
     ],
     [
      [
       64,
       "23:46",
       "“Before I fell asleep, I saw something,” he says.\nHe lowers his voice.\n“Two glasses of tea went out to the back. One glass came back.”"
      ]
     ],
     [
      [
       65,
       "23:47",
       "You look at the counter. No one there.\nThe crew photo on the wall is three years old.\nThere’s the tea man in the middle, smiling. Two years on this ferry, didn’t he say?"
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
   "5b": {
    "ad": "The receipt",
    "k": [
     [
      [
       66,
       "23:48",
       "“I had the coat,” he says. “Who would have believed me?”\nHe strokes the coats in the suitcase.\n“Every Sunday I bought another one. It was never the right one.”"
      ],
      [
       67,
       "23:48",
       "Your finger finds something stiff.\nFikret turns white.\n“I wore it for a whole night,” he says. “I never noticed.”"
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
       "On the back of the receipt, a number in a hurried hand. The same number as the ticket.\nBelow it: “Jackpot! Sabri.”\nThe prize expired two years ago."
      ]
     ],
     [
      [
       59,
       "23:52",
       "Clink. Clink.\n“It’s not about the money,” says the tea man. “That’s my handwriting. I told the police I never spoke to him.”\nYour ticket is on his tray. “Give me the coat. Take your ticket.”"
      ]
     ],
     [
      [
       68,
       "23:54",
       "Fikret hugs his suitcase and stares at the floor. He’s going to stay silent again.\nYou open the window. The mist clears, and there’s your own face in the glass. You were here all along.\nOutside, the sea is pitch black. The pier is getting closer."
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
   "6": {
    "ad": "Mrs. Mualla",
    "k": [
     [
      [
       69,
       "23:43",
       "“Mualla,” she says. “Forgive me, dear. With my hearing aid off, the world goes silent.”\nSo that’s why she didn’t hear you.\nYou breathe out."
      ]
     ],
     [
      [
       70,
       "23:44",
       "“I take this ferry every New Year’s Eve. I always buy two tickets.”\nShe smooths the empty seat beside her.\n“One is for my passenger.”"
      ]
     ],
     [
      [
       73,
       "23:45",
       "“He called me from the last ferry. ‘Mom, I have good news,’ he said.”\n“Then the line went dead.”"
      ]
     ],
     [
      [
       74,
       "23:46",
       "“There was a sound behind him,” she says. “I’ve been hearing it for three years.”\nShe picks up her spoon and taps the glass.\nClink. Clink."
      ]
     ],
     [
      [
       75,
       "23:47",
       "At that very moment, the sound at the counter stops.\nMrs. Mualla looks at your coat. Her face changes.\n“I sewed that button on,” she says."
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
   "6b": {
    "ad": "Red thread",
    "k": [
     [
      [
       76,
       "23:48",
       "“My Tarık’s,” she says.\nShe looks at the glass in the back door. For a long, long time.\n“He must be so cold,” she says."
      ],
      [
       77,
       "23:48",
       "She takes the coat in her lap and buries her face in it.\nThen she feels along the lining. She frowns.\n“This isn’t my stitching,” she says."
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
       "On the back of the receipt, a number in a hurried hand. The same number as the ticket.\nBelow it: “Jackpot! Sabri.”\n“So that was the good news,” says Mrs. Mualla."
      ]
     ],
     [
      [
       59,
       "23:52",
       "Clink. Clink.\n“Don’t upset the lady,” says the tea man. “That’s my handwriting. I told the police I never spoke to him.”\nYour ticket is on his tray. “Give me the coat. Take your ticket.”"
      ]
     ],
     [
      [
       78,
       "23:54",
       "You take the coat back and put it on. The tea man steps between you and the door.\nMrs. Mualla ties off the last stitch. This time the sleeves are long enough.\nOn the glass of the back door there’s a wet handprint."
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
       "You put the coat around his shoulders. You guide his arms into the sleeves.\nThe shivering stops.\n“I told you not to,” he says. His breath turns to mist."
      ]
     ],
     [
      [
       80,
       "23:58",
       "The tea man looks at the tray. At your ticket. At you.\nHe drops your ticket into the sea.\n“You chose,” he says."
      ]
     ],
     [
      [
       81,
       "00:00",
       "The ferry docks. Tarık takes his ticket out of his pocket.\nThe ticket man tears off the stub. “Welcome.”\nThree passengers get off."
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
       "He slips the coat on. “Does it suit me?”\nBehind him stands a young man with wet hair, holding a yellowed ticket.\n“Whoever wears the coat is the passenger,” he says. “Where’s your ticket?”"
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
       "On the pier you look back. The ferry slips into the fog, and the tea man with it. Clink. Clink.\n“Mom,” the young man says to the old woman. Her hearing aid is off. She doesn’t hear.\n[2=0]Fikret opens his mouth and closes it. Silent again.\n[2=1]Fikret looks at his empty palm. Silent again.\nYou are silent, too."
      ]
     ],
     [
      [
       88,
       "09:10",
       "The morning paper: “Tea man missing from last ferry.” No one will ever know why.\n[3=0]Mrs. Mualla is unpicking the sleeves again.\n[3=1]Mrs. Mualla has bought two tickets for next year.\nOutside your door stands a glass of tea. Ice cold."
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
       "The tea man looks at the sea for a long time. His shoulders drop.\nHe puts your ticket in your palm.\n“Good,” he says. “Now we can all forget.”"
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
       "“See you next year,” says the tea man.\n[4=0]The loudspeaker crackles. “Three years, now four,” says the captain, slowly.\n[4=1]You told no one. Now it’s even harder to tell.\nClink. Clink."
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
       "You open the door. Fog pours into the cabin.\n“Tarık,” you say. “Your mother is here.”\nThe tea man’s tray falls from his hand."
      ]
     ],
     [
      [
       95,
       "23:56",
       "Mrs. Mualla gets to her feet. She pulls the sweater over his head.\nThe sleeves are just right.\n“Mom,” says Tarık. “I had good news.”\n“You told me, dear.”"
      ]
     ],
     [
      [
       96,
       "23:58",
       "You take the old ticket out of the coat pocket and give it to Tarık.\nMrs. Mualla puts her second ticket in your palm.\n“He had his all along,” she says. “This one is yours.”"
      ]
     ],
     [
      [
       97,
       "00:00",
       "The captain has radioed ahead. Two police officers are waiting on the pier. You hand them the receipt.\n[2=0]“I saw it, too,” says Fikret. “When you asked me earlier, I couldn’t say it.”\n[2=1]“I saw it, too,” says Fikret. This time he doesn’t stay silent.\nFor the first time, the tea man isn’t smiling."
      ]
     ],
     [
      [
       98,
       "00:10",
       "Mother and son walk arm in arm into the fog. On the wet ground there’s only one set of footprints. Yours.\nYou look back at the ferry. Mrs. Mualla is still there by the window. Her knitting has slipped from her lap.\n[3=0]The empty seat beside her is wet.\n[3=1]Two handprints, side by side, in the mist on the glass.\nShe won’t wake up again. But she isn’t waiting anymore."
      ]
     ]
    ],
    "s": null,
    "son": 1
   }
  }
 }
};
