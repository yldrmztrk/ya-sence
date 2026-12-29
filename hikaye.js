// Ya Sence? - Üst Kat. Metinler burada: tr = Türkçe, en = İngilizce. Satır başındaki [k=d]: yalnız k. kararda d seçildiyse görünür. {Ad}: o satırı kim söylüyor.
const BAS='G1';
// İngilizce yazılı hali çizilmiş resimlerin numaraları. Dosyalar en/NN.jpg. Boşsa Türkçe resim görünür.
const EN_RESIM=[0,4,5,6,16,35,40,44,52,53,55,70,71,76,80];
const HIKAYE={
 "tr": {
  "ad": "Üst Kat",
  "ipucu": {
   "A": "Ya o asansöre hiç binmeseydin?",
   "B": "Ya onu içeri alsaydın?",
   "C": "Ya anahtarı geri verseydin?",
   "D": "Ya kapıyı hiç açmasaydın?"
  },
  "evren": {
   "A": "Bu evrende yukarı çıktın. Şimdi arayan sensin.",
   "B": "Bu evrende kapıyı bırakmadın. Ev sende kaldı. Sır da.",
   "C": "Bu evrende zinciri çözdün. Artık iki kişisiniz.",
   "D": "Bu evrende anahtarı geri verdin. Sen de evine döndün."
  },
  "gercek": [
   "Bir yıl önce, gece üç. Altıncı kattan biri indi ve 9 numaranın kapısını çaldı. Yüzü ev sahibinin yüzüydü. Yalnız saati sağ kolundaydı.",
   "Ev sahibi kapıyı açtı ve kendini dışarıda buldu. Yedek anahtarı almak için asansöre bindi, yukarı çıktı.",
   "Nihat Bey sesleri duyup beşinci kata koştu. Ev sahibi inebilsin diye asansörün kapısını tuttu. Dörde bir dakika vardı.",
   "9 numaranın kapısı açıldı. İçerideki, Nihat Bey’i itti. Saat dört oldu, asansör yok oldu, geriye yalnız boşluk kaldı.",
   "Dördü altı geçe asansörcüyü aradı, adını vermedi. Sonra hepsini unuttu. Halit Bey imzasız tutanağı sakladı. Herkes kaza dedi.",
   "Ev sahibi bir yıl boyunca tavanda yürüdü.",
   "Onu iten ise az önce bu hikâyeyi senin gözünden anlattı."
  ],
  "kisa": {
 "G1": "Nihat Bey bir yıl önce bu gece öldü. Notunda “kaza değildir” yazıyor.",
 "G2": "Nihat Bey’in boş evine bu gece biri girmiş.",
 "G3": "Evine ayağını sürüyen biri girmiş. Halit Bey de ayağını sürüyor.",
 "G4": "Nihat Bey “saati sağ kolunda olana kapıyı açma” yazmıştı. Halit Bey’in saati sağ kolunda.",
 "G5": "Üstünde kat yok ama biri yürüyor. Telefonda arayan da kendi numaran.",
 "2": "Telefondaki ses senin sesin. “Kapıyı açma” diyor.",
 "3": "Kapıdaki, senin sesinle konuşuyor.",
 "2b": "Halit Bey asansörden korkup kaçtı. Aradığın kişi o olmayabilir.",
 "3b": "Halit Bey kaçtı. Kapıdaki sana tıpatıp benziyor.",
 "4": "İçerideki, evin asıl sahibi. Geçen yıl onun yerine sen geçtin. Saat dörtte kapıyı tutan evde, bırakan yukarıda kalacak.",
 "5": "Kapıdaki, evin asıl sahibi. Geçen yıl onun yerine sen geçtin. Saat dörtte kapıyı tutan evde, bırakan yukarıda kalacak.",
 "6": "Bu ev kapıdakinin. Geçen yıl onun yerine geçen sensin.",
 "4b": "Nihat Bey’i iten sendin. Saat dörtte ya sen yukarıda kalacaksın ya o.",
 "5b": "Nihat Bey’i iten sendin. Saat dörtte kapıyı tutan evde, bırakan yukarıda kalacak.",
 "6b": "Nihat Bey’i iten sendin. Oturduğun ev de kapıdakinin."
},
  "sahne": {
   "2": {
    "ad": "Telefonu açtın",
    "k": [
     [
      [
       6,
       "03.02",
       "Önce nefes sesi. Sonra biri tane tane konuşuyor. Ses senin sesin.\n{Telefondaki ses}“Sakın kapıyı açma.”"
      ]
     ],
     [
      [
       7,
       "03.03",
       "{Sen}“Kimsin?”\n{Telefondaki ses}“Kapının zinciri çözük. Git tak.”\n[4=0]Hole çıkıyorsun. Zincir gerçekten çözük, boşta sallanıyor.\n[4=1]Hole çıkıyorsun. Kendi elinle taktığın zincir çözük, boşta sallanıyor."
      ]
     ],
     [
      [
       8,
       "03.04",
       "Zinciri takıyorsun. Parmakların titriyor.\n{Telefondaki ses}“Şimdi çalacak. Üç kere.”"
      ]
     ],
     [
      [
       9,
       "03.05",
       "Tak.\nTak.\nTak."
      ]
     ],
     [
      [
       10,
       "03.06",
       "Gözetleme deliğinden bakıyorsun. Koridor bomboş. Paspasın üstünde ışığı yanan bir telefon duruyor.\n{Telefondaki ses}“Baktın, değil mi?”\nSonra susuyor. Hat hâlâ açık."
      ]
     ]
    ],
    "s": [
     [
      "“Nihat Bey’i kim öldürdü?” de",
      "2b"
     ],
     [
      "Sus, hattı dinle",
      "2b"
     ]
    ]
   },
   "3": {
    "ad": "Telefonu açmadın",
    "k": [
     [
      [
       11,
       "03.03",
       "Açmıyorsun. Yedi kere çalıyor, susuyor.\nAynı anda tavandaki adımlar yeniden başlıyor. Bu kez acelesi var."
      ]
     ],
     [
      [
       12,
       "03.04",
       "Adımlar kapıya doğru gidiyor. Üstte bir kapı açılıyor, bir kapı kapanıyor.\nArdından bir uğultu. Üç haftadır bozuk olan asansör çalışıyor."
      ]
     ],
     [
      [
       13,
       "03.05",
       "Asansör senin katında duruyor.\n[4=0]Zinciri takıyorsun. Tam o anda kapı çalıyor.\n[4=1]Akşam taktığın zincir çözülmüş. Yeniden takıyorsun. Tam o anda kapı çalıyor."
      ]
     ],
     [
      [
       14,
       "03.06",
       "{Kapıdaki}“Benim. Aç.”\nSes senin sesin."
      ]
     ],
     [
      [
       15,
       "03.07",
       "Omzun duvardaki çerçeveye çarpıyor. Taşındığın gün çekilmiş fotoğrafın.\nFotoğrafta saat sol bileğinde.\n[2=0]Nihat Bey’in defterinde de sol yazıyordu.\nSen saati hep sağına takarsın."
      ]
     ]
    ],
    "s": [
     [
      "“Adını söyle” de",
      "3b"
     ],
     [
      "Kapının altından bak",
      "3b"
     ]
    ]
   },
   "4": {
    "ad": "Kapıyı açtın",
    "k": [
     [
      [
       16,
       "03.08",
       "Zinciri çözüyorsun, kapıyı açıyorsun.\nKoridorda kimse yok. Paspastaki telefon seninkinin aynısı. Ekranındaki çatlak bile aynı."
      ]
     ],
     [
      [
       17,
       "03.09",
       "Eğilip alıyorsun. Bir adımın eşiğin dışında.\n{İçerideki}“Açma demiştim.”\nSes telefondan gelmiyor. Hemen arkandan geliyor."
      ]
     ],
     [
      [
       18,
       "03.09",
       "Kapı kapanıyor. İçeride zincir takılıyor.\nSen dışarıdasın. O senin evinde."
      ]
     ],
     [
      [
       19,
       "03.11",
       "{İçerideki}“Açma dersem açacağını biliyordum. Geçen yıl kapımı sen çaldın, ben açtım. Evim sana kaldı, ben yukarıda kaldım. Sen unuttun.”\n{İçerideki}“Asansör saat dörtte kapanır. O anda bu kapıyı tutan evde kalır. Bırakan bir yıl yukarıda kalır.”"
      ]
     ],
     [
      [
       20,
       "03.51",
       "Kırk dakikadır kapıyı açmaya çalışıyorsun. İçerideki, kolu bırakmıyor.\n{İçerideki}“Yedek anahtar yukarıda, mutfak çekmecesinde. Asansör seni bekliyor.”\nAsansörde altıncı katın düğmesi yanıyor. Bina beş katlı."
      ]
     ]
    ],
    "s": [
     [
      "“Nihat Bey’i sen mi ittin?” de",
      "4b"
     ],
     [
      "Halit Bey’e seslen",
      "4b"
     ]
    ]
   },
   "5": {
    "ad": "Kapının iki yanı",
    "k": [
     [
      [
       21,
       "03.10",
       "Kapının iki yanındasınız. Arada üç parmak tahta, bir de zincir var.\nÖbür yandaki seninle aynı anda nefes alıyor."
      ]
     ],
     [
      [
       22,
       "03.14",
       "Kilitte bir anahtar dönüyor. Onda da var.\nKapı zincir gerilene kadar açılıyor. Aralıktan bir göz sana bakıyor.\nSenin gözün."
      ]
     ],
     [
      [
       23,
       "03.20",
       "{Kapıdaki}“Bu binanın bir de altıncı katı var. Yılda bir gece, bir saat açılır. Ben orada yaşıyorum.”\n{Kapıdaki}“Ben de senim.”\n{Kapıdaki}“Geçen yıl oradan inen sendin. Kapımı çaldın, açtım. Evim sana kaldı. Sonra hepsini unuttun.”"
      ]
     ],
     [
      [
       24,
       "03.35",
       "{Kapıdaki}“Asansör saat dörtte kapanır. O anda bu kapıyı tutan evde kalır. Bırakan bir yıl yukarıda kalır.”\nParmakları aralıktan içeri uzanıyor. Buz gibi."
      ]
     ],
     [
      [
       25,
       "03.52",
       "{Kapıdaki}“Zinciri çözmezsen seni anlarım. Ben de çözmezdim.”\nSesi titriyor.\n{Kapıdaki}“Ama ikimizin birden içeride kalmasını hiç denemedik.”"
      ]
     ]
    ],
    "s": [
     [
      "“Nihat Bey’e ne oldu?” de",
      "5b"
     ],
     [
      "Parmaklarına dokun",
      "5b"
     ]
    ]
   },
   "6": {
    "ad": "Fotoğrafa baktın",
    "k": [
     [
      [
       26,
       "03.10",
       "Çerçeveyi lambanın altına tutuyorsun. Yüz senin yüzün.\nAma saçın öbür yana ayrılmış. Kaşındaki iz öbür kaşta."
      ]
     ],
     [
      [
       27,
       "03.16",
       "Buzdolabındaki fotoğraflara koşuyorsun. Tatil, doğum günü, iş yemeği.\nHepsinde saat solda.\nHepsinde ters olan sensin."
      ]
     ],
     [
      [
       28,
       "03.24",
       "Aynanın karşısına geçiyorsun. Aynadaki, fotoğraflardakinin ta kendisi.\nElini göğsüne koyuyorsun.\nKalbin sağda atıyor."
      ]
     ],
     [
      [
       29,
       "03.33",
       "{Kapıdaki}“Fark ettin demek. Geçen yıl bu gece kapıyı çalan sendin. Bu evde ben oturuyordum. Sana kapıyı açtım.”"
      ]
     ],
     [
      [
       30,
       "03.53",
       "{Kapıdaki}“Sen girdin, ben yukarıda kaldım. Sonra unuttun. Bir yıldır tavandan duyduğun bendim.”\nSaat dörtte asansör kapanacak.\nAnahtar avucunda. Bu ev senin değil."
      ]
     ]
    ],
    "s": [
     [
      "“Nihat Bey’i ben mi ittim?” de",
      "6b"
     ],
     [
      "Aynaya dön, hatırla",
      "6b"
     ]
    ]
   },
   "G1": {
    "ad": "Bir yıl önce bu gece",
    "k": [
     [
      [
       51,
       "23.05",
       "Yağmurda eve dönüyorsun. Sokağın başından Nar Apartmanı görünüyor. Bütün pencereler karanlık, biri hariç.\nBeşinci kat. Senin evin.\nSen bakarken ışık sönüyor."
      ]
     ],
     [
      [
       52,
       "23.11",
       "Asansörün kapısında “BOZUK” yazıyor, üç haftadır. Önünde kırmızı bir karanfil var.\nSaatçi Nihat Bey tam bir yıl önce bu gece boşluğa düştü. Herkes kaza dedi."
      ]
     ],
     [
      [
       53,
       "23.12",
       "Posta kutularını boya için sökmüşler. Seninkinin arkasında, duvarda bir zarf sıkışıp kalmış.\nTozlu. Hiç açılmamış. Üstünde “9 numara” yazıyor."
      ]
     ],
     [
      [
       54,
       "23.13",
       "Zarfın içinde bir not var.\n{Nihat Bey’in notu}“Saati sağ kolunda olana kapıyı açma. Başıma bir şey gelirse kaza değildir.”"
      ]
     ],
     [
      [
       55,
       "23.14",
       "Bodrum kapısı gıcırdıyor. Yönetici Halit Bey çıkıyor. Elleri ıslak, belinde bütün dairelerin anahtarları.\n{Yönetici Halit Bey}“Geç kaldın. O elindeki ne?”"
      ]
     ]
    ],
    "s": [
     [
      "Notu göster",
      "G2"
     ],
     [
      "Cebine sakla",
      "G2"
     ]
    ]
   },
   "G2": {
    "ad": "Dördüncü kat",
    "k": [
     [
      [
       56,
       "23.15",
       "Halit Bey okuyor. Yüzünün rengi atıyor.\n{Yönetici Halit Bey}“Eski kağıt bu, atarım.”\nBuruşturup kendi cebine koyuyor. Sonra bir an senin bileğine bakıyor."
      ],
      [
       57,
       "23.15",
       "{Sen}“Fatura.”\nHalit Bey cebindeki kabarıklığa bakıyor. Sonra bileğine.\n{Yönetici Halit Bey}“Bu gece kapını kilitle.”"
      ]
     ],
     [
      [
       58,
       "23.18",
       "Merdivenden çıkıyorsun. Aşağıdan Halit Bey’in adımları geliyor.\nBir ayağını sürüyerek yürüyor. Onu sesinden tanırsın."
      ]
     ],
     [
      [
       59,
       "23.20",
       "Dördüncü kat, yedi numara. Nihat Bey’in evi. Bir yıldır boş, bir yıldır kilitli.\nİçeriden saat sesi geliyor. Bir saat değil. Onlarca."
      ]
     ],
     [
      [
       60,
       "23.21",
       "Kapıya dokunuyorsun. Açık.\nDuvarlar saat dolu. Hepsi tıkırdıyor ama hiçbiri ilerlemiyor. Hepsi dördü gösteriyor."
      ]
     ],
     [
      [
       61,
       "23.22",
       "Tezgâhın lambası yanıyor. Altında açık bir defter.\nTozun üstünde taze parmak izleri var.\nBiri bu gece buradaydı."
      ]
     ]
    ],
    "s": [
     [
      "İçeri gir, deftere bak",
      "G3"
     ],
     [
      "Kapıyı çek, yukarı çık",
      "G3"
     ]
    ]
   },
   "G3": {
    "ad": "Senin evin",
    "k": [
     [
      [
       62,
       "23.24",
       "Son yazı bir yıl öncesinden.\n{Nihat Bey’in defteri}“9 numaranın saatine yeni kayış taktım. Saatini hep sol bileğine takıyor.”\nSonraki sayfa koparılmış."
      ],
      [
       63,
       "23.24",
       "Kapıyı çekiyorsun.\nİçerideki bütün saatler aynı anda susuyor.\nSanki biri nefesini tuttu."
      ]
     ],
     [
      [
       64,
       "23.30",
       "Kendi kapın kilitli. Açıyorsun.\nİçerisi zifiri karanlık.\nIşığı söndüren her kimse, artık burada değil."
      ]
     ],
     [
      [
       65,
       "23.32",
       "Mutfakta bütün çekmeceler çekilmiş. Hiçbir şey eksik değil.\nBiri bir şey aramış. Bulamamış."
      ]
     ],
     [
      [
       66,
       "23.34",
       "Yerde ıslak ayak izleri. Kapıdan mutfağa, mutfaktan kapıya.\nGelen kişi sağ ayağını sürümüş."
      ]
     ],
     [
      [
       67,
       "23.40",
       "Kapı vuruluyor. Delikten bakıyorsun. Halit Bey, elinde fener. Gülümsüyor ama gözü kilitte.\n{Yönetici Halit Bey}“Işığını gördüm. İyi misin?”"
      ]
     ]
    ],
    "s": [
     [
      "“Evime biri girmiş” de",
      "G4"
     ],
     [
      "Sus, evde yokmuş gibi yap",
      "G4"
     ]
    ]
   },
   "G4": {
    "ad": "Varil",
    "k": [
     [
      [
       68,
       "23.42",
       "{Sen}“Evime biri girmiş.”\n{Yönetici Halit Bey}“Olamaz. Bu binada her kapının anahtarı yalnız bende var.”\nBunu duyunca ikiniz de susuyorsunuz. O zaman evine kim girdi?"
      ],
      [
       69,
       "23.42",
       "Nefesini tutuyorsun.\nKilitte bir anahtar yavaşça dönüyor. Duruyor. Geri çekiliyor.\nBiri ayağını sürüyerek uzaklaşıyor."
      ]
     ],
     [
      [
       70,
       "23.50",
       "Paspasa bir kağıt düşürmüş. Asansörün bakım tutanağı.\nÜstündeki tarih, Nihat Bey’in öldüğü gün. İmza yeri boş.\nDemek o gün asansöre kimse bakmamış."
      ]
     ],
     [
      [
       71,
       "00.20",
       "Eski haberi buluyorsun: “Asansör boşluğunda ölüm.”\nCesedi sabah yedide bulmuşlar. Ama asansörcüye gece dörtte haber verilmiş.\nArayan adını söylememiş."
      ]
     ],
     [
      [
       72,
       "00.35",
       "Avluda ateş var. Halit Bey bir varilde kağıt yakıyor.\nGecenin bu saatinde. Yağmurda."
      ]
     ],
     [
      [
       73,
       "00.36",
       "Başını kaldırıyor. Seni görüyor. El sallıyor.\nSaati sağ kolunda."
      ]
     ]
    ],
    "s": [
     [
      "Polisi ara",
      "G5"
     ],
     [
      "Kapıyı zincirle, sabahı bekle",
      "G5"
     ]
    ]
   },
   "G5": {
    "ad": "Saat üç",
    "k": [
     [
      [
       1,
       "03.00",
       "Polisi arıyorsun.\n{Polis}“Nar Apartmanı, dokuz numara mı? Az önce de siz aradınız.”\nOysa sen aramadın. Kapatıyorsun, uyuyakalıyorsun.\nGözünü açtığında oda karanlık."
      ],
      [
       74,
       "03.00",
       "Zinciri taktın, iki kere baktın. Uyuyakalmışsın.\nGözünü açtığında oda karanlık. Neden uyandığını bilmiyorsun."
      ]
     ],
     [
      [
       2,
       "03.00",
       "Bileğindeki saate bakıyorsun. Tam üç.\nBeşinci kat binanın en üstü. Asansör bozuk. Bu saatte buraya kimse çıkmaz."
      ]
     ],
     [
      [
       3,
       "03.01",
       "Sonra tavandan ayak sesi geliyor.\nAğır ağır, bir uçtan öbür uca. Hiç sürünmeden.\nSenin üstünde kat yok."
      ]
     ],
     [
      [
       4,
       "03.02",
       "Adımlar tam yatağının üstünde duruyor.\nTelefonun çalmaya başlıyor."
      ]
     ],
     [
      [
       5,
       "03.02",
       "Arayan numaraya bakıyorsun. Bir daha bakıyorsun.\nArayan numara seninki."
      ]
     ]
    ],
    "s": [
     [
      "Aç",
      "2"
     ],
     [
      "Açma",
      "3"
     ]
    ]
   },
   "2b": {
    "ad": "Fener",
    "k": [
     [
      [
       75,
       "03.06",
       "{Sen}“Nihat Bey’i kim öldürdü?”\nHat uzun uzun susuyor.\n{Telefondaki ses}“Onu öldüren şu an o kapının önünde duruyor.”"
      ],
      [
       76,
       "03.06",
       "Nefesi seninkiyle aynı anda duruyor, aynı anda başlıyor.\nArkasında saat sesleri var. Onlarca."
      ]
     ],
     [
      [
       77,
       "03.07",
       "Merdivende bir ışık beliriyor. Sürünen bir ayak sesi yaklaşıyor.\nHalit Bey elinde fenerle katına çıkıyor.\n[3=0]{Yönetici Halit Bey}“Evime girdiler demiştin. Bakmaya geldim.”\n[3=1]{Yönetici Halit Bey}“Evde olduğunu biliyorum.”"
      ]
     ],
     [
      [
       78,
       "03.07",
       "Feneri asansöre çeviriyor. Üç haftadır bozuk asansörün ışığı yanıyor.\nHalit Bey’in eli ağzına gidiyor. Titriyor.\nKatiller böyle korkar mı?"
      ]
     ],
     [
      [
       79,
       "03.07",
       "{Yönetici Halit Bey}“Geçen yıl da bu asansör kendi kendine çalıştı! Nihat sesi duyup yukarı çıktı ve öldü. Sakın açma!”\nFener elinden düşüyor. Kaçıyor."
      ]
     ],
     [
      [
       80,
       "03.08",
       "{Telefondaki ses}“Duydun. Herkes sana açma diyor.”\nSesinde küçük bir gülümseme var.\nElin çoktan zincire gitmiş."
      ]
     ]
    ],
    "s": [
     [
      "Kapıyı aç, bak",
      "4"
     ],
     [
      "Açma, kapının dibinde bekle",
      "5"
     ]
    ]
   },
   "3b": {
    "ad": "Ense",
    "k": [
     [
      [
       81,
       "03.08",
       "Adını söylüyor. Soyadını, doğduğun sokağı.\n{Kapıdaki}“Şimdi ben sorayım. Çocukken köpeğinin adı neydi?”\nAğzını açıyorsun. Aklına hiçbir şey gelmiyor."
      ],
      [
       82,
       "03.08",
       "Yere yatıyorsun. Kapının altından iki ayakkabı görünüyor. Seninkilerin aynısı.\nAma senin hep sağ tekin aşınır.\nOnun sol teki aşınmış."
      ]
     ],
     [
      [
       83,
       "03.08",
       "Delikten bakıyorsun. Bir ense. Merdivene dönmüş, dinliyor.\nKendi enseni ilk kez görüyorsun.\nAşağıdan ayağını sürüyen biri yaklaşıyor."
      ]
     ],
     [
      [
       84,
       "03.09",
       "[3=0]{Yönetici Halit Bey}“Evime girdiler dedin, geldim.”\n[3=1]{Yönetici Halit Bey}“Evde yoksun sanıyordum.”\nKapıdakini görüyor. Sesi titriyor.\n{Yönetici Halit Bey}“Sen… içeride değil miydin?”\nFenerini düşürüp kaçıyor."
      ]
     ],
     [
      [
       85,
       "03.09",
       "{Kapıdaki}“Korkma, Halit Bey’e dokunmam. Nihat Bey’e de ben dokunmadım.”\nKapının altından bir kağıt kayıyor.\n[2=0]Defterin koparılmış sayfası.\n[2=1]Bir defterden koparılmış."
      ]
     ],
     [
      [
       86,
       "03.09",
       "{Nihat Bey’in defteri}“Geçen yıl bu gece 9 numaranın kapısında birini gördüm. 9 numarada oturanın tıpatıp aynısıydı. Yalnız saati sağ kolundaydı.”\nKağıdı tutan eline bakıyorsun."
      ]
     ]
    ],
    "s": [
     [
      "Kapıdakiyle konuş",
      "5"
     ],
     [
      "Fotoğrafı al, yakından bak",
      "6"
     ]
    ]
   },
   "4b": {
    "ad": "Büyüteç",
    "k": [
     [
      [
       87,
       "03.51",
       "{Sen}“Nihat Bey’i sen mi ittin?”\nUzun bir sessizlik.\n{İçerideki}“Ben asansörün içindeydim. Onu iteni gördüm. Sen de oradaydın.”"
      ],
      [
       88,
       "03.51",
       "Merdiven boşluğuna sesleniyorsun. En dipte bir fener kıpırdıyor.\n{Yönetici Halit Bey}“Geçen yıl da böyle seslenmiştin! Nihat sesini duyup yukarı çıktı, bir daha inmedi!”"
      ]
     ],
     [
      [
       89,
       "03.52",
       "Kabinin eşiğinde bir şey parlıyor. Bir saatçi büyüteci, camı çatlak.\nBir yıldır asansörle birlikte yukarıdaymış. Kimse bulamamış."
      ]
     ],
     [
      [
       90,
       "03.52",
       "Büyüteci bileğine tutuyorsun. Saatin kayışında dört derin çizik var.\nTırnak izi.\nBiri bu bileğe sıkı sıkı tutunmuş."
      ]
     ],
     [
      [
       91,
       "03.53",
       "Ellerin o geceyi hatırlıyor: Nihat Bey’in paltosu, omzu, sonra boşluk.\nNihat Bey’in notu seni uyarmıyordu. Seni anlatıyordu.\nEv sahibi inemesin diye onu iten sendin."
      ]
     ],
     [
      [
       92,
       "03.53",
       "{İçerideki}“Vaktin azalıyor.”\nHalit Bey’den şüphelenmiştin. Onun tek suçu, asansörün bakımını atlayıp bunu saklamaktı. Evine de o bakım kağıdını bulmak için girmişti.\nAsansörün ışığı titremeye başlıyor."
      ]
     ]
    ],
    "s": [
     [
      "Asansöre bin, anahtarı al",
      "A"
     ],
     [
      "Gitme, kapı kolunu bırakma",
      "B"
     ]
    ]
   },
   "5b": {
    "ad": "Tanık",
    "k": [
     [
      [
       93,
       "03.52",
       "{Sen}“Nihat Bey’e ne oldu?”\nParmağı asansörü gösteriyor.\n{Kapıdaki}“Kapısını tutuyordu, ben inebileyim diye. Dörde bir dakika vardı. Biri onu itti. Bu evden çıkan biri.”"
      ],
      [
       94,
       "03.52",
       "Buz gibi. Ama nabzı seninkiyle aynı anda atıyor.\n{Kapıdaki}“Nihat Bey düşerken bana elini uzattı. Yetişemedim.”"
      ]
     ],
     [
      [
       95,
       "03.53",
       "Aralıktan avucunu uzatıyor. İçinde bir saatçi büyüteci var, camı çatlak.\n{Kapıdaki}“Nihat Bey’in büyüteci. Bununla bileğindeki saate bak.”"
      ]
     ],
     [
      [
       90,
       "03.53",
       "Büyüteci bileğine tutuyorsun. Saatin kayışında dört derin çizik var.\nTırnak izi.\nBiri bu bileğe sıkı sıkı tutunmuş."
      ]
     ],
     [
      [
       91,
       "03.53",
       "Ellerin o geceyi hatırlıyor: Nihat Bey’in paltosu, omzu, sonra boşluk.\nNihat Bey’in notu seni uyarmıyordu. Seni anlatıyordu.\nEv sahibi inemesin diye onu iten sendin."
      ]
     ],
     [
      [
       96,
       "03.54",
       "Eşikten içeri bir karanfil itiyor.\n{Kapıdaki}“Bunu asansörün önüne Halit Bey koymuş. Onun tek suçu asansörün bakımını atlamak. Senin evine de o bakım kağıdını bulmak için girdi.”"
      ]
     ]
    ],
    "s": [
     [
      "Zinciri çöz, içeri al",
      "C"
     ],
     [
      "Çözme, dörde kadar dayan",
      "B"
     ]
    ]
   },
   "6b": {
    "ad": "Kayış",
    "k": [
     [
      [
       97,
       "03.53",
       "{Sen}“Nihat Bey’i ben mi ittim?”\nKapının ardındaki cevap vermiyor.\nCevap vermemesi yetiyor."
      ],
      [
       98,
       "03.53",
       "Buğu çekiliyor. Aynadaki bu gece değil, o gece.\nArkanda Nihat Bey asansörün kapısını tutuyor.\n{Nihat Bey}“Bırak evine dönsün. Bu evin sahibi sen değilsin.”"
      ]
     ],
     [
      [
       99,
       "03.53",
       "Saati çıkarıyorsun. Kayışında dört derin çizik var.\nTırnak izi.\nBiri bu bileğe sıkı sıkı tutunmuş."
      ]
     ],
     [
      [
       91,
       "03.53",
       "Ellerin o geceyi hatırlıyor: Nihat Bey’in paltosu, omzu, sonra boşluk.\nNihat Bey’in notu seni uyarmıyordu. Seni anlatıyordu.\nEv sahibi inemesin diye onu iten sendin."
      ]
     ],
     [
      [
       96,
       "03.54",
       "Kapının altından içeri bir karanfil itiliyor.\n{Kapıdaki}“Bunu Halit Bey koymuş. Asansörün bakımını atladı. Nihat Bey onun yüzünden öldü sanıyor. Ona doğruyu kim söyleyecek?”"
      ]
     ],
     [
      [
       100,
       "03.54",
       "Saati geri takıyorsun. Elin kendiliğinden sağa gidiyor.\nKapının altındaki ışık titremeye başlıyor.\nAltı dakikan var."
      ]
     ]
    ],
    "s": [
     [
      "Kapıyı aç, ikiniz de kalın",
      "C"
     ],
     [
      "Anahtarı ona geri ver",
      "D"
     ]
    ]
   },
   "A": {
    "ad": "Arayan",
    "k": [
     [
      [
       31,
       "03.54",
       "Asansör altıncı katta duruyor. Aynı koridor, aynı paspas, aynı 9 numara.\nKapı aralık."
      ]
     ],
     [
      [
       32,
       "03.56",
       "İçerisi senin evin. Çekmecede anahtar yok, yalnız bir defter var.\nSayfalar dolusu çizik. Sayıyorsun: üç yüz altmış beş.\nArka kapakta tek satır: “Onu ittiğini gördüm.”"
      ]
     ],
     [
      [
       33,
       "04.00",
       "Asansörün kapısı kapanıyor. Koşuyorsun.\nAsansörün yerinde düz bir duvar var."
      ]
     ],
     [
      [
       34,
       "03.00",
       "Perdeleri hiç açmıyorsun. Her gece bir çizik atıyorsun.\n[4=0]Bir kere polisi arıyorsun.\n[4=0]{Polis}“Nar Apartmanı, dokuz numara mı? Bekleyin.”\n[4=0]Kimse gelmiyor.\n[4=1]Aşağıda biri her gece zincirini takıyor, iki kere bakıyor.\nÜç yüz altmış beşinci gece, saat üç oluyor."
      ]
     ],
     [
      [
       35,
       "03.02",
       "Telefonu alıyorsun. Kendi numaranı çeviriyorsun.\nUykulu bir nefes. Senin sesin. Ne diyeceğini çok iyi biliyorsun.\n{Sen}“Sakın kapıyı açma.”"
      ]
     ]
    ],
    "son": 1
   },
   "B": {
    "ad": "Saat Dört",
    "k": [
     [
      [
       36,
       "03.58",
       "Kapı kolunu iki elinle tutuyorsun. Öbür yanda da biri tutuyor.\nİkiniz de aynı güçtesiniz."
      ]
     ],
     [
      [
       37,
       "03.59",
       "{Öbür yandaki}“Bırak. Nihat Bey’i kimin ittiğini ikimiz de biliyoruz.”\nSes senin sesin. Bırakmıyorsun."
      ]
     ],
     [
      [
       38,
       "04.00",
       "Saat dört. Asansörün kapısı kapanıyor. Bütün ışıklar sönüyor.\n[2=0]Aşağıda, dördüncü katta bir defter kapanıyor.\n[2=1]Aşağıda, dördüncü katta bütün saatler çalmaya başlıyor.\nKolun öbür ucundaki ağırlık bir anda yok oluyor. Bir yıl daha yukarıda."
      ]
     ],
     [
      [
       39,
       "04.01",
       "Işık geldiğinde evinin holündesin. Yalnızsın. Kapıyı bırakmadın.\nTavanı dinliyorsun.\nSes yok."
      ]
     ],
     [
      [
       40,
       "09.30",
       "Sabah asansörcü defterini gösteriyor.\n{Asansörcü}“Geçen yıl da bozulmuş. Dördü altı geçe haber verilmiş.”\nArayan numara seninki. Oysa Nihat Bey’i sabah yedide bulmuşlardı.\n[1=0]Halit Bey elinde buruşuk notla bileğine bakıyor.\n[1=1]Not hâlâ cebinde. Halit Bey bileğine bakıyor."
      ]
     ]
    ],
    "son": 1
   },
   "C": {
    "ad": "İki Bardak Çay",
    "k": [
     [
      [
       41,
       "03.55",
       "Zincir düşüyor, kapı açılıyor.\nİçeri giriyor. Ayakkabılarını paspasta çıkarıyor, önce sağ tekini.\nSen önce solu çıkarırsın."
      ]
     ],
     [
      [
       42,
       "03.59",
       "Mutfakta karşılıklı oturuyorsunuz. İki bardak çay.\nAynı anda uzanıyorsunuz. Aynı anda vazgeçiyorsunuz.\nNihat Bey’in adını ikiniz de anmıyorsunuz."
      ]
     ],
     [
      [
       43,
       "04.00",
       "Asansörün kapısı kapanıyor. İkiniz de gözlerinizi yumuyorsunuz.\nAçtığında karşındaki sandalye hâlâ dolu.\nBu sırrı artık iki kişi taşıyor."
      ]
     ],
     [
      [
       44,
       "08.00",
       "İşe bir gün sen gidiyorsun, bir gün o.\n[1=0]Halit Bey cebindeki nota dokunuyor.\n[1=1]Notu o gece birlikte yaktınız. Yine de Halit Bey soruyor.\n{Yönetici Halit Bey}“Sen bazı günler solak mısın? Ben solağım, anlarım.”"
      ]
     ],
     [
      [
       45,
       "03.00",
       "Bir yıl sonra aynı anda uyanıyorsunuz. Tavandan ayak sesi geliyor. Bu kez iki kişilik.\n[2=0]Arada bir de tıkırtı var, kurulan bir saat gibi.\n[2=1]Aşağıdaki bütün saatler aynı anda susuyor.\nTelefon çalıyor. Birbirinize bakıyorsunuz.\n{İkiniz}“Ya sence?”"
      ]
     ]
    ],
    "son": 1
   },
   "D": {
    "ad": "Sol Bilek",
    "k": [
     [
      [
       46,
       "03.55",
       "Zinciri çözüyorsun. Kapıda sen varsın, saati sol bileğinde.\nAnahtarı avucuna bırakıyorsun.\nHiçbir şey söylemiyor. Eli titriyor."
      ]
     ],
     [
      [
       47,
       "03.57",
       "Eşikte bir an yan yana duruyorsunuz.\n{Sen}“Kızgın mısın?”\n{Kapıdaki}“Uzun süre kızdım. Sonra yalnızlığa alıştım. Peki Nihat Bey için ne yapacaksın?”\nSusuyorsun."
      ]
     ],
     [
      [
       48,
       "03.59",
       "Asansöre biniyorsun. Altıya basıyorsun. Evinde ışık yanıyor. Onun evinde.\nMasada bıraktığın kağıt duruyor.\n{Senin yazın}“Nihat Bey’i ben ittim. Halit Bey’in suçu yok.”"
      ]
     ],
     [
      [
       49,
       "04.00",
       "Yukarıda da bir 9 numara var. Duvarda da aynı fotoğraf.\nBu fotoğrafta saat sağ bilekte.\nSeninki gibi."
      ]
     ],
     [
      [
       50,
       "06.40",
       "Perdeyi açıyorsun. Şehir orada, ama tersten. Güneş hep battığı yerden doğuyor.\n[3=0]Aşağıda kapı çalıyor. Halit Bey yine bakmaya gelmiş.\n[3=1]Aşağıda kapı çalıyor. Bu kez Halit Bey’e açıyorlar.\nUnutmayacaksın. Ama evindesin."
      ]
     ]
    ],
    "son": 1
   }
  },
  "ozet": {
   "A": [
    "Bir yıl önce yukarıdan inip bu evin sahibinin yerine geçen sendin. Nihat Bey’i asansör boşluğuna iten de sendin. Sonra hepsini unuttun.",
    "Bu gece asansöre bindin. Saat dörtte yol kapandı, yukarıda sen kaldın. Ev sahibi evine döndü.",
    "Şimdi aşağıyı arayan sensin. Hikâyenin başındaki telefon buydu."
   ],
   "B": [
    "Kapıdaki, evin gerçek sahibiydi. Bir yıl önce onun yerine geçen, Nihat Bey’i de asansör boşluğuna iten sendin.",
    "Kapıyı ona bırakmadın. Saat dörtte bir yıl daha yukarıda kaldı.",
    "Ev sende. Ama o gece asansörcüyü senin aradığın kayıtta çıktı. Halit Bey artık senden şüpheleniyor."
   ],
   "C": [
    "Kapıdaki, evin gerçek sahibiydi. Bir yıl önce onun yerine geçen, Nihat Bey’i de asansör boşluğuna iten sendin.",
    "Zinciri çözüp onu içeri aldın. Saat dörtte yol kapandı, ikiniz de bu evde kaldınız.",
    "Dışarıya tek kişi gibi görünüyorsunuz. Suçu ikiniz de biliyor, ikiniz de susuyorsunuz."
   ],
   "D": [
    "Bu ev senin değildi. Bir yıl önce yukarıdan inip sahibinin yerine geçmiştin. Nihat Bey’i asansör boşluğuna iten de sendin.",
    "Anahtarı geri verdin. Suçunu bir kağıda yazıp bıraktın, Halit Bey aklandı.",
    "O evine döndü, sen de altıncı kattaki kendi evine."
   ]
  }
 },
 "en": {
  "ad": "The Top Floor",
  "ipucu": {
   "A": "What if you had never stepped into that elevator?",
   "B": "What if you had let him in?",
   "C": "What if you had given back the key?",
   "D": "What if you had never opened the door?"
  },
  "evren": {
   "A": "In this universe you went up. Now you are the caller.",
   "B": "In this universe you never let go of the door. You kept the home. And the secret.",
   "C": "In this universe you took off the chain. Now there are two of you.",
   "D": "In this universe you gave back the key. And you went home, too."
  },
  "gercek": [
   "One year ago, three in the morning. Someone came down from the sixth floor and knocked at number nine. He had the owner’s face. Only his watch was on the right.",
   "The owner opened the door and found himself locked out. He took the elevator up to get the spare key.",
   "Mr. Nihat heard the voices and ran up to the fifth floor. He held the elevator open so the owner could get off. It was one minute to four.",
   "The door of number nine opened. The one inside pushed Mr. Nihat. The clock struck four, the elevator vanished, and only the empty shaft was left.",
   "At six past four he called the elevator company and gave no name. Then he forgot everything. Mr. Halit hid the unsigned record. Everyone called it an accident.",
   "For a year, the owner walked across the ceiling.",
   "And the one who pushed him has just told you this story through your own eyes."
  ],
  "kisa": {
 "G1": "Mr. Nihat died one year ago tonight. His note says it was no accident.",
 "G2": "Someone has been in Mr. Nihat’s empty apartment tonight.",
 "G3": "Someone who drags one foot has been in your home. Mr. Halit drags one foot, too.",
 "G4": "Mr. Nihat wrote: don’t open the door to anyone with a watch on the right wrist. Mr. Halit’s is on the right.",
 "G5": "There is no floor above you, but someone is walking. And the number calling you is your own.",
 "2": "The voice on the phone is yours. It says don’t open the door.",
 "3": "The one at the door is speaking with your voice.",
 "2b": "Mr. Halit saw the elevator and ran. He may not be the one you’re looking for.",
 "3b": "Mr. Halit ran. The one at the door looks exactly like you.",
 "4": "The one inside is the real owner. Last year you took their place. At four, whoever holds the door keeps the home. Whoever lets go stays upstairs.",
 "5": "The one at the door is the real owner. Last year you took their place. At four, whoever holds the door keeps the home. Whoever lets go stays upstairs.",
 "6": "This home belongs to the one at the door. Last year you took their place.",
 "4b": "You were the one who pushed Mr. Nihat. At four, one of you will be left upstairs.",
 "5b": "You were the one who pushed Mr. Nihat. At four, whoever holds the door keeps the home. Whoever lets go stays upstairs.",
 "6b": "You were the one who pushed Mr. Nihat. And your home belongs to the one at the door."
},
  "sahne": {
   "2": {
    "ad": "You answered",
    "k": [
     [
      [
       6,
       "03:02",
       "First, breathing. Then someone speaks, word by word. The voice is yours.\n{Voice on the phone}“Do not open the door.”"
      ]
     ],
     [
      [
       7,
       "03:03",
       "{You}“Who are you?”\n{Voice on the phone}“The chain is off your door. Go and put it on.”\n[4=0]You step into the hall. The chain really is off, swinging loose.\n[4=1]You step into the hall. The chain you put on yourself is off, swinging loose."
      ]
     ],
     [
      [
       8,
       "03:04",
       "You put the chain on. Your fingers are shaking.\n{Voice on the phone}“Now there’ll be a knock. Three times.”"
      ]
     ],
     [
      [
       9,
       "03:05",
       "Knock.\nKnock.\nKnock."
      ]
     ],
     [
      [
       10,
       "03:06",
       "You look through the peephole. The hallway is empty. On the doormat lies a phone, its screen lit.\n{Voice on the phone}“You looked, didn’t you?”\nThen silence. The line is still open."
      ]
     ]
    ],
    "s": [
     [
      "Say “Who killed Mr. Nihat?”",
      "2b"
     ],
     [
      "Stay quiet and listen",
      "2b"
     ]
    ]
   },
   "3": {
    "ad": "You didn’t answer",
    "k": [
     [
      [
       11,
       "03:03",
       "You don’t answer. It rings seven times and stops.\nAt that moment the footsteps on the ceiling start again. This time they’re in a hurry."
      ]
     ],
     [
      [
       12,
       "03:04",
       "The steps move toward the door. Upstairs, a door opens. A door closes.\nThen a low hum. The elevator that’s been broken for three weeks is running."
      ]
     ],
     [
      [
       13,
       "03:05",
       "The elevator stops on your floor.\n[4=0]You put the chain on. At that very moment, a knock.\n[4=1]The chain you put on last night is off. You put it back. At that very moment, a knock."
      ]
     ],
     [
      [
       14,
       "03:06",
       "{At the door}“It’s me. Open up.”\nIt’s your voice."
      ]
     ],
     [
      [
       15,
       "03:07",
       "Your shoulder hits the frame on the wall. A photo of you, taken the day you moved in.\nIn the photo the watch is on your left wrist.\n[2=0]Mr. Nihat’s ledger said left, too.\nYou always wear it on the right."
      ]
     ]
    ],
    "s": [
     [
      "Say “Tell me your name”",
      "3b"
     ],
     [
      "Look under the door",
      "3b"
     ]
    ]
   },
   "4": {
    "ad": "You opened the door",
    "k": [
     [
      [
       16,
       "03:08",
       "You take off the chain and open the door.\nNo one in the hallway. The phone on the doormat is just like yours. Even the crack in the screen is the same."
      ]
     ],
     [
      [
       17,
       "03:09",
       "You bend down to pick it up. One foot outside.\n{Inside}“I told you not to open it.”\nThe voice isn’t coming from the phone. It’s right behind you."
      ]
     ],
     [
      [
       18,
       "03:09",
       "The door closes. Inside, the chain slides on.\nYou are out here. He is in your home."
      ]
     ],
     [
      [
       19,
       "03:11",
       "{Inside}“I knew that if I said don’t, you would. Last year you knocked, and I opened. You got my home, and I was left upstairs. You forgot.”\n{Inside}“The elevator closes at four. Whoever is holding this door then stays home. Whoever lets go is stuck upstairs for a year.”"
      ]
     ],
     [
      [
       20,
       "03:51",
       "You’ve been trying to open the door for forty minutes. The one inside won’t let go of the handle.\n{Inside}“The spare key is upstairs, in the kitchen drawer. The elevator is waiting for you.”\nIn the elevator, the button for six is lit. The building has five floors."
      ]
     ]
    ],
    "s": [
     [
      "Say “Did you push Mr. Nihat?”",
      "4b"
     ],
     [
      "Call out to Mr. Halit",
      "4b"
     ]
    ]
   },
   "5": {
    "ad": "Both sides of the door",
    "k": [
     [
      [
       21,
       "03:10",
       "You are on two sides of one door. Between you, a few inches of wood and a chain.\nThe one on the other side breathes when you breathe."
      ]
     ],
     [
      [
       22,
       "03:14",
       "A key turns in the lock. He has one too.\nThe door opens until the chain pulls tight. An eye looks at you through the gap.\nYour eye."
      ]
     ],
     [
      [
       23,
       "03:20",
       "{At the door}“This building has a sixth floor, too. It opens one night a year, for one hour. I live there.”\n{At the door}“And I am you.”\n{At the door}“Last year you came down from there. You knocked, and I opened. You got my home. Then you forgot it all.”"
      ]
     ],
     [
      [
       24,
       "03:35",
       "{At the door}“The elevator closes at four. Whoever is holding this door then stays home. Whoever lets go is stuck upstairs for a year.”\nHis fingers reach in through the gap. Ice cold."
      ]
     ],
     [
      [
       25,
       "03:52",
       "{At the door}“If you don’t take off the chain, I’ll understand. I wouldn’t either.”\nHis voice trembles.\n{At the door}“But we’ve never tried both of us staying inside.”"
      ]
     ]
    ],
    "s": [
     [
      "Say “What happened to Mr. Nihat?”",
      "5b"
     ],
     [
      "Touch his fingers",
      "5b"
     ]
    ]
   },
   "6": {
    "ad": "You looked at the photo",
    "k": [
     [
      [
       26,
       "03:10",
       "You hold the frame under the lamp. The face is your face.\nBut the hair is parted on the other side. The scar is on the other eyebrow."
      ]
     ],
     [
      [
       27,
       "03:16",
       "You run to the photos on the fridge. A vacation, a birthday, an office dinner.\nIn every one, the watch is on the left.\nIn every one, you’re the one who’s backwards."
      ]
     ],
     [
      [
       28,
       "03:24",
       "You stand in front of the mirror. The one in the mirror is exactly the one in the photos.\nYou put your hand on your chest.\nYour heart is beating on the right."
      ]
     ],
     [
      [
       29,
       "03:33",
       "{At the door}“So you’ve noticed. A year ago tonight, you were the one who knocked. I was the one living here. I opened the door for you.”"
      ]
     ],
     [
      [
       30,
       "03:53",
       "{At the door}“You went in and I was left upstairs. Then you forgot. For a year, the steps on your ceiling were mine.”\nAt four the elevator will close.\nThe key is in your palm. This home isn’t yours."
      ]
     ]
    ],
    "s": [
     [
      "Say “Did I push Mr. Nihat?”",
      "6b"
     ],
     [
      "Go back to the mirror, remember",
      "6b"
     ]
    ]
   },
   "G1": {
    "ad": "One year ago tonight",
    "k": [
     [
      [
       51,
       "23:05",
       "You’re walking home in the rain. From the end of the street you can see the Nar Building. Every window is dark except one.\nFifth floor. Your place.\nAs you watch, the light goes out."
      ]
     ],
     [
      [
       52,
       "23:11",
       "The sign on the elevator says “OUT OF ORDER”. It has for three weeks. A red carnation lies in front of it.\nMr. Nihat, the watchmaker, fell down the shaft one year ago tonight. Everyone called it an accident."
      ]
     ],
     [
      [
       53,
       "23:12",
       "They’ve taken the mailboxes down to paint. Behind yours, an envelope is stuck in the wall.\nDusty. Never opened. It says “No. 9”."
      ]
     ],
     [
      [
       54,
       "23:13",
       "There’s a note inside the envelope.\n{Mr. Nihat’s note}“Do not open the door to the one who wears his watch on the right. If anything happens to me, it was no accident.”"
      ]
     ],
     [
      [
       55,
       "23:14",
       "The basement door creaks. Mr. Halit, the building manager, steps out. His hands are wet. The keys to every apartment hang from his belt.\n{Mr. Halit, manager}“You’re late. What’s that in your hand?”"
      ]
     ]
    ],
    "s": [
     [
      "Show him the note",
      "G2"
     ],
     [
      "Hide it in your pocket",
      "G2"
     ]
    ]
   },
   "G2": {
    "ad": "The fourth floor",
    "k": [
     [
      [
       56,
       "23:15",
       "Mr. Halit reads it. The color leaves his face.\n{Mr. Halit, manager}“Just old paper. I’ll toss it.”\nHe crumples it into his own pocket. Then, for a second, he looks at your wrist."
      ],
      [
       57,
       "23:15",
       "{You}“Just a bill.”\nMr. Halit looks at the bulge in your pocket. Then at your wrist.\n{Mr. Halit, manager}“Lock your door tonight.”"
      ]
     ],
     [
      [
       58,
       "23:18",
       "You climb the stairs. Mr. Halit’s footsteps follow from below.\nHe drags one foot when he walks. You’d know the sound anywhere."
      ]
     ],
     [
      [
       59,
       "23:20",
       "Fourth floor, number seven. Mr. Nihat’s place. Empty for a year, locked for a year.\nYou can hear a clock inside. Not one clock. Dozens."
      ]
     ],
     [
      [
       60,
       "23:21",
       "You touch the door. It’s open.\nThe walls are covered in clocks. They are all ticking, but not one of them moves on. They all say four."
      ]
     ],
     [
      [
       61,
       "23:22",
       "The lamp on the workbench is lit. Under it, an open ledger.\nThere are fresh fingerprints in the dust.\nSomeone was here tonight."
      ]
     ]
    ],
    "s": [
     [
      "Go in, read the ledger",
      "G3"
     ],
     [
      "Pull the door shut, go upstairs",
      "G3"
     ]
    ]
   },
   "G3": {
    "ad": "Your place",
    "k": [
     [
      [
       62,
       "23:24",
       "The last entry is a year old.\n{Mr. Nihat’s ledger}“Put a new strap on number nine’s watch. Always wears it on the left wrist.”\nThe next page has been torn out."
      ],
      [
       63,
       "23:24",
       "You pull the door shut.\nInside, every clock stops at once.\nAs if someone were holding their breath."
      ]
     ],
     [
      [
       64,
       "23:30",
       "Your own door is locked. You open it.\nPitch black inside.\nWhoever turned off that light isn’t here anymore."
      ]
     ],
     [
      [
       65,
       "23:32",
       "In the kitchen every drawer has been pulled out. Nothing is missing.\nSomeone was looking for something. They didn’t find it."
      ]
     ],
     [
      [
       66,
       "23:34",
       "Wet footprints on the floor. From the door to the kitchen, from the kitchen to the door.\nWhoever it was drags the right foot."
      ]
     ],
     [
      [
       67,
       "23:40",
       "A knock. You look through the peephole. Mr. Halit, holding a flashlight. He’s smiling, but his eyes are on your lock.\n{Mr. Halit, manager}“I saw your light. Are you all right?”"
      ]
     ]
    ],
    "s": [
     [
      "Say “Someone’s been in here”",
      "G4"
     ],
     [
      "Stay quiet, pretend you’re out",
      "G4"
     ]
    ]
   },
   "G4": {
    "ad": "The barrel",
    "k": [
     [
      [
       68,
       "23:42",
       "{You}“Someone’s been in here.”\n{Mr. Halit, manager}“Impossible. I’m the only one with a key to every door in this building.”\nYou both go quiet. Then who was in your home?"
      ],
      [
       69,
       "23:42",
       "You hold your breath.\nA key turns slowly in the lock. Stops. Slides back out.\nSomeone walks away, dragging one foot."
      ]
     ],
     [
      [
       70,
       "23:50",
       "He dropped a paper on the doormat. An elevator maintenance record.\nIt’s dated the day Mr. Nihat died. The signature line is blank.\nNobody checked the elevator that day."
      ]
     ],
     [
      [
       71,
       "00:20",
       "You find the old news story: “Death in elevator shaft.”\nThe body was found at seven in the morning. But the elevator company got a call at four.\nThe caller didn’t leave a name."
      ]
     ],
     [
      [
       72,
       "00:35",
       "There’s a fire in the courtyard. Mr. Halit is burning papers in a barrel.\nAt this hour. In the rain."
      ]
     ],
     [
      [
       73,
       "00:36",
       "He looks up. He sees you. He waves.\nHis watch is on his right wrist."
      ]
     ]
    ],
    "s": [
     [
      "Call the police",
      "G5"
     ],
     [
      "Chain the door, wait for morning",
      "G5"
     ]
    ]
   },
   "G5": {
    "ad": "Three o’clock",
    "k": [
     [
      [
       1,
       "03:00",
       "You call the police.\n{Police}“Nar Building, number nine? You called us just a moment ago.”\nBut you didn’t. You hang up and drift off.\nWhen you open your eyes, the room is dark."
      ],
      [
       74,
       "03:00",
       "You put the chain on and checked it twice. You must have dozed off.\nWhen you open your eyes the room is dark. You don’t know what woke you."
      ]
     ],
     [
      [
       2,
       "03:00",
       "You look at the watch on your wrist. Three o’clock exactly.\nThe fifth floor is the top floor. The elevator is broken. No one comes up here at this hour."
      ]
     ],
     [
      [
       3,
       "03:01",
       "Then you hear footsteps on the ceiling.\nSlow, from one end to the other. No dragging.\nThere is no floor above you."
      ]
     ],
     [
      [
       4,
       "03:02",
       "The steps stop right above your bed.\nYour phone starts to ring."
      ]
     ],
     [
      [
       5,
       "03:02",
       "You look at the caller’s number. You look again.\nIt’s your own."
      ]
     ]
    ],
    "s": [
     [
      "Answer",
      "2"
     ],
     [
      "Don’t answer",
      "3"
     ]
    ]
   },
   "2b": {
    "ad": "The flashlight",
    "k": [
     [
      [
       75,
       "03:06",
       "{You}“Who killed Mr. Nihat?”\nA long, long silence on the line.\n{Voice on the phone}“The one who killed him is standing at that door right now.”"
      ],
      [
       76,
       "03:06",
       "The breathing stops when yours stops. It starts when yours starts.\nBehind it you can hear clocks. Dozens of them."
      ]
     ],
     [
      [
       77,
       "03:07",
       "A light appears on the stairs. A dragging footstep comes closer.\nMr. Halit is coming up with his flashlight.\n[3=0]{Mr. Halit, manager}“You said someone broke in. I came to check.”\n[3=1]{Mr. Halit, manager}“I know you’re home.”"
      ]
     ],
     [
      [
       78,
       "03:07",
       "He turns the flashlight toward the elevator. Three weeks broken, and its light is on.\nMr. Halit’s hand goes to his mouth. He’s trembling.\nDo murderers get this scared?"
      ]
     ],
     [
      [
       79,
       "03:07",
       "{Mr. Halit, manager}“Last year that elevator started by itself, too! Nihat heard it, went up, and died. Don’t open that door!”\nThe flashlight falls from his hand. He runs."
      ]
     ],
     [
      [
       80,
       "03:08",
       "{Voice on the phone}“You heard him. Everyone’s telling you not to open it.”\nThere’s a small smile in that voice.\nYour hand is already on the chain."
      ]
     ]
    ],
    "s": [
     [
      "Open the door and look",
      "4"
     ],
     [
      "Don’t open it, wait right behind it",
      "5"
     ]
    ]
   },
   "3b": {
    "ad": "The back of a head",
    "k": [
     [
      [
       81,
       "03:08",
       "He says your name. Your last name, the street where you were born.\n{At the door}“My turn. What was your dog called when you were a kid?”\nYou open your mouth. Nothing comes."
      ],
      [
       82,
       "03:08",
       "You lie down on the floor. Under the door you can see a pair of shoes. The same as yours.\nBut yours always wear out on the right.\nHis are worn on the left."
      ]
     ],
     [
      [
       83,
       "03:08",
       "You look through the peephole. The back of a head. He’s turned to the stairs, listening.\nIt’s the first time you’ve seen the back of your own head.\nSomeone is coming up from below, dragging one foot."
      ]
     ],
     [
      [
       84,
       "03:09",
       "[3=0]{Mr. Halit, manager}“You said someone broke in, so I came.”\n[3=1]{Mr. Halit, manager}“I thought you were out.”\nHe sees who is at the door. His voice shakes.\n{Mr. Halit, manager}“Weren’t you… inside?”\nHe drops the flashlight and runs."
      ]
     ],
     [
      [
       85,
       "03:09",
       "{At the door}“Don’t worry, I won’t touch Mr. Halit. I never touched Mr. Nihat, either.”\nA sheet of paper slides under the door.\n[2=0]The missing page of the ledger.\n[2=1]Torn out of a ledger."
      ]
     ],
     [
      [
       86,
       "03:09",
       "{Mr. Nihat’s ledger}“A year ago tonight I saw someone at number nine’s door. He looked exactly like the person who lives there. Only his watch was on the right.”\nYou look at the hand holding the page."
      ]
     ]
    ],
    "s": [
     [
      "Talk to the one at the door",
      "5"
     ],
     [
      "Take the photo, look closely",
      "6"
     ]
    ]
   },
   "4b": {
    "ad": "The loupe",
    "k": [
     [
      [
       87,
       "03:51",
       "{You}“Did you push Mr. Nihat?”\nA long silence.\n{Inside}“I was in the elevator. I saw who pushed him. You were there too.”"
      ],
      [
       88,
       "03:51",
       "You call down the stairwell. At the very bottom, a flashlight stirs.\n{Mr. Halit, manager}“You called out like that last year too! Nihat heard you and went up, and he never came back down!”"
      ]
     ],
     [
      [
       89,
       "03:52",
       "Something glints on the elevator’s threshold. A watchmaker’s loupe, its glass cracked.\nIt spent the year upstairs, with the elevator. No one ever found it."
      ]
     ],
     [
      [
       90,
       "03:52",
       "You hold the loupe to your wrist. There are four deep scratches in the watch strap.\nFingernails.\nSomeone held on to this wrist with everything they had."
      ]
     ],
     [
      [
       91,
       "03:53",
       "Your hands remember that night: Mr. Nihat’s coat, his shoulder, then nothing.\nMr. Nihat’s note wasn’t warning you. It was describing you.\nYou pushed him so the owner couldn’t come home."
      ]
     ],
     [
      [
       92,
       "03:53",
       "{Inside}“You’re running out of time.”\nYou suspected Mr. Halit. All he did was skip the elevator’s maintenance and hide it. He broke into your place to find that record.\nThe elevator light begins to flicker."
      ]
     ]
    ],
    "s": [
     [
      "Take the elevator, get the key",
      "A"
     ],
     [
      "Stay, don’t let go of the handle",
      "B"
     ]
    ]
   },
   "5b": {
    "ad": "The witness",
    "k": [
     [
      [
       93,
       "03:52",
       "{You}“What happened to Mr. Nihat?”\nHis finger points at the elevator.\n{At the door}“He was holding it open so I could get off. It was one minute to four. Someone pushed him. Someone who came out of this apartment.”"
      ],
      [
       94,
       "03:52",
       "Ice cold. But the pulse beats exactly with yours.\n{At the door}“Mr. Nihat reached out to me as he fell. I was too late.”"
      ]
     ],
     [
      [
       95,
       "03:53",
       "He holds out his palm through the gap. In it, a watchmaker’s loupe, the glass cracked.\n{At the door}“Mr. Nihat’s loupe. Use it to look at the watch on your wrist.”"
      ]
     ],
     [
      [
       90,
       "03:53",
       "You hold the loupe to your wrist. There are four deep scratches in the watch strap.\nFingernails.\nSomeone held on to this wrist with everything they had."
      ]
     ],
     [
      [
       91,
       "03:53",
       "Your hands remember that night: Mr. Nihat’s coat, his shoulder, then nothing.\nMr. Nihat’s note wasn’t warning you. It was describing you.\nYou pushed him so the owner couldn’t come home."
      ]
     ],
     [
      [
       96,
       "03:54",
       "He pushes a carnation in over the threshold.\n{At the door}“Mr. Halit left this by the elevator. All he’s guilty of is skipping the maintenance. He broke into your place to find that record.”"
      ]
     ]
    ],
    "s": [
     [
      "Take off the chain, let him in",
      "C"
     ],
     [
      "Leave it on, hold out until four",
      "B"
     ]
    ]
   },
   "6b": {
    "ad": "The strap",
    "k": [
     [
      [
       97,
       "03:53",
       "{You}“Did I push Mr. Nihat?”\nThe one behind the door doesn’t answer.\nThat is answer enough."
      ],
      [
       98,
       "03:53",
       "The fog clears. What’s in the mirror isn’t tonight. It’s that night.\nBehind you, Mr. Nihat is holding the elevator door.\n{Mr. Nihat}“Let him go home. You are not the owner of this place.”"
      ]
     ],
     [
      [
       99,
       "03:53",
       "You take off your watch. There are four deep scratches in the strap.\nFingernails.\nSomeone held on to this wrist with everything they had."
      ]
     ],
     [
      [
       91,
       "03:53",
       "Your hands remember that night: Mr. Nihat’s coat, his shoulder, then nothing.\nMr. Nihat’s note wasn’t warning you. It was describing you.\nYou pushed him so the owner couldn’t come home."
      ]
     ],
     [
      [
       96,
       "03:54",
       "A carnation is pushed in under the door.\n{At the door}“Mr. Halit left this. He skipped the elevator’s maintenance. He thinks Mr. Nihat died because of him. Who’s going to tell him the truth?”"
      ]
     ],
     [
      [
       100,
       "03:54",
       "You put the watch back on. Your hand goes to the right all by itself.\nThe light under the door begins to flicker.\nYou have six minutes."
      ]
     ]
    ],
    "s": [
     [
      "Open the door, both of you stay",
      "C"
     ],
     [
      "Give him back the key",
      "D"
     ]
    ]
   },
   "A": {
    "ad": "The Caller",
    "k": [
     [
      [
       31,
       "03:54",
       "The elevator stops at the sixth floor. The same hallway, the same doormat, the same number nine.\nThe door is ajar."
      ]
     ],
     [
      [
       32,
       "03:56",
       "Inside, it’s your home. No key in the drawer, only a notebook.\nPages and pages of tally marks. You count them: three hundred and sixty-five.\nInside the back cover, a single line: “I saw you push him.”"
      ]
     ],
     [
      [
       33,
       "04:00",
       "The elevator door is closing. You run.\nWhere the elevator was, there’s a plain wall."
      ]
     ],
     [
      [
       34,
       "03:00",
       "You never open the curtains. Every night you make one mark.\n[4=0]Once, you call the police.\n[4=0]{Police}“Nar Building, number nine? Please wait.”\n[4=0]No one comes.\n[4=1]Every night, someone below puts the chain on and checks it twice.\nOn the three hundred and sixty-fifth night, it’s three o’clock."
      ]
     ],
     [
      [
       35,
       "03:02",
       "You pick up the phone. You dial your own number.\nA sleepy breath. Your voice. You know exactly what you’re going to say.\n{You}“Do not open the door.”"
      ]
     ]
    ],
    "son": 1
   },
   "B": {
    "ad": "Four O’Clock",
    "k": [
     [
      [
       36,
       "03:58",
       "You’re holding the door handle with both hands. So is someone on the other side.\nYou are exactly as strong as each other."
      ]
     ],
     [
      [
       37,
       "03:59",
       "{The other side}“Let go. We both know who pushed Mr. Nihat.”\nThe voice is yours. You don’t let go."
      ]
     ],
     [
      [
       38,
       "04:00",
       "Four o’clock. The elevator door closes. Every light goes out.\n[2=0]Below, on the fourth floor, a ledger falls shut.\n[2=1]Below, on the fourth floor, every clock begins to strike.\nThe weight on the other end of the handle is suddenly gone. Upstairs, one more year."
      ]
     ],
     [
      [
       39,
       "04:01",
       "When the lights come back you’re in your own hall. Alone. You didn’t let go.\nYou listen to the ceiling.\nNot a sound."
      ]
     ],
     [
      [
       40,
       "09:30",
       "In the morning the elevator man shows you his log.\n{Elevator man}“Broke down last year too. Reported at six minutes past four.”\nThe caller’s number is yours. But they didn’t find Mr. Nihat until seven.\n[1=0]Mr. Halit, the crumpled note in his hand, is looking at your wrist.\n[1=1]The note is still in your pocket. Mr. Halit is looking at your wrist."
      ]
     ]
    ],
    "son": 1
   },
   "C": {
    "ad": "Two Glasses of Tea",
    "k": [
     [
      [
       41,
       "03:55",
       "The chain drops, the door opens.\nHe comes in. He takes off his shoes on the doormat, right one first.\nYou always start with the left."
      ]
     ],
     [
      [
       42,
       "03:59",
       "You sit across from each other in the kitchen. Two glasses of tea.\nYou reach at the same time. You stop at the same time.\nNeither of you says Mr. Nihat’s name."
      ]
     ],
     [
      [
       43,
       "04:00",
       "The elevator door is closing. You both shut your eyes.\nWhen you open them, the chair across from you is still taken.\nNow two people carry this secret."
      ]
     ],
     [
      [
       44,
       "08:00",
       "One day you go to work, the next day he does.\n[1=0]Mr. Halit touches the note in his pocket.\n[1=1]You burned the note together that night. Mr. Halit asks anyway.\n{Mr. Halit, manager}“Are you left-handed on some days? I’m a lefty. I can tell.”"
      ]
     ],
     [
      [
       45,
       "03:00",
       "A year later you both wake at the same moment. Footsteps on the ceiling. Two people’s, this time.\n[2=0]Now and then a ticking, like a clock being wound.\n[2=1]Downstairs, every clock stops at once.\nThe phone rings. You look at each other.\n{Both of you}“Your call?”"
      ]
     ]
    ],
    "son": 1
   },
   "D": {
    "ad": "The Left Wrist",
    "k": [
     [
      [
       46,
       "03:55",
       "You take off the chain. At the door stands you, his watch on the left wrist.\nYou place the key in his palm.\nHe says nothing. His hand is shaking."
      ]
     ],
     [
      [
       47,
       "03:57",
       "For a moment you stand side by side on the threshold.\n{You}“Are you angry?”\n{At the door}“I was, for a long time. Then I got used to being alone. And what will you do about Mr. Nihat?”\nYou don’t answer."
      ]
     ],
     [
      [
       48,
       "03:59",
       "You step into the elevator and press six. The light is on in your home. In his home.\nThe paper you left is on the table.\n{Your note}“I pushed Mr. Nihat. Mr. Halit is not to blame.”"
      ]
     ],
     [
      [
       49,
       "04:00",
       "Upstairs there’s a number nine too. The same photo on the wall.\nIn this photo the watch is on the right wrist.\nLike yours."
      ]
     ],
     [
      [
       50,
       "06:40",
       "You open the curtains. The city is there, but backwards. The sun is rising where it always sets.\n[3=0]Below, a knock at the door. Mr. Halit has come to check again.\n[3=1]Below, a knock at the door. This time they open it for Mr. Halit.\nYou won’t forget. But you are home."
      ]
     ]
    ],
    "son": 1
   }
  },
  "ozet": {
   "A": [
    "A year ago you came down from upstairs and took the owner’s place. You pushed Mr. Nihat down the elevator shaft, too. Then you forgot it all.",
    "Tonight you got into the elevator. At four the way closed and you were left upstairs. The owner went home.",
    "Now you are the one calling down. That was the phone call at the start of the story."
   ],
   "B": [
    "The one at the door was the real owner. A year ago you took his place, and you pushed Mr. Nihat down the elevator shaft.",
    "You didn’t let him have the door. At four he was left upstairs for one more year.",
    "The home is yours. But the log shows it was you who called the elevator company that night. Now Mr. Halit suspects you."
   ],
   "C": [
    "The one at the door was the real owner. A year ago you took his place, and you pushed Mr. Nihat down the elevator shaft.",
    "You took off the chain and let him in. At four the way closed and you both stayed in this home.",
    "To everyone else you look like one person. You both know about the crime, and you both keep silent."
   ],
   "D": [
    "This home wasn’t yours. A year ago you came down from upstairs and took the owner’s place. You pushed Mr. Nihat down the elevator shaft, too.",
    "You gave back the key. You left a written confession, and Mr. Halit was cleared.",
    "He went home, and so did you: to your own place on the sixth floor."
   ]
  }
 }
};
