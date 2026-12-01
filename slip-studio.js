{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const EMAIL='info@itrea.it';
const T={
it:{title:'ITREA – Ciabatte per hotel',navGal:'Foto',navColl:'Collezione',navPers:'Personalizza',navQuote:'Preventivo',navContact:'Contatti',catT:'Catalogo ciabatte 2026',catDl:'Scarica il PDF',catErr:'Lo scaricamento non è disponibile qui: aprite il sito da un browser o da un computer.',listTitle:'Lista preventivo',
heroH1:'Ciabatte per ospiti · Collezione 2026',heroP:'Per hotel, B&B e spa, con il vostro logo. Fornitura all’ingrosso.',heroCta:'Scopri la collezione',pdf:'Catalogo PDF',
heroQuote:'La prima cosa che tocca il piede dell’ospite è la <em>prima firma</em> del vostro hotel.',
galLabel:'Foto',galH2:'Accoglienza, <em>dal primo passo.</em>',
collLabel:'Collezione 2026',collH2:'Tredici modelli, <em>cinque collezioni.</em>',collP:'Scegliete il modello, al resto pensa l’e-mail precompilata.',all:'Tutti',
terms:'',
model:'Modello',bQuote:'Richiedi preventivo',bAdd:'+ Lista',bAdded:'In lista ✓',
rFab:'Tessuto',rUp:'Tomaia',rSole:'Suola',rProd:'Produzione',rUse:'Uso',rType:'Tipo',
persLabel:'Personalizza',persH2:'Tre scelte <em>e la ciabatta è vostra.</em>',
o1h:'Il vostro logo',o1a:'<b>Ricamo</b> soprattutto sui modelli a doppia piega, in spugna e velluto.',o1b:'<b>Stampa</b> fino a 4 colori, su tutta la cartella Pantone+ Solid Coated.',
o2h:'Il colore',o2a:'<b>A magazzino:</b> blu royal, nero e grigio.',o2b:'Altri colori e tessuti su richiesta, con contratto annuale.',
o3h:'La confezione',o3a:'<b>Busta in TNT:</b> elegante, resiste agli strappi e l’ospite può usarla per spolverare le scarpe.',o3b:'<b>Cellophane:</b> la confezione standard, più economica.',
stock:'a magazzino',onreq:'su richiesta',
qLabel:'Preventivo',qH2:'Preventivo <em>in tre passi</em>',
s1h:'Scegliete il modello',s1p:'Indicate codice e quantità dalla collezione.',s2h:'Personalizzatelo',s2p:'Logo, colore del tessuto e confezione.',s3h:'Inviate la richiesta',s3p:'L’e-mail si apre già compilata: vi rispondiamo con il preventivo.',
qCta1:'Vai alla collezione',qCta2:'Apri la lista preventivo',
cLabel:'Contatti',cH2:'Hai dubbi? <em>Raccontaci la tua struttura.</em>',cP:'Ti aiuteremo a trovare la soluzione più adatta.',cMail:'E-mail',cPhone:'Telefono',footP:'Ciabatte per ospiti all’ingrosso per strutture ricettive',
dYour:'I vostri dati',fProp:'Struttura',fCity:'Città',fPerson:'Referente',fPhone:'Telefono',fNotes:'Note',phProp:'Nome dell’hotel o B&B',phNotes:'Numero di camere, spa, tempi di consegna…',lQty:'Paia',phQty:'es. 1000',dSend:'Invia la richiesta via email',copy:'Copia il messaggio',copied:'Copiato ✓',close:'Chiudi',remove:'Togli',
empty:'La lista è vuota. Premete «+ Lista» sui modelli che vi interessano: riceverete un unico preventivo.',m1:'modello',mN:'modelli',
toast:'Si apre la vostra e-mail con il messaggio già pronto. Non si è aperta? Copiate il testo e inviatelo a <b>info@itrea.it</b>.',
mSubj:'Richiesta preventivo',mHi:'Buongiorno ITREA,',mOne:'vorrei ricevere un preventivo per il seguente modello:',mMany:'vorrei ricevere un preventivo per i seguenti modelli:',mThanks:'Grazie,',mQty:'Quantità (paia)',mCol:'Colore del tessuto',mPack:'Confezione (TNT o cellophane)',mLogo:'Logo (ricamo o stampa)'},
en:{title:'ITREA – Hotel slippers',navGal:'Photos',navColl:'Collection',navPers:'Customise',navQuote:'Quote',navContact:'Contact',catT:'Slipper catalogue 2026 (Italian)',catDl:'Download the PDF',catErr:'Downloading isn’t available here: open the site in a browser or on a computer.',listTitle:'Quote list',
heroH1:'Guest slippers · 2026 Collection',heroP:'For hotels, B&Bs and spas, with your logo. Wholesale supply.',heroCta:'Explore the collection',pdf:'PDF catalogue (Italian)',
heroQuote:'The first thing that touches your guest’s feet is your hotel’s <em>first signature.</em>',
galLabel:'Photos',galH2:'Hospitality, <em>from the very first step.</em>',
collLabel:'2026 Collection',collH2:'Thirteen models, <em>five collections.</em>',collP:'Choose the model; the pre-filled email takes care of the rest.',all:'All',
terms:'',
model:'Model',bQuote:'Request a quote',bAdd:'+ List',bAdded:'In list ✓',
rFab:'Fabric',rUp:'Upper',rSole:'Sole',rProd:'Production',rUse:'Use',rType:'Type',
persLabel:'Customise',persH2:'Three choices, <em>and the slipper is yours.</em>',
o1h:'Your logo',o1a:'<b>Embroidery</b> mainly on double-fold models, in terry and velvet.',o1b:'<b>Print</b> in up to 4 colours, across the full Pantone+ Solid Coated range.',
o2h:'The colour',o2a:'<b>In stock:</b> royal blue, black and grey.',o2b:'Other colours and fabrics on request, with an annual contract.',
o3h:'The packaging',o3a:'<b>Non-woven pouch:</b> elegant, tear-resistant, and guests can use it to dust their shoes.',o3b:'<b>Cellophane:</b> the standard, more economical packaging.',
stock:'in stock',onreq:'on request',
qLabel:'Quote',qH2:'Quote <em>in three steps</em>',
s1h:'Choose the model',s1p:'Give the code and quantity from the collection.',s2h:'Customise it',s2p:'Logo, fabric colour and packaging.',s3h:'Send the request',s3p:'The email opens already filled in: we reply with your quote.',
qCta1:'Go to the collection',qCta2:'Open the quote list',
cLabel:'Contact',cH2:'Questions? <em>Tell us about your property.</em>',cP:'We’ll help you find the right solution.',cMail:'Email',cPhone:'Phone',footP:'Wholesale guest slippers for hospitality',
dYour:'Your details',fProp:'Property',fCity:'City',fPerson:'Contact person',fPhone:'Phone',fNotes:'Notes',phProp:'Hotel or B&B name',phNotes:'Number of rooms, spa, delivery time…',lQty:'Pairs',phQty:'e.g. 1000',dSend:'Send the request by email',copy:'Copy the message',copied:'Copied ✓',close:'Close',remove:'Remove',
empty:'Your list is empty. Tap “+ List” on the models you like to get a single quote.',m1:'model',mN:'models',
toast:'Your email opens with the message ready. Didn’t open? Copy the text and send it to <b>info@itrea.it</b>.',
mSubj:'Quote request',mHi:'Hello ITREA,',mOne:'I would like a quote for the following model:',mMany:'I would like a quote for the following models:',mThanks:'Thank you,',mQty:'Quantity (pairs)',mCol:'Fabric colour',mPack:'Packaging (non-woven or cellophane)',mLogo:'Logo (embroidery or print)'},
tr:{title:'ITREA – Otel terlikleri',navGal:'Fotoğraflar',navColl:'Koleksiyon',navPers:'Kişiselleştir',navQuote:'Teklif',navContact:'İletişim',catT:'Terlik kataloğu 2026 (İtalyanca)',catDl:'PDF’i indirin',catErr:'Burada indirme yapılamıyor: siteyi bir tarayıcıdan veya bilgisayardan açın.',listTitle:'Teklif listesi',
heroH1:'Misafir terlikleri · 2026 Koleksiyonu',heroP:'Oteller, pansiyonlar ve spa’lar için, sizin logonuzla. Toptan tedarik.',heroCta:'Koleksiyonu keşfedin',pdf:'PDF katalog (İtalyanca)',
heroQuote:'Misafirin ayağına ilk dokunan şey, otelinizin <em>ilk imzasıdır.</em>',
galLabel:'Fotoğraflar',galH2:'Misafirperverlik, <em>ilk adımdan.</em>',
collLabel:'2026 Koleksiyonu',collH2:'On üç model, <em>beş koleksiyon.</em>',collP:'Modeli seçin, gerisini hazır e-posta halleder.',all:'Tümü',
terms:'',
model:'Model',bQuote:'Teklif iste',bAdd:'+ Liste',bAdded:'Listede ✓',
rFab:'Kumaş',rUp:'Saya',rSole:'Taban',rProd:'Üretim',rUse:'Kullanım',rType:'Tip',
persLabel:'Kişiselleştir',persH2:'Üç seçim, <em>terlik sizin.</em>',
o1h:'Logonuz',o1a:'<b>Nakış</b> özellikle çift kırım modellerde, havlu ve kadife kumaşlarda.',o1b:'<b>Baskı</b> aynı anda 4 renge kadar, Pantone+ Solid Coated serisinin tüm renklerinde.',
o2h:'Renk',o2a:'<b>Stokta:</b> saks mavisi, siyah ve gri.',o2b:'Ekstra renk ve kumaş, yıllık bağlantı şartı ile.',
o3h:'Paketleme',o3a:'<b>Tela paket:</b> şık, yırtılmaya dayanıklı; misafir ayakkabılarının tozunu almak için kullanabilir.',o3b:'<b>Jelatin paket:</b> standart ve daha ekonomik.',
stock:'stokta',onreq:'talep üzerine',
qLabel:'Teklif',qH2:'Üç adımda <em>teklif</em>',
s1h:'Modeli seçin',s1p:'Koleksiyondan kod ve adet belirtin.',s2h:'Kişiselleştirin',s2p:'Logo, kumaş rengi ve paketleme.',s3h:'Talebi gönderin',s3p:'E-posta hazır olarak açılır: size teklifle dönüyoruz.',
qCta1:'Koleksiyona git',qCta2:'Teklif listesini açın',
cLabel:'İletişim',cH2:'Sorunuz mu var? <em>İşletmenizi bize anlatın.</em>',cP:'Size en uygun çözümü birlikte bulalım.',cMail:'E-posta',cPhone:'Telefon',footP:'Konaklama tesisleri için toptan misafir terliği',
dYour:'Bilgileriniz',fProp:'İşletme',fCity:'Şehir',fPerson:'Yetkili kişi',fPhone:'Telefon',fNotes:'Notlar',phProp:'Otel veya pansiyon adı',phNotes:'Oda sayısı, spa, teslim süresi…',lQty:'Çift',phQty:'örn. 1000',dSend:'Talebi e-posta ile gönder',copy:'Mesajı kopyala',copied:'Kopyalandı ✓',close:'Kapat',remove:'Kaldır',
empty:'Liste boş. İlgilendiğiniz modellerde «+ Liste»ye basın: tek bir teklif alırsınız.',m1:'model',mN:'model',
toast:'E-postanız hazır mesajla açılıyor. Açılmadıysa metni kopyalayıp <b>info@itrea.it</b> adresine gönderin.',
mSubj:'Fiyat teklifi talebi',mHi:'Merhaba ITREA,',mOne:'aşağıdaki model için fiyat teklifi almak istiyorum:',mMany:'aşağıdaki modeller için fiyat teklifi almak istiyorum:',mThanks:'Teşekkürler,',mQty:'Adet (çift)',mCol:'Kumaş rengi',mPack:'Paketleme (tela veya jelatin)',mLogo:'Logo (nakış veya baskı)'}};
/* ---------- dati del catalogo 2026 (solo ciabatte) ---------- */
const W={
tela:{it:'TNT (tessuto non tessuto)',en:'Non-woven fabric',tr:'Tela'},
petek:{it:'Nido d’ape',en:'Honeycomb',tr:'Petek dokulu'},
silte:{it:'Imbottita in schiuma di polietilene',en:'Padded with polyethylene foam',tr:'Şilte saya'},
kap5:{it:'Schiuma ad alta densità 5 mm, antiscivolo',en:'5 mm high-density foam, non-slip',tr:'5 mm kapron kaymaz taban'},
cart3:{it:'Cartone con gommapiuma 3 mm, antiscivolo',en:'Cardboard with 3 mm foam, non-slip',tr:'3 mm süngerli karton kaymaz taban'},
f3:{it:'Gommapiuma 3 mm',en:'3 mm foam',tr:'3 mm süngerli üst saya'},
d33:{it:'Gommapiuma 3 + 3 mm',en:'3 + 3 mm foam',tr:'3+3 mm saya sünger'},
dbl:{it:'Doppia: gommapiuma 5 mm + Eva 4 mm',en:'Double: 5 mm foam + 4 mm EVA',tr:'Çift taban: 5 mm sünger, 4 mm Eva'}};
const CAP={pair:{it:'Il paio',en:'The pair',tr:'Çift görünümü'},topSole:{it:'Sopra e suola esterna',en:'Top and outsole',tr:'Üst ve dış taban'},side:{it:'Profilo laterale',en:'Side profile',tr:'Yan profil'},
 print:{it:'Esempio stampato e suola esterna',en:'Printed sample and outsole',tr:'Baskılı örnek ve dış taban'},texture:{it:'Trama della tomaia e suola esterna',en:'Upper texture and outsole',tr:'Saya dokusu ve dış taban'},soleD:{it:'Dettaglio della suola',en:'Outsole detail',tr:'Dış taban detayı'}};
const LINES=[
 {id:'I',n:{it:'TNT (tessuto non tessuto)',en:'Non-woven',tr:'Tela'},d:{it:'Le scelte più semplici per la camera: la ciabatta da macchina automatica e il TNT, con schiuma di polietilene o con gommapiuma.',en:'The simplest choices for the room: the machine-made slipper and non-woven, with polyethylene foam or soft foam.',tr:'Oda için en sade seçenekler: otomatik makina terlik ve tela; şilte ya da süngerli.'},
  notes:[{sw:'tnt',n:{it:'Tessuto non tessuto (TNT)',en:'Non-woven fabric',tr:'Tela'},t:{it:'Leggero e di prima qualità.',en:'Light and top quality.',tr:'Hafif ve birinci kalite.'}}]},
 {id:'II',n:{it:'Nido d’ape',en:'Honeycomb',tr:'Petek'},d:{it:'Il tessuto a nido d’ape, con schiuma di polietilene o con gommapiuma.',en:'Honeycomb fabric, with polyethylene foam or soft foam.',tr:'Petek dokulu kumaş; şilte ya da süngerli.'},
  notes:[{sw:'petek',n:{it:'Nido d’ape',en:'Honeycomb',tr:'Petek'},t:{it:'Superficie a nido d’ape, morbida al tatto, sulla tomaia di entrambi i modelli.',en:'A soft honeycomb surface on the upper of both models.',tr:'İki modelin sayasında da yumuşak petek dokusu.'}}]},
 {id:'III',n:{it:'Spugna',en:'Terry',tr:'Havlu'},d:{it:'Dalla spugna eco alla spugna lusso a doppio strato: il classico dell’ospitalità.',en:'From eco terry to luxury double-layer terry: the hospitality classic.',tr:'Eco havludan lüks çift kat havluya: konaklamanın klasiği.'},
  notes:[{sw:'spugna',n:{it:'Tessuto spugna',en:'Terry cloth',tr:'Havlu kumaş'},t:{it:'Trama fitta e mano morbida per il comfort del piede; la superficie assorbente trattiene subito l’umidità.',en:'A dense weave with a soft hand for foot comfort; the absorbent surface takes up moisture at once.',tr:'Ayak konforu için sık örgü ve yumuşak tutum; emici yüzey nemi hemen alır.'}}]},
 {id:'IV',n:{it:'Piqué, velluto e juta',en:'Piqué, velvet & jute',tr:'Pike, kadife ve jüt'},d:{it:'I tessuti più ricercati: piqué e velluto a doppio strato con doppia suola, e la juta di fibre vegetali.',en:'The most refined fabrics: double-layer piqué and velvet on a double sole, and plant-fibre jute.',tr:'En özel kumaşlar: çift taban üzerinde çift kat pike ve kadife, bitkisel liflerden jüt.'},
  notes:[{sw:'pique',n:{it:'Piqué',en:'Piqué',tr:'Pike'},t:{it:'Trama in rilievo, a doppio strato, su doppia suola.',en:'A raised weave, double-layer, on a double sole.',tr:'Kabartmalı doku, çift kat, çift taban üzerinde.'}},
   {sw:'velluto',n:{it:'Velluto',en:'Velvet',tr:'Kadife'},t:{it:'Tessuto a doppio strato, ideale per la fascia più alta e per il ricamo.',en:'A double-layer fabric, ideal for the top range and for embroidery.',tr:'Çift kat kumaş; üst segment ve nakış için ideal.'}},
   {sw:'juta',n:{it:'Juta',en:'Jute',tr:'Jüt'},t:{it:'Filati di fibre vegetali intrecciati; suola chiara o scura.',en:'Woven yarns of plant fibres; light or dark sole.',tr:'Bitkisel liflerden ipliklerin dokunmuş hali; açık veya koyu renk taban.'}}]},
 {id:'V',n:{it:'Spa',en:'Spa',tr:'Spa'},d:{it:'Ciabatte spa in Eva per hotel e spa, con punta chiusa o aperta.',en:'EVA spa slippers for hotels and spas, closed or open toe.',tr:'Otel ve spa için Eva spa terlikleri; önü kapalı veya açık.'},
  notes:[{sw:'eva',n:{it:'Eva',en:'EVA',tr:'Eva'},t:{it:'Morbida e confortevole a ogni passo, con suola antiscivolo su entrambi i modelli.',en:'Soft and comfortable at every step, with a non-slip sole on both models.',tr:'Her adımda yumuşak ve rahat; iki modelde de kaymaz taban.'}}]}];
const P=[
 {k:'061k3a',l:'I',c:'061K3A',n:{it:'Ciabatta da macchina automatica',en:'Machine-made slipper',tr:'Otomatik makina terlik'},
  rows:[['rProd',{it:'Macchina automatica',en:'Automatic machine',tr:'Otomatik makina'}]],imgs:[['v-061k3a-0',CAP.pair],['v-061k3a-1',CAP.topSole]]},
 {k:'055k5',l:'I',c:'055K5',n:{it:'TNT con schiuma di polietilene',en:'Non-woven with polyethylene foam',tr:'Tela şilte'},rows:[['rFab',W.tela],['rUp',W.silte],['rSole',W.kap5]],imgs:[['v-055k5-1',CAP.print],['v-055k5-0',CAP.side]]},
 {k:'055',l:'I',c:'055',n:{it:'TNT con gommapiuma',en:'Non-woven with foam',tr:'Tela süngerli'},rows:[['rFab',W.tela],['rUp',W.f3],['rSole',W.cart3]],imgs:[['v-055-1',{it:'Esempio nero stampato e suola esterna',en:'Black printed sample and outsole',tr:'Siyah baskılı örnek ve dış taban'}],['v-055-0',CAP.topSole]]},
 {k:'035k5',l:'II',c:'035K5',n:{it:'Nido d’ape con schiuma di polietilene',en:'Honeycomb with polyethylene foam',tr:'Petek şilte'},rows:[['rFab',W.petek],['rUp',W.silte],['rSole',W.kap5]],imgs:[['v-035k5-0',CAP.topSole],['v-035k5-1',CAP.print]]},
 {k:'035',l:'II',c:'035',n:{it:'Nido d’ape con gommapiuma',en:'Honeycomb with foam',tr:'Petek süngerli'},rows:[['rFab',W.petek],['rUp',W.f3],['rSole',W.cart3]],imgs:[['v-035-0',{it:'Tomaia e suola a puntini',en:'Upper and dotted sole',tr:'Saya ve noktalı taban'}],['v-035-1',CAP.side]]},
 {k:'007k5',l:'III',c:'007K5',n:{it:'Spugna eco con schiuma di polietilene',en:'Eco terry with polyethylene foam',tr:'Havlu şilte (eco havlu)'},rows:[['rFab',{it:'Spugna eco',en:'Eco terry',tr:'Eco havlu'}],['rUp',W.silte],['rSole',W.kap5]],imgs:[['v-007k5-0',CAP.side],['v-007k5-1',CAP.soleD]]},
 {k:'007',l:'III',c:'007',n:{it:'Spugna con gommapiuma ed Eva',en:'Terry with foam and EVA',tr:'Havlu süngerli, EVA’lı'},rows:[['rFab',{it:'Spugna',en:'Terry',tr:'Havlu'}],['rUp',{it:'Gommapiuma 5 mm',en:'5 mm foam',tr:'5 mm süngerli üst saya'}],['rSole',{it:'8 mm + Eva 3 mm, antiscivolo',en:'8 mm + 3 mm EVA, non-slip',tr:'8 mm, 3 mm Eva kaymaz taban'}]],imgs:[['v-007-0',CAP.topSole],['v-007-1',{it:'Il paio, sopra e suola',en:'The pair, top and sole',tr:'Çiftin üst ve taban görünümü'}]]},
 {k:'008',l:'III',c:'008',n:{it:'Spugna lusso a doppio strato',en:'Luxury double-layer terry',tr:'Çift saya havlu (lüks havlu)'},rows:[['rFab',{it:'Spugna a doppio strato',en:'Double-layer terry',tr:'Çift kat havlu'}],['rUp',{it:'3 + 3 mm',en:'3 + 3 mm',tr:'3-3 üst saya'}],['rSole',{it:'Gommapiuma 5 mm + Eva 2 mm, antiscivolo',en:'5 mm foam + 2 mm EVA, non-slip',tr:'5 mm süngerli, 2 mm Eva kaymaz taban'}]],imgs:[['v-008-1',CAP.pair],['v-008-0',{it:'Profilo e vista dall’alto',en:'Side and top view',tr:'Yan profil ve üst görünüm'}]]},
 {k:'032',l:'IV',c:'032',n:{it:'Piqué',en:'Piqué',tr:'Pike terlik'},rows:[['rFab',{it:'Piqué, doppio strato',en:'Double-layer piqué',tr:'Çift kat pike'}],['rUp',W.d33],['rSole',W.dbl]],imgs:[['v-032-0',CAP.texture],['v-032-1',{it:'Dettaglio della trama piqué',en:'Piqué weave detail',tr:'Pike doku detayı'}]]},
 {k:'052',l:'IV',c:'052',n:{it:'Velluto',en:'Velvet',tr:'Kadife terlik'},rows:[['rFab',{it:'Velluto, doppio strato',en:'Double-layer velvet',tr:'Çift kat kadife (velvet)'}],['rUp',W.d33],['rSole',W.dbl]],imgs:[['v-052-0',CAP.texture]]},
 {k:'jute',l:'IV',c:{it:'JUTA',en:'JUTE',tr:'JÜT'},n:{it:'Juta',en:'Jute',tr:'Jüt terlik'},rows:[['rFab',{it:'Juta: filati di fibre vegetali intrecciati',en:'Jute: woven yarns of plant fibres',tr:'Jüt: bitkisel liflerden ipliklerin dokunmuş hali'}],['rUp',{it:'Gommapiuma 5 mm',en:'5 mm foam',tr:'5 mm saya sünger'}],['rSole',{it:'Gommapiuma 5 mm, antiscivolo',en:'5 mm foam, non-slip',tr:'5 mm sünger kaydırmaz taban'}]],imgs:[['v-jute-0',{it:'Profilo e suola chiara',en:'Side profile, light sole',tr:'Yan profil ve açık renk taban'}],['v-jute-1',{it:'Vista dall’alto e suola scura',en:'Top view, dark sole',tr:'Üst görünüm ve koyu renk taban'}]]},
 {k:'064c',l:'V',c:'064',cx:{it:'punta chiusa',en:'closed toe',tr:'önü kapalı'},n:{it:'Spa Eva, punta chiusa',en:'Spa EVA, closed toe',tr:'Standart Eva spa terliği, önü kapalı'},tUp:{it:'Punta chiusa',en:'Closed toe',tr:'Önü kapalı'},
  rows:[['rType',{it:'Spa in Eva standard, punta chiusa',en:'Standard EVA spa slipper, closed toe',tr:'Standart Eva spa terliği, önü kapalı'}],['rSole',{it:'Antiscivolo',en:'Non-slip',tr:'Kaymaz taban'}],['rUse',{it:'Hotel e spa',en:'Hotel and spa',tr:'Otel ve spa'}]],imgs:[['v-064k-1',CAP.topSole],['v-064k-0',CAP.side]]},
 {k:'064a',l:'V',c:'064',cx:{it:'punta aperta',en:'open toe',tr:'önü açık'},n:{it:'Spa Eva, punta aperta',en:'Spa EVA, open toe',tr:'Standart Eva spa terliği, önü açık'},tUp:{it:'3 mm, punta aperta',en:'3 mm, open toe',tr:'3 mm saya, önü açık'},
  rows:[['rType',{it:'Spa in Eva standard, punta aperta',en:'Standard EVA spa slipper, open toe',tr:'Standart Eva spa terliği, önü açık'}],['rUp',{it:'3 mm',en:'3 mm',tr:'3 mm saya'}],['rSole',{it:'3 mm, antiscivolo',en:'3 mm, non-slip',tr:'3 mm kaymaz taban'}]],imgs:[['v-064a-0',CAP.pair],['v-064a-1',CAP.soleD]]}];
const byKey=Object.fromEntries(P.map(p=>[p.k,p]));
const SLIDES=[
 ['s-heart',{it:'Esempio di personalizzazione: logo ricamato',en:'Customisation example: embroidered logo',tr:'Kişiselleştirme örneği: nakışlı logo'},{it:'Il vostro nome, in ogni camera.',en:'Your name, in every room.',tr:'Adınız, her odada.'}],
 ['s-008',{it:'008 · Spugna lusso a doppio strato',en:'008 · Luxury double-layer terry',tr:'008 · Çift saya havlu (lüks havlu)'},{it:'Morbida come l’accoglienza che offrite.',en:'As soft as the welcome you give.',tr:'Misafirperverliğiniz kadar yumuşak.'}],
 ['s-viamaris',{it:'Logo di un cliente · Via Maris',en:'Customer logo · Via Maris',tr:'Müşteri logosu · Via Maris'},{it:'Il vostro marchio, ricamato con cura.',en:'Your brand, embroidered with care.',tr:'Markanız, özenle işlenmiş.'}],
 ['s-055',{it:'055 · TNT nero con logo stampato',en:'055 · Black non-woven with printed logo',tr:'055 · Siyah tela, baskılı logo'},{it:'Semplice, curato, puntuale.',en:'Simple, refined, on time.',tr:'Sade, özenli, zamanında.'}],
 ['s-jute',{it:'Juta · suola chiara o scura',en:'Jute · light or dark sole',tr:'Jüt · açık veya koyu renk taban'},{it:'Naturale, per chi sceglie la differenza.',en:'Natural, for those who choose to stand out.',tr:'Doğal; farkı seçenler için.'}],
 ['s-035k5',{it:'035K5 · Nido d’ape con logo stampato',en:'035K5 · Honeycomb with printed logo',tr:'035K5 · Petek, baskılı logo'},{it:'Ogni dettaglio parla del vostro hotel.',en:'Every detail speaks of your hotel.',tr:'Her detay otelinizi anlatır.'}],
 ['s-colori',{it:'Tessuti colorati: blu royal, nero e grigio a magazzino',en:'Coloured fabrics: royal blue, black and grey in stock',tr:'Renkli kumaş: saks mavisi, siyah ve gri stokta'},{it:'Il colore giusto per il vostro stile.',en:'The right colour for your style.',tr:'Tarzınıza uygun renk.'}],
 ['s-doubletree',{it:'Logo di un cliente · DoubleTree by Hilton',en:'Customer logo · DoubleTree by Hilton',tr:'Müşteri logosu · DoubleTree by Hilton'},{it:'Ogni ordine come il primo.',en:'Every order like the first.',tr:'Her sipariş ilki gibi.'}],
 ['s-064a',{it:'064 · Spa Eva, punta aperta',en:'064 · Spa EVA, open toe',tr:'064 · Eva spa terliği, önü açık'},{it:'Il relax comincia dai piedi.',en:'Relaxation starts at your feet.',tr:'Rahatlama ayaklardan başlar.'}],
 ['s-052',{it:'052 · Velluto a doppio strato',en:'052 · Double-layer velvet',tr:'052 · Çift kat kadife'},{it:'Un tocco di lusso, a ogni passo.',en:'A touch of luxury, at every step.',tr:'Her adımda lüks bir dokunuş.'}],
 ['s-061k3a',{it:'061K3A · Ciabatta da macchina automatica',en:'061K3A · Machine-made slipper',tr:'061K3A · Otomatik makina terlik'},{it:'Pratica, pulita, sempre pronta.',en:'Practical, clean, always ready.',tr:'Pratik, temiz, her zaman hazır.'}],
 ['s-pique',{it:'Dettaglio del tessuto piqué',en:'Piqué fabric detail',tr:'Pike doku detayı'},{it:'La qualità si vede da vicino.',en:'Quality shows up close.',tr:'Kalite yakından belli olur.'}]];
const COLS=[['nero',{it:'Nero',en:'Black',tr:'Siyah'},1],['blu',{it:'Blu royal',en:'Royal blue',tr:'Saks mavisi'},1],['grigio',{it:'Grigio',en:'Grey',tr:'Gri'},1],['verde',{it:'Verde',en:'Green',tr:'Yeşil'},0],['rosa',{it:'Rosa',en:'Pink',tr:'Pembe'},0],['marrone',{it:'Marrone',en:'Brown',tr:'Kahverengi'},0]];
/* ---------- stato ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>String(Math.round(Number(n)||0)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('itrea-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('itrea-'+k,JSON.stringify(v))}catch(e){}}};
const lang = document.documentElement.lang;
let list=store.get('list26',[]).filter(i=>byKey[i.k]);let who=store.get('who',{});let filter='all';
const t=k=>T[lang][k]??T.it[k];const L=o=>o==null?'':typeof o==='string'?o:(o[lang]??o.it);
const cc=p=>L(p.c),codeFull=p=>cc(p)+(p.cx?' · '+L(p.cx):'');
const FR=new Set(['v-032-1','v-055-0']);const view={};
const row=(p,key)=>{const r=p.rows.find(x=>x[0]===key);return r?L(r[1]):''};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- e-mail ---------- */
const head=p=>`${cc(p)} – ${L(p.n)}\n`+p.rows.map(([a,b])=>`– ${t(a)}: ${L(b)}`).join('\n');
const blanks=(p,q)=>`\n– ${t('mQty')}: ${q?fmt(q):''}`+(row(p,'rFab')?`\n– ${t('mCol')}: `:'')+`\n– ${t('mPack')}: \n– ${t('mLogo')}: `;
function whoText(){return`${t('fProp')}: ${who.struttura||''}\n${t('fCity')}: ${who.citta||''}\n${t('fPerson')}: ${who.referente||''}\n${t('fPhone')}: ${who.telefono||''}`+(who.note?`\n\n${t('fNotes')}: ${who.note}`:'')}
function build(blocks,subject){const body=`${t('mHi')}\n\n${blocks.length>1?t('mMany'):t('mOne')}\n\n${blocks.join('\n\n')}\n\n${whoText()}\n\n${t('mThanks')}\n`;return{subject,body,href:`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}}
const quick=p=>build([head(p)+blanks(p)],`${t('mSubj')} – ${cc(p)} ${L(p.n)}`);
let lastText='';
function toast(html,withCopy){$('#tCopy').hidden=!withCopy;$('#tMsg').innerHTML=html;$('#toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').classList.remove('on'),9000)}
function sent(m){lastText=`To: ${EMAIL}\n${m.subject}\n\n${m.body}`;toast(t('toast'),true)}
async function copy(txt,btn){try{await navigator.clipboard.writeText(txt);btn.textContent=t('copied')}catch(e){const a=document.createElement('textarea');a.value=txt;document.body.append(a);a.select();try{document.execCommand('copy');btn.textContent=t('copied')}catch(_){}a.remove()}setTimeout(()=>btn.textContent=t('copy'),2200)}
$('#tCopy').onclick=e=>copy(lastText,e.currentTarget);$('#tClose').onclick=()=>$('#toast').classList.remove('on');
/* ---------- galleria: cambia ogni 2 secondi ---------- */
let gi=0,gTimer=null;
$('#gbox').innerHTML=SLIDES.map(([s],i)=>`<img src="/hotel-slippers/img/${s}.webp" alt="" ${i?'loading="lazy"':''} class="${i?'':'on'}">`).join('');
function gShow(i){gi=(i+SLIDES.length)%SLIDES.length;$$('#gbox img').forEach((im,j)=>im.classList.toggle('on',j===gi));$('#gcap').textContent=L(SLIDES[gi][1]);$('#gtag').textContent=L(SLIDES[gi][2]);$$('#dots button').forEach((b,j)=>b.setAttribute('aria-current',j===gi))}
function gRender(){$('#dots').innerHTML=SLIDES.map((s,i)=>`<button type="button" aria-label="${i+1} / ${SLIDES.length}: ${esc(L(s[1]))}"></button>`).join('');gShow(gi)}
$('#dots').onclick=e=>{const b=e.target.closest('button');if(!b)return;gShow([...$('#dots').children].indexOf(b));gStart()};
function gStart(){clearInterval(gTimer);if(reduce)return;gTimer=setInterval(()=>{if(!document.hidden)gShow(gi+1)},3000)}
/* le foto successive si caricano in anticipo, così il cambio è pulito */
const gObs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){$$('#gbox img').forEach(i=>i.loading='eager');gObs.disconnect()}},{rootMargin:'600px'});gObs.observe($('#gbox'));
/* ---------- collezione ---------- */
const inList=k=>list.some(i=>i.k===k);
function card(p,i){const v=view[p.k]||0,im=p.imgs[v];
 const thumbs=p.imgs.length>1?p.imgs.map(([s,c],j)=>`<button class="v" type="button" data-v="${p.k}:${j}" aria-pressed="${j===v}" aria-label="${esc(L(c))}"><img src="/hotel-slippers/img/${s}.webp" alt="" loading="lazy"></button>`).join(''):'';
 return`<article class="card" id="m-${p.k}" style="animation-delay:${i*40}ms"><button class="pic" type="button" data-swap="${p.k}" aria-label="${esc(L(p.n))}"><img${FR.has(im[0])?' class="fr"':''} src="/hotel-slippers/img/${im[0]}.webp" alt="ITREA ${esc(codeFull(p))} – ${esc(L(im[1]))}" loading="lazy"></button>
 <div class="views">${thumbs}<p class="cap">${esc(L(im[1]))}</p></div>
 <div class="cb"><p class="code">${esc(codeFull(p))}</p><h3>${esc(L(p.n))}</h3><dl class="specs">${p.rows.map(([a,b])=>`<dt>${esc(t(a))}</dt><dd>${esc(L(b))}</dd>`).join('')}</dl>
 <div class="acts"><a class="btn" href="${quick(p).href}" data-quick="${p.k}">${t('bQuote')}</a><button class="btn ghost${inList(p.k)?' done':''}" type="button" data-add="${p.k}">${inList(p.k)?t('bAdded'):t('bAdd')}</button></div></div></article>`}
function renderLines(){$('#lines').innerHTML=LINES.filter(l=>filter==='all'||l.id===filter).map(l=>`<div class="line"><div class="line-h"><b>${l.id}</b><h3>${esc(L(l.n))}</h3><p>${esc(L(l.d))}</p></div><div class="grid">${P.filter(p=>p.l===l.id).map(card).join('')}</div></div>`).join('')}
function renderChips(){$('#chips').innerHTML=[['all',`${t('all')} · ${P.length}`],...LINES.map(l=>[l.id,`${L(l.n)} · ${P.filter(p=>p.l===l.id).length}`])].map(([k,x])=>`<button class="chip" type="button" data-f="${k}" aria-pressed="${k===filter}">${esc(x)}</button>`).join('')}
function renderCols(){$('#cols').innerHTML=COLS.map(c=>`<figure><img src="/hotel-slippers/img/col-${c[0]}.webp" alt="" loading="lazy" width="500" height="200"><figcaption>${esc(L(c[1]))}<small>${c[2]?t('stock'):t('onreq')}</small></figcaption></figure>`).join('')}
$('#chips').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;filter=b.dataset.f;renderChips();renderLines()};
function refreshCard(k){const el=$('#m-'+k);if(!el)return;const tmp=document.createElement('div');tmp.innerHTML=card(byKey[k],0);const n=tmp.firstElementChild;n.style.animation='none';el.replaceWith(n)}
document.addEventListener('click',e=>{
 const v=e.target.closest('[data-v]');if(v){const[k,j]=v.dataset.v.split(':');view[k]=+j;refreshCard(k);return}
 const w=e.target.closest('[data-swap]');if(w){const p=byKey[w.dataset.swap];if(p.imgs.length>1){view[p.k]=((view[p.k]||0)+1)%p.imgs.length;refreshCard(p.k)}return}
 const q=e.target.closest('[data-quick]');if(q){const m=quick(byKey[q.dataset.quick]);q.href=m.href;sent(m);return}
 const a=e.target.closest('[data-add]');if(a){const k=a.dataset.add;if(!inList(k)){list.push({k,qty:''});save()}openList();return}
 if(e.target.closest('[data-list]'))openList()});
/* ---------- lista ---------- */
function save(){store.set('list26',list);renderList();$$('[data-add]').forEach(b=>{const on=inList(b.dataset.add);b.classList.toggle('done',on);b.textContent=on?t('bAdded'):t('bAdd')})}
function listMail(){return build(list.map(i=>head(byKey[i.k])+blanks(byKey[i.k],i.qty)),`${t('mSubj')} – ${list.length} ${list.length>1?t('mN'):t('m1')} (${list.map(i=>cc(byKey[i.k])).join(', ')})`)}
function updMail(){const n=list.length,m=listMail();$('#lMail').href=n?m.href:'#';$('#lMail').setAttribute('aria-disabled',!n);$('#lMail').style.opacity=n?1:.45}
function renderList(){const n=list.length;$('#count').textContent=n;const f=$('#fab');f.hidden=!n;f.textContent=`${t('listTitle')} · ${n} ${n>1?t('mN'):t('m1')}`;
 $('#items').innerHTML=n?list.map((it,i)=>{const p=byKey[it.k];return`<div class="di"><span class="th"><img src="/hotel-slippers/img/t-${p.k}.webp" alt=""></span><div><h4>${esc(cc(p))} · ${esc(L(p.n))}</h4><label>${t('lQty')} <input type="number" min="0" step="100" inputmode="numeric" data-q="${i}" value="${esc(it.qty)}" placeholder="${t('phQty')}"></label></div><button class="rm" type="button" data-rm="${i}" aria-label="${t('remove')} ${esc(cc(p))}">×</button></div>`}).join(''):`<p class="empty">${t('empty')}</p>`;updMail()}
$('#items').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){list.splice(+b.dataset.rm,1);save()}};
$('#items').oninput=e=>{const q=e.target.closest('[data-q]');if(q){list[+q.dataset.q].qty=q.value.replace(/[^\d]/g,'');store.set('list26',list);updMail()}};
$$('[data-k]').forEach(i=>{i.value=who[i.dataset.k]||'';i.addEventListener('input',()=>{who[i.dataset.k]=i.value;store.set('who',who);updMail()})});
$('#drawer').inert=true;
function openList(){$('#drawer').inert=false;$('#drawer').classList.add('open');$('#scrim').classList.add('on');setTimeout(()=>$('#closeList').focus(),50)}
function closeList(){$('#drawer').inert=true;$('#drawer').classList.remove('open');$('#scrim').classList.remove('on')}
$('#openList').onclick=openList;$('#closeList').onclick=closeList;$('#scrim').onclick=closeList;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeList()});
$('#lMail').onclick=e=>{if(!list.length){e.preventDefault();return}const m=listMail();$('#lMail').href=m.href;sent(m)};
$('#lCopy').onclick=e=>{const m=listMail();copy(`To: ${EMAIL}\n${m.subject}\n\n${m.body}`,e.currentTarget)};
renderChips();
renderLines();
renderCols();
renderList();
gRender();
gStart();

/* ---------- catalogo PDF ---------- */
const NPAG = 10;
function openCat(){const b=$('#catB');if(!b.children.length)b.innerHTML=Array.from({length:NPAG},(_,i)=>`<img src="/hotel-slippers/img/cat-${String(i+1).padStart(2,'0')}.webp" alt="${i+1} / ${NPAG}" ${i>1?'loading="lazy"':''} width="1075" height="1521">`).join('');
 $('#catv').hidden=false;document.body.style.overflow='hidden';setTimeout(()=>$('#catX').focus(),30)}
function closeCat(){$('#catv').hidden=true;document.body.style.overflow=''}
document.addEventListener('click',e=>{const c=e.target.closest('[data-cat]');if(c){e.preventDefault();openCat()}});
$('#catX').onclick=closeCat;
$('#catv').addEventListener('click',e=>{if(e.target===e.currentTarget||e.target.id==='catB')closeCat()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#catv').hidden)closeCat()});
/* ---------- hero: le ciabatte si avvicinano scorrendo, poi piano piano compare la frase ---------- */
const hero=$('#hero'),shoe=$('#shoe'),hTop=$('#hTop'),hBot=$('#hBot'),qt=$('#quote'),cue=$('#cue');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=x=>x<.5?2*x*x:1-((-2*x+2)**2)/2;
let ticking=false;
function frame(){ticking=false;const r=hero.getBoundingClientRect(),p=cl(-r.top/Math.max(1,r.height-innerHeight));
 const z=ease(cl(p/.3));                         /* zoom verso chi guarda */
 shoe.style.transform=`translate(-50%,calc(-50% + ${z*6}svh)) scale(${1+z*1.55})`;
 shoe.style.opacity=1-cl((p-.14)/.28)*.88;          /* si attenuano mentre arriva la frase */
 const f=1-cl(p/.08);hTop.style.opacity=hBot.style.opacity=f;hTop.style.transform=`translateY(${-(1-f)*40}px)`;hBot.style.transform=`translateY(${(1-f)*40}px)`;
 hBot.style.visibility=f<.02?'hidden':'visible';cue.style.opacity=1-cl(p/.03);
 const q=cl((p-.1)/.3);qt.style.opacity=q;qt.firstElementChild.style.transform=`translateY(${(1-q)*24}px) scale(${.9+q*.1})`}
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
if(!reduce){addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame()}
}
