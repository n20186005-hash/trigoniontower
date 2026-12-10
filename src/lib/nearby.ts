import places from './nearby-places.json';
import type { TopicContent, TopicLocale } from './topics';

const areas = {
  upper: { en: 'Ano Poli', el: 'Άνω Πόλη', zh: '上城区' },
  center: { en: 'Historic centre', el: 'Ιστορικό κέντρο', zh: '历史市中心' },
  waterfront: { en: 'Waterfront', el: 'Παραλία', zh: '海滨' },
  east: { en: 'East of the centre', el: 'Ανατολικά του κέντρου', zh: '市中心东侧' },
};

const travel = {
  upper: {
    en: 'From Trigonion Tower, use the public streets of Ano Poli. Follow the final approach in the directions and favour streets with fewer stairways after rain.',
    el: 'Από τον Πύργο Τριγωνίου ακολουθήστε τους δημόσιους δρόμους της Άνω Πόλης. Μετά τη βροχή προτιμήστε πρόσβαση με λιγότερες σκάλες.',
    zh: '从三角塔沿上城区公共街道步行，最后一段按下方导航走。雨后优先选台阶较少的街道。',
  },
  center: {
    en: 'Descend from Ano Poli toward Egnatia and use the listed street for the last stretch. Plan the return climb separately.',
    el: 'Κατεβείτε από την Άνω Πόλη προς την Εγνατία και ακολουθήστε την αναγραφόμενη οδό στο τέλος. Υπολογίστε χωριστά την ανηφορική επιστροφή.',
    zh: '从上城区朝埃格纳蒂亚大道下坡，最后按入口街道步行。回程是上坡，时间另算。',
  },
  waterfront: {
    en: 'Descend from the Upper Town to the water, then use the promenade for the last stretch on foot.',
    el: 'Κατεβείτε από την Άνω Πόλη προς τη θάλασσα και ολοκληρώστε τη διαδρομή με τα πόδια από τον παραλιακό περίπατο.',
    zh: '从上城区下坡到海边，最后沿滨海步道走到景点。',
  },
  east: {
    en: 'From Ano Poli, a taxi to the listed entrance saves the uphill return. Combine the final stretch on foot with the museum district or waterfront.',
    el: 'Από την Άνω Πόλη μπορείτε να πάρετε ταξί μέχρι την είσοδο για να αποφύγετε την ανηφορική επιστροφή. Συνδυάστε το περπάτημα με τα μουσεία ή την παραλία.',
    zh: '从上城区可搭出租车到入口，回程少爬一段坡。最后的步行可与博物馆区或海滨连起来。',
  },
};

const venueTransport: Partial<Record<string, Record<TopicLocale, string>>> = {
  'momus-photography': {
    en: 'Take bus 5, 6 or 33 to Plateia Eleftherias, then walk along the waterfront to Pier A and Warehouse A.',
    el: 'Πάρτε το λεωφορείο 5, 6 ή 33 ως την Πλατεία Ελευθερίας και συνεχίστε πεζή δίπλα στη θάλασσα προς την Προβλήτα Α και την Αποθήκη Α.',
    zh: '乘 5、6 或 33 路公交到自由广场，再沿海滨步行至第一码头 A 仓库。',
  },
  'momus-contemporary': {
    en: 'Take the metro to Sintrivani or Panepistimio, then walk to the museum entrance within the TIF–HELEXPO grounds.',
    el: 'Πάρτε το μετρό ως το Συντριβάνι ή το Πανεπιστήμιο και περπατήστε μέχρι την είσοδο του μουσείου εντός της ΔΕΘ–HELEXPO.',
    zh: '乘地铁到 Sintrivani 或 Panepistimio 站，再步行至 TIF–HELEXPO 会展区内的博物馆入口。',
  },
};

const lodging = {
  upper: {
    en: 'Stay in Ano Poli for the early walk by the walls. Choose accommodation near a through street if you have wheeled luggage. The historic centre gives easier evening access to restaurants.',
    el: 'Μείνετε στην Άνω Πόλη για πρωινό περίπατο στα τείχη. Με βαλίτσα με ρόδες προτιμήστε κατάλυμα κοντά σε κύριο δρόμο. Το ιστορικό κέντρο διευκολύνει τη βραδινή έξοδο για φαγητό.',
    zh: '想清早沿城墙走，住上城区最顺。拖拉杆箱就找靠通车街道的住宿。晚饭想多些选择，可住历史市中心。',
  },
  center: {
    en: 'Stay between Egnatia and Aristotelous Square to walk to both the archaeological stops and the markets. A room off the main avenues keeps the evening quieter.',
    el: 'Μείνετε ανάμεσα στην Εγνατία και την πλατεία Αριστοτέλους για πρόσβαση με τα πόδια σε αρχαιολογικούς χώρους και αγορές. Ένα δωμάτιο σε παράδρομο προσφέρει πιο ήσυχο βράδυ.',
    zh: '住埃格纳蒂亚大道与亚里士多德广场之间，走去考古遗址和市场都方便。喜欢晚上安静一点，可选主干道旁的侧街。',
  },
  waterfront: {
    en: 'Stay near the promenade for sunset and an easy second walk the next morning. Around Aristotelous Square you can also reach the historic centre on foot.',
    el: 'Μείνετε κοντά στον παραλιακό περίπατο για το ηλιοβασίλεμα και μια πρωινή βόλτα. Από την Αριστοτέλους φτάνετε με τα πόδια και στο ιστορικό κέντρο.',
    zh: '想看日落又想清早再散步，住滨海步道附近。亚里士多德广场一带兼顾海滨和老城步行。',
  },
  east: {
    en: 'Stay around Stratou Avenue or the east end of the waterfront if the museums are the focus of your trip. Base yourself nearer the historic centre if you plan to spend evenings by the markets.',
    el: 'Μείνετε κοντά στη λεωφόρο Στρατού ή στην ανατολική παραλία αν προτεραιότητα έχουν τα μουσεία. Για βραδινές βόλτες στις αγορές, προτιμήστε το ιστορικό κέντρο.',
    zh: '以博物馆为主时可住斯特拉图大道或海滨东段。晚上想多逛市场，可把住宿放在历史市中心。',
  },
};

const visitRules = {
  outside: {
    en: ['Outdoor stop', 'Stay on public paths and keep stairways and crossings clear.'],
    el: ['Υπαίθρια στάση', 'Μείνετε στις δημόσιες διαδρομές και αφήστε ελεύθερες σκάλες και διαβάσεις.'],
    zh: ['户外景点', '沿公共步道走，拍照时避开台阶和过街通道。'],
  },
  church: {
    en: ['Church or monastery', 'Keep voices low during worship and leave the area around the sanctuary clear. Follow the notice at the entrance for photography.'],
    el: ['Ναός ή μονή', 'Κρατήστε χαμηλή φωνή στις ακολουθίες και αφήστε ελεύθερο τον χώρο γύρω από το ιερό. Για φωτογραφίες ακολουθήστε την ανακοίνωση στην είσοδο.'],
    zh: ['教堂或修道院', '礼拜时放低音量，给祭坛周围留出通道。室内拍照按入口提示。'],
  },
  museum: {
    en: ['Museum', 'Leave room for others around displays, and follow the gallery notices for bags and photography.'],
    el: ['Μουσείο', 'Αφήστε χώρο στους άλλους γύρω από τις προθήκες και ακολουθήστε τις οδηγίες για τσάντες και φωτογραφίες.'],
    zh: ['博物馆', '在展柜前留出通道，大包存放与拍摄按各展厅的规定办理。'],
  },
  site: {
    en: ['Archaeological site', 'Follow the marked paths and keep off the masonry. Give yourself time to finish before last entry if you are pairing two sites.'],
    el: ['Αρχαιολογικός χώρος', 'Ακολουθήστε τις σημασμένες διαδρομές και μην ανεβαίνετε στην τοιχοποιία. Αν συνδυάζετε δύο χώρους, υπολογίστε την τελευταία είσοδο.'],
    zh: ['考古遗址', '走标示路线，别踩墙基。连访两处遗址时，把下一站的最晚入场时间算进路线。'],
  },
  exhibit: {
    en: ['Exhibition venue or visitor attraction', 'Look up the programme before planning an interior visit. Keep the doorway clear for anyone arriving for the exhibition.'],
    el: ['Χώρος εκθέσεων ή επίσκεψης', 'Δείτε το πρόγραμμα πριν κανονίσετε την είσοδο. Αφήστε ελεύθερο το άνοιγμα για όσους έρχονται στην έκθεση.'],
    zh: ['展览场馆或参观设施', '想入内先看当期活动。门口拍照时给进场的人留出通道。'],
  },
  market: {
    en: ['Market', 'Step to the side before stopping for a photo or ordering. Keep purchases and bags close in narrow aisles.'],
    el: ['Αγορά', 'Σταθείτε στο πλάι πριν φωτογραφίσετε ή παραγγείλετε. Κρατήστε κοντά σας τις τσάντες στα στενά περάσματα.'],
    zh: ['市场', '拍照或点单前先站到一侧。在狭窄摊道里把购物袋收在身边。'],
  },
};

const access = {
  outside: {
    en: ['View from the public street or path.', 'Free exterior stop.', '10–20 minutes'],
    el: ['Θέα από δημόσιο δρόμο ή μονοπάτι.', 'Δωρεάν εξωτερική στάση.', '10–20 λεπτά'],
    zh: ['从公共街道或步道参观外观。', '外观免费。', '10–20 分钟'],
  },
  church: {
    en: ['Visit the interior during church opening hours and give services priority.', 'Check separate entry arrangements for collections or crypts.', '15–30 minutes'],
    el: ['Μπείτε κατά το ωράριο του ναού και δώστε προτεραιότητα στις ακολουθίες.', 'Δείτε χωριστά τους όρους εισόδου για συλλογές ή κρύπτες.', '15–30 λεπτά'],
    zh: ['按教堂开门时段入内，礼拜活动优先。', '如需进入地下圣室或展厅，请查看各自入场规定。', '15–30 分钟'],
  },
  site: {
    en: ['Use the visitor entrance during the archaeological site’s opening hours.', 'Check current admission and last entry before setting out.', '30–60 minutes'],
    el: ['Χρησιμοποιήστε την είσοδο επισκεπτών κατά το ωράριο του αρχαιολογικού χώρου.', 'Δείτε το ισχύον εισιτήριο και την τελευταία είσοδο πριν ξεκινήσετε.', '30–60 λεπτά'],
    zh: ['按考古遗址开放时段走访客入口。', '出发前查看当期票价和最晚入场时间。', '30–60 分钟'],
  },
  exhibit: {
    en: ['Plan an interior visit around the venue or exhibition schedule.', 'Check the event or venue listing for admission.', '20–45 minutes'],
    el: ['Προγραμματίστε την είσοδο σύμφωνα με το ωράριο του χώρου ή της έκθεσης.', 'Δείτε τους όρους εισόδου στην ανακοίνωση της έκθεσης ή του χώρου.', '20–45 λεπτά'],
    zh: ['按场馆或展览排期安排入内。', '入场费用见当期活动或场馆公告。', '20–45 分钟'],
  },
  museum: {
    en: ['Check the museum’s current opening hours and last entry.', 'See the museum’s visitor information for current admission.', '45–90 minutes'],
    el: ['Δείτε το ισχύον ωράριο του μουσείου και την τελευταία είσοδο.', 'Συμβουλευτείτε τις πληροφορίες επίσκεψης του μουσείου για το εισιτήριο.', '45–90 λεπτά'],
    zh: ['出发前查看博物馆开放时间和最晚入场时间。', '当期票价见博物馆访客信息。', '45–90 分钟'],
  },
  market: {
    en: ['Go earlier to see the food stalls. Individual traders set their opening times.', 'Browsing is free. Food and purchases are priced by each stall.', '20–40 minutes'],
    el: ['Πηγαίνετε νωρίς για τους πάγκους τροφίμων. Κάθε έμπορος έχει το δικό του ωράριο.', 'Η βόλτα είναι δωρεάν. Οι τιμές διαφέρουν ανά πάγκο.', '20–40 λεπτά'],
    zh: ['想逛食品摊宜早点去，各商户营业时间不同。', '逛市场免费，餐饮和购物按摊位定价。', '20–40 分钟'],
  },
};

const official = {
  monuments: 'https://www.culture.gov.gr/en/ministry/SitePages/viewyphresia.aspx?iID=1688',
  tower: 'https://www.hh.gr/en/destinations/heptapyrgion-and-trigonion-tower/',
  upper: 'https://thessaloniki.gr/ano-poli/?lang=en',
  map: 'https://thessaloniki.travel/wp-content/uploads/2026/02/ROADPLAN-SIGHTS-MAP-UPDATED.pdf',
  unesco: 'https://whc.unesco.org/en/list/456/',
  gallery: 'https://thessaloniki.travel/exploring-the-city/art-culture/museums/municipal-art-gallery/',
};

const supervisors = {
  antiquities: {
    en: 'Heritage authority: Ephorate of Antiquities of Thessaloniki City.',
    el: 'Αρμόδια αρχαιολογική υπηρεσία: Εφορεία Αρχαιοτήτων Πόλης Θεσσαλονίκης.',
    zh: '文物主管机构为希腊文化部塞萨洛尼基市文物局。',
  },
  gallery: {
    en: 'Exhibitions are organised by the Municipal Art Gallery of Thessaloniki.',
    el: 'Τις εκθέσεις διοργανώνει η Δημοτική Πινακοθήκη Θεσσαλονίκης.',
    zh: '展览由塞萨洛尼基市立美术馆组织。',
  },
};

const authority = new Set(['heptapyrgion', 'rotunda', 'arch-of-galerius', 'galerius-palace', 'roman-forum',
  'agios-dimitrios', 'agia-sofia', 'panagia-chalkeon', 'agios-panteleimon', 'holy-apostles',
  'agios-nikolaos-orphanos', 'profitis-ilias', 'thessaloniki-walls', 'anna-paleologina-gate', 'bey-hamam']);
const galleries = new Set(['alatza-imaret', 'yeni-mosque', 'villa-bianca']);
const heritage = new Set(['vlatadon-monastery', 'hosios-david', 'byzantine-bath', 'agia-aikaterini',
  'acheiropoietos', 'transfiguration-church']);
const visitorSites: Record<string, string> = {
  'momus-contemporary': 'https://www.momus.gr/en/museum/museum-contemporary-art',
  'momus-photography': 'https://www.momus.gr/en/museum/thessaloniki-museum-photography',
  'macedonian-struggle-museum': 'https://imma.edu.gr/en/plirofories-episkepsis/',
  'archaeological-museum': 'https://www.amth.gr/en/visit/hours-and-tickets',
  'byzantine-culture-museum': 'https://www.mbp.gr/en/visit/',
  'white-tower': 'https://www.mbp.gr/en/visit/',
  'jewish-museum': 'https://www.jmth.gr/page-imeres-kai-wres-leitourgias',
  'rotunda': 'https://www.hh.gr/en/destinations/rotunda-thessaloniki/',
  'roman-forum': 'https://www.hh.gr/en/destinations/roman-forum-thessaloniki/',
  'galerius-palace': 'https://www.hh.gr/en/destinations/galerian-complex/',
  'bey-hamam': 'https://www.hh.gr/en/destinations/bey-hamam/',
  'byzantine-bath': 'https://www.mydocman.gr/document/wVkl7A7b5Ap/download#page=24',
  'agios-dimitrios': 'https://www.mydocman.gr/document/wVkl7A7b5Ap/download#page=24',
  'cinema-museum': 'https://filmfestival.gr/en/tiff/locations/warehouse-a/',
  'hamza-bey-mosque': 'https://www.momus.gr/en/museum/hamza-bey-mosque-alcazar',
  'ote-tower': 'https://www.skyline.bar/history/',
  'umbrellas': 'https://symmetexo.thessaloniki.gr/en/pillar/improving-quality-of-life/',
  'modiano-market': 'https://www.agoramodiano.com/',
  'ataturk-museum': 'https://visit-centralmacedonia.gr/en/what-to-do/64/culture/398/ataturk-museum',
  'kapani-market': 'https://thessaloniki.gr/markets/?lang=en',
  'holy-archangels': 'https://thessaloniki.travel/exploring-the-city/religion/greek-orthodox-churches/church-of-taxiarches/',
};

const venueStewards: Record<string, Record<TopicLocale, string>> = {
  'momus-contemporary': {
    en: 'The Metropolitan Organisation of Museums of Visual Arts (MOMus) operates this museum.',
    el: 'Το μουσείο λειτουργεί υπό τον Μητροπολιτικό Οργανισμό Μουσείων Εικαστικών Τεχνών (MOMus).',
    zh: '本馆由都会视觉艺术博物馆组织（MOMus）运营。',
  },
  'momus-photography': {
    en: 'The Metropolitan Organisation of Museums of Visual Arts (MOMus) operates this museum.',
    el: 'Το μουσείο λειτουργεί υπό τον Μητροπολιτικό Οργανισμό Μουσείων Εικαστικών Τεχνών (MOMus).',
    zh: '本馆由都会视觉艺术博物馆组织（MOMus）运营。',
  },
  'macedonian-struggle-museum': {
    en: 'The Foundation for the Museum of the Macedonian Struggle and Modern History of Macedonia runs the museum.',
    el: 'Το μουσείο λειτουργεί υπό το Ίδρυμα Μουσείου Μακεδονικού Αγώνα και Σύγχρονης Ιστορίας της Μακεδονίας.',
    zh: '博物馆由马其顿斗争与马其顿近现代史博物馆基金会运营。',
  },
  'archaeological-museum': {
    en: 'The museum’s Board of Directors sets policy and oversees the General Director and museum departments.',
    el: 'Το Διοικητικό Συμβούλιο του μουσείου καθορίζει τη στρατηγική και εποπτεύει τη γενική διεύθυνση και τα τμήματα.',
    zh: '考古博物馆由馆方理事会制定运营方针，并监督总馆长及各馆务部门。',
  },
  'byzantine-culture-museum': {
    en: 'The museum is a public institution led by its Board of Directors and General Directorate.',
    el: 'Το μουσείο είναι νομικό πρόσωπο δημοσίου δικαίου, με Διοικητικό Συμβούλιο και Γενική Διεύθυνση.',
    zh: '拜占庭文化博物馆是公共文化机构，由馆方理事会与总管理部门负责。',
  },
  'ataturk-museum': {
    en: 'The museum occupies a house within the Turkish Consulate grounds. Use the public museum entrance on Apostolou Pavlou Street.',
    el: 'Το μουσείο στεγάζεται σε οικία εντός του τουρκικού προξενείου. Χρησιμοποιήστε την είσοδο του μουσείου στην Αποστόλου Παύλου.',
    zh: '博物馆设在土耳其驻塞萨洛尼基总领事馆内，游客走阿波斯托卢·帕夫卢街的博物馆入口。',
  },
  'kapani-market': {
    en: 'Kapani is a public market listed by the Municipality of Thessaloniki. The individual traders run their own stalls.',
    el: 'Το Καπάνι είναι δημόσια αγορά που παρουσιάζει ο Δήμος Θεσσαλονίκης. Οι έμποροι λειτουργούν τους δικούς τους πάγκους.',
    zh: '卡帕尼是塞萨洛尼基市政府介绍的公共市场，各摊位由商户独立经营。',
  },
  'hamza-bey-mosque': {
    en: 'The Ministry of Culture, MOMus and the city’s Ephorate of Antiquities oversee the restored building as a cultural venue.',
    el: 'Το Υπουργείο Πολιτισμού, το MOMus και η Εφορεία Αρχαιοτήτων της πόλης έχουν την εποπτεία του ανακαινισμένου πολιτιστικού χώρου.',
    zh: '修复后的文化场馆由希腊文化部、塞萨洛尼基都会视觉艺术博物馆组织及塞萨洛尼基市文物局共同负责。',
  },
  'aristotelous-square': {
    en: 'The Municipality of Thessaloniki oversees the public square through its public-space projects and maintenance department.',
    el: 'Ο Δήμος Θεσσαλονίκης έχει την ευθύνη του δημόσιου χώρου μέσω της Διεύθυνσης Έργων Αναπλάσεων και Συντηρήσεων Δημοσίου Χώρου.',
    zh: '广场是公共空间，由塞萨洛尼基市政府公共空间改造及维护部门负责。',
  },
  'ote-tower': {
    en: 'The tower stands within TIF HELEXPO. SKYLINE operates the café and viewing floor open to visitors.',
    el: 'Ο πύργος βρίσκεται στη ΔΕΘ HELEXPO. Η SKYLINE λειτουργεί το καφέ και τον επισκέψιμο χώρο θέας.',
    zh: '通信塔位于 TIF HELEXPO 会展区，游客可进入的观景层和咖啡厅由 SKYLINE 运营。',
  },
  'white-tower': {
    en: 'The Museum of Byzantine Culture runs visits and the exhibition inside the White Tower.',
    el: 'Το Μουσείο Βυζαντινού Πολιτισμού οργανώνει τις επισκέψεις και την έκθεση στον Λευκό Πύργο.',
    zh: '白塔内部展览和入塔参观由塞萨洛尼基拜占庭文化博物馆运营。',
  },
  'cinema-museum': {
    en: 'The Thessaloniki International Film Festival operates the museum and its screening room in Warehouse A.',
    el: 'Το Διεθνές Φεστιβάλ Κινηματογράφου Θεσσαλονίκης λειτουργεί το μουσείο και την αίθουσα προβολών στην Αποθήκη Α.',
    zh: '第一码头 A 仓库里的电影博物馆及放映厅由塞萨洛尼基国际电影节运营。',
  },
  'jewish-museum': {
    en: 'The Jewish Community of Thessaloniki founded the museum in its former commercial arcade.',
    el: 'Η Ισραηλιτική Κοινότητα Θεσσαλονίκης ίδρυσε το μουσείο στην παλιά εμπορική στοά της.',
    zh: '塞萨洛尼基犹太社群在其旧商业拱廊内创办了这座博物馆。',
  },
  'umbrellas': {
    en: 'The George Zongolopoulos Foundation restored the steel sculpture on the public waterfront.',
    el: 'Το Ίδρυμα Γιώργου Ζογγολόπουλου αποκατέστησε το μεταλλικό γλυπτό στον δημόσιο παραλιακό χώρο.',
    zh: '这组设在公共海滨的钢制雕塑由乔治·佐戈洛普洛斯基金会负责实施修复。',
  },
};

const walks = [
  ['heptapyrgion', 'anna-paleologina-gate', 'thessaloniki-walls', 'pasha-gardens'],
  ['vlatadon-monastery', 'hosios-david', 'holy-archangels', 'byzantine-bath', 'agios-nikolaos-orphanos', 'ataturk-museum'],
  ['agia-aikaterini', 'profitis-ilias', 'alatza-imaret', 'agios-dimitrios', 'roman-forum'],
  ['rotunda', 'arch-of-galerius', 'agios-panteleimon', 'transfiguration-church', 'galerius-palace'],
  ['macedonian-struggle-museum', 'agia-sofia', 'acheiropoietos', 'bey-hamam', 'panagia-chalkeon', 'kapani-market',
    'hamza-bey-mosque', 'holy-apostles'],
  ['pazar-hamam', 'modiano-market', 'jewish-museum', 'aristotelous-square', 'cinema-museum'],
  ['white-tower', 'alexander-statue', 'umbrellas', 'byzantine-culture-museum', 'archaeological-museum',
    'ote-tower', 'yeni-mosque', 'villa-bianca'],
];

const palaceAndForumHours = {
  en: 'Apr 1–Aug 31 08:00–20:00, Sep 1–15 08:00–19:30, Sep 16–30 08:00–19:00, Oct 1–15 08:00–18:30, Oct 16–31 08:00–18:00. Nov 1–Mar 31 08:30–15:30. Closed Tuesdays. Last entry 20 min before closing.',
  el: '1 Απρ.–31 Αυγ. 08:00–20:00, 1–15 Σεπτ. 08:00–19:30, 16–30 Σεπτ. 08:00–19:00, 1–15 Οκτ. 08:00–18:30, 16–31 Οκτ. 08:00–18:00. 1 Νοε.–31 Μαρ. 08:30–15:30. Κλειστά την Τρίτη. Τελευταία είσοδος 20 λεπτά πριν το κλείσιμο.',
  zh: '4 月 1 日至 8 月 31 日 08:00–20:00，9 月上半月至 19:30、下半月至 19:00，10 月上半月至 18:30、下半月至 18:00，以上时段均 08:00 开门。11 月 1 日至次年 3 月 31 日 08:30–15:30。周二闭馆，最晚入场为闭馆前 20 分钟。',
};

const schedules: Record<string, Record<TopicLocale, [string, string]>> = {
  'momus-photography': {
    en: ['Tue, Wed, Fri–Sun 10:00–18:00. Thu 12:00–20:00. Mon and public holidays closed.', 'General admission €6, reduced €4.'],
    el: ['Τρίτη, Τετάρτη, Παρασκευή–Κυριακή 10:00–18:00. Πέμπτη 12:00–20:00. Δευτέρα και αργίες κλειστά.', 'Γενική είσοδος 6 €, μειωμένο 4 €.'],
    zh: ['周二、周三、周五至周日 10:00–18:00，周四 12:00–20:00，周一及公共假日闭馆。', '全票 6 欧元，优惠票 4 欧元。'],
  },
  'momus-contemporary': {
    en: ['Tue, Wed, Fri–Sun 10:00–18:00. Thu 12:00–20:00. Mon and public holidays closed.', 'General admission €8, reduced €4.'],
    el: ['Τρίτη, Τετάρτη, Παρασκευή–Κυριακή 10:00–18:00. Πέμπτη 12:00–20:00. Δευτέρα και αργίες κλειστά.', 'Γενική είσοδος 8 €, μειωμένο 4 €.'],
    zh: ['周二、周三、周五至周日 10:00–18:00，周四 12:00–20:00，周一及公共假日闭馆。', '全票 8 欧元，优惠票 4 欧元。'],
  },
  'macedonian-struggle-museum': {
    en: ['Mon, Tue, Thu, Fri 09:00–14:00. Wed 09:00–20:00. Sat 10:00–14:00. Sun closed.', 'General admission €4, reduced €2.'],
    el: ['Δευτέρα, Τρίτη, Πέμπτη, Παρασκευή 09:00–14:00. Τετάρτη 09:00–20:00. Σάββατο 10:00–14:00. Κυριακή κλειστά.', 'Γενική είσοδος 4 €, μειωμένο 2 €.'],
    zh: ['周一、周二、周四、周五 09:00–14:00，周三 09:00–20:00，周六 10:00–14:00，周日闭馆。', '全票 4 欧元，优惠票 2 欧元。'],
  },
  rotunda: {
    en: ['Apr–Sep 08:00–20:00, Oct 1–15 08:00–19:00, Oct 16–31 08:00–18:00, Nov–Mar 08:30–15:30. Closed Tuesdays. Last entry 20 min before closing.', 'Full €10, reduced €5.'],
    el: ['Απρ.–Σεπτ. 08:00–20:00, 1–15 Οκτ. 08:00–19:00, 16–31 Οκτ. 08:00–18:00, Νοε.–Μαρ. 08:30–15:30. Κλειστά την Τρίτη. Τελευταία είσοδος 20 λεπτά πριν το κλείσιμο.', 'Πλήρες €10, μειωμένο €5.'],
    zh: ['4–9 月 08:00–20:00，10 月上半月 08:00–19:00、下半月 08:00–18:00，11 月至次年 3 月 08:30–15:30。周二闭馆，最晚入场为闭馆前 20 分钟。', '全票 €10，优惠票 €5。'],
  },
  'galerius-palace': {
    en: [palaceAndForumHours.en, 'Full €5, reduced €3.'],
    el: [palaceAndForumHours.el, 'Πλήρες €5, μειωμένο €3.'],
    zh: [palaceAndForumHours.zh, '全票 €5，优惠票 €3。'],
  },
  'roman-forum': {
    en: [palaceAndForumHours.en, 'Full €10, reduced €5. Includes the archaeological site and the museum.'],
    el: [palaceAndForumHours.el, 'Πλήρες €10, μειωμένο €5. Περιλαμβάνει τον αρχαιολογικό χώρο και το μουσείο.'],
    zh: [palaceAndForumHours.zh, '全票 €10，优惠票 €5，包含考古遗址及博物馆。'],
  },
  'bey-hamam': {
    en: ['10:00–13:00 year-round, closed Tuesdays. Last entry at 12:40, standard holiday closures apply.', 'Free admission.'],
    el: ['10:00–13:00 όλο το έτος, κλειστά την Τρίτη. Τελευταία είσοδος 12:40, ισχύουν οι αργίες του χώρου.', 'Ελεύθερη είσοδος.'],
    zh: ['全年 10:00–13:00，周二闭馆，最晚 12:40 入场。法定闭馆日见场馆公告。', '免费开放。'],
  },
  'byzantine-bath': {
    en: ['Wednesday visits by arrangement with the Ephorate of Antiquities.', 'Ask the Ephorate about admission as part of arranging a visit.'],
    el: ['Επισκέψεις την Τετάρτη κατόπιν συνεννόησης με την Εφορεία Αρχαιοτήτων.', 'Για το κόστος εισόδου απευθυνθείτε στην Εφορεία μαζί με το αίτημα επίσκεψης.'],
    zh: ['周三预约参观，由塞萨洛尼基市文物局安排。', '向文物局预约时一并查询入场费用。'],
  },
  'agios-dimitrios': {
    en: ['Visit the nave around services. Winter crypt hours are Mon, Wed and Thu 08:00–15:00, Fri 08:00–13:00 and 19:00–21:00, Sat and Sun 07:30–14:30.', 'The nave and the crypt have separate access arrangements.'],
    el: ['Επισκεφθείτε τον ναό εκτός ακολουθίας. Χειμερινό ωράριο κρύπτης Δευ., Τετ., Πέμ. 08:00–15:00, Παρ. 08:00–13:00 και 19:00–21:00, Σάβ. και Κυρ. 07:30–14:30.', 'Ο ναός και η κρύπτη έχουν χωριστή πρόσβαση.'],
    zh: ['主殿参观避开礼拜时段。地下圣室冬季周一、周三、周四 08:00–15:00，周五 08:00–13:00 及 19:00–21:00，周六及周日 07:30–14:30。', '主殿与地下圣室分开安排入场。'],
  },
  'jewish-museum': {
    en: ['Mon–Fri 09:00–14:00, Wed also 17:00–20:00, Sun 10:00–14:00. Saturday and holidays closed. Last entry 30 min before closing.', 'General €8, student €3, under 18 free.'],
    el: ['Δευ.–Παρ. 09:00–14:00, Τετ. και 17:00–20:00, Κυρ. 10:00–14:00. Κλειστά Σάββατο και αργίες. Τελευταία είσοδος 30 λεπτά πριν το κλείσιμο.', 'Γενική είσοδος €8, φοιτητικό €3, κάτω των 18 δωρεάν.'],
    zh: ['周一至周五 09:00–14:00，周三另开 17:00–20:00，周日 10:00–14:00。周六及假日闭馆，最晚入场为闭馆前 30 分钟。', '普通票 €8，学生票 €3，未满 18 岁免费。'],
  },
  heptapyrgion: {
    en: ['Apr–May 08:00–19:00, Jun–Oct 10:00–17:00, Nov–Mar 08:30–15:30. Closed Tuesdays. Last admission 20 minutes before closing.', 'Full €10, reduced €5.'],
    el: ['Απρ.–Μάιος 08:00–19:00, Ιούν.–Οκτ. 10:00–17:00, Νοέ.–Μάρτ. 08:30–15:30. Κλειστά τις Τρίτες. Τελευταία είσοδος 20 λεπτά πριν το κλείσιμο.', 'Πλήρες 10 €, μειωμένο 5 €.'],
    zh: ['4–5 月 08:00–19:00，6–10 月 10:00–17:00，11 月至次年 3 月 08:30–15:30。周二闭馆，最晚入场为闭馆前 20 分钟。', '全票 €10，优惠票 €5。'],
  },
  'white-tower': {
    en: ['Apr–Oct 08:00–21:00, Nov–Mar 08:30–15:30. Last admission 20 minutes before closing.', 'Full €8, reduced €4.'],
    el: ['Απρ.–Οκτ. 08:00–21:00, Νοέ.–Μάρτ. 08:30–15:30. Τελευταία είσοδος 20 λεπτά πριν το κλείσιμο.', 'Πλήρες 8 €, μειωμένο 4 €.'],
    zh: ['4–10 月 08:00–21:00，11 月至次年 3 月 08:30–15:30。最晚入场为闭馆前 20 分钟。', '全票 €8，优惠票 €4。'],
  },
  'archaeological-museum': {
    en: ['09:00–17:00. Closed Tuesdays from November through March. Last admission 20 minutes before closing.', 'Full €10, reduced €5.'],
    el: ['09:00–17:00. Κλειστά τις Τρίτες από Νοέμβριο έως Μάρτιο. Τελευταία είσοδος 20 λεπτά πριν το κλείσιμο.', 'Πλήρες 10 €, μειωμένο 5 €.'],
    zh: ['09:00–17:00。11 月至次年 3 月逢周二闭馆，最晚入场为闭馆前 20 分钟。', '全票 €10，优惠票 €5。'],
  },
  'byzantine-culture-museum': {
    en: ['Nov–Mar 08:30–15:30, closed Tuesdays. May 8–Oct 31 daily 08:00–20:00. See the museum calendar for April and early May.', 'Full €10, reduced €5.'],
    el: ['Νοέ.–Μάρτ. 08:30–15:30, κλειστά τις Τρίτες. 8 Μαΐου–31 Οκτ. καθημερινά 08:00–20:00. Για τον Απρίλιο και τις αρχές Μαΐου δείτε το πρόγραμμα του μουσείου.', 'Πλήρες 10 €, μειωμένο 5 €.'],
    zh: ['11 月至次年 3 月 08:30–15:30，周二闭馆。5 月 8 日至 10 月 31 日每天 08:00–20:00。4 月与 5 月上旬时段见馆方日历。', '全票 €10，优惠票 €5。'],
  },
};

const labels = {
  en: {
    explore: 'Explore the attraction',
    visitAdvice: 'Plan your visit',
    highlights: 'Highlights',
    discovery: 'Discover the site',
    rules: 'Visitor etiquette',
    lodging: 'Where to stay',
    rating: 'Rating and reviews on Google Maps',
    arrival: 'Address and directions',
    type: 'Attraction type',
    localName: 'Name on local signage',
    authority: 'Operator or heritage authority',
    transportQuestion: 'How do I get there?',
    adviceQuestion: 'What should I make time for?',
    nearby: 'Attractions near Trigonion Tower',
    more: 'More nearby attractions',
    directory: 'Choose your next stop in Ano Poli, the historic centre or along the Thessaloniki waterfront.',
    about: 'About', continueWalk: 'Continue on foot to', photoQuestion: 'Where should I stand for a photo?', nextQuestion: 'What can I combine with this stop?', directions: 'Walking directions', basics: 'Basic information', address: 'Address or approach', area: 'Area',
    time: 'Suggested time', hours: 'Opening hours', tickets: 'Admission', transport: 'Getting there',
    route: 'Suggested visit', photo: 'Where to take photos', reviews: 'Visitor reviews',
    map: 'Open Google Maps', reviewLink: 'View ratings, reviews and directions on Google Maps', source: 'Visitor information', photoSource: 'Photo details',
    questions: ['Which street should I use?', 'When can I go in?', 'Do I need a ticket?', 'How much time should I allow?', 'What should I look for first?'],
    start: 'Start at', fromTower: 'Walk from Trigonion Tower',
  },
  el: {
    explore: 'Γνωρίστε το αξιοθέατο',
    visitAdvice: 'Οργανώστε την επίσκεψη',
    highlights: 'Τι ξεχωρίζει',
    discovery: 'Ιστορία και αρχιτεκτονική',
    rules: 'Κανόνες επίσκεψης',
    lodging: 'Πού να μείνετε',
    rating: 'Βαθμολογία και κριτικές στο Google Maps',
    arrival: 'Διεύθυνση και οδηγίες',
    type: 'Είδος αξιοθέατου',
    localName: 'Ονομασία στη σήμανση',
    authority: 'Φορέας λειτουργίας ή προστασίας',
    transportQuestion: 'Πώς θα φτάσω εκεί;',
    adviceQuestion: 'Τι αξίζει περισσότερο χρόνο;',
    nearby: 'Αξιοθέατα κοντά στον Πύργο Τριγωνίου',
    more: 'Περισσότερα κοντινά αξιοθέατα',
    directory: 'Διαλέξτε την επόμενη στάση στην Άνω Πόλη, στο ιστορικό κέντρο ή στην παραλία της Θεσσαλονίκης.',
    about: 'Σχετικά με', continueWalk: 'Συνεχίστε με τα πόδια προς', photoQuestion: 'Από πού να φωτογραφίσω;', nextQuestion: 'Ποια άλλη στάση μπορώ να συνδυάσω;', directions: 'Οδηγίες πεζοπορίας', basics: 'Βασικές πληροφορίες', address: 'Διεύθυνση ή πρόσβαση', area: 'Περιοχή',
    time: 'Προτεινόμενος χρόνος', hours: 'Ωράριο λειτουργίας', tickets: 'Είσοδος', transport: 'Πρόσβαση',
    route: 'Προτεινόμενη επίσκεψη', photo: 'Σημεία φωτογράφισης', reviews: 'Κριτικές επισκεπτών',
    map: 'Άνοιγμα στο Google Maps', reviewLink: 'Βαθμολογίες, κριτικές και οδηγίες στο Google Maps', source: 'Πληροφορίες επίσκεψης', photoSource: 'Στοιχεία φωτογραφίας',
    questions: ['Από ποια οδό να έρθω;', 'Πότε μπορώ να μπω;', 'Χρειάζομαι εισιτήριο;', 'Πόσο χρόνο να υπολογίσω;', 'Τι να προσέξω πρώτα;'],
    start: 'Ξεκινήστε από', fromTower: 'Πεζή διαδρομή από τον Πύργο Τριγωνίου',
  },
  zh: {
    explore: '探索景点',
    visitAdvice: '游览建议',
    highlights: '景区特色',
    discovery: '发现景点的历史与建筑',
    rules: '游览须知',
    lodging: '住宿建议',
    rating: '在 Google 地图查看评分与评价',
    arrival: '交通指南',
    type: '景点类型',
    localName: '当地标识名称',
    authority: '运营或文保机构',
    transportQuestion: '怎么到达景点？',
    adviceQuestion: '这站最值得多留时间看什么？',
    nearby: '三角塔周边景点',
    more: '更多周边专页',
    directory: '从上城区、历史市中心和塞萨洛尼基海滨挑选下一站。',
    about: '关于', continueWalk: '步行接到下一站', photoQuestion: '站在哪里拍比较好？', nextQuestion: '这站适合和哪里一起走？', directions: '查看步行路线', basics: '基础信息', address: '地址或入口', area: '所在区域',
    time: '建议停留', hours: '开放时间', tickets: '门票', transport: '交通方式',
    route: '建议游览路线', photo: '拍照机位', reviews: '游客评价',
    map: '打开 Google 地图', reviewLink: '在 Google 地图查看评分、游客评价与导航', source: '访客信息', photoSource: '照片详情',
    questions: ['从哪条街到达？', '什么时候可以进去？', '需要门票吗？', '适合留多少时间？', '到了先看什么？'],
    start: '出发点', fromTower: '从三角塔步行到这里',
  },
};

type Place = {
  name: Record<TopicLocale, string>;
  tip: Record<TopicLocale, string>;
  history: Record<TopicLocale, string>;
  photo: Record<TopicLocale, string>;
  visit: Record<TopicLocale, string>;
  detail: Record<TopicLocale, string>;
  address: string;
  area: keyof typeof areas;
  kind: keyof typeof access;
  about?: Record<TopicLocale, string>;
  route?: Record<TopicLocale, string[]>;
  faq?: Record<TopicLocale, { q: string; a: string }[]>;
  image?: { src: string; file: string; credit?: string };
};

const registry = places as Record<string, Place>;
export const featuredNearby = [
  'nearby/momus-photography', 'nearby/momus-contemporary',
  'nearby/macedonian-struggle-museum', 'nearby/heptapyrgion', 'nearby/rotunda', 'nearby/white-tower', 'nearby/roman-forum', 'nearby/umbrellas',
];

export const nearbySlugs = Object.keys(registry).map((id) => `nearby/${id}`);
const locales = ['el', 'en', 'zh'] as const;
export const nearbyLabels = labels;

export function getPlace(slug: string, locale: TopicLocale) {
  if (!slug.startsWith('nearby/')) return;
  const id = slug.slice('nearby/'.length);
  const place = registry[id];
  if (!place) return;
  const [defaultHours, defaultTickets, time] = access[place.kind][locale];
  const [hours, tickets] = schedules[id]?.[locale] ?? [defaultHours, defaultTickets];
  const source = visitorSites[id] ?? (id === 'heptapyrgion' ? official.tower : galleries.has(id) ? official.gallery :
    authority.has(id) ? official.monuments : heritage.has(id) ? official.unesco :
    place.area === 'upper' ? official.upper : official.map);
  const address = `${place.address}, Θεσσαλονίκη`;
  const walk = walks.find((stops) => stops.includes(id));
  const index = walk?.indexOf(id) ?? -1;
  const nextId = walk?.[index + 1] ?? walk?.[index - 1];
  const next = nextId ? registry[nextId] : undefined;
  const query = `${place.name.el}, ${address}`;
  const walkingMap = next ? `https://www.google.com/maps/dir/?${new URLSearchParams({
    api: '1', origin: query, destination: `${next.name.el}, ${next.address}, Θεσσαλονίκη`,
    travelmode: 'walking',
  })}` : undefined;
  return {
    name: place.name[locale],
    localName: place.name.el,
    tip: place.tip[locale],
    history: place.history[locale],
    about: place.about?.[locale],
    route: place.route?.[locale],
    faq: place.faq?.[locale],
    photo: place.photo[locale],
    next: next && { name: next.name[locale], slug: `nearby/${nextId}`, walkingMap },
    address,
    area: areas[place.area][locale],
    transport: venueTransport[id]?.[locale] ?? (id === 'macedonian-struggle-museum' ? {
      en: 'From Ano Poli, walk downhill toward Agias Sofias. By bus, use Mitropoli or Agia Sofia, then walk to 23 Proxenou Koromila beside the cathedral.',
      el: 'Από την Άνω Πόλη κατηφορίστε προς την Αγίας Σοφίας. Με λεωφορείο κατεβείτε στη Μητρόπολη ή στην Αγία Σοφία και συνεχίστε στην Προξένου Κορομηλά 23.',
      zh: '从上城区沿圣索菲亚街下坡。乘公交可在 Mitropoli 或 Agia Sofia 下车，再步行到主教座堂旁的 23 号入口。',
    }[locale] : travel[place.area][locale]),
    lodging: lodging[place.area][locale],
    advice: place.visit[locale],
    detail: place.detail[locale],
    type: visitRules[place.kind][locale][0],
    rules: visitRules[place.kind][locale][1],
    hours, tickets, time, source,
    authority: venueStewards[id]?.[locale] ?? (authority.has(id) || heritage.has(id) ? supervisors.antiquities[locale] :
      galleries.has(id) ? supervisors.gallery[locale] : undefined),
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
    fromTower: `https://www.google.com/maps/dir/?${new URLSearchParams({
      api: '1', origin: 'Πύργος Τριγωνίου, Θεσσαλονίκη', destination: query, travelmode: 'walking',
    })}`,
    image: place.image,
  };
}

export function addNearbyTopics(content: Record<string, Partial<Record<TopicLocale, TopicContent>>>) {
  for (const locale of locales) {
    const label = labels[locale];
    const directory = content.nearby?.[locale];
    content.nearby[locale] = directory
      ? { ...directory, related: [...new Set([...(directory.related ?? []), ...nearbySlugs])] }
      : { title: label.nearby, description: label.directory, intro: label.directory, updated: '', sections: [], faq: [], related: nearbySlugs };
    for (const slug of nearbySlugs) {
      const place = getPlace(slug, locale)!;
      const entry = (content[slug] ??= {});
      const existing = entry[locale];
      const answers = [place.address, place.hours, place.tickets, place.time, place.tip];
      const faq = [
        ...(place.faq ?? []),
        ...label.questions.map((q, index) => ({ q, a: answers[index] })),
        { q: label.transportQuestion, a: place.transport },
        { q: label.adviceQuestion, a: place.advice },
        { q: label.photoQuestion, a: place.photo },
        ...(place.next ? [{ q: label.nextQuestion, a: `${label.continueWalk} ${place.next.name}.` }] : []),
      ];
      const area = registry[slug.slice('nearby/'.length)].area;
      const closeBy = nearbySlugs.filter((other) => other !== slug && registry[other.slice('nearby/'.length)].area === area).slice(0, 3);
      const existingQuestions = new Set(existing?.faq.map(({ q }) => q.trim()) ?? []);
      entry[locale] = existing
        ? { ...existing, related: [...new Set([...(existing.related ?? []), 'nearby', ...closeBy])],
            faq: [...existing.faq, ...faq.filter(({ q }) => !existingQuestions.has(q.trim()))] }
        : { title: place.name, description: place.tip, intro: place.tip, updated: '', sections: [], faq, related: ['nearby', ...closeBy] };
    }
  }
}
