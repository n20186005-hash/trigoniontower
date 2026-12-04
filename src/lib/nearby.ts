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
    en: 'On foot from Trigonion Tower, use the public streets of Ano Poli. Follow the entrance pin and choose a route with fewer stairways if the cobbles are wet. Stay in Ano Poli for an early start at the walls.',
    el: 'Από τον Πύργο Τριγωνίου ακολουθήστε τους δημόσιους δρόμους της Άνω Πόλης. Χρησιμοποιήστε την ένδειξη της εισόδου και προτιμήστε διαδρομή με λιγότερες σκάλες όταν γλιστρά το λιθόστρωτο. Διαμονή στην Άνω Πόλη διευκολύνει μια πρωινή επίσκεψη στα τείχη.',
    zh: '从三角塔沿上城区公共街道步行，用下方地图找入口。石板湿滑时选少台阶的路线。想清早看城墙，住上城区走起来更顺。',
  },
  center: {
    en: 'From Trigonion Tower, descend through Ano Poli toward Egnatia and use the listed street for the final approach. Plan the climb back separately. A stay in the historic centre keeps these stops within a single city walk.',
    el: 'Από τον Πύργο Τριγωνίου κατεβείτε μέσω της Άνω Πόλης προς την Εγνατία και ακολουθήστε την αναγραφόμενη οδό. Υπολογίστε χωριστά την ανηφορική επιστροφή. Με διαμονή στο ιστορικό κέντρο οι στάσεις συνδυάζονται σε έναν περίπατο.',
    zh: '从三角塔穿过上城区下坡，朝埃格纳蒂亚大道走，最后按地址找入口。回程是上坡，可单独安排。住历史市中心，适合把这一带景点连成一趟步行。',
  },
  waterfront: {
    en: 'From Ano Poli, go downhill to the waterfront and finish on foot along the promenade. Stay near the seafront if you plan to fit a sunset walk into the same day.',
    el: 'Από την Άνω Πόλη κατεβείτε στην παραλία και ολοκληρώστε την προσέγγιση με τα πόδια από τον παραλιακό περίπατο. Μείνετε κοντά στη θάλασσα αν θέλετε να συνδυάσετε τη στάση με το ηλιοβασίλεμα.',
    zh: '从上城区下到海边，最后沿滨海步道走到景点。如果同一天还想散步看夕阳，住海滨一带更方便。',
  },
  east: {
    en: 'Plan this stop with the east side of the centre. From Ano Poli, take a taxi to the listed entrance if you want to save the walking for the museum district and seafront.',
    el: 'Συνδυάστε τη στάση με τα ανατολικά του κέντρου. Από την Άνω Πόλη πάρτε ταξί στην αναγραφόμενη είσοδο αν θέλετε να κρατήσετε το περπάτημα για τα μουσεία και την παραλία.',
    zh: '这站适合和市中心东侧景点一起排。从上城区可搭出租车到所列入口，把步行时间留给博物馆区和海滨。',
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
  unesco: 'https://whc.unesco.org/en/list/456/maps/',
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
  'agios-nikolaos-orphanos', 'profitis-ilias', 'thessaloniki-walls', 'anna-paleologina-gate']);
const galleries = new Set(['alatza-imaret', 'yeni-mosque', 'villa-bianca']);
const heritage = new Set(['vlatadon-monastery', 'hosios-david', 'byzantine-bath', 'agia-aikaterini',
  'acheiropoietos', 'transfiguration-church']);
const visitorSites: Record<string, string> = {
  'archaeological-museum': 'https://www.amth.gr/en/visit/hours-and-tickets',
  'byzantine-culture-museum': 'https://www.mbp.gr/en/visit/',
  'white-tower': 'https://www.mbp.gr/en/visit/',
  'jewish-museum': 'https://www.jmth.gr/',
  'cinema-museum': 'https://www.filmfestival.gr/en/cinema-museum',
  'modiano-market': 'https://www.agoramodiano.com/',
  'ataturk-museum': 'https://thessaloniki.travel/exploring-the-city/art-culture/museums/ataturk-museum/',
  'holy-archangels': 'https://thessaloniki.travel/exploring-the-city/religion/greek-orthodox-churches/church-of-taxiarches/',
};

const schedules: Record<string, Record<TopicLocale, [string, string]>> = {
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
    nearby: 'Attractions near Trigonion Tower',
    directory: 'Choose your next stop in Ano Poli, the historic centre or along the Thessaloniki waterfront.',
    about: 'About this stop', basics: 'Basic information', address: 'Address or approach', area: 'Area',
    time: 'Suggested time', hours: 'Opening and access', tickets: 'Admission', transport: 'Getting there and where to stay',
    route: 'Suggested visit', photo: 'Where to take photos', reviews: 'Visitor reviews and map',
    map: 'Open Google Maps', reviewLink: 'View ratings, reviews and directions on Google Maps', source: 'Visitor information', photoSource: 'Photo details',
    questions: ['Which street should I use?', 'When can I go in?', 'Do I need a ticket?', 'How much time should I allow?', 'What should I look for first?'],
    routeSteps: ['Start at the address listed above and look for the local name on the entrance sign.', 'Check the opening arrangements before continuing inside.'],
    photoAdvice: 'Use a public pavement or a permitted visitor area for your first photo. Inside, follow posted photography rules.',
  },
  el: {
    nearby: 'Αξιοθέατα κοντά στον Πύργο Τριγωνίου',
    directory: 'Διαλέξτε την επόμενη στάση στην Άνω Πόλη, στο ιστορικό κέντρο ή στην παραλία της Θεσσαλονίκης.',
    about: 'Σχετικά με τη στάση', basics: 'Βασικές πληροφορίες', address: 'Διεύθυνση ή πρόσβαση', area: 'Περιοχή',
    time: 'Προτεινόμενος χρόνος', hours: 'Ωράριο και πρόσβαση', tickets: 'Είσοδος', transport: 'Πρόσβαση και διαμονή',
    route: 'Προτεινόμενη επίσκεψη', photo: 'Σημεία φωτογράφισης', reviews: 'Κριτικές επισκεπτών και χάρτης',
    map: 'Άνοιγμα στο Google Maps', reviewLink: 'Βαθμολογίες, κριτικές και οδηγίες στο Google Maps', source: 'Πληροφορίες επίσκεψης', photoSource: 'Στοιχεία φωτογραφίας',
    questions: ['Από ποια οδό να έρθω;', 'Πότε μπορώ να μπω;', 'Χρειάζομαι εισιτήριο;', 'Πόσο χρόνο να υπολογίσω;', 'Τι να προσέξω πρώτα;'],
    routeSteps: ['Ξεκινήστε από την παραπάνω διεύθυνση και αναζητήστε την ονομασία στην είσοδο.', 'Δείτε τους όρους επίσκεψης πριν μπείτε.'],
    photoAdvice: 'Φωτογραφίστε αρχικά από δημόσιο πεζοδρόμιο ή επιτρεπόμενο χώρο. Στο εσωτερικό τηρήστε τους αναρτημένους κανόνες.',
  },
  zh: {
    nearby: '三角塔周边景点',
    directory: '从上城区、历史市中心和塞萨洛尼基海滨挑选下一站。',
    about: '关于这处景点', basics: '基础信息', address: '地址或入口', area: '所在区域',
    time: '建议停留', hours: '开放时间与入场', tickets: '门票', transport: '交通方式与住宿建议',
    route: '建议游览路线', photo: '拍照机位', reviews: '游客评价与地图',
    map: '打开 Google 地图', reviewLink: '在 Google 地图查看评分、游客评价与导航', source: '访客信息', photoSource: '照片详情',
    questions: ['从哪条街到达？', '什么时候可以进去？', '需要门票吗？', '适合留多少时间？', '到了先看什么？'],
    routeSteps: ['按上方地址到达，认准入口处的希腊文名称。', '按该景点的开放安排选择入内或从街上看外观。'],
    photoAdvice: '先从公共人行道或允许停留的访客区取景，室内拍摄按现场标识。',
  },
};

type Place = {
  name: Record<TopicLocale, string>;
  tip: Record<TopicLocale, string>;
  address: string;
  area: keyof typeof areas;
  kind: keyof typeof access;
  image?: { src: string; file: string };
};

const registry = places as Record<string, Place>;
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
  const source = id === 'heptapyrgion' ? official.tower : galleries.has(id) ? official.gallery :
    authority.has(id) ? official.monuments : heritage.has(id) ? official.unesco :
    visitorSites[id] ?? (place.area === 'upper' ? official.upper : official.map);
  const address = `${place.address}, Θεσσαλονίκη`;
  return {
    name: place.name[locale],
    localName: place.name.el,
    tip: place.tip[locale],
    address,
    area: areas[place.area][locale],
    transport: travel[place.area][locale],
    hours, tickets, time, source,
    authority: authority.has(id) ? supervisors.antiquities[locale] :
      galleries.has(id) ? supervisors.gallery[locale] : undefined,
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name.el}, ${address}`)}`,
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
      const faq = label.questions.map((q, index) => ({ q, a: answers[index] }));
      const area = registry[slug.slice('nearby/'.length)].area;
      const closeBy = nearbySlugs.filter((other) => other !== slug && registry[other.slice('nearby/'.length)].area === area).slice(0, 3);
      entry[locale] = existing
        ? { ...existing, related: [...new Set([...(existing.related ?? []), 'nearby', ...closeBy])],
            faq: [...existing.faq, ...faq.slice(0, Math.max(0, 5 - existing.faq.length))] }
        : { title: place.name, description: place.tip, intro: place.tip, updated: '', sections: [], faq, related: ['nearby', ...closeBy] };
    }
  }
}
