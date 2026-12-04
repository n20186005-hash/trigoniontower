import { addNearbyTopics, nearbySlugs } from './nearby';

export type TopicLocale = 'el' | 'en' | 'zh';

export interface TopicSection {
  id?: string;
  title: string;
  body: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicContent {
  title: string;
  description: string;
  intro: string;
  updated: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  related?: string[];
}

// The full 40-page plan (URLs relative to /<locale>/). This list documents the
// intended scope; only slugs present in CONTENT are actually published.
export const TOPIC_SLUGS: string[] = [
  // Visit & transport (10)
  'routes/white-tower-to-trigonion-tower',
  'visit/tickets-opening-hours',
  'visit/how-to-get-there',
  'routes/aristotelous-square-to-trigonion-tower',
  'visit/bus-guide',
  'visit/parking',
  'visit/from-thessaloniki-airport',
  'visit/how-long-to-spend',
  'visit/accessibility',
  'visit/with-children',
  // Nearby & history (10)
  'ano-poli',
  'nearby',
  'nearby/heptapyrgion',
  'nearby/vlatadon-monastery',
  'nearby/hosios-david',
  'nearby/anna-paleologina-gate',
  'nearby/thessaloniki-walls',
  'nearby/agios-nikolaos-orphanos',
  'nearby/byzantine-bath',
  'history',
  // Food, drink & dining areas (10)
  'food',
  'food/cafes',
  'food/tsinari',
  'food/kreonidis-balcony',
  'food/yenti',
  'food/breakfast-bakeries',
  'food/meze-ouzo-tsipouro',
  'food/vegetarian-options',
  'food/terrace-cafes-bars',
  'food/budget-meals',
  // Walking, photography & experiences (10)
  'experiences/sunset',
  'experiences/photography',
  'experiences/viewpoints',
  'experiences/after-dark',
  'routes/ano-poli-walking-tour',
  'itineraries/half-day',
  'itineraries/one-day-thessaloniki',
  'routes/unesco-monuments',
  'visit/summer',
  'visit/rainy-day',
];

export const CONTENT: Record<string, Partial<Record<TopicLocale, TopicContent>>> = {
  // 1) White Tower → Trigonion Tower route
  'routes/white-tower-to-trigonion-tower': {
    en: {
      title: 'White Tower to Trigonion Tower: Distance, Walk & Transport',
      description:
        'Plan the walk from the White Tower to Trigonion Tower in Thessaloniki: straight-line distance, on-foot time with the climb, buses and taxis.',
      intro:
        'The White Tower on the waterfront and Trigonion Tower in the Upper Town (Ano Poli) bookend one of Thessaloniki’s most rewarding walks — city life below, Byzantine walls above. This page covers the distance, the climb and the practical transport options.',
      updated: 'October 2026',
      sections: [
        {
          id: 'overview',
          title: 'Distance at a glance',
          body: 'The two towers are about 2.5 km apart in a straight line, but the walking route is longer — roughly 3 to 4 km — because you climb from sea level to the Upper Town, gaining around 90–110 m. The walk is mostly uphill on the way up.',
        },
        {
          id: 'on-foot',
          title: 'Walking',
          body: 'From the White Tower, follow the waterfront and Nikis Avenue east, then head inland toward Aristotelous Square and up through the streets and steps of Ano Poli. Allow 45–70 minutes depending on pace, heat and how often you stop. The final approach to the tower involves steps and narrow lanes; wear comfortable shoes.',
        },
        {
          id: 'by-bus',
          title: 'Bus and taxi',
          body: 'City buses cover the lower city but do not reach the pedestrian core of the Upper Town; the last stretch is always on foot. A taxi or rideshare from the centre takes about 10–15 minutes, longer in traffic and with one-way streets. Ask to be dropped at the edge of the pedestrian zone near the walls.',
        },
        {
          id: 'practical',
          title: 'When to do it',
          body: 'Walk in the morning or late afternoon to avoid midday heat in summer. Carry water, and note that the section around the tower has limited shade and lighting after dark. Going up in the late afternoon lets you arrive for the sunset (see the sunset page).',
        },
      ],
      faq: [
        { q: 'How far is the White Tower from Trigonion Tower?', a: 'About 2.5 km in a straight line; 3–4 km on foot because of the climb into Ano Poli.' },
        { q: 'Can I walk between them?', a: 'Yes. Expect 45–70 minutes on foot with an uphill finish on steps and lanes.' },
        { q: 'Is there a bus?', a: 'Buses reach the lower city; the final ascent to the tower is on foot through the pedestrian Upper Town.' },
        { q: 'How much is a taxi?', a: 'Roughly €8–12 from the city centre, more with traffic; the driver can only get you to the edge of the pedestrian zone.' },
      ],
      related: ['visit/how-to-get-there', 'visit/bus-guide', 'experiences/sunset', 'ano-poli'],
    },
    el: {
      title: 'Λευκός Πύργος προς Πύργο Τριγωνίου: Απόσταση, Περπάτημα & Μετακίνηση',
      description:
        'Σχεδιάστε τη διαδρομή με τα πόδια από τον Λευκό Πύργο στον Πύργο Τριγωνίου στη Θεσσαλονίκη: απόσταση, χρόνος ανηφόρας, λεωφορεία και ταξί.',
      intro:
        'Ο Λευκός Πύργος στην παραλία και ο Πύργος Τριγωνίου στην Άνω Πόλη οριοθετούν μία από τις πιο απολαυστικές βόλτες της Θεσσαλονίκης — η πόλη από κάτω, τα βυζαντινά τείχη από πάνω. Η σελίδα καλύπτει την απόσταση, την ανηφόρα και τις πρακτικές επιλογές μετακίνησης.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'overview',
          title: 'Η απόσταση με μια ματιά',
          body: 'Οι δύο πύργοι απέχουν περίπου 2,5 χλμ σε ευθεία γραμμή, αλλά η διαδρομή με τα πόδια είναι μεγαλύτερη — περίπου 3 έως 4 χλμ — γιατί ανεβαίνετε από τη στάθμη της θάλασσας στην Άνω Πόλη, κερδίζοντας περίπου 90–110 μ. Η πορεία είναι κυρίως ανηφορική.',
        },
        {
          id: 'on-foot',
          title: 'Με τα πόδια',
          body: 'Από τον Λευκό Πύργο, ακολουθήστε την παραλία και την οδό Νίκης προς τα ανατολικά, μετά μπείτε στο εσωτερικό προς την Πλατεία Αριστοτέλους και ανεβείτε μέσα από τους δρόμους και τα σκαλοπάτια της Άνω Πόλης. Υπολογίστε 45–70 λεπτά ανάλογα με τον ρυθμό, τη ζέστη και τις στάσεις. Η τελική προσέγγιση στον πύργο περιλαμβάνει σκαλοπάτια και στενά δρομάκια· φορέστε άνετα παπούτσια.',
        },
        {
          id: 'by-bus',
          title: 'Λεωφορείο και ταξί',
          body: 'Τα αστικά λεωφορεία καλύπτουν την κάτω πόλη αλλά δεν φτάνουν στο πεζοδρομημένο κέντρο της Άνω Πόλης· η τελευταία διαδρομή γίνεται πάντα με τα πόδια. Ένα ταξί ή rideshare από το κέντρο χρειάζεται περίπου 10–15 λεπτά, περισσότερο με κίνηση και τους μονόδρομους. Ζητήστε να σας αφήσουν στο όριο της πεζοδρομημένης ζώνης κοντά στα τείχη.',
        },
        {
          id: 'practical',
          title: 'Πότε να το κάνετε',
          body: 'Περπατήστε το πρωί ή αργά το απόγευμα για να αποφύγετε τον καύσωνα το καλοκαίρι. Έχετε μαζί σας νερό, και σημειώστε ότι η περιοχή γύρω από τον πύργο έχει περιορισμένη σκιά και φωτισμό μετά το σκοτάδι. Ανεβαίνοντας αργά το απόγευμα φτάνετε για το ηλιοβασίλεμα (δείτε τη σελίδα ηλιοβασιλέματος).',
        },
      ],
      faq: [
        { q: 'Πόσο μακριά είναι ο Λευκός Πύργος από τον Πύργο Τριγωνίου;', a: 'Περίπου 2,5 χλμ σε ευθεία γραμμή· 3–4 χλμ με τα πόδια λόγω της ανηφόρας προς την Άνω Πόλη.' },
        { q: 'Μπορώ να πάω με τα πόδια;', a: 'Ναι. Υπολογίστε 45–70 λεπτά με τα πόδια, με ανηφορικό τελειωμά σε σκαλοπάτια και δρομάκια.' },
        { q: 'Υπάρχει λεωφορείο;', a: 'Τα λεωφορεία φτάνουν στην κάτω πόλη· η τελική ανάβαση στον πύργο γίνεται με τα πόδια μέσα από την πεζοδρομημένη Άνω Πόλη.' },
        { q: 'Πόσο κοστίζει ένα ταξί;', a: 'Περίπου 8–12 € από το κέντρο, περισσότερο με κίνηση· ο οδηγός μπορεί να σας αφήσει μόνο στο όριο της πεζοδρομημένης ζώνης.' },
      ],
      related: ['visit/how-to-get-there', 'visit/bus-guide', 'experiences/sunset', 'ano-poli'],
    },
  },

  // 2) Tickets & opening hours
  'visit/tickets-opening-hours': {
    en: {
      title: 'Trigonion Tower Tickets & Opening Hours',
      description:
        'Understand the two ways to experience Trigonion Tower: the free open viewing area, and the ticketed interior visits organised by Hellenic Heritage.',
      intro:
        'Trigonion Tower can be enjoyed in two different ways. The open ramparts and exterior viewing area are freely accessible at any time, while entry into the tower interior is organised by the Hellenic Heritage organisation and follows its own ticketed arrangement. This page separates the two so you know what to expect.',
      updated: 'October 2026',
      sections: [
        {
          id: 'two-ways',
          title: 'Two ways to experience the tower',
          body: 'The open ramparts and the exterior viewing terrace are public and free, open around the clock. Entry into the tower interior is a separate, managed activity with a charge. Treat them as two different experiences rather than one ticketed attraction.',
        },
        {
          id: 'tickets',
          title: 'Interior tickets',
          body: 'According to the Hellenic Heritage page, interior visits are full €5 / reduced €3, and from November through March Friday visits are by appointment. Because this arrangement can change, confirm the current days, hours and price with the Ephorate of Antiquities of Thessaloniki City before you travel.',
        },
        {
          id: 'hours',
          title: 'Opening hours',
          body: 'The exterior viewing area is always open. The interior visiting days and hours vary and are set by the heritage organisation, so verify them locally. Daylight visits are recommended, as the area has limited lighting after dark.',
        },
        {
          id: 'access',
          title: 'Practical access',
          body: 'Reaching the tower itself involves steps and slopes within the Upper Town. Allow extra time if you move slowly, and see the accessibility page for more detail.',
        },
      ],
      faq: [
        { q: 'Is Trigonion Tower free?', a: 'The open ramparts and exterior viewing area are free and open at all times. The tower interior is ticketed (€5 / €3) with winter appointments handled by the city’s Ephorate of Antiquities.' },
        { q: 'How much is the interior?', a: 'Full €5, reduced €3 per the Hellenic Heritage listing; From November through March, Friday visits are by appointment.' },
        { q: 'Can you go inside the tower?', a: 'Interior access is arranged by Hellenic Heritage with its own days, hours and ticketing — verify the current schedule with the Ephorate.' },
        { q: 'When is the best time to go?', a: 'Daylight hours, late afternoon or early morning in summer. The exterior area is open 24 hours.' },
      ],
      related: ['visit/how-to-get-there', 'visit/accessibility', 'experiences/sunset'],
    },
    el: {
      title: 'Εισιτήρια & Ωράριο Πύργου Τριγωνίου',
      description:
        'Κατανοήστε τους δύο τρόπους να ζήσετε τον Πύργο Τριγωνίου: την ελεύθερη ανοιχτή περιοχή θέας και τις επί πληρωμή επισκέψεις στο εσωτερικό που οργανώνει η Ελληνική Εταιρεία Πολιτισμού.',
      intro:
        'Ο Πύργος Τριγωνίου μπορεί να απολαυστεί με δύο διαφορετικούς τρόπους. Τα ανοιχτά τείχη και η εξωτερική περιοχή θέας είναι ελεύθερα προσβάσιμα οποιαδήποτε στιγμή, ενώ η είσοδος στο εσωτερικό οργανώνεται από την Ελληνική Εταιρεία Πολιτισμού και ακολουθεί τη δική της επί πληρωμή ρύθμιση. Η σελίδα τα ξεχωρίζει ώστε να ξέρετε τι να περιμένετε.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'two-ways',
          title: 'Δύο τρόποι να ζήσετε τον πύργο',
          body: 'Τα ανοιχτά τείχη και η εξωτερική εξέδρα θέας είναι δημόσια και δωρεάν, ανοιχτά όλο το 24ωρο. Η είσοδος στο εσωτερικό είναι ξεχωριστή, οργανωμένη δραστηριότητα με κόστος. Αντιμετωπίστε τα ως δύο διαφορετικές εμπειρίες και όχι ως ένα εισιτήριο αξιοθέατο.',
        },
        {
          id: 'tickets',
          title: 'Εισιτήρια εσωτερικού',
          body: 'Σύμφωνα με τη σελίδα της Ελληνικής Εταιρείας Πολιτισμού, οι επισκέψεις στο εσωτερικό είναι πλήρες €5 / μειωμένο €3, και από Νοέμβριο έως Μάρτιο γίνονται τις Παρασκευές με ραντεβού. Καθώς η ρύθμιση μπορεί να αλλάξει, επιβεβαιώστε τις τρέχουσες ημέρες, ώρες και τιμή με την Εφορεία Αρχαιοτήτων Πόλης Θεσσαλονίκης πριν ταξιδέψετε.',
        },
        {
          id: 'hours',
          title: 'Ωράριο λειτουργίας',
          body: 'Η εξωτερική περιοχή θέας είναι πάντα ανοιχτή. Οι ημέρες και ώρες επίσκεψης του εσωτερικού διαφέρουν και ορίζονται από τον φορέα, οπότε επιβεβαιώστε τις τοπικά. Συνιστάται η επίσκεψη με φως ημέρας, καθώς η περιοχή έχει περιορισμένο φωτισμό μετά το σκοτάδι.',
        },
        {
          id: 'access',
          title: 'Πρακτική πρόσβαση',
          body: 'Η πρόσβαση στον ίδιο τον πύργο περιλαμβάνει σκαλοπάτια και κλίσεις μέσα στην Άνω Πόλη. Αφιερώστε επιπλέον χρόνο αν κινείστε αργά και δείτε τη σελίδα προσβασιμότητας για περισσότερα.',
        },
      ],
      faq: [
        { q: 'Είναι δωρεάν ο Πύργος Τριγωνίου;', a: 'Τα ανοιχτά τείχη και η εξωτερική περιοχή θέας είναι δωρεάν και ανοιχτά όλες τις ώρες. Το εσωτερικό είναι επί πληρωμή (€5 / €3) και τα χειμερινά ραντεβού κλείνονται με την Εφορεία Αρχαιοτήτων Πόλης Θεσσαλονίκης.' },
        { q: 'Πόσο κοστίζει το εσωτερικό;', a: 'Πλήρες €5, μειωμένο €3 βάσει της Ελληνικής Εταιρείας Πολιτισμού· από Νοέμβριο έως Μάρτιο, Παρασκευές με ραντεβού.' },
        { q: 'Μπορείς να μπεις μέσα στον πύργο;', a: 'Η πρόσβαση στο εσωτερικό ρυθμίζεται από την Ελληνική Εταιρεία Πολιτισμού με δικές της ημέρες, ώρες και εισιτήρια — επιβεβαιώστε το τρέχον πρόγραμμα με την Εφορεία.' },
        { q: 'Πότε είναι η καλύτερη ώρα;', a: 'Ώρες ημέρας, αργά το απόγευμα ή νωρίς το πρωί το καλοκαίρι. Η εξωτερική περιοχή είναι ανοιχτή 24 ώρες.' },
      ],
      related: ['visit/how-to-get-there', 'visit/accessibility', 'experiences/sunset'],
    },
  },

  // 3) How to get there
  'visit/how-to-get-there': {
    en: {
      title: 'How to Get to Trigonion Tower',
      description:
        'Directions to Trigonion Tower in Ano Poli: where it is, buses, taxis and walking from the city centre, plus parking notes.',
      intro:
        'Trigonion Tower sits in the Upper Town (Ano Poli) of Thessaloniki, near the Anna Palaiologina Gate, at Agios Pavlos 546 34. The Upper Town is largely pedestrian, so most visitors combine a short bus or taxi ride with a walk up its lanes and steps. This page is the overview; the bus, parking and walking-route pages add detail.',
      updated: 'October 2026',
      sections: [
        {
          id: 'where',
          title: 'Where it is',
          body: 'The tower is at the southern edge of the Byzantine walls in Ano Poli, above the city centre. Its address is Agios Pavlos 546 34, Thessaloniki. The nearest landmark gate is the Anna Palaiologina Gate (see the gate page).',
        },
        {
          id: 'by-bus',
          title: 'By bus',
          body: 'City buses (OASTH) run toward the Upper Town from the centre; get off at the highest convenient stop and walk up. Line numbers and stops change, so check the current OASTH network before you go. See the bus guide page for more.',
        },
        {
          id: 'taxi',
          title: 'Taxi and rideshare',
          body: 'A taxi or rideshare can take you to the edge of the pedestrian zone near the walls; the final approach is on foot. Agree the fare or use the meter, and expect one-way streets to add a few minutes.',
        },
        {
          id: 'on-foot',
          title: 'On foot from the centre',
          body: 'From Aristotelous Square or the lower town, walk up through the streets and steps of Ano Poli. It is a steady climb; allow 30–50 minutes from the centre depending on your start point and pace.',
        },
      ],
      faq: [
        { q: 'What is the address?', a: 'Agios Pavlos 546 34, Thessaloniki, near the Anna Palaiologina Gate in the Upper Town.' },
        { q: 'Can I drive all the way?', a: 'No — the core of Ano Poli is pedestrian. Drive or taxi to the edge, then walk up.' },
        { q: 'Which bus goes there?', a: 'Several OASTH lines climb toward the Upper Town; check the current network, as numbers and stops change.' },
        { q: 'How long on foot from the centre?', a: 'About 30–50 minutes with a steady climb, depending on the start point.' },
      ],
      related: ['visit/bus-guide', 'visit/parking', 'routes/white-tower-to-trigonion-tower', 'nearby/anna-paleologina-gate'],
    },
    el: {
      title: 'Πώς να Πάτε στον Πύργο Τριγωνίου',
      description:
        'Οδηγίες για τον Πύργο Τριγωνίου στην Άνω Πόλη: πού βρίσκεται, λεωφορεία, ταξί και περπάτημα από το κέντρο, και σημειώσεις στάθμευσης.',
      intro:
        'Ο Πύργος Τριγωνίου βρίσκεται στην Άνω Πόλη της Θεσσαλονίκης, κοντά στην Πύλη της Άννας Παλαιολογίνας, στον Άγιο Παύλο 546 34. Η Άνω Πόλη είναι σε μεγάλο βαθμό πεζοδρομημένη, οπότε οι περισσότεροι συνδυάζουν μια σύντομη διαδρομή με λεωφορείο ή ταξί με ανηφόρα στα δρομάκια και τα σκαλοπάτια. Αυτή είναι η γενική εικόνα· οι σελίδες λεωφορείου, στάθμευσης και διαδρομής προσθέτουν λεπτομέρειες.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'where',
          title: 'Πού βρίσκεται',
          body: 'Ο πύργος είναι στο νότιο άκρο των βυζαντινών τειχών στην Άνω Πόλη, πάνω από το κέντρο. Η διεύθυνση είναι Άγιος Παύλος 546 34, Θεσσαλονίκη. Το πλησιέστερο ορόσημο είναι η Πύλη της Άννας Παλαιολογίνας (δείτε τη σελίδα πύλης).',
        },
        {
          id: 'by-bus',
          title: 'Με λεωφορείο',
          body: 'Τα αστικά λεωφορεία (ΟΑΣΘ) ανεβαίνουν προς την Άνω Πόλη από το κέντρο· κατεβείτε στην πιο ψηλή βολική στάση και ανεβείτε με τα πόδια. Οι αριθμοί και οι στάσεις αλλάζουν, οπότε ελέγξτε το τρέχον δίκτυο ΟΑΣΘ πριν φύγετε. Δείτε τη σελίδα οδηγού λεωφορείων.',
        },
        {
          id: 'taxi',
          title: 'Ταξί και rideshare',
          body: 'Ένα ταξί ή rideshare μπορεί να σας αφήσει στο όριο της πεζοδρομημένης ζώνης κοντά στα τείχη· η τελική προσέγγιση γίνεται με τα πόδια. Συμφωνήστε την τιμή ή ζητήστε ταξίμετρο και υπολογίστε λίγα λεπτά επιπλέον λόγω μονόδρομων.',
        },
        {
          id: 'on-foot',
          title: 'Με τα πόδια από το κέντρο',
          body: 'Από την Πλατεία Αριστοτέλους ή την κάτω πόλη, ανεβείτε μέσα από τους δρόμους και τα σκαλοπάτια της Άνω Πόλης. Είναι σταθερή ανηφόρα· υπολογίστε 30–50 λεπτά από το κέντρο ανάλογα με το σημείο εκκίνησης και τον ρυθμό.',
        },
      ],
      faq: [
        { q: 'Ποια είναι η διεύθυνση;', a: 'Άγιος Παύλος 546 34, Θεσσαλονίκη, κοντά στην Πύλη της Άννας Παλαιολογίνας στην Άνω Πόλη.' },
        { q: 'Μπορώ να πάω με αυτοκίνητο μέχρι εκεί;', a: 'Όχι — ο πυρήνας της Άνω Πόλης είναι πεζοδρομημένος. Πηγαίνετε ή πάρτε ταξί μέχρι το όριο, μετά ανεβείτε με τα πόδια.' },
        { q: 'Ποιο λεωφορείο πάει;', a: 'Αρκετές γραμμές ΟΑΣΘ ανεβαίνουν προς την Άνω Πόλη· ελέγξτε το τρέχον δίκτυο, καθώς οι αριθμοί και οι στάσεις αλλάζουν.' },
        { q: 'Πόση ώρα με τα πόδια από το κέντρο;', a: 'Περίπου 30–50 λεπτά με σταθερή ανηφόρα, ανάλογα με το σημείο εκκίνησης.' },
      ],
      related: ['visit/bus-guide', 'visit/parking', 'routes/white-tower-to-trigonion-tower', 'nearby/anna-paleologina-gate'],
    },
  },

  // 5) Bus guide
  'visit/bus-guide': {
    en: {
      title: 'Bus Guide to the Upper Town (Ano Poli)',
      description:
        'Which Thessaloniki buses head toward Ano Poli, where they stop, and the walk up to Trigonion Tower.',
      intro:
        'The Upper Town is mostly pedestrian, so buses get you close and you finish on foot. This page explains how to use the city bus network (OASTH) to reach the area, with the usual caveats: line numbers and stops are revised from time to time, so always confirm the current route with OASTH before you travel.',
      updated: 'October 2026',
      sections: [
        {
          id: 'network',
          title: 'The OASTH network',
          body: 'Thessaloniki’s city buses are run by OASTH. Several lines climb from the centre toward the Upper Town and the streets behind it. Because the network is adjusted periodically, use the official OASTH trip planner or a maps app for the day of your visit rather than relying on a fixed line number.',
        },
        {
          id: 'tickets',
          title: 'Buying and validating a ticket',
          body: 'Tickets are bought before boarding — from kiosks, the OASTH app or validators that sell on board in some cases — and must be validated on entry. Keep your ticket until you leave the bus. Day passes are useful if you plan several trips.',
        },
        {
          id: 'stop-and-walk',
          title: 'Where to get off and walk',
          body: 'Get off at the highest convenient stop served by a line climbing the hill, then follow the lanes and steps upward. The last part to the tower and walls is always on foot. Allow 10–20 minutes of walking after the bus depending on your stop.',
        },
        {
          id: 'caveats',
          title: 'Practical caveats',
          body: 'Buses do not enter the pedestrian core. In summer, services can be less frequent in the evening. If you are carrying luggage or travelling with small children, a taxi to the edge of the zone may be simpler.',
        },
      ],
      faq: [
        { q: 'Which bus goes to Ano Poli?', a: 'Several OASTH lines climb toward the Upper Town; check the current network, as numbers and stops change.' },
        { q: 'Do I need a ticket in advance?', a: 'Buy and validate before or on boarding; keep it until you leave the bus.' },
        { q: 'How far is the walk after the bus?', a: 'Usually 10–20 minutes of lanes and steps up to the tower and walls.' },
        { q: 'Can the bus reach the tower?', a: 'No — the core is pedestrian; the bus gets you to the edge.' },
      ],
      related: ['visit/how-to-get-there', 'visit/parking', 'visit/accessibility'],
    },
    el: {
      title: 'Οδηγός Λεωφορείων για την Άνω Πόλη',
      description:
        'Ποια λεωφορεία της Θεσσαλονίκης κατευθύνονται προς την Άνω Πόλη, πού σταματούν και η ανηφόρα προς τον Πύργο Τριγωνίου.',
      intro:
        'Η Άνω Πόλη είναι σε μεγάλο βαθμό πεζοδρομημένη, οπότε τα λεωφορεία σας φέρνουν κοντά και τελειώνετε με τα πόδια. Η σελίδα εξηγεί πώς να χρησιμοποιήσετε το αστικό δίκτυο (ΟΑΣΘ) για να φτάσετε στην περιοχή, με τη συνήθη επιφύλαξη: οι αριθμοί και οι στάσεις αναθεωρούνται κατά καιρούς, οπότε επιβεβαιώστε πάντα τη διαδρομή με τον ΟΑΣΘ πριν ταξιδέψετε.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'network',
          title: 'Το δίκτυο ΟΑΣΘ',
          body: 'Τα αστικά λεωφορεία της Θεσσαλονίκης λειτουργούν από τον ΟΑΣΘ. Αρκετές γραμμές ανεβαίνουν από το κέντρο προς την Άνω Πόλη και τους δρόμους πίσω της. Καθώς το δίκτυο προσαρμόζεται περιοδικά, χρησιμοποιήστε τον επίσημο σχεδιαστή διαδρομών ΟΑΣΘ ή μια εφαρμογή χαρτών την ημέρα της επίσκεψης.',
        },
        {
          id: 'tickets',
          title: 'Αγορά και επικύρωση εισιτηρίου',
          body: 'Τα εισιτήρια αγοράζονται πριν την επιβίβαση — από περίπτερα, την εφαρμογή ΟΑΣΘ ή validators που πωλούν εντός σε ορισμένες περιπτώσεις — και πρέπει να επικυρώνονται κατά την είσοδο. Κρατήστε το εισιτήριο μέχρι να αποβιβαστείτε.',
        },
        {
          id: 'stop-and-walk',
          title: 'Πού να κατέβετε και να περπατήσετε',
          body: 'Κατεβείτε στην ψηλότερη βολική στάση που εξυπηρετείται από γραμμή που ανεβαίνει τον λόφο, μετά ακολουθήστε τα δρομάκια και τα σκαλοπάτια προς τα πάνω. Το τελευταίο κομμάτι προς τον πύργο και τα τείχη γίνεται πάντα με τα πόδια. Υπολογίστε 10–20 λεπτά περπάτημα μετά το λεωφορείο.',
        },
        {
          id: 'caveats',
          title: 'Πρακτικές επιφυλάξεις',
          body: 'Τα λεωφορεία δεν μπαίνουν στον πεζοδρομημένο πυρήνα. Το καλοκαίρι οι συχνότητες μπορεί να μειωθούν το βράδυ. Αν μεταφέρετε αποσκευές ή ταξιδεύετε με μικρά παιδιά, ένα ταξί μέχρι το όριο της ζώνης ίσως είναι πιο απλό.',
        },
      ],
      faq: [
        { q: 'Ποιο λεωφορείο πάει στην Άνω Πόλη;', a: 'Αρκετές γραμμές ΟΑΣΘ ανεβαίνουν προς την Άνω Πόλη· ελέγξτε το τρέχον δίκτυο, καθώς οι αριθμοί και οι στάσεις αλλάζουν.' },
        { q: 'Χρειάζομαι εισιτήριο εκ των προτέρων;', a: 'Αγοράστε και επικυρώστε πριν ή κατά την επιβίβαση· κρατήστε το μέχρι να αποβιβαστείτε.' },
        { q: 'Πόσο μακριά είναι το περπάτημα μετά το λεωφορείο;', a: 'Συνήθως 10–20 λεπτά δρομάκια και σκαλοπάτια μέχρι τον πύργο και τα τείχη.' },
        { q: 'Φτάνει το λεωφορείο στον πύργο;', a: 'Όχι — ο πυρήνας είναι πεζοδρομημένος· το λεωφορείο σας φέρνει στο όριο.' },
      ],
      related: ['visit/how-to-get-there', 'visit/parking', 'visit/accessibility'],
    },
  },

  // 6) Parking
  'visit/parking': {
    en: {
      title: 'Parking Near Trigonion Tower & Ano Poli',
      description:
        'Where to leave the car when visiting Trigonion Tower: limited street parking, paid car parks at the edges, and the walk up.',
      intro:
        'Ano Poli is a historic, largely pedestrian quarter, so driving into its core is not practical. The usual approach is to park at the lower edge of the hill and walk up. This page covers the realistic options and the caveats to expect.',
      updated: 'October 2026',
      sections: [
        {
          id: 'street',
          title: 'On-street parking',
          body: 'Some streets at the lower edge of Ano Poli have paid on-street parking, but spaces are limited and often reserved for residents. Do not expect to find a spot near the tower itself.',
        },
        {
          id: 'car-parks',
          title: 'Paid car parks',
          body: 'The most reliable option is a paid car park (parking lot) at the lower town, near the base of the Upper Town, then walk up. Rates vary; keep small change or use the operator’s app. Coach and large-vehicle parking is very limited.',
        },
        {
          id: 'walk-up',
          title: 'The walk up',
          body: 'From any edge car park, reaching the tower means a climb of lanes and steps. Allow 10–25 minutes depending on where you park. In summer, an early start avoids both heat and full car parks.',
        },
        {
          id: 'tip',
          title: 'Our advice',
          body: 'If you are visiting only the tower and walls, consider leaving the car in the lower town or using a taxi to the edge. If you are touring multiple Ano Poli sights, a single edge car park plus walking is simplest.',
        },
      ],
      faq: [
        { q: 'Can I park at the tower?', a: 'No — the core is pedestrian and parking near the tower is not available.' },
        { q: 'Where should I park?', a: 'A paid car park at the lower town, then walk up; some edge streets have paid on-street spaces.' },
        { q: 'Is parking free?', a: 'Street and lot parking is generally paid; free spaces are scarce and often resident-only.' },
        { q: 'How long to walk from the car?', a: 'Typically 10–25 minutes of climb depending on where you park.' },
      ],
      related: ['visit/how-to-get-there', 'visit/bus-guide', 'ano-poli'],
    },
    el: {
      title: 'Στάθμευση κοντά στον Πύργο Τριγωνίου & την Άνω Πόλη',
      description:
        'Πού να αφήσετε το αυτοκίνητο όταν επισκέπτεστε τον Πύργο Τριγωνίου: περιορισμένη στάθμευση στον δρόμο, επί πληρωμή πάρκινγκ στις άκρες και η ανηφόρα.',
      intro:
        'Η Άνω Πόλη είναι ιστορικός, σε μεγάλο βαθμό πεζοδρομημένος οικισμός, οπότε η είσοδος με αυτοκίνητο στον πυρήνα της δεν είναι πρακτική. Η συνήθης λύση είναι να παρκάρετε στο χαμηλό όριο του λόφου και να ανεβείτε με τα πόδια. Η σελίδα καλύπτει τις ρεαλιστικές επιλογές και τις επιφυλάξεις.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'street',
          title: 'Στάθμευση στον δρόμο',
          body: 'Ορισμένοι δρόμοι στο χαμηλό όριο της Άνω Πόλης έχουν επί πληρωμή στάθμευση, αλλά οι θέσεις είναι περιορισμένες και συχνά για κατοίκους. Μην περιμένετε να βρείτε θέση κοντά στον ίδιο τον πύργο.',
        },
        {
          id: 'car-parks',
          title: 'Επί πληρωμή πάρκινγκ',
          body: 'Η πιο αξιόπιστη επιλογή είναι ένα επί πληρωμή πάρκινγκ στον κάτω οικισμό, κοντά στη βάση της Άνω Πόλης, και μετά ανεβείτε με τα πόδια. Οι τιμές διαφέρουν· έχετε ψιλά ή χρησιμοποιήστε την εφαρμογή του παρόχου. Η στάθμευση πούλμαν και μεγάλων οχημάτων είναι πολύ περιορισμένη.',
        },
        {
          id: 'walk-up',
          title: 'Η ανηφόρα',
          body: 'Από οποιοδήποτε πάρκινγκ στην άκρη, η πρόσβαση στον πύργο σημαίνει ανηφόρα με δρομάκια και σκαλοπάτια. Υπολογίστε 10–25 λεπτά ανάλογα με το σημείο στάθμευσης. Το καλοκαίρι, μια πρωινή έναρξη αποφεύγει τόσο τη ζέστη όσο και τα γεμάτα πάρκινγκ.',
        },
        {
          id: 'tip',
          title: 'Η συμβουλή μας',
          body: 'Αν επισκέπτεστε μόνο τον πύργο και τα τείχη, αφήστε το αυτοκίνητο στον κάτω οικισμό ή πάρτε ταξί μέχρι το όριο. Αν περιηγείστε σε πολλά αξιοθέατα της Άνω Πόλης, ένα πάρκινγκ στην άκρη συν τα πόδια είναι το απλούστερο.',
        },
      ],
      faq: [
        { q: 'Μπορώ να παρκάρω στον πύργο;', a: 'Όχι — ο πυρήνας είναι πεζοδρομημένος και δεν υπάρχει στάθμευση κοντά στον πύργο.' },
        { q: 'Πού πρέπει να παρκάρω;', a: 'Ένα επί πληρωμή πάρκινγκ στον κάτω οικισμό, μετά ανεβείτε με τα πόδια· ορισμένοι δρόμοι της άκρης έχουν επί πληρωμή θέσεις.' },
        { q: 'Είναι δωρεάν η στάθμευση;', a: 'Η στάθμευση στον δρόμο και στα πάρκινγκ είναι γενικά επί πληρωμή· οι δωρεάν θέσεις είναι σπάνιες και συχνά μόνο για κατοίκους.' },
        { q: 'Πόση ώρα με τα πόδια από το αυτοκίνητο;', a: 'Συνήθως 10–25 λεπτά ανηφόρα ανάλογα με το σημείο στάθμευσης.' },
      ],
      related: ['visit/how-to-get-there', 'visit/bus-guide', 'ano-poli'],
    },
  },

  // 11) Ano Poli overview
  'ano-poli': {
    en: {
      title: 'Ano Poli (Upper Town) Thessaloniki — Visitor Guide',
      description:
        'The historic hillside quarter above Thessaloniki: Byzantine walls, monuments, cafés, viewpoints and how to get around.',
      intro:
        'Ano Poli — the Upper Town — is the old quarter that climbs the hill above Thessaloniki’s centre, inside and alongside the Byzantine walls. It survived the 1917 fire that重塑 the lower city, so its Ottoman-era houses, churches and lanes remain. This page is the gateway to the area; the nearby, food and experience pages go deeper.',
      updated: 'October 2026',
      sections: [
        {
          id: 'what',
          title: 'What Ano Poli is',
          body: 'A protected, mostly pedestrian district of narrow lanes, stone houses and gardens, wrapped by the city’s Byzantine walls. It is part of the wider Palaeologan-epoch monuments of Thessaloniki, recognised by UNESCO together with the Early Christian and Byzantine monuments of the city.',
        },
        {
          id: 'highlights',
          title: 'Main highlights',
          body: 'Trigonion Tower and the walls, Heptapyrgion (the citadel at the top), Vlatadon Monastery, Hosios David, the Anna Palaiologina Gate, the Byzantine bath, and the Tsinari quarter with its tavernas. Each has its own page in the nearby section.',
        },
        {
          id: 'getting-around',
          title: 'Getting around',
          body: 'Ano Poli is best explored on foot, but expect steps, slopes and uneven lanes. Wear good shoes, carry water, and accept that short distances can take longer than the map suggests because of the climb.',
        },
        {
          id: 'food',
          title: 'Food and cafés',
          body: 'The quarter has traditional tavernas, ouzeri and cafés, especially around Agios Pavlos, the walls and Tsinari. See the food and cafés pages for areas and practical notes.',
        },
        {
          id: 'when',
          title: 'When to visit',
          body: 'Spring and autumn are most comfortable. Mornings and late afternoons suit photography and cooler walking; the walls and tower are popular at sunset.',
        },
      ],
      faq: [
        { q: 'What does Ano Poli mean?', a: 'It means "Upper Town" in Greek — the historic hilltop quarter above the city centre.' },
        { q: 'Is Ano Poli the same as the old town?', a: 'It is Thessaloniki’s preserved old quarter above the centre, distinct from the rebuilt lower city.' },
        { q: 'Is it worth visiting?', a: 'Yes — for the walls, Byzantine monuments, views and traditional dining, away from the busy centre.' },
        { q: 'How long do I need?', a: 'A half-day covers the walls, tower and a meal; a full day allows the monasteries and citadel too.' },
      ],
      related: ['nearby', 'food', 'food/cafes', 'experiences/sunset', 'history'],
    },
    el: {
      title: 'Άνω Πόλη Θεσσαλονίκης — Οδηγός Επίσκεψης',
      description:
        'Η ιστορική συνοικία στους πρόποδες πάνω από τη Θεσσαλονίκη: βυζαντινά τείχη, μνημεία, καφέ, σημεία θέας και πώς να κινηθείτε.',
      intro:
        'Η Άνω Πόλη είναι η παλιά συνοικία που ανεβαίνει τον λόφο πάνω από το κέντρο της Θεσσαλονίκης, μέσα και δίπλα στα βυζαντινά τείχη. Επέζησε της πυρκαγιάς του 1917 που αναμόρφωσε την κάτω πόλη, οπότε τα οθωμανικής εποχής σπίτια, οι εκκλησίες και τα δρομάκια της διατηρούνται. Αυτή είναι η πύλη της περιοχής· οι σελίδες «κοντινά», «φαγητό» και «εμπειρίες» εμβαθύνουν.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'what',
          title: 'Τι είναι η Άνω Πόλη',
          body: 'Μια προστατευόμενη, σε μεγάλο βαθμό πεζοδρομημένη συνοικία με στενά δρομάκια, πέτρινα σπίτια και κήπους, τυλιγμένη από τα βυζαντινά τείχη της πόλης. Αποτελεί μέρος των ευρύτερων παλαιολόγειων μνημείων της Θεσσαλονίκης, που αναγνωρίζονται από την UNESCO μαζί με τα παλαιοχριστιανικά και βυζαντινά μνημεία της πόλης.',
        },
        {
          id: 'highlights',
          title: 'Κύρια αξιοθέατα',
          body: 'Ο Πύργος Τριγωνίου και τα τείχη, το Επταπύργιο (η ακρόπολη στην κορυφή), η Μονή Βλατάδων, ο Όσιος Δαβίδ, η Πύλη της Άννας Παλαιολογίνας, το βυζαντινό λουτρό και η συνοικία Τσινάρι με τις ταβέρνες της. Κάθε ένα έχει τη δική του σελίδα στην ενότητα «κοντινά».',
        },
        {
          id: 'getting-around',
          title: 'Πώς θα κινηθείτε',
          body: 'Η Άνω Πόλη εξερευνάται καλύτερα με τα πόδια, αλλά υπολογίστε σκαλοπάτια, κλίσεις και ανώμαλα δρομάκια. Φορέστε καλά παπούτσια, έχετε νερό μαζί σας και δεχτείτε ότι οι μικρές αποστάσεις μπορεί να πάρουν περισσότερη ώρα λόγω της ανηφόρας.',
        },
        {
          id: 'food',
          title: 'Φαγητό και καφέ',
          body: 'Η συνοικία έχει παραδοσιακές ταβέρνες, ουζερί και καφέ, ιδίως γύρω από τον Άγιο Παύλο, τα τείχη και το Τσινάρι. Δείτε τις σελίδες φαγητού και καφέ για περιοχές και πρακτικές σημειώσεις.',
        },
        {
          id: 'when',
          title: 'Πότε να επισκεφθείτε',
          body: 'Η άνοιξη και το φθινόπωρο είναι τα πιο άνετα. Τα πρωινά και τα αργά απογεύματα ταιριάζουν για φωτογραφία και δροσερό περπάτημα· τα τείχη και ο πύργος είναι δημοφιλή στο ηλιοβασίλεμα.',
        },
      ],
      faq: [
        { q: 'Τι σημαίνει Άνω Πόλη;', a: 'Σημαίνει «Άνω Πόλη» στα ελληνικά — η ιστορική συνοικία στον λόφο πάνω από το κέντρο.' },
        { q: 'Είναι η Άνω Πόλη το ίδιο με την παλιά πόλη;', a: 'Είναι η διατηρημένη παλιά συνοικία πάνω από το κέντρο, διαφορετική από την αναδομημένη κάτω πόλη.' },
        { q: 'Αξίζει η επίσκεψη;', a: 'Ναι — για τα τείχη, τα βυζαντινά μνημεία, τη θέα και το παραδοσιακό φαγητό, μακριά από το πολυσύχναστο κέντρο.' },
        { q: 'Πόση ώρα χρειάζομαι;', a: 'Ένα μισό εικοσιτετράωρο καλύπτει τα τείχη, τον πύργο και ένα γεύμα· μια ολόκληρη μέρα επιτρέπει τις μονές και την ακρόπολη.' },
      ],
      related: ['nearby', 'food', 'food/cafes', 'experiences/sunset', 'history'],
    },
  },

  // 12) Nearby (selection)
  'nearby': {
    en: {
      title: 'Things to Do Near Trigonion Tower',
      description:
        'A selection of monuments and sights near Trigonion Tower in Ano Poli, with quick facts and links to detailed pages.',
      intro:
        'Trigonion Tower is one stop on a compact trail of Byzantine and Ottoman sights inside the Upper Town. Rather than repeating full articles, this page helps you choose what to combine with the tower, then links to the detailed guides. Distances and walking times are approximate — the quarter’s steps and slopes mean the map underestimates real effort.',
      updated: 'October 2026',
      sections: [
        {
          id: 'list',
          title: 'Nearby sights at a glance',
          body: 'From the tower, within a walk of lanes and walls: the Anna Palaiologina Gate (just below the tower), the Byzantine walls themselves, Heptapyrgion (the citadel at the top of the hill), Vlatadon Monastery, Hosios David with its mosaic, the Byzantine bath, and Agios Nikolaos Orphanos. Each has its own page.',
        },
        {
          id: 'choose',
          title: 'How to choose',
          body: 'Short on time? Pair the tower and walls with the gate and a café. Half a day allows Heptapyrgion and Vlatadon. A full day can add Hosios David, the Byzantine bath and Agios Nikolaos Orphanos before a Tsinari dinner.',
        },
        {
          id: 'practical',
          title: 'Practical order',
          body: 'Move from the lower gates upward, saving the citadel (Heptapyrgion) for when you are already at the top. Link meals to the food pages so you are not backtracking downhill and up again.',
        },
      ],
      faq: [
        { q: 'What is near Trigonion Tower?', a: 'The Anna Palaiologina Gate, the Byzantine walls, Heptapyrgion, Vlatadon Monastery, Hosios David, the Byzantine bath and Agios Nikolaos Orphanos.' },
        { q: 'How far are they?', a: 'All are within the Upper Town; on foot allow extra time for steps and slopes — the map underestimates the real walk.' },
        { q: 'Which to pair with the tower?', a: 'The gate and walls for a short visit; add Heptapyrgion and Vlatadon for half a day.' },
        { q: 'Are they all open?', a: 'Opening arrangements vary and change; confirm each site’s current hours before visiting.' },
      ],
      related: ['nearby/heptapyrgion', 'nearby/vlatadon-monastery', 'nearby/anna-paleologina-gate', 'nearby/thessaloniki-walls', 'food'],
    },
    el: {
      title: 'Τι να Κάνετε κοντά στον Πύργο Τριγωνίου',
      description:
        'Μια επιλογή μνημείων και αξιοθέατων κοντά στον Πύργο Τριγωνίου στην Άνω Πόλη, με σύντομα στοιχεία και συνδέσμους σε αναλυτικές σελίδες.',
      intro:
        'Ο Πύργος Τριγωνίου είναι μια στάση σε ένα συμπαγές μονοπάτι βυζαντινών και οθωμανικών αξιοθέατων μέσα στην Άνω Πόλη. Αντί να επαναλαμβάνει ολόκληρα άρθρα, η σελίδα σας βοηθά να επιλέξετε τι να συνδυάσετε με τον πύργο και παραπέμπει στους αναλυτικούς οδηγούς. Οι αποστάσεις και οι χρόνοι περπατήματος είναι κατά προσέγγιση — τα σκαλοπάτια και οι κλίσεις υποτιμούν την πραγματική προσπάθεια.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'list',
          title: 'Κοντινά αξιοθέατα με μια ματιά',
          body: 'Από τον πύργο, μέσα σε μια βόλτα δρομάκια και τείχη: η Πύλη της Άννας Παλαιολογίνας (ακριβώς κάτω από τον πύργο), τα ίδια τα βυζαντινά τείχη, το Επταπύργιο (η ακρόπολη στην κορυφή), η Μονή Βλατάδων, ο Όσιος Δαβίδ με το ψηφιδωτό του, το βυζαντινό λουτρό και ο Άγιος Νικόλαος ο Ορφανός. Κάθε ένα έχει τη δική του σελίδα.',
        },
        {
          id: 'choose',
          title: 'Πώς να επιλέξετε',
          body: 'Με λίγο χρόνο; Συνδυάστε τον πύργο και τα τείχη με την πύλη και ένα καφέ. Μισή μέρα επιτρέπει το Επταπύργιο και τη Μονή Βλατάδων. Μια ολόκληρη μέρα μπορεί να προσθέσει τον Όσιο Δαβίδ, το βυζαντινό λουτρό και τον Άγιο Νικόλαο τον Ορφανό πριν από ένα δείπνο στο Τσινάρι.',
        },
        {
          id: 'practical',
          title: 'Πρακτική σειρά',
          body: 'Κινηθείτε από τις χαμηλές πύλες προς τα πάνω, αφήνοντας την ακρόπολη (Επταπύργιο) για όταν είστε ήδη στην κορυφή. Συνδέστε τα γεύματα με τις σελίδες φαγητού ώστε να μην κατεβαίνετε και ανεβαίνετε ξανά.',
        },
      ],
      faq: [
        { q: 'Τι υπάρχει κοντά στον Πύργο Τριγωνίου;', a: 'Η Πύλη της Άννας Παλαιολογίνας, τα βυζαντινά τείχη, το Επταπύργιο, η Μονή Βλατάδων, ο Όσιος Δαβίδ, το βυζαντινό λουτρό και ο Άγιος Νικόλαος ο Ορφανός.' },
        { q: 'Πόσο μακριά είναι;', a: 'Όλα είναι μέσα στην Άνω Πόλη· με τα πόδια υπολογίστε επιπλέον χρόνο για σκαλοπάτια και κλίσεις — ο χάρτης υποτιμά το πραγματικό περπάτημα.' },
        { q: 'Ποιο να συνδυάσω με τον πύργο;', a: 'Την πύλη και τα τείχη για σύντομη επίσκεψη· προσθέστε Επταπύργιο και Βλατάδων για μισή μέρα.' },
        { q: 'Είναι όλα ανοιχτά;', a: 'Οι ρυθμίσεις λειτουργίας διαφέρουν και αλλάζουν· επιβεβαιώστε τις τρέχουσες ώρες κάθε χώρου πριν την επίσκεψη.' },
      ],
      related: ['nearby/heptapyrgion', 'nearby/vlatadon-monastery', 'nearby/anna-paleologina-gate', 'nearby/thessaloniki-walls', 'food'],
    },
  },

  // 13) Heptapyrgion
  'nearby/heptapyrgion': {
    en: {
      title: 'Heptapyrgion (Yedi Kule) — Visit Guide',
      description:
        'The citadel at the top of Ano Poli: Byzantine fortress, Ottoman prison history, what to see and how to get there from Trigonion Tower.',
      intro:
        'Heptapyrgion — also known as Yedi Kule ("Seven Towers") — is the fortress that crowns the highest point of Thessaloniki’s walls. It has served as a Byzantine citadel, an Ottoman military stronghold and, in the 20th century, a prison. This page explains what to expect and how to include it in an Upper Town walk.',
      updated: 'October 2026',
      sections: [
        {
          id: 'what',
          title: 'What it is',
          body: 'A fortified enclosure of seven towers at the north-east end of the walls. Its core is Byzantine, with Ottoman additions; from the 1890s until 1989 it functioned as a prison, after which it was emptied and is now a protected monument.',
        },
        {
          id: 'see',
          title: 'What to see',
          body: 'From outside, the massive walls and towers are the main spectacle, with wide views over the city and the bay. Enter through the visitor gate on Eptapyrgiou Street during published hours.',
        },
        {
          id: 'route',
          title: 'From Trigonion Tower',
          body: 'Heptapyrgion is at the top of the hill, a further climb above the tower along the walls. Allow 20–35 minutes on foot with steps and slopes. Going up is easier in the morning or late afternoon.',
        },
        {
          id: 'practical',
          title: 'Practical notes',
          body: 'There is little shade on the approach and no ticket office at the exterior. Carry water. Pair it with Vlatadon Monastery, which is on the same upper ridge, to avoid backtracking.',
        },
      ],
      faq: [
        { q: 'What does Heptapyrgion mean?', a: 'It means "Seven Towers" in Greek; it is also called Yedi Kule in Turkish.' },
        { q: 'Can you go inside?', a: 'Yes. Use the ticketed entrance on Eptapyrgiou Street during opening hours.' },
        { q: 'How long from the tower?', a: 'About 20–35 minutes on foot with a climb along the walls.' },
        { q: 'Is it free?', a: 'The outer view is free. Admission to the archaeological site is €10 full or €5 reduced.' },
      ],
      related: ['nearby', 'nearby/vlatadon-monastery', 'nearby/thessaloniki-walls', 'ano-poli'],
    },
    el: {
      title: 'Επταπύργιο (Yedi Kule) — Οδηγός Επίσκεψης',
      description:
        'Η ακρόπολη στην κορυφή της Άνω Πόλης: βυζαντινό φρούριο, ιστορία οθωμανικής φυλακής, τι να δείτε και πώς θα φτάσετε από τον Πύργο Τριγωνίου.',
      intro:
        'Το Επταπύργιο — γνωστό και ως Yedi Kule («Επτά Πύργοι») — είναι το φρούριο που στεφανώνει το ψηλότερο σημείο των τειχών της Θεσσαλονίκης. Έχει λειτουργήσει ως βυζαντινή ακρόπολη, οθωμανικό οχυρό και, τον 20ό αιώνα, ως φυλακή. Η σελίδα εξηγεί τι να περιμένετε και πώς να το εντάξετε σε μια βόλτα της Άνω Πόλης.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'what',
          title: 'Τι είναι',
          body: 'Ένα οχυρωμένο συγκρότημα επτά πύργων στο βορειοανατολικό άκρο των τειχών. Ο πυρήνας του είναι βυζαντινός, με οθωμανικές προσθήκες· από τη δεκαετία του 1890 έως το 1989 λειτούργησε ως φυλακή, μετά αδειάστηκε και σήμερα είναι προστατευόμενο μνημείο.',
        },
        {
          id: 'see',
          title: 'Τι να δείτε',
          body: 'Από έξω, τα επιβλητικά τείχη και οι πύργοι είναι το κύριο θέαμα, με ευρεία θέα πάνω από την πόλη και τον κόλπο. Η είσοδος επισκεπτών βρίσκεται στην οδό Επταπυργίου και λειτουργεί στο αναγραφόμενο ωράριο.',
        },
        {
          id: 'route',
          title: 'Από τον Πύργο Τριγωνίου',
          body: 'Το Επταπύργιο είναι στην κορυφή του λόφου, παραπέρα ανηφόρα πάνω από τον πύργο κατά μήκος των τειχών. Υπολογίστε 20–35 λεπτά με τα πόδια με σκαλοπάτια και κλίσεις. Η ανάβαση είναι ευκολότερη το πρωί ή αργά το απόγευμα.',
        },
        {
          id: 'practical',
          title: 'Πρακτικές σημειώσεις',
          body: 'Υπάρχει λίγη σκιά στην προσέγγιση και δεν υπάρχει εκδοτήριο στο εξωτερικό. Έχετε νερό μαζί σας. Συνδυάστε το με τη Μονή Βλατάδων, που βρίσκεται στην ίδια άνω ράχη, για να αποφύγετε το πήγαινε-έλα.',
        },
      ],
      faq: [
        { q: 'Τι σημαίνει Επταπύργιο;', a: 'Σημαίνει «Επτά Πύργοι» στα ελληνικά· λέγεται και Yedi Kule στα τουρκικά.' },
        { q: 'Μπορείς να μπεις μέσα;', a: 'Η είσοδος επισκεπτών βρίσκεται στην οδό Επταπυργίου και λειτουργεί στο αναγραφόμενο ωράριο.' },
        { q: 'Πόση ώρα από τον πύργο;', a: 'Περίπου 20–35 λεπτά με τα πόδια με ανηφόρα κατά μήκος των τειχών.' },
        { q: 'Είναι δωρεάν;', a: 'Η εξωτερική θέα είναι δωρεάν. Η είσοδος στον χώρο κοστίζει 10 € ή 5 € με μειωμένο εισιτήριο.' },
      ],
      related: ['nearby', 'nearby/vlatadon-monastery', 'nearby/thessaloniki-walls', 'ano-poli'],
    },
    zh: {
      "title": "七塔堡垒参观指南",
      "description": "沿着上城区城墙继续上坡，七塔堡垒就出现在山顶。这座堡垒经历过拜占庭城防、奥斯曼驻防和近代监狱三个阶段。",
      "intro": "沿着上城区城墙继续上坡，七塔堡垒就出现在山顶。这座堡垒经历过拜占庭城防、奥斯曼驻防和近代监狱三个阶段。",
      "updated": "",
      "sections": [
        {
          "id": "what",
          "title": "七塔堡垒的来历",
          "body": "这座设防建筑位于城防东北端，核心为拜占庭遗构，奥斯曼时期增建。19 世纪 90 年代至 1989 年用作监狱，现为受保护遗迹。"
        },
        {
          "id": "see",
          "title": "外墙、城塔和湾景",
          "body": "在外侧看厚重城墙与塔身，回身便能望见城区和海湾。入场走埃普塔皮尔吉乌街的访客入口。"
        },
        {
          "id": "route",
          "title": "从三角塔上坡",
          "body": "从三角塔沿城墙上坡，经斜路和台阶抵达。上午或傍晚步行更舒适。"
        },
        {
          "id": "practical",
          "title": "上坡前带水",
          "body": "沿途遮阴少。可把弗拉塔东修道院安排在同一段上城区路线，少走回头路。"
        }
      ],
      "faq": [
        {
          "q": "七塔堡垒的名字是什么意思？",
          "a": "希腊文名称意为「七座塔」，土耳其语也称 Yedi Kule。"
        },
        {
          "q": "入口在哪里？",
          "a": "从埃普塔皮尔吉乌街走访客入口。"
        },
        {
          "q": "从三角塔怎么走？",
          "a": "沿城墙上坡，路上有台阶和斜坡。"
        },
        {
          "q": "外观和内部都收费吗？",
          "a": "外观可免费观赏，考古区全票 €10、优惠票 €5。"
        }
      ]
    },
  },

  // 14) Vlatadon Monastery
  'nearby/vlatadon-monastery': {
    en: {
      title: 'Vlatadon Monastery — Visit Guide',
      description:
        'The active monastery on the Upper Town ridge with Byzantine mosaic fragments and sweeping views over Thessaloniki.',
      intro:
        'The Monastery of Vlatadon (Vlatadon) sits on the upper ridge of Ano Poli and is still an active male monastery. It is known for surviving Byzantine mosaic fragments and one of the best panoramas of the city and Thermaic Gulf. This page covers what to see and the practicalities of visiting an active religious site.',
      updated: 'October 2026',
      sections: [
        {
          id: 'what',
          title: 'What it is',
          body: 'Founded in the 14th century on the site associated with the Apostle Paul’s teaching, the monastery preserves important Byzantine mosaic and fresco fragments. It remains an active monastery, so visiting respects a working religious community.',
        },
        {
          id: 'see',
          title: 'What to see',
          body: 'The mosaic fragments in the katholikon, the peaceful courtyard, and the terrace with views toward the city, the gulf and Mount Olympus on clear days. The setting is as much the draw as the art.',
        },
        {
          id: 'visit',
          title: 'Visiting an active monastery',
          body: 'Dress modestly (shoulders and knees covered) and keep voices low. The monastery sets its own visiting hours. Follow the entrance notice for photography inside the church.',
        },
        {
          id: 'route',
          title: 'From Trigonion Tower',
          body: 'Vlatadon is on the upper ridge, a climb above the tower. Allow 25–40 minutes on foot. It pairs naturally with Heptapyrgion, which is nearby on the same ridge.',
        },
      ],
      faq: [
        { q: 'Is Vlatadon Monastery active?', a: 'Yes, it is a working male monastery, so visits respect the religious community.' },
        { q: 'What is famous there?', a: 'Byzantine mosaic fragments and a panoramic terrace over the city and gulf.' },
        { q: 'Is there a dress code?', a: 'Yes — cover shoulders and knees, and keep quiet; interior photography may be restricted.' },
        { q: 'How far from the tower?', a: 'About 25–40 minutes on foot with a climb; combine with Heptapyrgion.' },
      ],
      related: ['nearby', 'nearby/heptapyrgion', 'nearby/thessaloniki-walls', 'ano-poli'],
    },
    el: {
      title: 'Μονή Βλατάδων — Οδηγός Επίσκεψης',
      description:
        'Η εν λειτουργία μονή στην άνω ράχη της Άνω Πόλης με βυζαντινά ψηφιδωτά και πανοραμική θέα πάνω από τη Θεσσαλονίκη.',
      intro:
        'Η Μονή Βλατάδων βρίσκεται στην άνω ράχη της Άνω Πόλης και είναι ακόμη εν λειτουργία ανδρική μονή. Είναι γνωστή για τα διασωθέντα βυζαντινά ψηφιδωτά και μία από τις καλύτερες πανοραμικές θέες της πόλης και του Θερμαϊκού. Η σελίδα καλύπτει τι να δείτε και τις πρακτικές επίσκεψης ενός ενεργού θρησκευτικού χώρου.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'what',
          title: 'Τι είναι',
          body: 'Ιδρύθηκε τον 14ο αιώνα στον χώρο που συνδέεται με τη διδασκαλία του Αποστόλου Παύλου και διατηρεί σημαντικά βυζαντινά ψηφιδωτά και τοιχογραφίες. Παραμένει εν λειτουργία μονή, οπότε η επίσκεψη σέβεται μια ζώσα θρησκευτική κοινότητα.',
        },
        {
          id: 'see',
          title: 'Τι να δείτε',
          body: 'Τα ψηφιδωτά στο καθολικό, την ήσυχη αυλή και την ταράτσα με θέα προς την πόλη, τον κόλπο και τον Όλυμπο τις καθαρές μέρες. Το περιβάλλον είναι εξίσου σημαντικό με την τέχνη.',
        },
        {
          id: 'visit',
          title: 'Επίσκεψη σε ενεργή μονή',
          body: 'Ντυθείτε με σεμνότητα (καλυμμένους ώμους και γόνατα) και μιλάτε χαμηλόφωνα. Η μονή ορίζει τις ώρες επίσκεψης. Για φωτογράφιση στον ναό ακολουθήστε την ανακοίνωση στην είσοδο.',
        },
        {
          id: 'route',
          title: 'Από τον Πύργο Τριγωνίου',
          body: 'Η Βλατάδων είναι στην άνω ράχη, παραπέρα ανηφόρα πάνω από τον πύργο. Υπολογίστε 25–40 λεπτά με τα πόδια. Συνδυάζεται φυσικά με το Επταπύργιο, που είναι κοντά στην ίδια ράχη.',
        },
      ],
      faq: [
        { q: 'Είναι εν λειτουργία η Μονή Βλατάδων;', a: 'Ναι, είναι ζώσα ανδρική μονή, οπότε η επίσκεψη σέβεται την θρησκευτική κοινότητα.' },
        { q: 'Με τι είναι διάσημη;', a: 'Με βυζαντινά ψηφιδωτά και μια πανοραμική ταράτσα πάνω από την πόλη και τον κόλπο.' },
        { q: 'Υπάρχει κώδικας ενδυμασίας;', a: 'Ναι — καλυμμένους ώμους και γόνατα, και χαμηλόφωνα· η φωτογράφηση στο εσωτερικό μπορεί να απαγορεύεται.' },
        { q: 'Πόσο μακριά από τον πύργο;', a: 'Περίπου 25–40 λεπτά με τα πόδια με ανηφόρα· συνδυάστε με το Επταπύργιο.' },
      ],
      related: ['nearby', 'nearby/heptapyrgion', 'nearby/thessaloniki-walls', 'ano-poli'],
    },
    zh: {
      "title": "弗拉塔东修道院参观指南",
      "description": "弗拉塔东修道院仍有修道日常。先从院里看上城区与海湾，再走向保留拜占庭装饰的主教堂。",
      "intro": "弗拉塔东修道院仍有修道日常。先从院里看上城区与海湾，再走向保留拜占庭装饰的主教堂。",
      "updated": "",
      "sections": [
        {
          "id": "what",
          "title": "14 世纪修道院",
          "body": "修道院建于 14 世纪，所在地与圣保罗传教传统有关，保留了拜占庭时期镶嵌装饰与壁画遗存。"
        },
        {
          "id": "see",
          "title": "庭院和主教堂",
          "body": "院内观景平台朝向城区和海湾，天气清朗时可远望奥林匹斯山。主教堂的镶嵌装饰是另一处重点。"
        },
        {
          "id": "visit",
          "title": "礼拜空间的礼仪",
          "body": "入内请遮住肩膀和膝盖，放轻声音。教堂拍摄按入口处的规定。"
        },
        {
          "id": "route",
          "title": "串联七塔堡垒",
          "body": "用上城区街道连走七塔堡垒和修道院，山坡路段可按地图选择。"
        }
      ],
      "faq": [
        {
          "q": "修道院仍在使用吗？",
          "a": "这里仍是男子修道院，参观时请尊重修道日常。"
        },
        {
          "q": "哪里最值得看？",
          "a": "主教堂的拜占庭装饰和能眺望城区、海湾的院内平台。"
        },
        {
          "q": "入内有什么着装要求？",
          "a": "遮住肩膀和膝盖，礼拜空间内放轻声音。"
        },
        {
          "q": "适合搭配哪一站？",
          "a": "可与七塔堡垒连走，按同页的步行路线安排。"
        }
      ]
    },
  },

  // 21) Food overview
  'food': {
    en: {
      title: 'Where to Eat Near Trigonion Tower (Ano Poli Food)',
      description:
        'Dining areas around Trigonion Tower and Ano Poli: Agios Pavlos, the walls, and Tsinari — what to expect and how to plan a meal.',
      intro:
        'Ano Poli concentrates some of Thessaloniki’s most characterful traditional dining within walking distance of Trigonion Tower. This page maps the areas and the types of places you will find, and links to the detailed food pages. As a non-commercial guide, we list places by location, public information and visitor demand, and we do not rank or endorse them.',
      updated: 'October 2026',
      sections: [
        {
          id: 'areas',
          title: 'Dining areas',
          body: 'Three clusters stand out. Around Agios Pavlos, below the tower, are traditional Greek tavernas. Along and below the walls you find cafés and spots with views. The Tsinari quarter, a short walk away, is known for ouzeri and meze. See the cafés, Tsinari and individual-restaurant pages for specifics.',
        },
        {
          id: 'expect',
          title: 'What to expect',
          body: 'Menus centre on Greek classics — grilled meats, fresh salads, meze, ouzo and tsipouro. Many places are small, family-run and seasonal; opening hours and whether they serve all day vary, so a quick check before you go avoids disappointment.',
        },
        {
          id: 'plan',
          title: 'How to plan a meal',
          body: 'Eat before or after your walk rather than during the heat of midday in summer. Pair a tower-and-walls visit with a taverna in Agios Pavlos or Tsinari. The food pages cover specific places such as Kreonidis’ Balcony and Yenti, with the caveat that live music dates and menus need on-the-ground confirmation.',
        },
        {
          id: 'editorial',
          title: 'Our editorial approach',
          body: 'We include dining suggestions to help you plan, based on location and public information. If a commercial partnership ever exists it is disclosed separately. We are not affiliated with any business listed.',
        },
      ],
      faq: [
        { q: 'Where should I eat near the tower?', a: 'Traditional tavernas around Agios Pavlos, cafés by the walls, and the ouzeri of Tsinari are the main clusters.' },
        { q: 'What kind of food?', a: 'Greek classics — grilled meats, salads, meze, ouzo and tsipouro — mostly in small, family-run places.' },
        { q: 'Do places take cards?', a: 'Some do, but smaller tavernas may prefer cash; carry some just in case.' },
        { q: 'Why list restaurants if you are non-commercial?', a: 'We list by location and public information to help planning, without ranking or endorsing, and disclose any partnership separately.' },
      ],
      related: ['food/cafes', 'food/tsinari', 'food/kreonidis-balcony', 'food/yenti', 'ano-poli'],
    },
    el: {
      title: 'Πού να Φάτε κοντά στον Πύργο Τριγωνίου (Φαγητό Άνω Πόλης)',
      description:
        'Περιοχές εστίασης γύρω από τον Πύργο Τριγωνίου και την Άνω Πόλη: Άγιος Παύλος, τα τείχη και Τσινάρι — τι να περιμένετε και πώς να οργανώσετε ένα γεύμα.',
      intro:
        'Η Άνω Πόλη συγκεντρώνει κάποια από τα πιο γνήσια παραδοσιακά ταβέρνες της Θεσσαλονίκης σε απόσταση περπατήματος από τον Πύργο Τριγωνίου. Η σελίδα χαρτογραφεί τις περιοχές και τα είδη μαγαζιών που θα βρείτε, και παραπέμπει στις αναλυτικές σελίδες φαγητού. Ως μη εμπορικός οδηγός, αναφέρουμε μέρη με βάση τη γεωγραφική θέση, δημόσιες πληροφορίες και τη ζήτηση των επισκεπτών, και δεν τα κατατάσσουμε ούτε τα προωθούμε.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'areas',
          title: 'Περιοχές εστίασης',
          body: 'Ξεχωρίζουν τρεις εστίες. Γύρω από τον Άγιο Παύλο, κάτω από τον πύργο, υπάρχουν παραδοσιακές ελληνικές ταβέρνες. Κατά μήκος και κάτω από τα τείχη θα βρείτε καφέ και σημεία με θέα. Η συνοικία Τσινάρι, λίγα λεπτά μακριά, είναι γνωστή για ουζερί και μεζέδες. Δείτε τις σελίδες καφέ, Τσινάρι και μεμονωμένων εστιατορίων για λεπτομέρειες.',
        },
        {
          id: 'expect',
          title: 'Τι να περιμένετε',
          body: 'Οι κατάλογοι εστιάζουν στα ελληνικά κλασικά — ψητά, φρέσκες σαλάτες, μεζέδες, ούζο και τσίπουρο. Πολλά μαγαζιά είναι μικρά, οικογενειακά και εποχικά· το ωράριο και το αν σερβίρουν όλη μέρα διαφέρουν, οπότε ένας γρήγορος έλεγχος πριν πάτε αποφεύγει απογοήτευση.',
        },
        {
          id: 'plan',
          title: 'Πώς να οργανώσετε ένα γεύμα',
          body: 'Φάτε πριν ή μετά τη βόλτα σας και όχι στη ζέστη του μεσημεριού το καλοκαίρι. Συνδυάστε μια επίσκεψη στα τείχη και τον πύργο με μια ταβέρνα στον Άγιο Παύλο ή το Τσινάρι. Οι σελίδες φαγητού καλύπτουν συγκεκριμένα μέρη όπως το «Μπαλκόνι» του Κρεωνίδη και το Γεντί, με την επιφύλαξη ότι οι ημερομηνίες ζωντανής μουσικής και οι κατάλογοι χρειάζονται επιτόπια επιβεβαίωση.',
        },
        {
          id: 'editorial',
          title: 'Η συντακτική μας προσέγγιση',
          body: 'Συμπεριλαμβάνουμε προτάσεις εστίασης για να βοηθήσουμε στον σχεδιασμό, βάσει τοποθεσίας και δημόσιων πληροφοριών. Τυχόν εμπορική συνεργασία αποκαλύπτεται ξεχωριστά. Δεν συνδεόμαστε με καμία επιχείρηση που αναφέρεται.',
        },
      ],
      faq: [
        { q: 'Πού να φάτε κοντά στον πύργο;', a: 'Παραδοσιακές ταβέρνες γύρω από τον Άγιο Παύλο, καφέ δίπλα στα τείχη και τα ουζερί του Τσινάρι είναι οι κύριες εστίες.' },
        { q: 'Τι είδους φαγητό;', a: 'Ελληνικά κλασικά — ψητά, σαλάτες, μεζέδες, ούζο και τσίπουρο — κυρίως σε μικρά, οικογενειακά μαγαζιά.' },
        { q: 'Δέχονται κάρτα;', a: 'Κάποια ναι, αλλά οι μικρότερες ταβέρνες μπορεί να προτιμούν μετρητά· έχετε μαζί σας για κάθε ενδεχόμενο.' },
        { q: 'Γιατί αναφέρετε εστιατόρια αν είστε μη εμπορικοί;', a: 'Αναφέρουμε βάσει τοποθεσίας και δημόσιων πληροφοριών για τον σχεδιασμό, χωρίς κατάταξη ή προώθηση, και αποκαλύπτουμε τυχόν συνεργασία ξεχωριστά.' },
      ],
      related: ['food/cafes', 'food/tsinari', 'food/kreonidis-balcony', 'food/yenti', 'ano-poli'],
    },
  },

  // 22) Cafés
  'food/cafes': {
    en: {
      title: 'Cafés in Ano Poli — Rest Stops & Viewpoints',
      description:
        'Where to pause for coffee among the Upper Town streets and squares, with practical notes on hours and views.',
      intro:
        'Ano Poli is ideal for a slow coffee between sights. Cafés sit on its squares, lanes and walls, several with terraces and views over the city. This page covers the areas and what to expect; verify each place’s current hours, as small Upper Town cafés can keep irregular schedules.',
      updated: 'October 2026',
      sections: [
        {
          id: 'areas',
          title: 'Café areas',
          body: 'You will find cafés around the small squares and along the lanes of Ano Poli, and a cluster near the walls with terraces looking back over the city. The Tsinari area also has relaxed spots. See the food overview for the dining side.',
        },
        {
          id: 'expect',
          title: 'What to expect',
          body: 'Greek coffee, espresso drinks, cold brews in summer, and usually a few sweets or light snacks. Terrace tables are popular at sunset. Some places are seasonal and may close on certain weekdays — a quick check avoids a closed door.',
        },
        {
          id: 'plan',
          title: 'How to use cafés in a visit',
          body: 'Use a café as a rest point mid-walk, especially in the heat, or as a sunset pause before dinner. Combine with the sunset page for timing. Carry a little cash, as smaller cafés may not take cards.',
        },
        {
          id: 'editorial',
          title: 'Our editorial approach',
          body: 'We mention café areas by location and public information, not as endorsement. Any commercial partnership would be disclosed separately.',
        },
      ],
      faq: [
        { q: 'Where are the best café spots?', a: 'Small squares, lanes and the wallside terraces with city views; Tsinari also has relaxed cafés.' },
        { q: 'Do cafés have views?', a: 'Several wallside cafés have terraces looking back over the city, popular at sunset.' },
        { q: 'Are they open all year?', a: 'Some are seasonal or close certain weekdays; confirm current hours before going.' },
        { q: 'Cards accepted?', a: 'Not always at small cafés — carry some cash.' },
      ],
      related: ['food', 'food/terrace-cafes-bars', 'experiences/sunset', 'ano-poli'],
    },
    el: {
      title: 'Καφέδες στην Άνω Πόλη — Στάσεις & Σημεία Θέας',
      description:
        'Πού να σταματήσετε για έναν καφέ ανάμεσα στους δρόμους και τις πλατείες της Άνω Πόλης, με πρακτικές σημειώσεις για ωράρια και θέα.',
      intro:
        'Η Άνω Πόλη είναι ιδανική για έναν αργό καφέ ανάμεσα στα αξιοθέατα. Οι καφέδες βρίσκονται στις μικρές πλατείες, στα δρομάκια και δίπλα στα τείχη, αρκετά με ταράτσες και θέα πάνω από την πόλη. Η σελίδα καλύπτει τις περιοχές και τι να περιμένετε· επιβεβαιώστε τα τρέχοντα ωράρια κάθε μαγαζιού, καθώς τα μικρά καφέ της Άνω Πόλης μπορεί να έχουν άνωμαλο πρόγραμμα.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'areas',
          title: 'Περιοχές καφέ',
          body: 'Θα βρείτε καφέδες γύρω από τις μικρές πλατείες και κατά μήκος των δρομάκια της Άνω Πόλης, και μια εστία κοντά στα τείχη με ταράτσες που κοιτάζουν πίσω την πόλη. Και η περιοχή Τσινάρι έχει χαλαρά στέκια. Δείτε την επισκόπηση φαγητού για το εστιατόριο.',
        },
        {
          id: 'expect',
          title: 'Τι να περιμένετε',
          body: 'Ελληνικός καφές, εσπρέσο, κρύα ροφήματα το καλοκαίρι και συνήθως λίγα γλυκά ή ελαφρά σνακ. Τα τραπέζια στις ταράτσες είναι δημοφιλή στο ηλιοβασίλεμα. Μερικά μαγαζιά είναι εποχικά και μπορεί να κλείνουν ορισμένες καθημερινές — ένας γρήγορος έλεγχος αποφεύγει μια κλειστή πόρτα.',
        },
        {
          id: 'plan',
          title: 'Πώς να χρησιμοποιήσετε τα καφέ στην επίσκεψη',
          body: 'Χρησιμοποιήστε έναν καφέ ως στάση ξεκούρασης στη μέση της βόλτας, ειδικά στη ζέστη, ή ως παύση στο ηλιοβασίλεμα πριν το δείπνο. Συνδυάστε με τη σελίδα ηλιοβασιλέματος για το χρονισμό. Έχετε λίγα μετρητά, καθώς τα μικρότερα καφέ μπορεί να μην δέχονται κάρτα.',
        },
        {
          id: 'editorial',
          title: 'Η συντακτική μας προσέγγιση',
          body: 'Αναφέρουμε περιοχές καφέ βάσει τοποθεσίας και δημόσιων πληροφοριών, όχι ως προώθηση. Τυχόν εμπορική συνεργασία θα αποκαλυπτόταν ξεχωριστά.',
        },
      ],
      faq: [
        { q: 'Πού είναι τα καλύτερα σημεία καφέ;', a: 'Μικρές πλατείες, δρομάκια και οι ταράτσες δίπλα στα τείχη με θέα την πόλη· το Τσινάρι έχει επίσης χαλαρά καφέ.' },
        { q: 'Έχουν θέα τα καφέ;', a: 'Αρκετά καφέ δίπλα στα τείχη έχουν ταράτσες με θέα την πόλη, δημοφιλείς στο ηλιοβασίλεμα.' },
        { q: 'Είναι ανοιχτά όλο τον χρόνο;', a: 'Μερικά είναι εποχικά ή κλείνουν ορισμένες καθημερινές· επιβεβαιώστε τα τρέχοντα ωράρια πριν πάτε.' },
        { q: 'Δέχονται κάρτα;', a: 'Όχι πάντα στα μικρά καφέ — έχετε μετρητά.' },
      ],
      related: ['food', 'food/terrace-cafes-bars', 'experiences/sunset', 'ano-poli'],
    },
  },

  // 31) Sunset
  'experiences/sunset': {
    en: {
      title: 'Sunset at Trigonion Tower & Ano Poli',
      description:
        'Best spots and timing for sunset from the walls and Trigonion Tower, with practical notes for after dark.',
      intro:
        'The open ramparts by Trigonion Tower and the Upper Town walls are among the most popular sunset viewpoints in Thessaloniki, looking west over the city and the Thermaic Gulf. This page covers where to stand, when, and how to plan the rest of your evening.',
      updated: 'October 2026',
      sections: [
        {
          id: 'why',
          title: 'Why here',
          body: 'The tower and the wall walk just below it are open and free, with wide western views and few obstructions — ideal for watching the sun drop toward the gulf. The "balcony of Thessaloniki" nickname fits the moment.',
        },
        {
          id: 'timing',
          title: 'Timing',
          body: 'Sunset time shifts through the year: roughly 17:00 in winter, around 20:30 in summer. Arrive 30–45 minutes early to find a spot and enjoy the colour build-up. Check the day’s sunset time before you go.',
        },
        {
          id: 'where',
          title: 'Where to stand',
          body: 'The ramparts beside the tower and the wall path heading toward the citadel both work. The tower itself (exterior) is the classic frame; the higher you go along the walls, the broader the view.',
        },
        {
          id: 'after',
          title: 'After dark',
          body: 'The area has limited lighting, and the walk down involves steps and slopes. Bring a phone light, and plan dinner at a nearby taverna (see the food pages) rather than walking down unlit lanes alone. See the after-dark page for more.',
        },
      ],
      faq: [
        { q: 'Is Trigonion Tower good for sunset?', a: 'Yes — the free open ramparts have wide western views over the city and gulf, with few obstructions.' },
        { q: 'What time is sunset?', a: 'About 17:00 in winter to around 20:30 in summer; check the exact time for your date.' },
        { q: 'Can you go up the tower for sunset?', a: 'The exterior ramparts are open; interior access follows the heritage organisation’s schedule, so verify if it is open.' },
        { q: 'Is it safe after sunset?', a: 'Generally fine, but lighting is limited and the way down has steps — bring a light and plan dinner nearby.' },
      ],
      related: ['experiences/after-dark', 'experiences/viewpoints', 'food', 'food/cafes'],
    },
    el: {
      title: 'Ηλιοβασίλεμα στον Πύργο Τριγωνίου & την Άνω Πόλη',
      description:
        'Τα καλύτερα σημεία και ο χρονισμός για το ηλιοβασίλεμα από τα τείχη και τον Πύργο Τριγωνίου, με πρακτικές σημειώσεις για μετά το σκοτάδι.',
      intro:
        'Τα ανοιχτά τείχη δίπλα στον Πύργο Τριγωνίου και τα τείχη της Άνω Πόλης είναι από τα δημοφιλέστερα σημεία ηλιοβασιλέματος στη Θεσσαλονίκη, κοιτάζοντας δυτικά πάνω από την πόλη και τον Θερμαϊκό. Η σελίδα καλύπτει πού να σταθείτε, πότε, και πώς να οργανώσετε το υπόλοιπο βράδυ.',
      updated: 'Οκτώβριος 2026',
      sections: [
        {
          id: 'why',
          title: 'Γιατί εδώ',
          body: 'Ο πύργος και η διαδρομή των τειχών ακριβώς από κάτω είναι ανοιχτά και δωρεάν, με ευρεία δυτική θέα και λίγα εμπόδια — ιδανικά για να δείτε τον ήλιο να πέφτει προς τον κόλπο. Το παρατσούκλι «μπαλκόνι της Θεσσαλονίκης» ταιριάζει με τη στιγμή.',
        },
        {
          id: 'timing',
          title: 'Χρονισμός',
          body: 'Η ώρα του ηλιοβασιλέματος μετατοπίζεται μέσα στον χρόνο: περίπου 17:00 τον χειμώνα, γύρω στις 20:30 το καλοκαίρι. Φτάστε 30–45 λεπτά νωρίτερα για να βρείτε θέση και να απολαύσετε το χτίσιμο του χρώματος. Ελέγξτε την ώρα ηλιοβασιλέματος της ημέρας πριν φύγετε.',
        },
        {
          id: 'where',
          title: 'Πού να σταθείτε',
          body: 'Τα τείχη δίπλα στον πύργο και η διαδρομή προς την ακρόπολη και τα δύο λειτουργούν. Ο ίδιος ο πύργος (εξωτερικά) είναι το κλασικό πλαίσιο· όσο ανεβαίνετε κατά μήκος των τειχών, τόσο πιο ευρεία η θέα.',
        },
        {
          id: 'after',
          title: 'Μετά το σκοτάδι',
          body: 'Η περιοχή έχει περιορισμένο φωτισμό και η κάθοδος περιλαμβάνει σκαλοπάτια και κλίσεις. Έχετε μαζί σας φως κινητού και σχεδιάστε δείπνο σε κοντινή ταβέρνα (δείτε τις σελίδες φαγητού) αντί να κατεβείτε μόνοι σε αφώτιστα δρομάκια. Δείτε τη σελίδα μετά το σκοτάδι για περισσότερα.',
        },
      ],
      faq: [
        { q: 'Είναι καλός ο Πύργος Τριγωνίου για ηλιοβασίλεμα;', a: 'Ναι — τα δωρεάν ανοιχτά τείχη έχουν ευρεία δυτική θέα πάνω από την πόλη και τον κόλπο, με λίγα εμπόδια.' },
        { q: 'Τι ώρα είναι το ηλιοβασίλεμα;', a: 'Περίπου 17:00 τον χειμώνα έως γύρω στις 20:30 το καλοκαίρι· ελέγξτε την ακριβή ώρα για την ημερομηνία σας.' },
        { q: 'Μπορείς να ανέβεις τον πύργο για ηλιοβασίλεμα;', a: 'Τα εξωτερικά τείχη είναι ανοιχτά· η εσωτερική πρόσβαση ακολουθεί το πρόγραμμα του φορέα, οπότε επιβεβαιώστε αν είναι ανοιχτό.' },
        { q: 'Είναι ασφαλές μετά το ηλιοβασίλεμα;', a: 'Γενικά ναι, αλλά ο φωτισμός είναι περιορισμένος και η κάθοδος έχει σκαλοπάτια — έχετε φως μαζί σας και σχεδιάστε δείπνο κοντά.' },
      ],
      related: ['experiences/after-dark', 'experiences/viewpoints', 'food', 'food/cafes'],
    },
  },

  // 13) Aristotelous Square → Trigonion Tower route
  'routes/aristotelous-square-to-trigonion-tower': {
    en: {
      title: 'Aristotelous Square to Trigonion Tower: Walk, Distance & Steps',
      description:
        'Walk from Aristotelous Square up to Trigonion Tower in Ano Poli: distance, the climb, time and what to expect on the way.',
      intro:
        'Aristotelous Square on the waterfront is the most central starting point for the climb to Trigonion Tower. This page covers the walk through the lower and upper town — roughly 2 km, mostly uphill, with the final stretch on lanes and steps inside Ano Poli.',
      updated: 'October 2026',
      sections: [
        { id: 'overview', title: 'Distance and climb', body: 'The straight-line distance is about 1.5 km, but the walking route is closer to 2 km because you climb from sea level to the Upper Town, gaining roughly 90–110 m. Budget 35–55 minutes depending on heat and pace.' },
        { id: 'route', title: 'The route', body: 'From Aristotelous Square head inland along Egnatia or the parallel side streets, passing the Roman Forum area, then continue up toward the walls. As the streets steepen you enter Ano Poli, where you follow the lanes and steps toward the Anna Palaiologina Gate and the tower.' },
        { id: 'steps', title: 'Steps near the top', body: 'The last part of the approach is on stone lanes and flights of steps. They are uneven, so wear comfortable shoes and take them slowly in the heat.' },
        { id: 'tips', title: 'Before you start', body: 'Carry water in summer, start early or late to avoid midday sun, and remember that the tower exterior is open at all hours if you arrive after a long climb.' },
      ],
      faq: [
        { q: 'How far is it from Aristotelous Square?', a: 'About 2 km on foot with a steady climb of roughly 90–110 m.' },
        { q: 'How long does the walk take?', a: 'Around 35–55 minutes depending on your pace, the heat and how often you stop.' },
        { q: 'Is it very steep?', a: 'It is a steady uphill walk; the final approach through Ano Poli includes steps, so allow extra time.' },
        { q: 'Can I take a bus instead?', a: 'Yes — see the bus guide and how-to-get-there pages for options that combine a short ride with a shorter walk.' },
      ],
      related: ['routes/white-tower-to-trigonion-tower', 'visit/how-to-get-there', 'visit/accessibility'],
    },
    el: {
      title: 'Πλατεία Αριστοτέλους προς Πύργο Τριγωνίου: Περπάτημα, Απόσταση & Σκαλοπάτια',
      description:
        'Περπατήστε από την Πλατεία Αριστοτέλους μέχρι τον Πύργο Τριγωνίου στην Άνω Πόλη: απόσταση, ανηφόρα, χρόνος και τι να περιμένετε στη διαδρομή.',
      intro:
        'Η Πλατεία Αριστοτέλους στην παραλία είναι το πιο κεντρικό σημείο εκκίνησης για την ανηφόρα προς τον Πύργο Τριγωνίου. Η σελίδα καλύπτει το περπάτημα μέσα από την κάτω και την άνω πόλη — περίπου 2 χλμ, κυρίως ανηφορικά, με το τελευταίο τμήμα σε δρομάκια και σκαλοπάτια μέσα στην Άνω Πόλη.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'overview', title: 'Απόσταση και ανηφόρα', body: 'Η απόσταση σε ευθεία γραμμή είναι περίπου 1,5 χλμ, αλλά το περπάτημα πλησιάζει τα 2 χλμ επειδή ανεβαίνετε από τη στάθμη της θάλασσας στην Άνω Πόλη, με υψομετρική διαφορά περίπου 90–110 μ. Υπολογίστε 35–55 λεπτά ανάλογα με τη ζέστη και τον ρυθμό.' },
        { id: 'route', title: 'Η διαδρομή', body: 'Από την Πλατεία Αριστοτέλους κατευθυνθείτε προς τα μέσα μαζί με την Εγνατία ή τους παράλληλους δρόμους, περνώντας κοντά από την περιοχή της Ρωμαϊκής Αγοράς, και συνεχίστε προς τα τείχη. Καθώς ανηφορίζουν οι δρόμοι μπαίνετε στην Άνω Πόλη, όπου ακολουθείτε τα δρομάκια και τα σκαλοπάτια προς την Πύλη Άννας Παλαιολογίνας και τον πύργο.' },
        { id: 'steps', title: 'Σκαλοπάτια κοντά στην κορυφή', body: 'Το τελευταίο τμήμα της προσέγγισης είναι σε πέτρινα δρομάκια και σκαλοπάτια. Είναι άνισα, οπότε φορέστε άνετα παπούτσια και ανεβείτε αργά με ζέστη.' },
        { id: 'tips', title: 'Πριν ξεκινήσετε', body: 'Έχετε μαζί σας νερό το καλοκαίρι, ξεκινήστε νωρίς ή αργά για να αποφύγετε τον ήλιο του μεσημεριού, και θυμηθείτε ότι το εξωτερικό του πύργου είναι ανοιχτό όλες τις ώρες αν φτάσετε μετά από μακρύ ανήφορο.' },
      ],
      faq: [
        { q: 'Πόσο μακριά είναι από την Πλατεία Αριστοτέλους;', a: 'Περίπου 2 χλμ με τα πόδια με σταθερή ανηφόρα περίπου 90–110 μ.' },
        { q: 'Πόση ώρα κάνει το περπάτημα;', a: 'Γύρω στα 35–55 λεπτά ανάλογα με τον ρυθμό, τη ζέστη και τις στάσεις.' },
        { q: 'Είναι πολύ απότομο;', a: 'Είναι μια σταθερή ανηφόρα· η τελική προσέγγιση μέσα στην Άνω Πόλη περιλαμβάνει σκαλοπάτια, οπότε αφιερώστε επιπλέον χρόνο.' },
        { q: 'Μπορώ να πάω με λεωφορείο;', a: 'Ναι — δείτε τις σελίδες οδηγού λεωφορείων και πώς να πάτε για επιλογές που συνδυάζουν μια σύντομη διαδρομή με λιγότερο περπάτημα.' },
      ],
      related: ['routes/white-tower-to-trigonion-tower', 'visit/how-to-get-there', 'visit/accessibility'],
    },
  },

  // 14) From Thessaloniki airport
  'visit/from-thessaloniki-airport': {
    en: {
      title: 'From Thessaloniki Airport to Trigonion Tower',
      description:
        'Getting from Thessaloniki "Macedonia" Airport (SKG) to Trigonion Tower in Ano Poli: bus, taxi, rideshare and drive options.',
      intro:
        'Thessaloniki "Macedonia" International Airport (SKG) sits southeast of the city. Reaching Trigonion Tower means crossing town to the Upper Town (Ano Poli), where the core is pedestrian. This page summarises the realistic options.',
      updated: 'October 2026',
      sections: [
        { id: 'bus', title: 'Bus and shuttle', body: 'Public buses (OASTH) connect the airport with the city centre; from there you change to a line that climbs toward Ano Poli, then walk up. Line numbers and routes change, so check the current OASTH network and timetables before travelling.' },
        { id: 'taxi', title: 'Taxi and rideshare', body: 'A taxi or rideshare from the airport to the edge of Ano Poli is the simplest door-to-door option, though the final approach to the tower is on foot through pedestrian lanes and steps. Agree the fare or use the meter; the trip crosses the whole city, so allow extra time in traffic.' },
        { id: 'drive', title: 'Driving', body: 'If you rent a car, follow signs to the centre and then toward the Upper Town. Park at the edge (see the parking page) rather than expecting to drive to the tower itself.' },
        { id: 'time', title: 'How long', body: 'Plan roughly 40–70 minutes in total depending on traffic, the airport connection and how far you walk up from the edge of Ano Poli.' },
      ],
      faq: [
        { q: 'Which airport serves Thessaloniki?', a: 'Thessaloniki "Macedonia" International Airport (SKG), southeast of the city centre.' },
        { q: 'Is there a direct bus to the tower?', a: 'Not directly — take an airport bus to the centre, then change to a line toward Ano Poli and walk up. Check current OASTH routes.' },
        { q: 'How much is a taxi?', a: 'Fares vary by meter, time of day and traffic; agree the price or use the meter rather than a fixed quote.' },
        { q: 'How long from the airport?', a: 'About 40–70 minutes total depending on traffic and how far you walk up.' },
      ],
      related: ['visit/how-to-get-there', 'visit/bus-guide', 'visit/parking'],
    },
    el: {
      title: 'Από το Αεροδρόμιο της Θεσσαλονίκης προς τον Πύργο Τριγωνίου',
      description:
        'Μετακίνηση από το Αεροδρόμιο «Μακεδονία» της Θεσσαλονίκης (SKG) προς τον Πύργο Τριγωνίου στην Άνω Πόλη: λεωφορείο, ταξί, rideshare και αυτοκίνητο.',
      intro:
        'Το Διεθνές Αεροδρόμιο της Θεσσαλονίκης «Μακεδονία» (SKG) βρίσκεται νοτιοανατολικά της πόλης. Για να φτάσετε στον Πύργο Τριγωνίου πρέπει να διασχίσετε την πόλη προς την Άνω Πόλη, της οποίας ο πυρήνας είναι πεζόδρομος. Η σελίδα συνοψίζει τις ρεαλιστικές επιλογές.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'bus', title: 'Λεωφορείο και shuttle', body: 'Τα λεωφορεία (ΟΑΣΘ) συνδέουν το αεροδρόμιο με το κέντρο· από εκεί αλλάζετε για μια γραμμή που ανηφορίζει προς την Άνω Πόλη και μετά ανεβαίνετε με τα πόδια. Οι αριθμοί και οι διαδρομές αλλάζουν, οπότε ελέγξτε το τρέχον δίκτυο και τα δρομολόγια του ΟΑΣΘ πριν ταξιδέψετε.' },
        { id: 'taxi', title: 'Ταξί και rideshare', body: 'Το ταξί ή το rideshare από το αεροδρόμιο μέχρι την άκρη της Άνω Πόλης είναι η πιο απλή επιλογή από πόρτα σε πόρτα, αν και η τελική προσέγγιση στον πύργο γίνεται με τα πόδια μέσα από πεζόδρομους και σκαλοπάτια. Συμφωνήστε την τιμή ή χρησιμοποιήστε το ταξίμετρο· η διαδρομή διασχίζει όλη την πόλη, οπότε αφήστε περιθώριο για την κίνηση.' },
        { id: 'drive', title: 'Οδήγηση', body: 'Αν νοικιάσετε αυτοκίνητο, ακολουθήστε τις πινακίδες για το κέντρο και μετά προς την Άνω Πόλη. Παρκάρετε στην άκρη (δείτε τη σελίδα στάθμευσης) αντί να περιμένετε να φτάσετε με το αμάξι στον ίδιο τον πύργο.' },
        { id: 'time', title: 'Πόση ώρα', body: 'Υπολογίστε περίπου 40–70 λεπτά συνολικά ανάλογα με την κίνηση, τη σύνδεση του αεροδρομίου και το πόσο θα ανεβείτε με τα πόδια από την άκρη της Άνω Πόλης.' },
      ],
      faq: [
        { q: 'Ποιο αεροδρόμιο εξυπηρετεί τη Θεσσαλονίκη;', a: 'Το Διεθνές Αεροδρόμιο «Μακεδονία» (SKG), νοτιοανατολικά του κέντρου.' },
        { q: 'Υπάρχει απευθείας λεωφορείο για τον πύργο;', a: 'Όχι απευθείας — πάρτε αεροπορικό λεωφορείο για το κέντρο, μετά αλλάξτε για γραμμή προς Άνω Πόλη και ανεβείτε. Ελέγξτε τις τρέχουσες διαδρομές ΟΑΣΘ.' },
        { q: 'Πόσο κάνει το ταξί;', a: 'Οι τιμές διαφέρουν ανάλογα με το ταξίμετρο, την ώρα και την κίνηση· συμφωνήστε την τιμή ή χρησιμοποιήστε το ταξίμετρο.' },
        { q: 'Πόση ώρα από το αεροδρόμιο;', a: 'Περίπου 40–70 λεπτά συνολικά ανάλογα με την κίνηση και το πόσο ανεβαίνετε.' },
      ],
      related: ['visit/how-to-get-there', 'visit/bus-guide', 'visit/parking'],
    },
  },

  // 15) How long to spend
  'visit/how-long-to-spend': {
    en: {
      title: 'How Long to Spend at Trigonion Tower & Ano Poli',
      description:
        'A realistic time budget for Trigonion Tower and the Upper Town: a quick stop, a half-day, or a full day with nearby monuments.',
      intro:
        'How long you need depends on whether you only want the viewpoint or you want to wander the Upper Town. This page gives practical time budgets so you can plan without rushing.',
      updated: 'October 2026',
      sections: [
        { id: 'quick', title: 'Quick stop', body: 'If you just want the view from the open ramparts, allow 20–40 minutes: walk up, take photos of the city and the bay, and head down. The exterior area is open at all hours, so this works at sunset too.' },
        { id: 'half', title: 'Half a day', body: 'A relaxed half-day lets you combine the tower with a stroll through Ano Poli lanes, a coffee or meal at a terrace, and the nearby Anna Palaiologina Gate or a short stretch of the Byzantine walls.' },
        { id: 'full', title: 'Full day', body: 'With a full day you can add the major Upper Town monuments — Vlatadon Monastery, Hosios David and the Heptapyrgion views — plus the walls walk. See the half-day and one-day itineraries for suggested orders.' },
        { id: 'pace', title: 'Pacing the climb', body: 'The climb is the slow part. Start early in summer, carry water, and build in stops; the lanes themselves are the attraction, so a slower pace is its own reward.' },
      ],
      faq: [
        { q: 'Is 30 minutes enough?', a: 'For the viewpoint from the open ramparts, yes — about 20–40 minutes is enough if you do not walk up from the centre.' },
        { q: 'How long for the Upper Town?', a: 'A relaxed half-day covers the tower plus a wander and a meal; a full day adds the main monuments.' },
        { q: 'Can I do it at sunset?', a: 'Yes — the exterior area is open at all hours and is a popular sunset spot; just allow time for the lit-down walk.' },
        { q: 'Best time of day?', a: 'Early morning or late afternoon in summer to avoid heat and crowds on the climb.' },
      ],
      related: ['itineraries/half-day', 'itineraries/one-day-thessaloniki', 'experiences/sunset'],
    },
    el: {
      title: 'Πόση Ώρα να Αφιερώσετε στον Πύργο Τριγωνίου & την Άνω Πόλη',
      description:
        'Ένας ρεαλιστικός χρόνος για τον Πύργο Τριγωνίου και την Άνω Πόλη: μια γρήγορη στάση, μισή μέρα ή μια ολόκληρη μέρα με τα γύρω μνημεία.',
      intro:
        'Ο χρόνος που χρειάζεστε εξαρτάται από το αν θέλετε μόνο τη θέα ή θέλετε να περιπλανηθείτε στην Άνω Πόλη. Η σελίδα δίνει πρακτικούς χρόνους ώστε να σχεδιάσετε χωρίς βιασύνη.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'quick', title: 'Γρήγορη στάση', body: 'Αν θέλετε μόνο τη θέα από τα ανοιχτά τείχη, αφιερώστε 20–40 λεπτά: ανεβείτε, βγάλτε φωτογραφίες της πόλης και του κόλπου, και κατεβείτε. Η εξωτερική περιοχή είναι ανοιχτή όλες τις ώρες, οπότε λειτουργεί και στο ηλιοβασίλεμα.' },
        { id: 'half', title: 'Μισή μέρα', body: 'Μια χαλαρή μισή μέρα συνδυάζει τον πύργο με περίπατο στα δρομάκια της Άνω Πόλης, έναν καφέ ή γεύμα σε βεράντα και την κοντινή Πύλη Άννας Παλαιολογίνας ή ένα τμήμα των Βυζαντινών τειχών.' },
        { id: 'full', title: 'Ολόκληρη μέρα', body: 'Με μια ολόκληρη μέρα μπορείτε να προσθέσετε τα κυριότερα μνημεία της Άνω Πόλης — Μονή Βλατάδων, Όσιος Δαβίδ και τη θέα από το Επταπύργιο — συν τον περίπατο στα τείχη. Δείτε τα δρομολόγια μισής και μιας ημέρας για προτεινόμενες σειρές.' },
        { id: 'pace', title: 'Ρυθμός ανηφόρας', body: 'Η ανηφόρα είναι το αργό κομμάτι. Ξεκινήστε νωρίς το καλοκαίρι, έχετε νερό και κάντε στάσεις· τα ίδια τα δρομάκια είναι το αξιοθέατο, οπότε ο πιο αργός ρυθμός είναι η αμοιβή του.' },
      ],
      faq: [
        { q: 'Αρκούν 30 λεπτά;', a: 'Για τη θέα από τα ανοιχτά τείχη, ναι — περίπου 20–40 λεπτά αρκούν αν δεν ανεβείτε με τα πόδια από το κέντρο.' },
        { q: 'Πόση ώρα για την Άνω Πόλη;', a: 'Μια χαλαρή μισή μέρα καλύπτει τον πύργο συν μια βόλτα και ένα γεύμα· μια ολόκληρη μέρα προσθέτει τα κύρια μνημεία.' },
        { q: 'Μπορώ να πάω στο ηλιοβασίλεμα;', a: 'Ναι — η εξωτερική περιοχή είναι ανοιχτή όλες τις ώρες και είναι δημοφιλές σημείο· αφήστε χρόνο για την κάθοδο με φως.' },
        { q: 'Ποια είναι η καλύτερη ώρα;', a: 'Νωρίς το πρωί ή αργά το απόγευμα το καλοκαίρι για να αποφύγετε ζέστη και κόσμο στην ανηφόρα.' },
      ],
      related: ['itineraries/half-day', 'itineraries/one-day-thessaloniki', 'experiences/sunset'],
    },
  },

  // 16) Accessibility
  'visit/accessibility': {
    en: {
      title: 'Accessibility at Trigonion Tower & Ano Poli',
      description:
        'What to expect for visitors with limited mobility at Trigonion Tower and the Upper Town: slopes, steps, surfaces and alternatives.',
      intro:
        'Ano Poli is a historic hillside neighbourhood with stone lanes, slopes and steps, which makes full wheelchair access difficult. This page sets honest expectations and suggests easier alternatives.',
      updated: 'October 2026',
      sections: [
        { id: 'terrain', title: 'Terrain', body: 'The Upper Town is built on a slope with cobbled and uneven lanes and many flights of steps. The approach to Trigonion Tower itself involves slopes and steps, so it is not step-free.' },
        { id: 'wheelchair', title: 'Wheelchairs and prams', body: 'A standard wheelchair route to the tower is not realistic through the core lanes. If you use a wheelchair or push a pram, consider being dropped off as close as possible to the walls, then assessing the immediate area on foot.' },
        { id: 'alternatives', title: 'Easier alternatives', body: 'For views without the climb, the seafront and the lower town offer flat, accessible vantage points. The open ramparts near the tower are the goal, but reaching them on wheels is the challenge, not the platform itself.' },
        { id: 'plan', title: 'Planning', body: 'Travel with a companion if you move slowly, start from the highest reachable drop-off point, and keep expectations flexible. Contact local accessibility services for current advice before you travel.' },
      ],
      faq: [
        { q: 'Is Trigonion Tower wheelchair accessible?', a: 'Not fully — the Upper Town lanes and the tower approach include slopes and steps, so it is not step-free.' },
        { q: 'Can I take a pram?', a: 'It is hard through the core lanes; a carrier may be easier than a pram for the steps.' },
        { q: 'Where can I get accessible views?', a: 'The flat seafront and lower town offer easier vantage points without the climb.' },
        { q: 'What should I plan for?', a: 'A companion, a high drop-off point, and flexible expectations; check current local advice before travelling.' },
      ],
      related: ['visit/how-to-get-there', 'visit/tickets-opening-hours', 'experiences/viewpoints'],
    },
    el: {
      title: 'Προσβασιμότητα στον Πύργο Τριγωνίου & την Άνω Πόλη',
      description:
        'Τι να περιμένετε για επισκέπτες με μειωμένη κινητικότητα στον Πύργο Τριγωνίου και την Άνω Πόλη: κλίσεις, σκαλοπάτια, επιφάνειες και εναλλακτικές.',
      intro:
        'Η Άνω Πόλη είναι μια ιστορική γειτονιά σε πλαγιά με πέτρινα δρομάκια, κλίσεις και σκαλοπάτια, που δυσκολεύει την πλήρη πρόσβαση με αναπηρικό αμαξίδιο. Η σελίδα θέτει ειλικρινείς προσδοκίες και προτείνει ευκολότερες εναλλακτικές.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'terrain', title: 'Έδαφος', body: 'Η Άνω Πόλη είναι χτισμένη σε πλαγιά με λιθόστρωτα και άνισα δρομάκια και πολλά σκαλοπάτια. Η προσέγγιση στον ίδιο τον Πύργο Τριγωνίου περιλαμβάνει κλίσεις και σκαλοπάτια, οπότε δεν είναι χωρίς σκαλοπάτια.' },
        { id: 'wheelchair', title: 'Αμαξίδια και καροτσάκια', body: 'Μια τυπική διαδρομή με αμαξίδιο προς τον πύργο δεν είναι ρεαλιστική μέσα από τα κεντρικά δρομάκια. Αν χρησιμοποιείτε αμαξίδιο ή σπρώχνετε καροτσάκι, προτιμήστε να αφεθείτε όσο πιο κοντά γίνεται στα τείχη και μετά εκτιμήστε την περιοχή με τα πόδια.' },
        { id: 'alternatives', title: 'Ευκολότερες εναλλακτικές', body: 'Για θέα χωρίς την ανηφόρα, η παραλία και η κάτω πόλη προσφέρουν επίπεδα, προσβάσιμα σημεία. Τα ανοιχτά τείχη κοντά στον πύργο είναι ο στόχος, αλλά το να τα προσεγγίσετε με ρόδες είναι η δυσκολία, όχι η ίδια η εξέδρα.' },
        { id: 'plan', title: 'Σχεδιασμός', body: 'Ταξιδέψτε με συνοδό αν κινείστε αργά, ξεκινήστε από το υψηλότερο σημείο αποβίβασης και κρατήστε τις προσδοκίες ευέλικτες. Επικοινωνήστε με τοπικές υπηρεσίες προσβασιμότητας για τρέχουσες συμβουλές πριν ταξιδέψετε.' },
      ],
      faq: [
        { q: 'Είναι προσβάσιμος με αμαξίδιο ο Πύργος Τριγωνίου;', a: 'Όχι πλήρως — τα δρομάκια της Άνω Πόλης και η προσέγγιση του πύργου περιλαμβάνουν κλίσεις και σκαλοπάτια, οπότε δεν είναι χωρίς σκαλοπάτια.' },
        { q: 'Μπορώ να πάρω καροτσάκι;', a: 'Είναι δύσκολο μέσα από τα κεντρικά δρομάκια· ένα μωρουδιακό μάρσιπο μπορεί να είναι ευκολότερο από το καροτσάκι για τα σκαλοπάτια.' },
        { q: 'Πού βρίσκω προσβάσιμη θέα;', a: 'Η επίπεδη παραλία και η κάτω πόλη προσφέρουν ευκολότερα σημεία χωρίς ανηφόρα.' },
        { q: 'Τι να σχεδιάσω;', a: 'Συνοδό, υψηλό σημείο αποβίβασης και ευέλικτες προσδοκίες· ελέγξτε τρέχουσες τοπικές συμβουλές πριν ταξιδέψετε.' },
      ],
      related: ['visit/how-to-get-there', 'visit/tickets-opening-hours', 'experiences/viewpoints'],
    },
  },


  // 17) With children
  'visit/with-children': {
    en: {
      title: 'Visiting Trigonion Tower & Ano Poli with Children',
      description:
        'Tips for families: the climb, safe lanes, shade and water, and how to keep a visit to the Upper Town fun for kids.',
      intro:
        'Ano Poli is atmospheric for families, but the climb and the open ramparts mean you should plan a little. This page has practical tips for visiting with children.',
      updated: 'October 2026',
      sections: [
        { id: 'climb', title: 'The climb with kids', body: 'Treat the walk up as part of the outing, not a chore. Break it into short segments with stops, and consider a bus or taxi to the edge of Ano Poli to shorten the uphill part for little legs.' },
        { id: 'safety', title: 'At the open ramparts', body: 'The viewing area along the walls is open and has drops, so keep children close and supervised. There are no barriers in places, so hold hands near the edge.' },
        { id: 'comfort', title: 'Comfort', body: 'Carry water, hats and sun protection in summer, and use the shaded lanes and a terrace stop to cool down. Prams are awkward on the steps, so a carrier works better for toddlers.' },
        { id: 'fun', title: 'Making it fun', body: 'Turn the walls walk into a game — spotting the bay, the White Tower and the birds — and reward the climb with a treat at a café. Keep the visit short and daylight-based.' },
      ],
      faq: [
        { q: 'Is it safe for children?', a: 'Yes with supervision — the open ramparts have drops and little ones should be held near the edge.' },
        { q: 'Can I bring a pram?', a: 'It is awkward on the steps; a carrier is easier for toddlers.' },
        { q: 'How do we avoid the hard climb?', a: 'Take a bus or taxi to the edge of Ano Poli and walk up the shorter final lanes.' },
        { q: 'Best time with kids?', a: 'Morning or late afternoon in summer, with water and shade stops.' },
      ],
      related: ['visit/how-long-to-spend', 'visit/accessibility', 'food/cafes'],
    },
    el: {
      title: 'Επίσκεψη στον Πύργο Τριγωνίου & την Άνω Πόλη με Παιδιά',
      description:
        'Συμβουλές για οικογένειες: η ανηφόρα, τα ασφαλή δρομάκια, η σκιά και το νερό, και πώς να κρατήσετε τη βόλτα στην Άνω Πόλη διασκεδαστική για τα παιδιά.',
      intro:
        'Η Άνω Πόλη είναι ατμοσφαιρική για οικογένειες, αλλά η ανηφόρα και τα ανοιχτά τείχη σημαίνουν ότι χρειάζεται λίγος σχεδιασμός. Η σελίδα έχει πρακτικές συμβουλές για επίσκεψη με παιδιά.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'climb', title: 'Η ανηφόρα με παιδιά', body: 'Αντιμετωπίστε το ανέβασμα ως μέρος της εξόρμησης, όχι ως υποχρέωση. Χωρίστε το σε μικρά τμήματα με στάσεις και σκεφτείτε λεωφορείο ή ταξί μέχρι την άκρη της Άνω Πόλης για να μικρύνετε την ανηφόρα για τα μικρά πόδια.' },
        { id: 'safety', title: 'Στα ανοιχτά τείχη', body: 'Η περιοχή θέας κατά μήκος των τειχών είναι ανοιχτή και έχει υψομετρικά άλματα, οπότε κρατήστε τα παιδιά κοντά και υπό επίβλεψη. Σε σημεία δεν υπάρχουν κιγκλιδώματα, οπότε κρατηθείτε από το χέρι κοντά στην άκρη.' },
        { id: 'comfort', title: 'Άνεση', body: 'Έχετε νερό, καπέλα και προστασία από τον ήλιο το καλοκαίρι, και χρησιμοποιήστε τα σκιερά δρομάκια και μια στάση σε βεράντα για να δροσιστείτε. Τα καροτσάκια δυσκολεύουν στα σκαλοπάτια, οπότε ένας μάρσιπος είναι πιο βολικός για τα νήπια.' },
        { id: 'fun', title: 'Κάντε το διασκεδαστικό', body: 'Μετατρέψτε τον περίπατο στα τείχη σε παιχνίδι — εντοπίζοντας τον κόλπο, τον Λευκό Πύργο και τα πουλιά — και επιβραβεύστε την ανηφόρα με ένα γλυκό σε καφέ. Κρατήστε τη βόλτα σύντομη και με φως ημέρας.' },
      ],
      faq: [
        { q: 'Είναι ασφαλές για παιδιά;', a: 'Ναι με επίβλεψη — τα ανοιχτά τείχη έχουν υψομετρικά άλματα και τα μικρά πρέπει να κρατιούνται κοντά στην άκρη.' },
        { q: 'Μπορώ να πάρω καροτσάκι;', a: 'Δυσκολεύει στα σκαλοπάτια· ένας μάρσιπος είναι πιο εύκολος για νήπια.' },
        { q: 'Πώς αποφεύγω τη δύσκολη ανηφόρα;', a: 'Πάρτε λεωφορείο ή ταξί μέχρι την άκρη της Άνω Πόλης και ανεβείτε τα συντομότερα τελευταία δρομάκια.' },
        { q: 'Ποια ώρα με παιδιά;', a: 'Πρωί ή αργά το απόγευμα το καλοκαίρι, με νερό και στάσεις στη σκιά.' },
      ],
      related: ['visit/how-long-to-spend', 'visit/accessibility', 'food/cafes'],
    },
  },

  // 18) Hosios David
  'nearby/hosios-david': {
    en: {
      title: 'Hosios David (Latomou Monastery) near Trigonion Tower',
      description:
        'Visit Hosios David (the Latomou Monastery) in Ano Poli: its mosaic, history and how it fits into a Upper Town walk from Trigonion Tower.',
      intro:
        'Hosios David, also known as the Latomou Monastery, is one of the quiet Byzantine gems of Ano Poli, a short walk from Trigonion Tower. Its early Christian mosaic is the highlight.',
      updated: 'October 2026',
      sections: [
        { id: 'what', title: 'What to see', body: 'The church is famous for a 5th-century mosaic in the apse showing a vision of Ezekiel and the mystical "closed gates". The building has also served as a mosque, which is reflected in its layered history.' },
        { id: 'history', title: 'History', body: 'Founded as a monastery, the structure was converted to a mosque during Ottoman rule and later returned to Christian use. It is part of the UNESCO-listed Paleochristian and Byzantine monuments of Thessaloniki.' },
        { id: 'visit', title: 'Visiting', body: 'It is a working religious site, so dress modestly and keep voices low. Visit during public opening hours and combine it with the Vlatadon Monastery and the walls walk.' },
        { id: 'location', title: 'Location', body: 'Hosios David sits in the heart of Ano Poli, a few minutes on foot from the tower through the lanes. See the Ano Poli and nearby pages for the wider walk.' },
      ],
      faq: [
        { q: 'What is Hosios David known for?', a: 'Its 5th-century apse mosaic of the vision of Ezekiel, part of the UNESCO monuments of Thessaloniki.' },
        { q: 'Is it still a church?', a: 'Yes — it is a working religious site, so dress modestly and be quiet inside.' },
        { q: 'How far from the tower?', a: 'A few minutes on foot through the Ano Poli lanes.' },
        { q: 'When can I visit?', a: 'Plan your visit during public opening hours and give worship priority.' },
      ],
      related: ['nearby/vlatadon-monastery', 'ano-poli', 'history'],
    },
    el: {
      title: 'Όσιος Δαβίδ (Μονή Λατόμου) κοντά στον Πύργο Τριγωνίου',
      description:
        'Επισκεφθείτε τον Όσιο Δαβίδ (Μονή Λατόμου) στην Άνω Πόλη: το ψηφιδωτό, η ιστορία και πώς εντάσσεται σε μια βόλτα στην Άνω Πόλη από τον Πύργο Τριγωνίου.',
      intro:
        'Ο Όσιος Δαβίδ, γνωστός και ως Μονή Λατόμου, είναι ένα από τα ήσυχα βυζαντινά στολίδια της Άνω Πόλης, λίγα λεπτά με τα πόδια από τον Πύργο Τριγωνίου. Κορυφαίο σημείο είναι το ψηφιδωτό του.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'what', title: 'Τι να δείτε', body: 'Η εκκλησία φημίζεται για ένα ψηφιδωτό του 5ου αιώνα στο ιερό, που δείχνει το όραμα του Ιεζεκιήλ και τις μυστικές «κλειστές πύλες». Το κτίσμα έχει λειτουργήσει και ως τζαμί, κάτι που αποτυπώνεται στη στρωματωμένη ιστορία του.' },
        { id: 'history', title: 'Ιστορία', body: 'Ιδρύθηκε ως μονή, μετατράπηκε σε τζαμί την οθωμανική περίοδο και αργότερα επέστρεψε στη χριστιανική λατρεία. Ανήκει στα μνημεία Παλαιοχριστιανικής και Βυζαντινής Θεσσαλονίκης της UNESCO.' },
        { id: 'visit', title: 'Επίσκεψη', body: 'Είναι ενεργός θρησκευτικός χώρος, οπότε ντυθείτε με σεμνότητα και μιλήστε χαμηλόφωνα. Πηγαίνετε κατά τις ώρες επίσκεψης και συνδυάστε το με τη Μονή Βλατάδων και τον περίπατο στα τείχη.' },
        { id: 'location', title: 'Τοποθεσία', body: 'Ο Όσιος Δαβίδ βρίσκεται στην καρδιά της Άνω Πόλης, λίγα λεπτά με τα πόδια από τον πύργο μέσα από τα δρομάκια. Δείτε τις σελίδες Άνω Πόλη και κοντινά για την ευρύτερη βόλτα.' },
      ],
      faq: [
        { q: 'Με τι είναι γνωστός ο Όσιος Δαβίδ;', a: 'Με το ψηφιδωτό του 5ου αιώνα στο ιερό (όραμα Ιεζεκιήλ), μέρος των μνημείων UNESCO της Θεσσαλονίκης.' },
        { q: 'Είναι ακόμα εκκλησία;', a: 'Ναι — είναι ενεργός θρησκευτικός χώρος, οπότε ντυθείτε σεμνά και μιλήστε χαμηλόφωνα.' },
        { q: 'Πόσο μακριά από τον πύργο;', a: 'Λίγα λεπτά με τα πόδια μέσα από τα δρομάκια της Άνω Πόλης.' },
        { q: 'Πότε μπορώ να τον επισκεφθώ;', a: 'Πηγαίνετε κατά τις ώρες επίσκεψης και δώστε προτεραιότητα στη λατρεία.' },
      ],
      related: ['nearby/vlatadon-monastery', 'ano-poli', 'history'],
    },
    zh: {
      "title": "圣大卫教堂与拉托穆修道院",
      "description": "圣大卫教堂是拉托穆修道院的遗存。从上城区小巷走进来，后殿的早期基督教镶嵌画最值得停留。",
      "intro": "圣大卫教堂是拉托穆修道院的遗存。从上城区小巷走进来，后殿的早期基督教镶嵌画最值得停留。",
      "updated": "",
      "sections": [
        {
          "id": "what",
          "title": "后殿镶嵌画",
          "body": "画面以以西结的异象为主题。进入光线较暗的后殿一带后，慢慢辨认半穹顶上的人物。"
        },
        {
          "id": "history",
          "title": "从修道院到教堂",
          "body": "建筑最初是修道院的一部分，奥斯曼时期改作清真寺，后来恢复基督教礼拜。现属塞萨洛尼基早期基督教与拜占庭世界遗产。"
        },
        {
          "id": "visit",
          "title": "安排上城区古迹路线",
          "body": "这里仍用于礼拜，入内穿着得体并放轻声音，可和弗拉塔东修道院及城墙同游。"
        },
        {
          "id": "location",
          "title": "上城区小巷",
          "body": "教堂在上城区内，按专属地图从三角塔穿过巷道到达。"
        }
      ],
      "faq": [
        {
          "q": "圣大卫教堂以什么出名？",
          "a": "后殿描绘以西结异象的早期基督教镶嵌画。"
        },
        {
          "q": "教堂还在使用吗？",
          "a": "仍用于宗教活动，入内注意衣着和音量。"
        },
        {
          "q": "如何从三角塔过来？",
          "a": "穿过上城区巷道，按本页的步行导航到入口。"
        },
        {
          "q": "想进去看镶嵌画怎么排？",
          "a": "把后殿放在访客开放时段内，礼拜期间优先让出通道。"
        }
      ]
    },
  },

  // 19) Anna Palaiologina Gate
  'nearby/anna-paleologina-gate': {
    en: {
      title: 'Anna Palaiologina Gate (Trigonion Tower Area)',
      description:
        'The Anna Palaiologina Gate next to Trigonion Tower: what it is, its place in the Byzantine walls, and how to include it on your walk.',
      intro:
        'The Anna Palaiologina Gate is the landmark gate of the Upper Town walls right by Trigonion Tower. It is the natural reference point when you arrive and a good place to start the walls walk.',
      updated: 'October 2026',
      sections: [
        { id: 'what', title: 'What it is', body: 'The gate is part of the late-Byzantine fortification of Thessaloniki, named after Anna Palaiologina, a Byzantine empress. It sits by Trigonion Tower on the Upper Town walls.' },
        { id: 'walls', title: 'Part of the walls', body: 'From the gate you can follow the open ramparts west toward the acropolis and east along the wall line. The walking stretch is the most scenic part of the Upper Town and is open to all at no charge.' },
        { id: 'visit', title: 'Visiting', body: 'There is no ticket for the open ramparts; you simply arrive on foot through Ano Poli. Combine the gate, the tower viewpoint and the walls walk in one short loop.' },
        { id: 'photos', title: 'For photos', body: 'The gate and the tower together frame one of the classic Upper Town compositions, with the city and the Thermaic Gulf behind. See the photography and viewpoints pages for angles.' },
      ],
      faq: [
        { q: 'Where is the Anna Palaiologina Gate?', a: 'On the Upper Town walls, right next to Trigonion Tower.' },
        { q: 'Do I need a ticket?', a: 'No — the open ramparts and the gate area are freely accessible on foot.' },
        { q: 'Who was Anna Palaiologina?', a: 'A Byzantine empress after whom the late-Byzantine gate is named.' },
        { q: 'How do I include it?', a: 'Start your walls walk here and loop the tower viewpoint and ramparts together.' },
      ],
      related: ['nearby/thessaloniki-walls', 'nearby', 'experiences/photography'],
    },
    el: {
      title: 'Πύλη Άννας Παλαιολογίνας (περιοχή Πύργου Τριγωνίου)',
      description:
        'Η Πύλη Άννας Παλαιολογίνας δίπλα στον Πύργο Τριγωνίου: τι είναι, η θέση της στα Βυζαντινά τείχη και πώς να την εντάξετε στη βόλτα σας.',
      intro:
        'Η Πύλη Άννας Παλαιολογίνας είναι η χαρακτηριστική πύλη των τειχών της Άνω Πόλης ακριβώς δίπλα στον Πύργο Τριγωνίου. Είναι το φυσικό σημείο αναφοράς όταν φτάνετε και καλό μέρος για να ξεκινήσετε τον περίπατο στα τείχη.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'what', title: 'Τι είναι', body: 'Η πύλη ανήκει στην υστεροβυζαντινή οχύρωση της Θεσσαλονίκης και πήρε το όνομά της από την Άννα Παλαιολογίνα, βυζαντινή αυτοκράτειρα. Βρίσκεται στα τείχη της Άνω Πόλης, δίπλα στον Πύργο Τριγωνίου.' },
        { id: 'walls', title: 'Μέρος των τειχών', body: 'Από την πύλη μπορείτε να ακολουθήσετε τα ανοιχτά τείχη δυτικά προς την ακρόπολη και ανατολικά κατά μήκος της γραμμής του τείχους. Το τμήμα περιπάτου είναι το πιο γραφικό της Άνω Πόλης και είναι ανοιχτό σε όλους χωρίς χρέωση.' },
        { id: 'visit', title: 'Επίσκεψη', body: 'Δεν υπάρχει εισιτήριο για τα ανοιχτά τείχη· απλώς φτάνετε με τα πόδια μέσα από την Άνω Πόλη. Συνδυάστε την πύλη, τη θέα του πύργου και τον περίπατο στα τείχη σε έναν σύντομο βρόχο.' },
        { id: 'photos', title: 'Για φωτογραφίες', body: 'Η πύλη και ο πύργος μαζί πλαισιώνουν μία από τις κλασικές συνθέσεις της Άνω Πόλης, με την πόλη και τον Θερμαϊκό από πίσω. Δείτε τις σελίδες φωτογραφίας και σημεία θέας για γωνίες.' },
      ],
      faq: [
        { q: 'Πού βρίσκεται η Πύλη Άννας Παλαιολογίνας;', a: 'Στα τείχη της Άνω Πόλης, δίπλα στον Πύργο Τριγωνίου.' },
        { q: 'Χρειάζομαι εισιτήριο;', a: 'Όχι — τα ανοιχτά τείχη και η περιοχή της πύλης είναι ελεύθερα προσβάσιμα με τα πόδια.' },
        { q: 'Ποια ήταν η Άννα Παλαιολογίνα;', a: 'Βυζαντινή αυτοκράτειρα, από την οποία πήρε το όνομά της η υστεροβυζαντινή πύλη.' },
        { q: 'Πώς να την εντάξω;', a: 'Ξεκινήστε τον περίπατο στα τείχη από εδώ και κάντε βρόχο με τη θέα του πύργου και τα τείχη.' },
      ],
      related: ['nearby/thessaloniki-walls', 'nearby', 'experiences/photography'],
    },
    zh: {
      "title": "安娜·帕莱奥洛吉娜城门",
      "description": "城门就在三角塔附近，是辨认上城区城墙走向和开始散步的地标。",
      "intro": "城门就在三角塔附近，是辨认上城区城墙走向和开始散步的地标。",
      "updated": "",
      "sections": [
        {
          "id": "what",
          "title": "城门由来",
          "body": "这处晚期拜占庭城门以皇后安娜·帕莱奥洛吉娜命名，紧邻三角塔。"
        },
        {
          "id": "walls",
          "title": "沿城墙走",
          "body": "从门旁的公共道路向七塔堡垒方向走，可以连续看城墙和塔楼。"
        },
        {
          "id": "visit",
          "title": "一段短环线",
          "body": "城门外观和附近公共步道可免费游览，把城门、三角塔观景区和城墙放在一段短线内。"
        },
        {
          "id": "photos",
          "title": "城门和城塔同框",
          "body": "从门外退到步道边，可同时拍到城门、塔身与城市背景。"
        }
      ],
      "faq": [
        {
          "q": "城门在哪里？",
          "a": "在上城区城墙三角塔一带。"
        },
        {
          "q": "需要买票吗？",
          "a": "城门附近的公共步道和外部观景区免费。"
        },
        {
          "q": "安娜·帕莱奥洛吉娜是谁？",
          "a": "城门以这位拜占庭皇后命名。"
        },
        {
          "q": "怎样串进城墙路线？",
          "a": "从此处沿公共道路走城墙，再绕回三角塔观景区。"
        }
      ]
    },
  },

  // 20) Thessaloniki walls
  'nearby/thessaloniki-walls': {
    en: {
      title: 'The Byzantine Walls of Thessaloniki & the Upper Town Walk',
      description:
        'Walk the open ramparts of Thessaloniki’s Byzantine walls from Trigonion Tower: the route, the views and the history.',
      intro:
        'Thessaloniki’s Byzantine walls crown the Upper Town, and the stretch near Trigonion Tower is open to walk for free. This page is your guide to the walls walk and its history.',
      updated: 'October 2026',
      sections: [
        { id: 'route', title: 'The walk', body: 'From the Anna Palaiologina Gate, follow the open ramparts west toward the acropolis and the Heptapyrgion, and east along the wall line. The path is mostly flat on top but reached by slopes and steps from the lanes below.' },
        { id: 'views', title: 'The views', body: 'The walls give the widest panorama in the city: the Thermaic Gulf, Mount Olympus on clear days, and the rooftops of the lower town. The tower section is the most popular for sunset.' },
        { id: 'history', title: 'History', body: 'The fortifications were built and rebuilt across Byzantine, Ottoman and modern periods. They enclose the Upper Town and are part of the city’s layered defensive past rather than a single monument.' },
        { id: 'practical', title: 'Practical notes', body: 'Wear shoes with grip, keep children close near the open edges, and go in daylight. The ramparts are free and open, but there are no facilities along the top.' },
      ],
      faq: [
        { q: 'Can you walk the walls?', a: 'Yes — the open ramparts near Trigonion Tower are free to walk, from the gate toward the acropolis.' },
        { q: 'Are the walls lit at night?', a: 'Lighting is limited; visit in daylight and plan your way down before dark.' },
        { q: 'How old are the walls?', a: 'They were built and rebuilt across Byzantine, Ottoman and modern periods.' },
        { q: 'Best viewpoint on the walls?', a: 'The tower section near the Anna Palaiologina Gate is the classic sunset and panorama spot.' },
      ],
      related: ['nearby/anna-paleologina-gate', 'nearby/heptapyrgion', 'experiences/sunset'],
    },
    el: {
      title: 'Τα Βυζαντινά Τείχη της Θεσσαλονίκης & ο Περίπατος της Άνω Πόλης',
      description:
        'Περπατήστε τα ανοιχτά τείχη των Βυζαντινών τειχών της Θεσσαλονίκης από τον Πύργο Τριγωνίου: η διαδρομή, οι θέες και η ιστορία.',
      intro:
        'Τα Βυζαντινά τείχη της Θεσσαλονίκης στέφουν την Άνω Πόλη, και το τμήμα κοντά στον Πύργο Τριγωνίου είναι ανοιχτό για περπάτημα δωρεάν. Η σελίδα είναι ο οδηγός σας για τον περίπατο και την ιστορία τους.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'route', title: 'Ο περίπατος', body: 'Από την Πύλη Άννας Παλαιολογίνας, ακολουθήστε τα ανοιχτά τείχη δυτικά προς την ακρόπολη και το Επταπύργιο, και ανατολικά κατά μήκος της γραμμής του τείχους. Το μονοπάτι είναι κυρίως επίπεδο στην κορυφή αλλά προσεγγίζεται με κλίσεις και σκαλοπάτια από τα δρομάκια από κάτω.' },
        { id: 'views', title: 'Οι θέες', body: 'Τα τείχη δίνουν την ευρύτερη πανοραμική θέα της πόλης: τον Θερμαϊκό κόλπο, τον Όλυμπο τις καθαρές μέρες και τις στέγες της κάτω πόλης. Το τμήμα του πύργου είναι το πιο δημοφιλές για ηλιοβασίλεμα.' },
        { id: 'history', title: 'Ιστορία', body: 'Τα οχυρωματικά έργα χτίστηκαν και ξαναχτίστηκαν σε βυζαντινή, οθωμανική και νεότερη περίοδο. Περικλείουν την Άνω Πόλη και αποτελούν μέρος του στρωματωμένου αμυντικού παρελθόντος της πόλης, όχι ένα μεμονωμένο μνημείο.' },
        { id: 'practical', title: 'Πρακτικές σημειώσεις', body: 'Φορέστε παπούτσια με πρόσφυση, κρατήστε τα παιδιά κοντά κοντά στις ανοιχτές άκρες και πηγαίνετε με φως ημέρας. Τα τείχη είναι δωρεάν και ανοιχτά, αλλά δεν υπάρχουν εγκαταστάσεις στην κορυφή.' },
      ],
      faq: [
        { q: 'Μπορείς να περπατήσεις στα τείχη;', a: 'Ναι — τα ανοιχτά τείχη κοντά στον Πύργο Τριγωνίου είναι δωρεάν, από την πύλη προς την ακρόπολη.' },
        { q: 'Φωτίζονται τα τείχη τη νύχτα;', a: 'Ο φωτισμός είναι περιορισμένος· επισκεφθείτε με φως ημέρας και σχεδιάστε την κάθοδο πριν σκοτεινιάσει.' },
        { q: 'Πόσο παλιά είναι τα τείχη;', a: 'Χτίστηκαν και ξαναχτίστηκαν σε βυζαντινή, οθωμανική και νεότερη περίοδο.' },
        { q: 'Ποιο είναι το καλύτερο σημείο θέας;', a: 'Το τμήμα του πύργου κοντά στην Πύλη Άννας Παλαιολογίνας είναι το κλασικό σημείο ηλιοβασίλεματος και πανοράματος.' },
      ],
      related: ['nearby/anna-paleologina-gate', 'nearby/heptapyrgion', 'experiences/sunset'],
    },
    zh: {
      "title": "塞萨洛尼基拜占庭城墙步行指南",
      "description": "拜占庭城墙勾勒出上城区的边界。三角塔附近可从公共步道沿城墙步行，并俯瞰塞尔迈湾。",
      "intro": "拜占庭城墙勾勒出上城区的边界。三角塔附近可从公共步道沿城墙步行，并俯瞰塞尔迈湾。",
      "updated": "",
      "sections": [
        {
          "id": "route",
          "title": "城墙步行段",
          "body": "从安娜城门一带沿公共步道走向七塔堡垒，下面的巷道以坡道和台阶接上城墙段。"
        },
        {
          "id": "views",
          "title": "城区与海湾",
          "body": "塔楼一段适合望下城屋顶与塞尔迈湾，天气清朗时可远望奥林匹斯山。"
        },
        {
          "id": "history",
          "title": "城防沿革",
          "body": "拜占庭、奥斯曼和近代均有修筑，围合上城区的现存墙体保留了不同阶段的防御构造。"
        },
        {
          "id": "practical",
          "title": "走城墙时留意边缘",
          "body": "穿抓地好的鞋，孩子在开敞边缘附近要跟紧成人。日间走公共步道更容易看清路面。"
        }
      ],
      "faq": [
        {
          "q": "沿城墙走要买票吗？",
          "a": "三角塔和安娜城门旁的公共步道免费。"
        },
        {
          "q": "天黑后照明怎样？",
          "a": "一些路段照明有限，可在日落前确定下坡路线。"
        },
        {
          "q": "城墙经历哪些时期？",
          "a": "拜占庭、奥斯曼和近代均有修建。"
        },
        {
          "q": "哪里能看日落？",
          "a": "三角塔附近的公开观景区可以望向城区与海湾。"
        }
      ]
    },
  },


  // 21) Agios Nikolaos Orfanos
  'nearby/agios-nikolaos-orphanos': {
    en: {
      title: 'Agios Nikolaos Orfanos: Frescoes in Ano Poli',
      description:
        'Agios Nikolaos Orfanos, the small Ano Poli church famous for its 14th-century frescoes, and how to include it near Trigonion Tower.',
      intro:
        'Agios Nikolaos Orfanos is a small Byzantine church in Ano Poli celebrated for an exceptionally rich cycle of 14th-century frescoes. It is part of the UNESCO monuments and an easy add-on to a tower visit.',
      updated: 'October 2026',
      sections: [
        { id: 'what', title: 'What to see', body: 'The interior is covered with vivid 14th-century frescoes — scenes from the life of Christ, saints and vivid detail — considered among the finest of their period in the city.' },
        { id: 'history', title: 'History', body: 'The church dates to the early 14th century and was once part of a monastery. It is included in the UNESCO World Heritage listing of the Paleochristian and Byzantine monuments of Thessaloniki.' },
        { id: 'visit', title: 'Visiting', body: 'It is a revered working church, so dress modestly and speak quietly. Visit during public opening hours and pair it with Hosios David and Vlatadon Monastery on a monuments walk.' },
        { id: 'location', title: 'Location', body: 'It sits in the lanes of Ano Poli, a short walk from Trigonion Tower. See the Ano Poli and nearby pages for the wider route.' },
      ],
      faq: [
        { q: 'Why is Agios Nikolaos Orfanos famous?', a: 'For its exceptionally rich and vivid 14th-century frescoes, among the finest in Thessaloniki.' },
        { q: 'Is it a museum or a church?', a: 'A working church that is also a UNESCO monument; dress modestly and be quiet.' },
        { q: 'How far from the tower?', a: 'A short walk through the Ano Poli lanes.' },
        { q: 'When can I visit?', a: 'Plan your visit during public opening hours and give worship priority.' },
      ],
      related: ['nearby/hosios-david', 'nearby/vlatadon-monastery', 'history'],
    },
    el: {
      title: 'Άγιος Νικόλαος ο Ορφανός: Τοιχογραφίες στην Άνω Πόλη',
      description:
        'Ο Άγιος Νικόλαος ο Ορφανός, η μικρή εκκλησία της Άνω Πόλης με τις περίφημες τοιχογραφίες του 14ου αιώνα, και πώς να τον εντάξετε κοντά στον Πύργο Τριγωνίου.',
      intro:
        'Ο Άγιος Νικόλαος ο Ορφανός είναι μια μικρή βυζαντινή εκκλησία στην Άνω Πόλη, γνωστή για έναν εξαιρετικά πλούσιο κύκλο τοιχογραφιών του 14ου αιώνα. Ανήκει στα μνημεία UNESCO και είναι εύκολη προσθήκη σε μια επίσκεψη στον πύργο.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'what', title: 'Τι να δείτε', body: 'Ο εσωτερικός χώρος καλύπτεται από ζωηρές τοιχογραφίες του 14ου αιώνα — σκηνές από τη ζωή του Χριστού, αγίους και λεπτομέρειες — που θεωρούνται από τις καλύτερες της περιόδου τους στην πόλη.' },
        { id: 'history', title: 'Ιστορία', body: 'Η εκκλησία χρονολογείται στις αρχές του 14ου αιώνα και υπήρξε τμήμα μονής. Περιλαμβάνεται στον κατάλογο Παγκόσμιας Κληρονομιάς της UNESCO για τα Παλαιοχριστιανικά και Βυζαντινά μνημεία της Θεσσαλονίκης.' },
        { id: 'visit', title: 'Επίσκεψη', body: 'Είναι σεβαστός ενεργός ναός, οπότε ντυθείτε με σεμνότητα και μιλήστε χαμηλόφωνα. Πηγαίνετε κατά τις ώρες επίσκεψης και συνδυάστε τον με τον Όσιο Δαβίδ και τη Μονή Βλατάδων σε μια βόλτα μνημείων.' },
        { id: 'location', title: 'Τοποθεσία', body: 'Βρίσκεται στα δρομάκια της Άνω Πόλης, λίγα λεπτά με τα πόδια από τον Πύργο Τριγωνίου. Δείτε τις σελίδες Άνω Πόλη και κοντινά για την ευρύτερη διαδρομή.' },
      ],
      faq: [
        { q: 'Γιατί είναι γνωστός ο Άγιος Νικόλαος ο Ορφανός;', a: 'Για τις εξαιρετικά πλούσιες και ζωηρές τοιχογραφίες του 14ου αιώνα, από τις καλύτερες της Θεσσαλονίκης.' },
        { q: 'Είναι μουσείο ή εκκλησία;', a: 'Ενεργός ναός που είναι ταυτόχρονα μνημείο UNESCO· ντυθείτε σεμνά και μιλήστε χαμηλόφωνα.' },
        { q: 'Πόσο μακριά από τον πύργο;', a: 'Λίγα λεπτά με τα πόδια μέσα από τα δρομάκια της Άνω Πόλης.' },
        { q: 'Πότε μπορώ να τον επισκεφθώ;', a: 'Πηγαίνετε κατά τις ώρες επίσκεψης και δώστε προτεραιότητα στη λατρεία.' },
      ],
      related: ['nearby/hosios-david', 'nearby/vlatadon-monastery', 'history'],
    },
    zh: {
      "title": "圣尼古拉斯奥尔法诺斯教堂壁画",
      "description": "圣尼古拉斯奥尔法诺斯教堂藏在上城区巷道里，从院子转入室内，最引人停留的是 14 世纪壁画。",
      "intro": "圣尼古拉斯奥尔法诺斯教堂藏在上城区巷道里，从院子转入室内，最引人停留的是 14 世纪壁画。",
      "updated": "",
      "sections": [
        {
          "id": "what",
          "title": "14 世纪壁画",
          "body": "壁画绘有基督生平、圣徒和叙事场景，值得按墙面顺序看，而不是只停在入口。"
        },
        {
          "id": "history",
          "title": "原属修道院建筑群",
          "body": "教堂建于 14 世纪初，曾属于一座修道院，现属塞萨洛尼基早期基督教与拜占庭世界遗产。"
        },
        {
          "id": "visit",
          "title": "按礼拜场所参观",
          "body": "衣着得体、放轻声音。可与圣大卫教堂和弗拉塔东修道院一起走。"
        },
        {
          "id": "location",
          "title": "由上城区巷道到达",
          "body": "从三角塔沿小巷前往，最后一段按本页的地点专属导航。"
        }
      ],
      "faq": [
        {
          "q": "教堂以什么出名？",
          "a": "室内保存的一组丰富的 14 世纪壁画。"
        },
        {
          "q": "这里是博物馆还是教堂？",
          "a": "这里仍作教堂使用，同时是一处世界遗产。"
        },
        {
          "q": "从三角塔如何到达？",
          "a": "沿上城区巷道步行，按导航找院入口。"
        },
        {
          "q": "什么时候适合看壁画？",
          "a": "在教堂对访客开放的时段入内，礼拜时给信众留出通道。"
        }
      ]
    },
  },

  // 22) Byzantine Bath
  'nearby/byzantine-bath': {
    en: {
      title: 'The Byzantine Bath of Thessaloniki (near Ano Poli)',
      description:
        'The Byzantine Bath in the Upper Town: what remains, its history and how it fits a walk from Trigonion Tower.',
      intro:
        'The Byzantine Bath is a rare surviving example of a medieval public bath in the Upper Town, a short walk from Trigonion Tower. Though modest in scale, it is one of the few such structures preserved in the city.',
      updated: 'October 2026',
      sections: [
        { id: 'what', title: 'What remains', body: 'The standing structure preserves the characteristic vaulted rooms and heating system of a Byzantine bath. It is small and best appreciated as a piece of everyday medieval urban life rather than a grand monument.' },
        { id: 'history', title: 'History', body: 'Dating to the Byzantine period and later reused, the bath reflects how the Upper Town’s residents lived. Its plain masonry makes it easy to miss among the lanes, which is part of its quiet charm.' },
        { id: 'visit', title: 'Visiting', body: 'The Ephorate of Antiquities arranges Wednesday visits. For an exterior stop, include it in a wider Ano Poli walk.' },
        { id: 'location', title: 'Location', body: 'It lies in the lanes of Ano Poli near the foot of the walls, a few minutes from the tower. See the Ano Poli page for the surrounding route.' },
      ],
      faq: [
        { q: 'What is the Byzantine Bath?', a: 'A rare surviving medieval public bath in the Upper Town, with vaulted rooms and a heating system.' },
        { q: 'Can you go inside?', a: 'Arrange a Wednesday visit with the Ephorate of Antiquities.' },
        { q: 'How far from the tower?', a: 'A few minutes on foot through the Ano Poli lanes near the walls.' },
        { q: 'Is it worth visiting?', a: 'As a short, atmospheric stop that shows medieval everyday life — yes, if you are already walking the area.' },
      ],
      related: ['ano-poli', 'nearby/anna-paleologina-gate', 'history'],
    },
    el: {
      title: 'Το Βυζαντινό Λουτρό της Θεσσαλονίκης (κοντά στην Άνω Πόλη)',
      description:
        'Το Βυζαντινό Λουτρό στην Άνω Πόλη: τι σώζεται, η ιστορία του και πώς εντάσσεται σε μια βόλτα από τον Πύργο Τριγωνίου.',
      intro:
        'Το Βυζαντινό Λουτρό είναι ένα σπάνιο σωζόμενο μεσαιωνικό δημόσιο λουτρό στην Άνω Πόλη, λίγα λεπτά με τα πόδια από τον Πύργο Τριγωνίου. Αν και μικρό σε κλίμακα, είναι από τα λίγα τέτοια κτίσματα που διασώζονται στην πόλη.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'what', title: 'Τι σώζεται', body: 'Το όρθιο κτίσμα διατηρεί τα χαρακτηριστικά θολωτά δωμάτια και το σύστημα θέρμανσης ενός βυζαντινού λουτρού. Είναι μικρό και εκτιμάται καλύτερα ως κομμάτι της καθημερινής μεσαιωνικής αστικής ζωής παρά ως μεγαλειώδες μνημείο.' },
        { id: 'history', title: 'Ιστορία', body: 'Χρονολογούμενο στη βυζαντινή περίοδο και επαναχρησιμοποιημένο αργότερα, το λουτρό αντικατοπτρίζει πώς έζησαν οι κάτοικοι της Άνω Πόλης. Η λιτή του τοιχοποιία το κάνει εύκολο να περάσει απαρατήρητο ανάμεσα στα δρομάκια — που είναι μέρος της ήσυχης γοητείας του.' },
        { id: 'visit', title: 'Επίσκεψη', body: 'Η Εφορεία Αρχαιοτήτων οργανώνει επισκέψεις την Τετάρτη κατόπιν συνεννόησης. Δείτε το εξωτερικό ως σύντομη στάση σε περίπατο της Άνω Πόλης.' },
        { id: 'location', title: 'Τοποθεσία', body: 'Βρίσκεται στα δρομάκια της Άνω Πόλης κοντά στη βάση των τειχών, λίγα λεπτά από τον πύργο. Δείτε τη σελίδα Άνω Πόλη για τη γύρω διαδρομή.' },
      ],
      faq: [
        { q: 'Τι είναι το Βυζαντινό Λουτρό;', a: 'Ένα σπάνιο σωζόμενο μεσαιωνικό δημόσιο λουτρό στην Άνω Πόλη, με θολωτά δωμάτια και σύστημα θέρμανσης.' },
        { q: 'Μπαίνεις μέσα;', a: 'Κανονίστε επίσκεψη Τετάρτης με την Εφορεία Αρχαιοτήτων.' },
        { q: 'Πόσο μακριά από τον πύργο;', a: 'Λίγα λεπτά με τα πόδια μέσα από τα δρομάκια της Άνω Πόλης κοντά στα τείχη.' },
        { q: 'Αξίζει η επίσκεψη;', a: 'Ως σύντομη, ατμοσφαιρική στάση που δείχνει τη μεσαιωνική καθημερινότητα — ναι, αν ήδη περπατάτε την περιοχή.' },
      ],
      related: ['ano-poli', 'nearby/anna-paleologina-gate', 'history'],
    },
    zh: {
      "title": "上城区拜占庭浴场",
      "description": "拜占庭浴场藏在上城区民居之间。小小的建筑保存着能读出中世纪公共浴场动线的房间和拱顶。",
      "intro": "拜占庭浴场藏在上城区民居之间。小小的建筑保存着能读出中世纪公共浴场动线的房间和拱顶。",
      "updated": "",
      "sections": [
        {
          "id": "what",
          "title": "拱顶房间与供暖",
          "body": "浴场保留了拱顶房间与供暖构造，能从房间顺序理解当时洗浴的流程。"
        },
        {
          "id": "history",
          "title": "上城区日常生活遗迹",
          "body": "浴场始于拜占庭时期，后来继续使用。朴素的砌体与周围巷道和民居相接。"
        },
        {
          "id": "visit",
          "title": "周三预约",
          "body": "周三可联系塞萨洛尼基市文物局预约入内。外部可在上城区散步时顺路看。"
        },
        {
          "id": "location",
          "title": "从墙脚附近的巷道进入",
          "body": "沿上城区小巷走到浴场外，房子尺度较小，认准本页地图上的希腊文名称。"
        }
      ],
      "faq": [
        {
          "q": "这里保存了什么？",
          "a": "拱顶房间和供暖构造，是少见的中世纪公共浴场遗存。"
        },
        {
          "q": "想入内怎么办？",
          "a": "联系市文物局预约周三参观。"
        },
        {
          "q": "从三角塔怎样去？",
          "a": "沿城墙脚附近的上城区巷道步行。"
        },
        {
          "q": "只看外面值得吗？",
          "a": "可以作为一站短停，观察浴场如何嵌在民居之间。"
        }
      ]
    },
  },

  // 23) History
  'history': {
    en: {
      title: 'History of Trigonion Tower & the Walls of Thessaloniki',
      description:
        'The story of Trigonion Tower and Thessaloniki’s fortifications: Byzantine origins, Ottoman era, and the tower today.',
      intro:
        'Trigonion Tower is one of the later additions to the long fortification system that protected Thessaloniki for over a millennium. This page traces its place in that history.',
      updated: 'October 2026',
      sections: [
        { id: 'origins', title: 'Byzantine origins', body: 'The city’s walls were first raised in antiquity and reinforced through the Byzantine period. Trigonion Tower was added in the late Byzantine era as part of a strengthening of the southern Upper Town fortifications near the Anna Palaiologina Gate.' },
        { id: 'form', title: 'Its form', body: 'Despite the triangular name, the tower is a circular artillery tower — built to mount and shelter cannon. The name reflects its position in the wall line rather than its shape.' },
        { id: 'ottoman', title: 'Ottoman era', body: 'Under Ottoman rule the walls and towers remained part of the city’s defences and later its fabric. The Upper Town retained its character as the elevated, conserved quarter you walk today.' },
        { id: 'today', title: 'The tower today', body: 'Today the open ramparts near the tower are freely accessible and the interior is presented by Hellenic Heritage. It is a viewpoint and a monument rather than a museum in the usual sense.' },
      ],
      faq: [
        { q: 'Why is it called Trigonion if it is round?', a: 'The name refers to its position in the triangular layout of the wall line, not its circular shape.' },
        { q: 'How old is the tower?', a: 'It was added in the late Byzantine period as part of the strengthened Upper Town fortifications.' },
        { q: 'Who looks after it now?', a: 'The open ramparts are public; interior presentations are organised by Hellenic Heritage.' },
        { q: 'What was it used for?', a: 'As a circular artillery tower to mount and shelter cannon within the city walls.' },
      ],
      related: ['nearby/thessaloniki-walls', 'nearby/anna-paleologina-gate', 'ano-poli'],
    },
    el: {
      title: 'Ιστορία του Πύργου Τριγωνίου & των Τειχών της Θεσσαλονίκης',
      description:
        'Η ιστορία του Πύργου Τριγωνίου και των οχυρώσεων της Θεσσαλονίκης: βυζαντινή προέλευση, οθωμανική περίοδος και ο πύργος σήμερα.',
      intro:
        'Ο Πύργος Τριγωνίου είναι μία από τις ύστερες προσθήκες στο μακρύ οχυρωματικό σύστημα που προστάτευσε τη Θεσσαλονίκη για πάνω από μια χιλιετία. Η σελίδα παρακολουθεί τη θέση του σε αυτήν την ιστορία.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'origins', title: 'Βυζαντινή προέλευση', body: 'Τα τείχη της πόλης υψώθηκαν αρχικά την αρχαιότητα και ενισχύθηκαν κατά τη βυζαντινή περίοδο. Ο Πύργος Τριγωνίου προστέθηκε την υστεροβυζαντινή εποχή ως μέρος της ενίσχυσης των νότιων οχυρώσεων της Άνω Πόλης κοντά στην Πύλη Άννας Παλαιολογίνας.' },
        { id: 'form', title: 'Η μορφή του', body: 'Παρά το τριγωνικό όνομα, ο πύργος είναι κυκλικός πυροβολικός πύργος — χτισμένος για να τοποθετεί και να προστατεύει κανόνια. Το όνομα αντικατοπτρίζει τη θέση του στη γραμμή του τείχους και όχι το σχήμα του.' },
        { id: 'ottoman', title: 'Οθωμανική περίοδος', body: 'Υπό την οθωμανική κυριαρχία τα τείχη και οι πύργοι παρέμειναν μέρος των αμυντικών έργων της πόλης και αργότερα της υφής της. Η Άνω Πόλη διατήρησε τον χαρακτήρα της ως το υπερυψωμένο, διατηρημένο συνοικισμό που περπατάτε σήμερα.' },
        { id: 'today', title: 'Ο πύργος σήμερα', body: 'Σήμερα τα ανοιχτά τείχη κοντά στον πύργο είναι ελεύθερα προσβάσιμα και το εσωτερικό παρουσιάζεται από την Ελληνική Εταιρεία Πολιτισμού. Είναι σημείο θέας και μνημείο παρά μουσείο με την καθιερωμένη έννοια.' },
      ],
      faq: [
        { q: 'Γιατί λέγεται Τριγωνίου αν είναι στρογγυλός;', a: 'Το όνομα αναφέρεται στη θέση του στο τριγωνικό σχήμα της γραμμής του τείχους, όχι στο κυκλικό του σχήμα.' },
        { q: 'Πόσο παλιός είναι ο πύργος;', a: 'Προστέθηκε την υστεροβυζαντινή περίοδο ως μέρος των ενισχυμένων οχυρώσεων της Άνω Πόλης.' },
        { q: 'Ποιος τον συντηρεί σήμερα;', a: 'Τα ανοιχτά τείχη είναι δημόσια· οι παρουσιάσεις του εσωτερικού οργανώνονται από την Ελληνική Εταιρεία Πολιτισμού.' },
        { q: 'Για ποιον σκοπό χτίστηκε;', a: 'Ως κυκλικός πυροβολικός πύργος για να τοποθετεί και να προστατεύει κανόνια μέσα στα τείχη της πόλης.' },
      ],
      related: ['nearby/thessaloniki-walls', 'nearby/anna-paleologina-gate', 'ano-poli'],
    },
  },

  // 26) Tsinari
  'food/tsinari': {
    en: {
      title: 'Tsinari: Dining in a Quiet Ano Poli Pocket',
      description:
        'Tsinari, the small dining pocket of Ano Poli near Trigonion Tower: its lanes, tavernas and the relaxed evening atmosphere.',
      intro:
        'Tsinari is a pocket of Ano Poli known for its cluster of small tavernas set among flowers and stone lanes — a favourite for a slow, local dinner after the tower.',
      updated: 'October 2026',
      sections: [
        { id: 'character', title: 'The setting', body: 'Tsinari’s lanes are narrow, planted and pedestrian, lined with a handful of traditional tavernas. It feels removed from the city below, which is exactly its appeal in the evening.' },
        { id: 'food', title: 'The food', body: 'Expect classic meze and grills rather than innovation. Portions are home-style and the pacing is leisurely — built for lingering rather than a quick bite.' },
        { id: 'when', title: 'When to go', body: 'Evenings are the time to visit, when the lanes fill with diners and the lights come on. In summer, the open-air tables are the draw; in cooler months the interiors are cosy.' },
        { id: 'editorial', title: 'How we list places', body: 'Tsinari venues are listed by location and public information for orientation, not as rankings or endorsements. Verify hours locally, as small tavernas change seasonally.' },
      ],
      faq: [
        { q: 'What is Tsinari?', a: 'A small, flower-lined pocket of Ano Poli with a cluster of traditional tavernas.' },
        { q: 'When is it best?', a: 'Evenings, when the lanes fill with diners and the lights come on — especially in summer.' },
        { q: 'What kind of food?', a: 'Classic meze and grills, home-style and leisurely.' },
        { q: 'Do you recommend specific spots?', a: 'We list by area for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food', 'food/meze-ouzo-tsipouro', 'food/cafes'],
    },
    el: {
      title: 'Τσινάρι: Γαστρονομία σε μια ήσυχη γωνιά της Άνω Πόλης',
      description:
        'Το Τσινάρι, η μικρή γαστρονομική γωνιά της Άνω Πόλης κοντά στον Πύργο Τριγωνίου: τα δρομάκια, οι ταβέρνες και η χαλαρή βραδινή ατμόσφαιρα.',
      intro:
        'Το Τσινάρι είναι μια γωνιά της Άνω Πόλης γνωστή για τον μικρό θύλακα παραδοσιακών ταβερνών ανάμεσα σε λουλούδια και πέτρινα δρομάκια — αγαπημένο μέρος για ένα αργό, τοπικό δείπνο μετά τον πύργο.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'character', title: 'Το σκηνικό', body: 'Τα δρομάκια του Τσινάρι είναι στενά, φυτεμένα και πεζόδρομα, με μια χούφτα παραδοσιακές ταβέρνες. Δίνει την αίσθηση ότι απομακρύνεστε από την πόλη από κάτω — ακριβώς αυτή είναι η γοητεία του το βράδυ.' },
        { id: 'food', title: 'Το φαγητό', body: 'Αναμείνατε κλασικούς μεζέδες και ψητά παρά καινοτομίες. Οι μερίδες είναι σπιτικές και ο ρυθμός αργός — φτιαγμένος για να καθίσετε, όχι για γρήγορο δάγκωμα.' },
        { id: 'when', title: 'Πότε να πάτε', body: 'Τα βράδια είναι η κατάλληλη ώρα, όταν τα δρομάκια γεμίζουν με θαμώνες και ανάβουν τα φώτα. Το καλοκαίρι τα ανοιχτά τραπέζια είναι το δέλεαρ· τους πιο κρύους μήνες οι εσωτερικοί χώροι είναι ζεστοί.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Τα μαγαζιά του Τσινάρι καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε ώρες τοπικά, καθώς οι μικρές ταβέρνες αλλάζουν εποχιακά.' },
      ],
      faq: [
        { q: 'Τι είναι το Τσινάρι;', a: 'Μια μικρή, φυτεμένη με λουλούδια γωνιά της Άνω Πόλης με συστάδα παραδοσιακών ταβερνών.' },
        { q: 'Πότε είναι καλύτερα;', a: 'Τα βράδια, όταν τα δρομάκια γεμίζουν θαμώνες και ανάβουν τα φώτα — ειδικά το καλοκαίρι.' },
        { q: 'Τι είδους φαγητό;', a: 'Κλασικοί μεζέδες και ψητά, σπιτικοί και αργοί.' },
        { q: 'Προτείνετε συγκεκριμένα μέρη;', a: 'Καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food', 'food/meze-ouzo-tsipouro', 'food/cafes'],
    },
  },

  // 27) Kreonidis balcony
  'food/kreonidis-balcony': {
    en: {
      title: 'Ano Poli View Terraces (the "Balcony" spots)',
      description:
        'The view-terrace dining spots of Ano Poli near Trigonion Tower: what the "balcony" viewpoints offer, and how to choose one.',
      intro:
        'Several Upper Town terraces are known locally as "balconies" over the city — places to eat or drink while looking west across Thessaloniki and the gulf. This page explains the type and how to pick one.',
      updated: 'October 2026',
      sections: [
        { id: 'type', title: 'What a "balcony" is', body: 'The term describes a terrace perched on the hillside with a wide, often west-facing view. Some are attached to tavernas or cafés, others are simple overlooks. They are about the vista as much as the menu.' },
        { id: 'when', title: 'Best time', body: 'Late afternoon through sunset is the headline moment, when the light turns gold over the water. Arrive early for a table facing the view, as these fill quickly in season.' },
        { id: 'choose', title: 'How to choose', body: 'Decide whether you want a full meal, meze and drinks, or just a coffee with the view — then pick a terrace that matches. Heights and exposure differ, so a windy evening may suit a sheltered spot.' },
        { id: 'editorial', title: 'How we list places', body: 'Named terraces are listed by location and public information for orientation, not as rankings or endorsements. Verify hours and reservation needs locally.' },
      ],
      faq: [
        { q: 'What is an Ano Poli "balcony"?', a: 'A hillside terrace with a wide, often west-facing view over the city and the gulf.' },
        { q: 'Best time to go?', a: 'Late afternoon to sunset, when the light is best — arrive early for a view table.' },
        { q: 'Are they restaurants or cafés?', a: 'Both — some are tavernas, some cafés; choose by whether you want a meal or just a drink.' },
        { q: 'Do you rank them?', a: 'No — we list by location for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food', 'food/terrace-cafes-bars', 'experiences/sunset'],
    },
    el: {
      title: 'Βεράντες Θέας Άνω Πόλης (τα σημεία «Μπαλκόνι»)',
      description:
        'Τα σημεία βεράντας με θέα της Άνω Πόλης κοντά στον Πύργο Τριγωνίου: τι προσφέρουν οι θέσεις «μπαλκόνι» και πώς να διαλέξετε μία.',
      intro:
        'Αρκετές βεράντες της Άνω Πόλης είναι γνωστές τοπικά ως «μπαλκόνια» πάνω από την πόλη — μέρη για φαγητό ή ποτό με θέα δυτικά προς τη Θεσσαλονίκη και τον κόλπο. Η σελίδα εξηγεί τον τύπο και πώς να διαλέξετε.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'type', title: 'Τι είναι το «μπαλκόνι»', body: 'Ο όρος περιγράφει μια βεράντα χτισμένη στην πλαγιά με ευρεία, συχνά δυτική θέα. Άλλες είναι προσκείμενες σε ταβέρνες ή καφέ, άλλες απλά σημεία παρατήρησης. Αφορούν τη θέα εξίσου με τον κατάλογο.' },
        { id: 'when', title: 'Καλύτερη ώρα', body: 'Το αργοπομεζούλι έως το ηλιοβασίλεμα είναι η κορυφαία στιγμή, όταν το φως γίνεται χρυσό πάνω από το νερό. Πηγαίνετε νωρίς για τραπέζι με θέα, καθώς γεμίζουν γρήγορα στη σεζόν.' },
        { id: 'choose', title: 'Πώς να διαλέξετε', body: 'Αποφασίστε αν θέλετε πλήρες γεύμα, μεζέ και ποτό, ή απλώς έναν καφέ με τη θέα — και διαλέξτε βεράντα που ταιριάζει. Τα ύψη και η έκθεση διαφέρουν, οπότε ένα ανοιξιάτικο βράδυ μπορεί να ταιριάζει σε προστατευμένο σημείο.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Οι ονομαστές βεράντες καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε ώρες και ανάγκη κράτησης τοπικά.' },
      ],
      faq: [
        { q: 'Τι είναι το «μπαλκόνι» της Άνω Πόλης;', a: 'Μια βεράντα στην πλαγιά με ευρεία, συχνά δυτική θέα πάνω από την πόλη και τον κόλπο.' },
        { q: 'Ποια είναι η καλύτερη ώρα;', a: 'Αργά το απόγευμα ως το ηλιοβασίλεμα, όταν το φως είναι καλύτερο — πηγαίνετε νωρίς για τραπέζι με θέα.' },
        { q: 'Είναι εστιατόρια ή καφέ;', a: 'Και τα δύο — άλλα είναι ταβέρνες, άλλα καφέ· διαλέξτε ανάλογα με το αν θέλετε γεύμα ή απλώς ποτό.' },
        { q: 'Τα κατατάσσετε;', a: 'Όχι — καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food', 'food/terrace-cafes-bars', 'experiences/sunset'],
    },
  },

  // 28) Yenti (dining-local-spots page)
  'food/yenti': {
    en: {
      title: 'Ano Poli Dining Local Spots',
      description:
        'A note on the small, named dining spots of Ano Poli near Trigonion Tower and how to find one that suits you.',
      intro:
        'Beyond the well-known pockets, Ano Poli has many small, family-run dining spots tucked into its lanes. This page is a practical note on finding one rather than a ranked list.',
      updated: 'October 2026',
      sections: [
        { id: 'find', title: 'Finding a spot', body: 'Walk the lanes around the tower, Tsinari and the wall line and you will pass dozens of small places. Look for where locals sit, a readable menu at the door, and a style that matches your mood.' },
        { id: 'style', title: 'Styles', body: 'Most are traditional tavernas or ouzeries with meze and grills; a few lean casual. Menus are similar across them, so atmosphere and view often decide.' },
        { id: 'tip', title: 'Practical tip', body: 'In summer, open-air tables near the walls catch the evening breeze and the light. In cooler months, choose a snug interior. Either way, verify the day’s hours locally.' },
        { id: 'editorial', title: 'How we list places', body: 'Named venues are listed by location and public information for orientation, not as rankings or endorsements. Verify hours and availability locally.' },
      ],
      faq: [
        { q: 'Are there many small restaurants?', a: 'Yes — Ano Poli’s lanes are full of small, family-run tavernas and ouzeries.' },
        { q: 'How do I pick one?', a: 'Look for locals, a clear door menu, and the atmosphere or view you want.' },
        { q: 'What is the food like?', a: 'Traditional meze and grills, similar across venues; atmosphere often decides.' },
        { q: 'Do you endorse specific venues?', a: 'No — we list by location for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food', 'food/tsinari', 'food/meze-ouzo-tsipouro'],
    },
    el: {
      title: 'Μικρά Γαστρονομικά Στέκια της Άνω Πόλης',
      description:
        'Μια σημείωση για τα μικρά, επώνυμα στέκια φαγητού της Άνω Πόλης κοντά στον Πύργο Τριγωνίου και πώς να βρείτε ένα που σας ταιριάζει.',
      intro:
        'Πέρα από τις γνωστές γωνιές, η Άνω Πόλη έχει πολλά μικρά, οικογενειακά στέκια φαγητού κρυμμένα στα δρομάκια της. Η σελίδα είναι μια πρακτική σημείωση για το πώς να βρείτε ένα, όχι κατάταξη.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'find', title: 'Πώς θα βρείτε ένα', body: 'Περπατήστε τα δρομάκια γύρω από τον πύργο, το Τσινάρι και τη γραμμή των τειχών και θα περάσετε από δεκάδες μικρά μέρη. Ψάξτε πού κάθονται οι ντόπιοι, έναν ευανάγνωστο κατάλογο στην πόρτα και ένα στυλ που ταιριάζει στη διάθεσή σας.' },
        { id: 'style', title: 'Στυλ', body: 'Τα περισσότερα είναι παραδοσιακές ταβέρνες ή ουζερί με μεζέδες και ψητά· λίγα είναι πιο casual. Οι κατάλογοι μοιάζουν μεταξύ τους, οπότε συχνά αποφασίζουν η ατμόσφαιρα και η θέα.' },
        { id: 'tip', title: 'Πρακτική συμβουλή', body: 'Το καλοκαίρι, τα ανοιχτά τραπέζια κοντά στα τείχη πιάνουν το βραδινό αεράκι και το φως. Τους πιο κρύους μήνες διαλέξτε ένα ζεστό εσωτερικό. Οπωσδήποτε επιβεβεβαιώστε τις ώρες της ημέρας τοπικά.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Τα επώνυμα μαγαζιά καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε ώρες και διαθεσιμότητα τοπικά.' },
      ],
      faq: [
        { q: 'Υπάρχουν πολλά μικρά εστιατόρια;', a: 'Ναι — τα δρομάκια της Άνω Πόλης είναι γεμάτα μικρές, οικογενειακές ταβέρνες και ουζερί.' },
        { q: 'Πώς διαλέγω ένα;', a: 'Ψάξτε για ντόπιους, σαφή κατάλογο στην πόρτα και την ατμόσφαιρα ή θέα που θέλετε.' },
        { q: 'Πώς είναι το φαγητό;', a: 'Παραδοσιακοί μεζέδες και ψητά, παρόμοιοι μεταξύ των μαγαζιών· συχνά αποφασίζει η ατμόσφαιρα.' },
        { q: 'Συνιστούμε συγκεκριμένα μαγαζιά;', a: 'Όχι — καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food', 'food/tsinari', 'food/meze-ouzo-tsipouro'],
    },
  },


  // 29) Breakfast & bakeries
  'food/breakfast-bakeries': {
    en: {
      title: 'Breakfast & Bakeries in Ano Poli',
      description:
        'Morning food in the Upper Town near Trigonion Tower: bakeries, bougatsa, coffee and where to start the day before the climb.',
      intro:
        'Thessaloniki is famous for its breakfast culture — bougatsa, sesame rings and strong coffee. This page covers how to do a relaxed Upper Town morning before or after visiting the tower.',
      updated: 'October 2026',
      sections: [
        { id: 'bakery', title: 'Bakeries', body: 'Neighbourhood bakeries across the city — and a few up in Ano Poli — sell fresh bread, cheese and spinach pies, and sesame koulouri. They open early, making them ideal for a grab-and-go start.' },
        { id: 'bougatsa', title: 'Bougatsa', body: 'Bougatsa — warm custard or cheese-filled filo — is a Thessaloniki signature. It is a sit-down or takeaway breakfast; try it in the lower town before you climb, or at a café up top.' },
        { id: 'coffee', title: 'Coffee to start', body: 'A morning coffee at a quiet Upper Town café is a calm way to begin. Pair it with a pastry from a bakery for a light, local breakfast.' },
        { id: 'editorial', title: 'How we list places', body: 'Breakfast spots are listed by location and public information for orientation, not as rankings or endorsements. Verify hours locally.' },
      ],
      faq: [
        { q: 'What is bougatsa?', a: 'A Thessaloniki signature — warm filo filled with custard or cheese.' },
        { q: 'Where do I get it?', a: 'At bakeries and cafés; the lower town has long-standing spots before you climb.' },
        { q: 'Are there early bakeries?', a: 'Yes — neighbourhood bakeries open early and sell pies and koulouri.' },
        { q: 'Do you rank breakfast spots?', a: 'No — we list by area for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food', 'food/cafes', 'food/budget-meals'],
    },
    el: {
      title: 'Πρωινό & Φούρνοι στην Άνω Πόλη',
      description:
        'Πρωινό φαγητό στην Άνω Πόλη κοντά στον Πύργο Τριγωνίου: φούρνοι, μπουγάτσα, καφές και πού να ξεκινήσετε τη μέρα πριν την ανηφόρα.',
      intro:
        'Η Θεσσαλονίκη φημίζεται για τον πολιτισμό του πρωινού — μπουγάτσα, κουλούρια με σουσάμι και δυνατός καφές. Η σελίδα καλύπτει πώς να κάνετε ένα χαλαρό πρωινό στην Άνω Πόλη πριν ή μετά την επίσκεψη στον πύργο.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'bakery', title: 'Φούρνοι', body: 'Γειτονιάς φούρνοι σε όλη την πόλη — και μερικοί πάνω στην Άνω Πόλη — πουλούν φρέσκο ψωμί, τυρόπιτες και σπανακόπιτες και κουλούρια με σουσάμι. Ανοίγουν νωρίς, ιδανικοί για έναν γρήγορο έναρξη.' },
        { id: 'bougatsa', title: 'Μπουγάτσα', body: 'Η μπουγάτσα — ζεστό φύλλο με κρέμα ή τυρί — είναι το σήμα κατατεθέν της Θεσσαλονίκης. Είναι πρωινό στο τραπέζι ή στο χέρι· δοκιμάστε την στην κάτω πόλη πριν ανεβείτε, ή σε καφέ πάνω.' },
        { id: 'coffee', title: 'Καφές για έναρξη', body: 'Ένας πρωινός καφές σε ήσυχο καφέ της Άνω Πόλης είναι ήρεμος τρόπος να ξεκινήσετε. Συνδυάστε τον με ένα γλυκό από φούρνο για ελαφρύ, τοπικό πρωινό.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Τα σημεία πρωινού καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε ώρες τοπικά.' },
      ],
      faq: [
        { q: 'Τι είναι η μπουγάτσα;', a: 'Το σήμα κατατεθέν της Θεσσαλονίκης — ζεστό φύλλο με κρέμα ή τυρί.' },
        { q: 'Πού τη βρίσκω;', a: 'Σε φούρνους και καφέ· η κάτω πόλη έχει παλιές επιλογές πριν ανεβείτε.' },
        { q: 'Υπάρχουν φούρνοι νωρίς;', a: 'Ναι — οι γειτονιάς φούρνοι ανοίγουν νωρίς και πουλούν πίτες και κουλούρια.' },
        { q: 'Κατατάσσετε τα πρωινά;', a: 'Όχι — καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food', 'food/cafes', 'food/budget-meals'],
    },
  },

  // 30) Meze, ouzo, tsipouro
  'food/meze-ouzo-tsipouro': {
    en: {
      title: 'Meze, Ouzo & Tsipouro in Ano Poli',
      description:
        'The meze culture of the Upper Town near Trigonion Tower: ouzeries, small plates, ouzo and tsipouro, and how to order like a local.',
      intro:
        'A meze session — small plates shared with ouzo or tsipouro — is a quintessential Greek way to eat and linger. Ano Poli’s tavernas and ouzeries are perfect for it after the tower.',
      updated: 'October 2026',
      sections: [
        { id: 'culture', title: 'The meze culture', body: 'Rather than a single big plate, you order several small dishes to share: dips, grilled vegetables, fried squid, cheese, and more. It is social and slow by design.' },
        { id: 'drinks', title: 'Ouzo and tsipouro', body: 'Ouzo is an anise spirit, tsipouro a grape-pomace distillate; both are sipped slowly with food, often with water or ice. Drink responsibly and plan your way home.' },
        { id: 'order', title: 'How to order', body: 'Ask what is fresh that day, choose a few meze per person, and let the table fill gradually. Bread and a salad round it out.' },
        { id: 'editorial', title: 'How we list places', body: 'Venues are listed by location and public information for orientation, not as rankings or endorsements. Verify hours locally.' },
      ],
      faq: [
        { q: 'What is meze?', a: 'Small shared plates — dips, grills, seafood and cheese — eaten slowly with drinks.' },
        { q: 'What is the difference between ouzo and tsipouro?', a: 'Both are Greek spirits; ouzo is anise-flavoured, tsipouro is from grape pomace. Sip slowly with food.' },
        { q: 'Is it a full meal?', a: 'It can be — several meze per person add up to a relaxed, shared dinner.' },
        { q: 'Do you endorse venues?', a: 'No — we list by area for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food', 'food/tsinari', 'food/yenti'],
    },
    el: {
      title: 'Μεζέδες, Ούζο & Τσίπουρο στην Άνω Πόλη',
      description:
        'Ο μεζές πολιτισμός της Άνω Πόλης κοντά στον Πύργο Τριγωνίου: ουζερί, μικρά πιάτα, ούζο και τσίπουρο, και πώς να παραγγείλετε σαν ντόπιος.',
      intro:
        'Μια διαδικασία μεζέ — μικρά πιάτα μοιρασμένα με ούζο ή τσίπουρο — είναι ο πιο ελληνικός τρόπος να φάτε και να καθίσετε. Τα ταβερνάκια και τα ουζερί της Άνω Πόλης είναι ιδανικά γι’ αυτό μετά τον πύργο.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'culture', title: 'Ο πολιτισμός του μεζέ', body: 'Αντί για ένα μεγάλο πιάτο, παραγγέλνετε πολλά μικρά να μοιραστείτε: ντιπ, ψητά λαχανικά, τηγανητό καλαμάρι, τυριά και άλλα. Είναι κοινωνικός και αργός εκ φύσεως.' },
        { id: 'drinks', title: 'Ούζο και τσίπουρο', body: 'Το ούζο είναι ποτό με γλυκάνισο, το τσίπουρο απόρροια σταφυλιού· και τα δύο πίνονται αργά με φαγητό, συχνά με νερό ή πάγο. Πίνετε υπεύθυνα και σχεδιάστε την επιστροφή.' },
        { id: 'order', title: 'Πώς να παραγγείλετε', body: 'Ρωτήστε τι είναι φρέσκο εκείνη την ημέρα, διαλέξτε μερικούς μεζέδες ανά άτομο και αφήστε το τραπέζι να γεμίσει σιγά-σιγά. Το ψωμί και μια σαλάτα το συμπληρώνουν.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Τα μαγαζιά καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε ώρες τοπικά.' },
      ],
      faq: [
        { q: 'Τι είναι ο μεζές;', a: 'Μικρά μοιρασμένα πιάτα — ντιπ, ψητά, θαλασσινά και τυριά — που τρώγονται αργά με ποτό.' },
        { q: 'Ποια η διαφορά ούζου και τσίπουρου;', a: 'Και τα δύο είναι ελληνικά ποτά· το ούζο έχει γλυκάνισο, το τσίπουρο βγαίνει από σταφυλίσιο απόσταγμα. Πίνετε αργά με φαγητό.' },
        { q: 'Είναι πλήρες γεύμα;', a: 'Μπορεί — μερικοί μεζέδες ανά άτομο φτάνουν σε ένα χαλαρό, μοιρασμένο δείπνο.' },
        { q: 'Συνιστούμε μαγαζιά;', a: 'Όχι — καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food', 'food/tsinari', 'food/yenti'],
    },
  },

  // 31) Vegetarian options
  'food/vegetarian-options': {
    en: {
      title: 'Vegetarian & Plant-Based Food in Ano Poli',
      description:
        'Vegetarian-friendly eating around Trigonion Tower: what travels well for non-meat eaters in Greek tavernas and bakeries.',
      intro:
        'Greek cuisine is surprisingly friendly to vegetarians, with vegetable dishes, pulses, cheeses and plenty of bakery options. This page helps you eat well without meat in the Upper Town.',
      updated: 'October 2026',
      sections: [
        { id: 'dishes', title: 'What to look for', body: 'Greek salads (ask without the optional cheese if vegan), gigantes beans, horta (boiled greens), dolmades, grilled vegetables, and fries are widely available. Many dishes are naturally plant-based.' },
        { id: 'bakery', title: 'Bakery options', body: 'Cheese and spinach pies are common; some bakeries also offer vegan Lenten pies (νηστίσιμα) especially around Orthodox fasting periods. Ask what is dairy-free that day.' },
        { id: 'check', title: 'What to check', body: 'Some "vegetable" dishes are cooked with olive oil only (vegan), others with cheese or butter. Ask the staff, as menus do not always say.' },
        { id: 'editorial', title: 'How we list places', body: 'Venues are listed by location and public information for orientation, not as rankings or endorsements. Verify vegetarian options locally.' },
      ],
      faq: [
        { q: 'Is Greek food vegetarian-friendly?', a: 'Yes — salads, beans, greens, dolmades and grilled vegetables are common, though some use cheese or butter.' },
        { q: 'Are there vegan options?', a: 'Many dishes are olive-oil based; Lenten pies appear at bakeries in fasting periods. Ask what is dairy-free.' },
        { q: 'What should I check?', a: 'Whether a vegetable dish is cooked with oil only or with cheese/butter — menus often do not specify.' },
        { q: 'Do you rank places?', a: 'No — we list by area for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food', 'food/breakfast-bakeries', 'food/meze-ouzo-tsipouro'],
    },
    el: {
      title: 'Χορτοφαγική & Φυτική Διατροφή στην Άνω Πόλη',
      description:
        'Χορτοφαγική διατροφή γύρω από τον Πύργο Τριγωνίου: τι ταιριάζει σε όσους δεν τρώνε κρέας σε ελληνικές ταβέρνες και φούρνους.',
      intro:
        'Η ελληνική κουζίνα είναι εκπληκτικά φιλική προς τους χορτοφάγους, με λαχανικά, όσπρια, τυριά και πολλές επιλογές φούρνου. Η σελίδα βοηθά να φάτε καλά χωρίς κρέας στην Άνω Πόλη.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'dishes', title: 'Τι να αναζητήσετε', body: 'Ελληνικές σαλάτες (ζητήστε χωρίς το προαιρετικό τυρί αν είστε vegan), γίγαντες, χόρτα, ντολμαδάκια, ψητά λαχανικά και τηγανητές πατάτες είναι διαδεδομένα. Πολλά πιάτα είναι φυσικά φυτικά.' },
        { id: 'bakery', title: 'Επιλογές φούρνου', body: 'Τυρόπιτες και σπανακόπιτες είναι συνηθισμένες· μερικοί φούρνοι έχουν και νηστίσιμα πιτάκια, ειδικά γύρω από τις ορθόδοξες νηστείες. Ρωτήστε τι είναι χωρίς γαλακτοκομικά εκείνη την ημέρα.' },
        { id: 'check', title: 'Τι να ελέγξετε', body: 'Μερικά «λαχανικά» μαγειρεύονται μόνο με ελαιόλαδο (vegan), άλλα με τυρί ή βούτυρο. Ρωτήστε το προσωπικό, καθώς οι κατάλογοι δεν το αναφέρουν πάντα.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Τα μαγαζιά καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε χορτοφαγικές επιλογές τοπικά.' },
      ],
      faq: [
        { q: 'Είναι η ελληνική κουζίνα φιλική σε χορτοφάγους;', a: 'Ναι — σαλάτες, όσπρια, χόρτα, ντολμαδάκια και ψητά λαχανικά είναι συνηθισμένα, αν και μερικά έχουν τυρί ή βούτυρο.' },
        { q: 'Υπάρχουν vegan επιλογές;', a: 'Πολλά πιάτα βασίζονται στο ελαιόλαδο· νηστίσιμα πιτάκια εμφανίζονται στους φούρνους σε περιόδους νηστείας. Ρωτήστε τι είναι χωρίς γαλακτοκομικά.' },
        { q: 'Τι να ελέγξω;', a: 'Αν ένα λαχανικό μαγειρεύεται μόνο με λάδι ή με τυρί/βούτυρο — οι κατάλογοι συχνά δεν το διευκρινίζουν.' },
        { q: 'Κατατάσσετε τα μαγαζιά;', a: 'Όχι — καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food', 'food/breakfast-bakeries', 'food/meze-ouzo-tsipouro'],
    },
  },

  // 32) Terrace cafes & bars
  'food/terrace-cafes-bars': {
    en: {
      title: 'Terrace Cafés & Bars in Ano Poli (Day to Night)',
      description:
        'Where to drink and unwind in the Upper Town near Trigonion Tower: from morning coffee terraces to evening bars with a city view.',
      intro:
        'Ano Poli shifts from a calm morning coffee quarter to a relaxed evening drinks spot as the sun goes down. This page bridges the cafés and the after-dark pages.',
      updated: 'October 2026',
      sections: [
        { id: 'day', title: 'By day', body: 'Morning and afternoon are for coffee and light bites on quiet terraces. Use one as a rest stop on the climb, or as a lazy pause before dinner.' },
        { id: 'night', title: 'By night', body: 'As it cools, the terraces and small bars fill with people enjoying the view and the breeze. It is low-key rather than a party district — perfect for a slow drink.' },
        { id: 'view', title: 'Views after dark', body: 'The lit city below is the backdrop. Terraces facing west keep the last light; those facing the town catch the night panorama.' },
        { id: 'editorial', title: 'How we list places', body: 'Venues are listed by location and public information for orientation, not as rankings or endorsements. Verify hours locally.' },
      ],
      faq: [
        { q: 'Is Ano Poli good for drinks?', a: 'Yes — relaxed terraces and small bars with a city view, low-key rather than a party scene.' },
        { q: 'Can I go from coffee to a drink?', a: 'Many terraces span the day into the evening; some become bars after dark.' },
        { q: 'Best for sunset drinks?', a: 'West-facing terraces keep the last light over the gulf.' },
        { q: 'Do you rank venues?', a: 'No — we list by area for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food/cafes', 'experiences/after-dark', 'experiences/sunset'],
    },
    el: {
      title: 'Βεράντες Καφέ & Μπαρ στην Άνω Πόλη (Μέρα σε Νύχτα)',
      description:
        'Πού να πιείτε και να χαλαρώσετε στην Άνω Πόλη κοντά στον Πύργο Τριγωνίου: από βεράντες πρωινού καφέ ως μπαρ με θέα τη νύχτα.',
      intro:
        'Η Άνω Πόλη αλλάζει από ήσυχη συνοικία πρωινού καφέ σε χαλαρό στέκι βραδινού ποτού καθώς πέφτει ο ήλιος. Η σελίδα ενώνει τα καφέ και τις σελίδες μετά το σκοτάδι.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'day', title: 'Μέρα', body: 'Το πρωί και το απόγευμα είναι για καφέ και ελαφρά σνακ σε ήσυχες βεράντες. Χρησιμοποιήστε μία ως στάση ξεκούρασης στην ανηφόρα, ή ως τεμπέλικη παύση πριν το δείπνο.' },
        { id: 'night', title: 'Νύχτα', body: 'Καθώς δροσίζει, οι βεράντες και τα μικρά μπαρ γεμίζουν κόσμο που απολαμβάνει τη θέα και το αεράκι. Είναι χαμηλών τόνων παρά περιοχή γλεντιού — ιδανικό για ένα αργό ποτό.' },
        { id: 'view', title: 'Θέα μετά το σκοτάδι', body: 'Η φωτισμένη πόλη από κάτω είναι το φόντο. Οι βεράντες προς δύση κρατούν το τελευταίο φως· αυτές προς την πόλη πιάνουν το νυχτερινό πανόραμα.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Τα μαγαζιά καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε ώρες τοπικά.' },
      ],
      faq: [
        { q: 'Είναι καλή η Άνω Πόλη για ποτό;', a: 'Ναι — χαλαρές βεράντες και μικρά μπαρ με θέα πόλης, χαμηλών τόνων παρά σκηνή γλεντιού.' },
        { q: 'Μπορώ να πάω από καφέ σε ποτό;', a: 'Πολλές βεράντες καλύπτουν τη μέρα ως το βράδυ· μερικές γίνονται μπαρ μετά το σκοτάδι.' },
        { q: 'Καλύτερα για ηλιοβασίλεμα;', a: 'Οι βεράντες προς δύση κρατούν το τελευταίο φως πάνω από τον κόλπο.' },
        { q: 'Κατατάσσετε τα μαγαζιά;', a: 'Όχι — καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food/cafes', 'experiences/after-dark', 'experiences/sunset'],
    },
  },


  // 33) Budget meals
  'food/budget-meals': {
    en: {
      title: 'Budget Meals in Ano Poli & Thessaloniki',
      description:
        'Eating well without overspending around Trigonion Tower: bakeries, souvlaki, taverna value and everyday local options.',
      intro:
        'Thessaloniki is kind to travellers on a budget, and Ano Poli has both cheap everyday spots and pricier view tables. This page focuses on the value end.',
      updated: 'October 2026',
      sections: [
        { id: 'cheap', title: 'Cheapest bites', body: 'Bakeries (pies, koulouri), souvlaki and gyros, and street food are the lowest-cost ways to eat. A bakery stop is also a great pre-climb fuel-up.' },
        { id: 'value', title: 'Good-value meals', body: 'Many Ano Poli tavernas are moderate rather than expensive; set aside the view tables and you get home-style food at fair prices. Check the menu at the door.' },
        { id: 'tip', title: 'Tips', body: 'Eat a bigger lunch if prices vary by time, share meze to spread cost, and carry water. Tipping is optional and modest.' },
        { id: 'editorial', title: 'How we list places', body: 'Venues are listed by location and public information for orientation, not as rankings or endorsements. Verify prices locally as they change.' },
      ],
      faq: [
        { q: 'What is the cheapest food?', a: 'Bakery pies, koulouri, souvlaki and gyros — the everyday low-cost options.' },
        { q: 'Is Ano Poli expensive?', a: 'Generally moderate; view tables cost a bit more, but lanes just back from the walls are fair.' },
        { q: 'How do I save?', a: 'Lunch deals, shared meze, and carrying water help; check menus at the door.' },
        { q: 'Do you rank venues?', a: 'No — we list by area for orientation, not as endorsements; verify locally.' },
      ],
      related: ['food', 'food/breakfast-bakeries', 'food/vegetarian-options'],
    },
    el: {
      title: 'Οικονομικά Γεύματα στην Άνω Πόλη & Θεσσαλονίκη',
      description:
        'Φαγητό χωρίς υπερβολικό κόστος γύρω από τον Πύργο Τριγωνίου: φούρνοι, σουβλάκι, value ταβέρνες και καθημερινές τοπικές επιλογές.',
      intro:
        'Η Θεσσαλονίκη είναι καλή με τους ταξιδιώτες χαμηλού προϋπολογισμού, και η Άνω Πόλη έχει φθηνά καθημερινά στέκια αλλά και ακριβότερα τραπέζια με θέα. Η σελίδα εστιάζει στο value άκρο.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'cheap', title: 'Τα φθηνότερα', body: 'Φούρνοι (πίτες, κουλούρια), σουβλάκι και γύρος, και street food είναι οι φθηνότεροι τρόποι να φάτε. Μια στάση σε φούρνο είναι και καλό «καύσιμο» πριν την ανηφόρα.' },
        { id: 'value', title: 'Γεύματα με αξία', body: 'Πολλές ταβέρνες της Άνω Πόλης είναι μετριοπαθείς παρά ακριβές· αφήστε τα τραπέζια με θέα και βρίσκετε σπιτικό φαγητό σε δίκαιες τιμές. Ελέγξτε τον κατάλογο στην πόρτα.' },
        { id: 'tip', title: 'Συμβουλές', body: 'Φάτε ένα μεγαλύτερο μεσημεριανό αν οι τιμές διαφέρουν ανά ώρα, μοιραστείτε μεζέδες για να μοιράσετε το κόστος, και έχετε νερό. Το φιλοδώρημα είναι προαιρετικό και μικρό.' },
        { id: 'editorial', title: 'Πώς καταχωρούμε μέρη', body: 'Τα μαγαζιά καταχωρούνται με βάση την τοποθεσία και δημόσιες πληροφορίες για προσανατολισμό, όχι ως κατατάξεις ή συστάσεις. Επιβεβαιώστε τιμές τοπικά καθώς αλλάζουν.' },
      ],
      faq: [
        { q: 'Ποιο είναι το φθηνότερο φαγητό;', a: 'Πίτες φούρνου, κουλούρια, σουβλάκι και γύρος — οι καθημερινές χαμηλού κόστους επιλογές.' },
        { q: 'Είναι ακριβή η Άνω Πόλη;', a: 'Γενικά μετριοπαθής· τα τραπέζια με θέα κοστίζουν λίγο παραπάνω, αλλά τα δρομάκια λίγο πιο πίσω από τα τείχη είναι δίκαια.' },
        { q: 'Πώς γλιτώνω;', a: 'Προσφορές μεσημεριανού, μοιρασμένοι μεζέδες και νερό βοηθούν· ελέγξτε καταλόγους στην πόρτα.' },
        { q: 'Κατατάσσετε τα μαγαζιά;', a: 'Όχι — καταχωρούμε ανά περιοχή για προσανατολισμό, όχι ως συστάσεις· επιβεβαιώστε τοπικά.' },
      ],
      related: ['food', 'food/breakfast-bakeries', 'food/vegetarian-options'],
    },
  },

  // 34) Photography
  'experiences/photography': {
    en: {
      title: 'Photography at Trigonion Tower & Ano Poli',
      description:
        'The best photo spots and times around Trigonion Tower and the Upper Town: viewpoints, light and composition tips.',
      intro:
        'Ano Poli is one of Thessaloniki’s most photogenic quarters — stone lanes, bougainvillea, sweeping walls and a city panorama. This page helps you make the most of it.',
      updated: 'October 2026',
      sections: [
        { id: 'spots', title: 'Key spots', body: 'The open ramparts by the tower, the Anna Palaiologina Gate, and the lanes leading down into the town are the classics. For the tower itself, shoot from the walls with the city behind.' },
        { id: 'light', title: 'Best light', body: 'Late afternoon to sunset lights the western panorama; early morning gives soft, empty lanes. Midday is harsh and best avoided for the wide views.' },
        { id: 'tips', title: 'Tips', body: 'Use the wall line as a leading element, include a slice of the gulf for depth, and respect residents’ privacy in the lanes. A phone is enough for most shots.' },
        { id: 'gear', title: 'Gear', body: 'No special gear needed. A wide lens helps for the panorama; a small tripod is useful at blue hour but the area is dim after dark, so be safe.' },
      ],
      faq: [
        { q: 'Where is the best photo of the tower?', a: 'From the open ramparts with the city and gulf behind, or from the gate area.' },
        { q: 'Best time to shoot?', a: 'Late afternoon to sunset for the panorama; early morning for empty lanes.' },
        { q: 'Do I need a camera?', a: 'No — a phone is enough; a wide lens helps for the wide views.' },
        { q: 'Any etiquette?', a: 'Respect residents’ privacy in the lanes and be safe after dark.' },
      ],
      related: ['experiences/viewpoints', 'experiences/sunset', 'nearby/anna-paleologina-gate'],
    },
    el: {
      title: 'Φωτογραφία στον Πύργο Τριγωνίου & την Άνω Πόλη',
      description:
        'Τα καλύτερα σημεία και ώρες φωτογραφίας γύρω από τον Πύργο Τριγωνίου και την Άνω Πόλη: σημεία θέας, φως και συμβουλές σύνθεσης.',
      intro:
        'Η Άνω Πόλη είναι από τα πιο φωτογενή συνοικίσματα της Θεσσαλονίκης — πέτρινα δρομάκια, βουκαμβίλιες, επιβλητικά τείχη και πανοραμική θέα της πόλης. Η σελίδα βοηθά να τα αξιοποιήσετε.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'spots', title: 'Βασικά σημεία', body: 'Τα ανοιχτά τείχη δίπλα στον πύργο, η Πύλη Άννας Παλαιολογίνας και τα δρομάκια που κατεβαίνουν στην πόλη είναι τα κλασικά. Για τον ίδιο τον πύργο, φωτογραφήστε τον από τα τείχη με την πόλη από πίσω.' },
        { id: 'light', title: 'Καλύτερο φως', body: 'Το αργοπομεζούλι ως το ηλιοβασίλεμα φωτίζει το δυτικό πανόραμα· το πρωί δίνει ήσυχα, άδεια δρομάκια. Το μεσημέρι είναι σκληρό και καλό να αποφεύγεται για τις ευρείες θέες.' },
        { id: 'tips', title: 'Συμβουλές', body: 'Χρησιμοποιήστε τη γραμμή του τείχους ως οδηγό στοιχείο, βάλτε μια λωρίδα του κόλπου για βάθος, και σεβαστείτε την ιδιωτικότητα των κατοίκων στα δρομάκια. Ένα κινητό αρκεί για τα περισσότερα κλικ.' },
        { id: 'gear', title: 'Εξοπλισμός', body: 'Δεν χρειάζεται ειδικός εξοπλισμός. Ένας ευρυγώνιος φακός βοηθά για το πανόραμα· ένα μικρό τρίποδο είναι χρήσιμο την ώρα του λυκόφωτος, αλλά η περιοχή είναι σκοτεινή μετά το σκοτάδι, οπότε προσέχετε.' },
      ],
      faq: [
        { q: 'Πού είναι η καλύτερη φωτογραφία του πύργου;', a: 'Από τα ανοιχτά τείχη με την πόλη και τον κόλπο από πίσω, ή από την περιοχή της πύλης.' },
        { q: 'Ποια ώρα να φωτογραφήσω;', a: 'Αργά το απόγευμα ως το ηλιοβασίλεμα για το πανόραμα· νωρίς το πρωί για άδεια δρομάκια.' },
        { q: 'Χρειάζομαι μηχανή;', a: 'Όχι — ένα κινητό αρκεί· ένας ευρυγώνιος βοηθά για τις ευρείες θέες.' },
        { q: 'Κάποια ετικέτα;', a: 'Σεβαστείτε την ιδιωτικότητα των κατοίκων στα δρομάκια και προσέχετε μετά το σκοτάδι.' },
      ],
      related: ['experiences/viewpoints', 'experiences/sunset', 'nearby/anna-paleologina-gate'],
    },
  },

  // 35) Viewpoints
  'experiences/viewpoints': {
    en: {
      title: 'Viewpoints in Ano Poli (Trigonion Tower & Beyond)',
      description:
        'The best places to look out over Thessaloniki from the Upper Town: the tower ramparts, gate, and wider wall-line panoramas.',
      intro:
        'Ano Poli’s whole appeal is its height, and there are several places to take in the city, the gulf and Mount Olympus. This page maps the viewpoints.',
      updated: 'October 2026',
      sections: [
        { id: 'tower', title: 'Trigonion Tower ramparts', body: 'The open ramparts by the tower are the headline viewpoint — wide, free and open at all hours, looking west over the city and the Thermaic Gulf.' },
        { id: 'gate', title: 'Around the gate', body: 'The area by the Anna Palaiologina Gate frames the tower and the upper town together, a good spot for both the view and a composed photo.' },
        { id: 'walls', title: 'Along the walls', body: 'Walking west toward the acropolis and the Heptapyrgion opens up broader panoramas and quieter edges away from the main approach.' },
        { id: 'tips', title: 'Practical tips', body: 'Go in daylight, bring water, and keep children close at the open edges. The ramparts are free and have no facilities on top.' },
      ],
      faq: [
        { q: 'Best viewpoint in Ano Poli?', a: 'The open ramparts by Trigonion Tower — wide, free and open at all hours.' },
        { q: 'Can I see Mount Olympus?', a: 'On clear days, yes, from the higher wall-line stretches.' },
        { q: 'Is it free?', a: 'Yes — the open ramparts and wall walks are free to access on foot.' },
        { q: 'Safe for kids?', a: 'Keep them close at the open edges; there are no barriers in places.' },
      ],
      related: ['experiences/photography', 'experiences/sunset', 'nearby/thessaloniki-walls'],
    },
    el: {
      title: 'Σημεία Θέας στην Άνω Πόλη (Πύργος Τριγωνίου & αλλού)',
      description:
        'Τα καλύτερα μέρη να αγναντέψετε τη Θεσσαλονίκη από την Άνω Πόλη: τα τείχη του πύργου, η πύλη και ευρύτερα πανοράματα της γραμμής των τειχών.',
      intro:
        'Όλη η γοητεία της Άνω Πόλης είναι το ύψος της, και υπάρχουν αρκετά μέρη να αγναντέψετε την πόλη, τον κόλπο και τον Όλυμπο. Η σελίδα χαρτογραφεί τα σημεία θέας.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'tower', title: 'Τείχη Πύργου Τριγωνίου', body: 'Τα ανοιχτά τείχη δίπλα στον πύργο είναι το κορυφαίο σημείο θέας — ευρύ, δωρεάν και ανοιχτό όλες τιες ώρες, κοιτάζοντας δυτικά πάνω από την πόλη και τον Θερμαϊκό.' },
        { id: 'gate', title: 'Γύρω από την πύλη', body: 'Η περιοχή της Πύλης Άννας Παλαιολογίνας πλαισιώνει τον πύργο και την άνω πόλη μαζί, καλό σημείο τόσο για τη θέα όσο και για μια σύνθετη φωτογραφία.' },
        { id: 'walls', title: 'Κατά μήκος των τειχών', body: 'Το περπάτημα δυτικά προς την ακρόπολη και το Επταπύργιο ανοίγει ευρύτερα πανοράματα και πιο ήσυχες άκρες μακριά από την κύρια προσέγγιση.' },
        { id: 'tips', title: 'Πρακτικές συμβουλές', body: 'Πηγαίνετε με φως ημέρας, έχετε νερό, και κρατήστε τα παιδιά κοντά στις ανοιχτές άκρες. Τα τείχη είναι δωρεάν και δεν έχουν εγκαταστάσεις στην κορυφή.' },
      ],
      faq: [
        { q: 'Καλύτερο σημείο θέας στην Άνω Πόλη;', a: 'Τα ανοιχτά τείχη δίπλα στον Πύργο Τριγωνίου — ευρύ, δωρεάν και ανοιχτό όλες τις ώρες.' },
        { q: 'Βλέπω τον Όλυμπο;', a: 'Τις καθαρές μέρες, ναι, από τα ψηλότερα τμήματα της γραμμής των τειχών.' },
        { q: 'Είναι δωρεάν;', a: 'Ναι — τα ανοιχτά τείχη και ο περίπατος στα τείχη είναι ελεύθερα προσβάσιμα με τα πόδια.' },
        { q: 'Ασφαλές για παιδιά;', a: 'Κρατήστε τα κοντά στις ανοιχτές άκρες· σε σημεία δεν υπάρχουν κιγκλιδώματα.' },
      ],
      related: ['experiences/photography', 'experiences/sunset', 'nearby/thessaloniki-walls'],
    },
  },

  // 36) After dark
  'experiences/after-dark': {
    en: {
      title: 'Ano Poli After Dark (Trigonion Tower & the Upper Town at Night)',
      description:
        'What to know about visiting Trigonion Tower and Ano Poli after sunset: light, safety, dining and getting down.',
      intro:
        'The Upper Town is magical at night, but it is also dimly lit and steep. This page covers how to enjoy it safely after the sun goes down.',
      updated: 'October 2026',
      sections: [
        { id: 'light', title: 'Lighting', body: 'Street lighting in Ano Poli is limited and the lanes and steps are dark. Carry a phone light and let your eyes adjust; the open ramparts are dark too.' },
        { id: 'safety', title: 'Safety', body: 'The area is generally safe, but the lack of light and the drop-offs along the walls mean you should stay on the lanes, hold hands with children, and avoid the open edges at night.' },
        { id: 'dining', title: 'Dining after dark', body: 'This is when the terraces and small bars come alive. Plan a meal or drink up top, then make your way down via lit lanes rather than the open walls.' },
        { id: 'down', title: 'Getting down', body: 'Descend through the lit lanes toward the lower town; a taxi or rideshare from the edge is easiest if you are unsure in the dark. Keep your phone charged.' },
      ],
      faq: [
        { q: 'Is Ano Poli safe at night?', a: 'Generally yes, but it is dimly lit with steps and drop-offs — stay on lanes and take care.' },
        { q: 'Can I see the view at night?', a: 'The ramparts are dark; the lit city below is the view, but watch your step near edges.' },
        { q: 'Where do people go after dark?', a: 'Terraces and small bars up top, then a lit descent to the lower town.' },
        { q: 'How do I get down safely?', a: 'Via lit lanes, or a taxi/rideshare from the edge if unsure in the dark.' },
      ],
      related: ['experiences/viewpoints', 'food/terrace-cafes-bars', 'experiences/sunset'],
    },
    el: {
      title: 'Η Άνω Πόλη μετά το Σκοτάδι (Πύργος Τριγωνίου & η Άνω Πόλη τη Νύχτα)',
      description:
        'Τι πρέπει να ξέρετε για επίσκεψη στον Πύργο Τριγωνίου και την Άνω Πόλη μετά το ηλιοβασίλεμα: φως, ασφάλεια, φαγητό και κάθοδος.',
      intro:
        'Η Άνω Πόλη είναι μαγευτική τη νύχτα, αλλά είναι και αμυδρά φωτισμένη και απότομη. Η σελίδα καλύπτει πώς να την απολαύσετε με ασφάλεια αφού πέσει ο ήλιος.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'light', title: 'Φωτισμός', body: 'Ο δημοτικός φωτισμός στην Άνω Πόλη είναι περιορισμένος και τα δρομάκια και τα σκαλοπάτια σκοτεινά. Έχετε φως κινητού και αφήστε τα μάτια να προσαρμοστούν· και τα ανοιχτά τείχη είναι σκοτεινά.' },
        { id: 'safety', title: 'Ασφάλεια', body: 'Η περιοχή είναι γενικά ασφαλής, αλλά η έλλειψη φωτός και τα υψομετρικά άλματα κατά μήκος των τειχών σημαίνουν ότι πρέπει να μείνετε στα δρομάκια, να κρατιέστε από το χέρι με παιδιά, και να αποφεύγετε τις ανοιχτές άκρες τη νύχτα.' },
        { id: 'dining', title: 'Φαγητό μετά το σκοτάδι', body: 'Τότε ζωντανεύουν οι βεράντες και τα μικρά μπαρ. Σχεδιάστε ένα γεύμα ή ποτό πάνω, και μετά κατεβείτε από φωτισμένα δρομάκια παρά από τα ανοιχτά τείχη.' },
        { id: 'down', title: 'Κάθοδος', body: 'Κατεβείτε από φωτισμένα δρομάκια προς την κάτω πόλη· ένα ταξί ή rideshare από την άκρη είναι το ευκολότερο αν δεν είστε σίγουροι στο σκοτάδι. Κρατήστε το κινητό φορτισμένο.' },
      ],
      faq: [
        { q: 'Είναι ασφαλής η Άνω Πόλη τη νύχτα;', a: 'Γενικά ναι, αλλά είναι αμυδρά φωτισμένη με σκαλοπάτια και υψομετρικά άλματα — μείνετε στα δρομάκια και προσέχετε.' },
        { q: 'Βλέπω τη θέα τη νύχτα;', a: 'Τα τείχη είναι σκοτεινά· η φωτισμένη πόλη από κάτω είναι η θέα, αλλά προσέχετε κοντά στις άκρες.' },
        { q: 'Πού πηγαίνει ο κόσμος μετά το σκοτάδι;', a: 'Βεράντες και μικρά μπαρ πάνω, μετά μια φωτισμένη κάθοδο στην κάτω πόλη.' },
        { q: 'Πώς κατεβαίνω με ασφάλεια;', a: 'Από φωτισμένα δρομάκια, ή ταξί/rideshare από την άκρη αν δεν είστε σίγουροι στο σκοτάδι.' },
      ],
      related: ['experiences/viewpoints', 'food/terrace-cafes-bars', 'experiences/sunset'],
    },
  },


  // 37) Ano Poli walking tour
  'routes/ano-poli-walking-tour': {
    en: {
      title: 'Ano Poli Walking Tour from Trigonion Tower',
      description:
        'A self-guided Upper Town walk: a loop from Trigonion Tower taking in the walls, gates, churches and lanes.',
      intro:
        'This walking tour strings together the highlights of the Upper Town into one manageable loop starting and ending near Trigonion Tower. It works as a half-day with stops.',
      updated: 'October 2026',
      sections: [
        { id: 'start', title: 'Start at the tower', body: 'Begin at the open ramparts by Trigonion Tower and the Anna Palaiologina Gate for the panorama, then head into the lanes.' },
        { id: 'loop', title: 'The loop', body: 'Wander the lanes toward Hosios David and Agios Nikolaos Orfanos, detour to Vlatadon Monastery if time allows, then return via the wall line for more views.' },
        { id: 'pace', title: 'Pacing', body: 'Allow 2–4 hours with stops for photos, a coffee and perhaps a meal. Wear grip shoes; the lanes are uneven and there are steps.' },
        { id: 'tips', title: 'Tips', body: 'Carry water, start in the morning or late afternoon, and keep the climb gentle by using a bus or taxi to the edge first.' },
      ],
      faq: [
        { q: 'How long is the walk?', a: 'A loop of roughly 2–4 hours with stops for photos, coffee and food.' },
        { q: 'Is it signposted?', a: 'Not formally — follow the lanes and the wall line; a map app helps for the churches.' },
        { q: 'Can I do it in the heat?', a: 'Start early or late, carry water, and use a ride to the edge to shorten the climb.' },
        { q: 'What should I wear?', a: 'Grip shoes for the uneven lanes and steps; modest dress for the churches.' },
      ],
      related: ['itineraries/half-day', 'nearby', 'experiences/viewpoints'],
    },
    el: {
      title: 'Περίπατος Άνω Πόλης από τον Πύργο Τριγωνίου',
      description:
        'Ένας αυτοκατευθυνόμενος περίπατος της Άνω Πόλης: βρόχος από τον Πύργο Τριγωνίου που περιλαμβάνει τείχη, πύλες, εκκλησίες και δρομάκια.',
      intro:
        'Αυτός ο περίπατος ενώνει τα αξιοθέατα της Άνω Πόλης σε έναν εύχρηστο βρόχο που ξεκινά και τελειώνει κοντά στον Πύργο Τριγωνίου. Λειτουργεί ως μισή μέρα με στάσεις.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'start', title: 'Εκκίνηση στον πύργο', body: 'Ξεκινήστε από τα ανοιχτά τείχη δίπλα στον Πύργο Τριγωνίου και την Πύλη Άννας Παλαιολογίνας για το πανόραμα, και μετά μπείτε στα δρομάκια.' },
        { id: 'loop', title: 'Ο βρόχος', body: 'Περιπλανηθείτε στα δρομάκια προς τον Όσιο Δαβίδ και τον Άγιο Νικόλαο τον Ορφανό, κάντε παράκαμψη στη Μονή Βλατάδων αν έχετε χρόνο, και επιστρέψτε από τη γραμμή των τειχών για περισσότερη θέα.' },
        { id: 'pace', title: 'Ρυθμός', body: 'Αφιερώστε 2–4 ώρες με στάσεις για φωτογραφίες, έναν καφέ και ίσως ένα γεύμα. Φορέστε παπούτσια με πρόσφυση· τα δρομάκια είναι άνισα και έχουν σκαλοπάτια.' },
        { id: 'tips', title: 'Συμβουλές', body: 'Έχετε νερό, ξεκινήστε το πρωί ή αργά το απόγευμα, και κρατήστε την ανηφόρα ήπια χρησιμοποιώντας λεωφορείο ή ταξί μέχρι την άκρη.' },
      ],
      faq: [
        { q: 'Πόση ώρα κάνει ο περίπατος;', a: 'Ένας βρόχος περίπου 2–4 ωρών με στάσεις για φωτογραφίες, καφέ και φαγητό.' },
        { q: 'Είναι σηματοδοτημένος;', a: 'Όχι επίσημα — ακολουθήστε τα δρομάκια και τη γραμμή των τειχών· μια εφαρμογή χάρτη βοηθά για τις εκκλησίες.' },
        { q: 'Μπορώ με τη ζέστη;', a: 'Ξεκινήστε νωρίς ή αργά, έχετε νερό, και χρησιμοποιήστε μεταφορά ως την άκρη για να μικρύνετε την ανηφόρα.' },
        { q: 'Τι να φορέσω;', a: 'Παπούτσια με πρόσφυση για τα άνισα δρομάκια και σκαλοπάτια· σεμνή ενδυμασία για τις εκκλησίες.' },
      ],
      related: ['itineraries/half-day', 'nearby', 'experiences/viewpoints'],
    },
  },

  // 38) Half-day itinerary
  'itineraries/half-day': {
    en: {
      title: 'Half-Day in Ano Poli & Trigonion Tower',
      description:
        'A half-day plan built around Trigonion Tower: the viewpoint, a walls walk, a church or two, and a meal.',
      intro:
        'If you have half a day, this itinerary balances the viewpoint with the Upper Town’s lanes, monuments and food without rushing.',
      updated: 'October 2026',
      sections: [
        { id: 'plan', title: 'The plan', body: 'Arrive via bus/taxi to the edge, walk up to the tower ramparts for the view, stroll the lanes to Hosios David or Agios Nikolaos Orfanos, then settle for a late lunch or coffee before heading down.' },
        { id: 'timing', title: 'Timing', body: 'Aim for a 3–4 hour window. Morning avoids heat; late afternoon catches the sunset if you linger.' },
        { id: 'combine', title: 'What to combine', body: 'Pair the tower with one or two monuments and a meal rather than ticking everything. Quality over quantity works best here.' },
        { id: 'getting', title: 'Getting there and back', body: 'Use a ride to the edge to save the climb, and plan your descent before dark via lit lanes.' },
      ],
      faq: [
        { q: 'Is half a day enough?', a: 'Yes — 3–4 hours covers the viewpoint, a walk, a church and a meal comfortably.' },
        { q: 'Best half-day order?', a: 'Edge → tower ramparts → lanes → a church → late lunch or coffee → down.' },
        { q: 'Morning or afternoon?', a: 'Morning avoids heat; late afternoon catches sunset if you stay.' },
        { q: 'How do I avoid the climb?', a: 'Take a bus or taxi to the edge of Ano Poli first.' },
      ],
      related: ['itineraries/one-day-thessaloniki', 'routes/ano-poli-walking-tour', 'visit/how-long-to-spend'],
    },
    el: {
      title: 'Μισή Μέρα στην Άνω Πόλη & τον Πύργο Τριγωνίου',
      description:
        'Ένα πλάνο μισής μέρας γύρω από τον Πύργο Τριγωνίου: η θέα, περίπατος στα τείχη, μία-δύο εκκλησίες και ένα γεύμα.',
      intro:
        'Αν έχετε μισή μέρα, αυτό το δρομολόγιο ισορροπεί τη θέα με τα δρομάκια, τα μνημεία και το φαγητό της Άνω Πόλης χωρίς βιασύνη.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'plan', title: 'Το πλάνο', body: 'Φτάστε με λεωφορείο/ταξί ως την άκρη, ανεβείτε στα τείχη του πύργου για τη θέα, περπατήστε στα δρομάκια προς τον Όσιο Δαβίδ ή τον Άγιο Νικόλαο τον Ορφανό, και μετά καθίστε για αργό μεσημεριανό ή καφέ πριν κατεβείτε.' },
        { id: 'timing', title: 'Χρονισμός', body: 'Στοχεύστε σε παράθυρο 3–4 ωρών. Το πρωί αποφεύγει τη ζέστη· το αργό απόγευμα πιάνει το ηλιοβασίλεμα αν μείνετε.' },
        { id: 'combine', title: 'Τι να συνδυάσετε', body: 'Συνδυάστε τον πύργο με μία ή δύο μνημεία και ένα γεύμα παρά να τα κλικάρετε όλα. Η ποιότητα υπερέχει της ποσότητας εδώ.' },
        { id: 'getting', title: 'Μετάβαση και επιστροφή', body: 'Χρησιμοποιήστε μεταφορά ως την άκρη για να γλιτώσετε την ανηφόρα, και σχεδιάστε την κάθοδο πριν σκοτεινιάσει μέσα από φωτισμένα δρομάκια.' },
      ],
      faq: [
        { q: 'Αρκεί μισή μέρα;', a: 'Ναι — 3–4 ώρες καλύπτουν τη θέα, έναν περίπατο, μια εκκλησία και ένα γεύμα άνετα.' },
        { q: 'Ποια η καλύτερη σειρά;', a: 'Άκρη → τείχη πύργου → δρομάκια → μια εκκλησία → αργό μεσημεριανό ή καφέ → κάθοδος.' },
        { q: 'Πρωί ή απόγευμα;', a: 'Το πρωί αποφεύγει τη ζέστη· το αργό απόγευμα πιάνει το ηλιοβασίλεμα αν μείνετε.' },
        { q: 'Πώς αποφεύγω την ανηφόρα;', a: 'Πάρτε λεωφορείο ή ταξί ως την άκρη της Άνω Πόλης πρώτα.' },
      ],
      related: ['itineraries/one-day-thessaloniki', 'routes/ano-poli-walking-tour', 'visit/how-long-to-spend'],
    },
  },

  // 39) One-day Thessaloniki (with Ano Poli)
  'itineraries/one-day-thessaloniki': {
    en: {
      title: 'One Day in Thessaloniki (with Ano Poli & Trigonion Tower)',
      description:
        'A full-day city plan that includes Trigonion Tower and the Upper Town alongside the waterfront and centre.',
      intro:
        'If you have a single day, this itinerary pairs the must-sees of the lower city with a relaxed Upper Town finish at Trigonion Tower.',
      updated: 'October 2026',
      sections: [
        { id: 'plan', title: 'The plan', body: 'Morning: waterfront and the White Tower, then the Roman Forum and Aristotelous Square. Afternoon: climb to Ano Poli for the tower, walls and a church or two. Evening: sunset and dinner up top or back in the centre.' },
        { id: 'balance', title: 'Balance', body: 'Keep the lower city efficient and save the slower, hillier Upper Town for when you are not rushed. A ride up and a lit descent helps.' },
        { id: 'food', title: 'Food through the day', body: 'Breakfast bakery, a central lunch, and an Ano Poli dinner or drinks cap the day. See the food pages for options.' },
        { id: 'tips', title: 'Tips', body: 'Wear good shoes, carry water, and check monument opening hours locally as they vary.' },
      ],
      faq: [
        { q: 'Can I see it all in one day?', a: 'Yes — focus on a few highlights; pair the waterfront and centre with an Upper Town finish.' },
        { q: 'Best order?', a: 'Lower city in the morning, Ano Poli in the afternoon and evening for sunset.' },
        { q: 'How do I handle the climb?', a: 'Ride to the edge and descend via lit lanes after dark.' },
        { q: 'What to wear?', a: 'Good shoes and water; modest dress for the churches.' },
      ],
      related: ['itineraries/half-day', 'routes/ano-poli-walking-tour', 'visit/how-long-to-spend'],
    },
    el: {
      title: 'Μια Μέρα στη Θεσσαλονίκη (με Άνω Πόλη & Πύργο Τριγωνίου)',
      description:
        'Ένα πλάνο ολόκληρης μέρας που περιλαμβάνει τον Πύργο Τριγωνίου και την Άνω Πόλη μαζί με την παραλία και το κέντρο.',
      intro:
        'Αν έχετε μόνο μια μέρα, αυτό το δρομολόγιο συνδυάζει τα βασικά της κάτω πόλης με ένα χαλαρό φινάλε στην Άνω Πόλη στον Πύργο Τριγωνίου.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'plan', title: 'Το πλάνο', body: 'Πρωί: παραλία και Λευκός Πύργος, μετά η Ρωμαϊκή Αγορά και η Πλατεία Αριστοτέλους. Απόγευμα: ανεβείτε στην Άνω Πόλη για τον πύργο, τα τείχη και μια-δύο εκκλησίες. Βράδυ: ηλιοβασίλεμα και δείπνο πάνω ή πίσω στο κέντρο.' },
        { id: 'balance', title: 'Ισορροπία', body: 'Κρατήστε την κάτω πόλη αποδοτική και αφήστε την πιο αργή, ανηφορική Άνω Πόλη για όταν δεν βιάζεστε. Μια μεταφορά πάνω και μια φωτισμένη κάθοδος βοηθούν.' },
        { id: 'food', title: 'Φαγητό μέσα στη μέρα', body: 'Πρωινό από φούρνο, κεντρικό μεσημεριανό, και δείπνο ή ποτό στην Άνω Πόλη κλείνουν τη μέρα. Δείτε τις σελίδες φαγητού για επιλογές.' },
        { id: 'tips', title: 'Συμβουλές', body: 'Φορέστε καλά παπούτσια, έχετε νερό, και ελέγξτε τις ώρες μνημείων τοπικά καθώς διαφέρουν.' },
      ],
      faq: [
        { q: 'Μπορώ να τα δω όλα σε μια μέρα;', a: 'Ναι — εστιάστε σε λίγα highlights· συνδυάστε παραλία και κέντρο με φινάλε στην Άνω Πόλη.' },
        { q: 'Ποια η καλύτερη σειρά;', a: 'Κάτω πόλη το πρωί, Άνω Πόλη το απόγευμα και βράδυ για το ηλιοβασίλεμα.' },
        { q: 'Πώς χειρίζομαι την ανηφόρα;', a: 'Μεταφορά ως την άκρη και κάθοδος από φωτισμένα δρομάκια μετά το σκοτάδι.' },
        { q: 'Τι να φορέσω;', a: 'Καλά παπούτσια και νερό· σεμνή ενδυμασία για τις εκκλησίες.' },
      ],
      related: ['itineraries/half-day', 'routes/ano-poli-walking-tour', 'visit/how-long-to-spend'],
    },
  },

  // 40) UNESCO monuments route
  'routes/unesco-monuments': {
    en: {
      title: 'Thessaloniki UNESCO Monuments Route (with Ano Poli)',
      description:
        'A route linking the Paleochristian and Byzantine monuments of Thessaloniki, including the Upper Town churches near Trigonion Tower.',
      intro:
        'Thessaloniki’s UNESCO-listed Paleochristian and Byzantine monuments span the city. This route focuses on the Upper Town cluster you can pair with Trigonion Tower.',
      updated: 'October 2026',
      sections: [
        { id: 'cluster', title: 'The Upper Town cluster', body: 'Hosios David, Agios Nikolaos Orfanos and Vlatadon Monastery sit within a short walk of each other and the tower — the core of this route.' },
        { id: 'context', title: 'Wider context', body: 'Other UNESCO monuments (the Rotunda, Agios Dimitrios, the Walls) are across the city; the Walls themselves crown the Upper Town and connect to the tower walk.' },
        { id: 'plan', title: 'Suggested order', body: 'Start at the tower and walls, then Hosios David, Agios Nikolaos Orfanos, and Vlatadon if time allows — all on foot through the lanes.' },
        { id: 'verify', title: 'Before you go', body: 'Opening days and hours for the churches vary, so verify locally; dress modestly as they are active religious sites.' },
      ],
      faq: [
        { q: 'Which UNESCO monuments are in Ano Poli?', a: 'Hosios David, Agios Nikolaos Orfanos and Vlatadon Monastery, plus the Walls.' },
        { q: 'Can I walk them all?', a: 'Yes — they are a short walk apart through the Upper Town lanes.' },
        { q: 'Are they open?', a: 'Plan your visit during public opening hours and give worship priority.' },
        { q: 'Is the tower part of UNESCO?', a: 'The Walls are; the tower is part of that fortification system rather than a separately listed monument.' },
      ],
      related: ['history', 'nearby/vlatadon-monastery', 'nearby/hosios-david'],
    },
    el: {
      title: 'Διαδρομή Μνημείων UNESCO της Θεσσαλονίκης (με Άνω Πόλη)',
      description:
        'Μια διαδρομή που συνδέει τα Παλαιοχριστιανικά και Βυζαντινά μνημεία της Θεσσαλονίκης, συμπεριλαμβανομένων των εκκλησιών της Άνω Πόλης κοντά στον Πύργο Τριγωνίου.',
      intro:
        'Τα Παλαιοχριστιανικά και Βυζαντινά μνημεία της Θεσσαλονίκης της UNESCO απλώνονται στην πόλη. Αυτή η διαδρομή εστιάζει στον θύλακα της Άνω Πόλης που μπορείτε να συνδυάσετε με τον Πύργο Τριγωνίου.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'cluster', title: 'Ο θύλακας της Άνω Πόλης', body: 'Ο Όσιος Δαβίδ, ο Άγιος Νικόλαος ο Ορφανός και η Μονή Βλατάδων βρίσκονται σε σύντομη απόσταση μεταξύ τους και του πύργου — ο πυρήνας αυτής της διαδρομής.' },
        { id: 'context', title: 'Ευρύτερο πλαίσιο', body: 'Άλλα μνημεία UNESCO (η Ροτόντα, ο Άγιος Δημήτριος, τα Τείχη) είναι σε όλη την πόλη· τα ίδια τα Τείχη στέφουν την Άνω Πόλη και συνδέονται με τον περίπατο του πύργου.' },
        { id: 'plan', title: 'Προτεινόμενη σειρά', body: 'Ξεκινήστε από τον πύργο και τα τείχη, μετά τον Όσιο Δαβίδ, τον Άγιο Νικόλαο τον Ορφανό, και τη Μονή Βλατάδων αν έχετε χρόνο — όλα με τα πόδια μέσα από τα δρομάκια.' },
        { id: 'verify', title: 'Πριν φύγετε', body: 'Οι ημέρες και ώρες των εκκλησιών διαφέρουν, οπότε επιβεβαιώστε τοπικά· ντυθείτε σεμνά καθώς είναι ενεργοί θρησκευτικοί χώροι.' },
      ],
      faq: [
        { q: 'Ποια μνημεία UNESCO είναι στην Άνω Πόλη;', a: 'Ο Όσιος Δαβίδ, ο Άγιος Νικόλαος ο Ορφανός και η Μονή Βλατάδων, συν τα Τείχη.' },
        { q: 'Μπορώ να τα περπατήσω όλα;', a: 'Ναι — απέχουν λίγα λεπτά μεταξύ τους μέσα από τα δρομάκια της Άνω Πόλης.' },
        { q: 'Είναι ανοιχτά;', a: 'Πηγαίνετε κατά τις ώρες επίσκεψης και δώστε προτεραιότητα στη λατρεία.' },
        { q: 'Ο πύργος ανήκει στην UNESCO;', a: 'Τα Τείχη ανήκουν· ο πύργος είναι μέρος εκείνου του οχυρωματικού συστήματος παρά ξεχωριστό μνημείο.' },
      ],
      related: ['history', 'nearby/vlatadon-monastery', 'nearby/hosios-david'],
    },
  },

  // 39) Summer visit
  'visit/summer': {
    en: {
      title: 'Visiting Trigonion Tower & Ano Poli in Summer',
      description:
        'Summer in Thessaloniki is hot and bright; plan an Upper Town visit around the heat with these timing and shade tips.',
      intro:
        'Ano Poli and the walls by Trigonion Tower are exposed and sunny in summer. With a little planning — early starts, late afternoons, water and shade — the climb is pleasant and the sunset is the reward.',
      updated: 'October 2026',
      sections: [
        { id: 'heat', title: 'Heat and timing', body: 'Summer days often reach the mid-30s°C. Walk in the morning (before ~10:00) or late afternoon, and avoid the midday hours on the open walls, which have little shade.' },
        { id: 'water', title: 'Water and shade', body: 'Carry water; the final approach to the tower and the wall path have limited shade and few facilities. Pause in the lanes of Ano Poli, where plane trees and café terraces offer relief.' },
        { id: 'sunset', title: 'Make it a sunset', body: 'Arriving in the late afternoon lets you catch the sunset from the free ramparts (see the sunset page) and then eat at a nearby taverna as it cools down.' },
        { id: 'clothing', title: 'What to wear', body: 'Light clothing, a hat and sunscreen are advisable. Comfortable shoes matter more than usual because the ascent includes steps and uneven lanes.' },
      ],
      faq: [
        { q: 'Is summer a good time to visit the tower?', a: 'Yes, if you avoid midday heat — go early or late, and aim for sunset.' },
        { q: 'How hot does it get?', a: 'Often in the mid-30s°C in July and August; the open walls offer little shade.' },
        { q: 'Is there drinking water up there?', a: 'Facilities are limited on the walls; bring water from below before you climb.' },
        { q: 'Can you still go up in a heatwave?', a: 'You can, but choose early morning or after sunset and keep the walk short.' },
      ],
      related: ['experiences/sunset', 'visit/how-to-get-there', 'nearby/vlatadon-monastery', 'visit/tickets-opening-hours'],
    },
    el: {
      title: 'Επίσκεψη στον Πύργο Τριγωνίου & την Άνω Πόλη το Καλοκαίρι',
      description:
        'Το καλοκαίρι στη Θεσσαλονίκη είναι ζεστό και ηλιόλουστο· οργανώστε την επίσκεψη στην Άνω Πόλη με βάση τη ζέστη, με συμβουλές για ώρα και σκιά.',
      intro:
        'Η Άνω Πόλη και τα τείχη δίπλα στον Πύργο Τριγωνίου είναι εκτεθειμένα και ηλιόλουστα το καλοκαίρι. Με λίγο σχεδιασμό — πρωινές ώρες, αργά απογεύματα, νερό και σκιά — η ανηφόρα είναι ευχάριστη και η αμοιβή είναι το ηλιοβασίλεμα.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'heat', title: 'Ζέστη και χρονισμός', body: 'Οι καλοκαιρινές μέρες συχνά φτάνουν τους μέσους 30°C. Περπατήστε το πρωί (πριν τις ~10:00) ή αργά το απόγευμα και αποφύγετε τις μεσημεριανές ώρες στα ανοιχτά τείχη, που έχουν λίγη σκιά.' },
        { id: 'water', title: 'Νερό και σκιά', body: 'Κουβαλήστε νερό· η τελική προσέγγιση στον πύργο και η διαδρομή των τειχών έχουν περιορισμένη σκιά και λίγες εγκαταστάσεις. Κάντε στάση στα δρομάκια της Άνω Πόλης, όπου οι πλάτανοι και οι βεράντες καφέ προσφέρουν ανακούφιση.' },
        { id: 'sunset', title: 'Κάντε το ηλιοβασίλεμα', body: 'Αν φτάσετε αργά το απόγευμα, προλαβαίνετε το ηλιοβασίλεμα από τα δωρεάν τείχη (δείτε τη σελίδα ηλιοβασιλέματος) και μετά δειπνήστε σε κοντινή ταβέρνα καθώς δροσίζει.' },
        { id: 'clothing', title: 'Τι να φορέσετε', body: 'Ελαφρά ρούχα, καπέλο και αντηλιακό συνιστώνται. Τα άνετα παπούτσια μετράνε περισσότερο, γιατί η ανηφόρα περιλαμβάνει σκαλοπάτια και άνισα δρομάκια.' },
      ],
      faq: [
        { q: 'Είναι καλή εποχή το καλοκαίρι για τον πύργο;', a: 'Ναι, αν αποφύγετε τη μεσημεριανή ζέστη — πηγαίνετε νωρίς ή αργά, και στοχεύστε στο ηλιοβασίλεμα.' },
        { q: 'Πόσο ζεστά γίνεται;', a: 'Συχνά γύρω στους μέσους 30°C τον Ιούλιο και τον Αύγουστο· τα ανοιχτά τείχη έχουν λίγη σκιά.' },
        { q: 'Υπάρχει πόσιμο νερό εκεί πάνω;', a: 'Οι εγκαταστάσεις είναι περιορισμένες στα τείχη· κουβαλήστε νερό από κάτω πριν ανεβείτε.' },
        { q: 'Μπορείτε να ανέβετε σε καύσωνα;', a: 'Μπορείτε, αλλά επιλέξτε πρωί ή μετά το ηλιοβασίλεμα και κρατήστε τη βόλτα σύντομη.' },
      ],
      related: ['experiences/sunset', 'visit/how-to-get-there', 'nearby/vlatadon-monastery', 'visit/tickets-opening-hours'],
    },
  },

  // 40) Rainy-day visit
  'visit/rainy-day': {
    en: {
      title: 'Trigonion Tower & Ano Poli on a Rainy Day',
      description:
        'If the weather turns, Ano Poli still has covered and indoor options — Byzantine monuments, lanes and wall walks under cover.',
      intro:
        'A rainy day in Thessaloniki does not spoil the Upper Town. Several of its highlights are sheltered: small Byzantine churches, the Byzantine Bath and monastery lanes, plus the covered parts of the walls near the tower.',
      updated: 'October 2026',
      sections: [
        { id: 'churches', title: 'Byzantine churches', body: 'Ano Poli holds several small Byzantine churches with quiet interiors — Hosios David and Agios Nikolaos Orfanos are notable for their frescoes. They make natural rainy-day stops (see their pages), though opening hours vary.' },
        { id: 'bath', title: 'Byzantine Bath', body: 'The Byzantine Bath is a compact, covered monument that fits a short visit between showers. Check local opening times before you go.' },
        { id: 'monastery', title: 'Vlatadon Monastery', body: 'Set on the hill with city views, the monastery grounds and church offer a sheltered visit and a calm break from the rain.' },
        { id: 'walls', title: 'Walls under cover', body: 'Parts of the wall walk near the tower have covered or arcaded sections; keep to these and the lanes rather than the fully exposed ramparts when it is wet, as stone gets slippery.' },
      ],
      faq: [
        { q: 'Is Ano Poli worth visiting in the rain?', a: 'Yes — the Byzantine churches, bath and monastery lanes give sheltered options, and the walls have some covered stretches.' },
        { q: 'Which monuments are indoor?', a: 'Hosios David, Agios Nikolaos Orfanos, the Byzantine Bath and Vlatadon Monastery have indoor parts; verify hours locally.' },
        { q: 'Is it slippery on the walls?', a: 'Stone gets slick when wet; use the covered sections and lanes, and wear grippy shoes.' },
        { q: 'What if it rains all day?', a: 'Combine a couple of churches and the bath with a taverna lunch; the upper town is compact enough to do on foot between showers.' },
      ],
      related: ['nearby/hosios-david', 'nearby/agios-nikolaos-orphanos', 'nearby/byzantine-bath', 'nearby/vlatadon-monastery', 'history'],
    },
    el: {
      title: 'Πύργος Τριγωνίου & Άνω Πόλη μια Βροχερή Μέρα',
      description:
        'Αν ο καιρός χαλάσει, η Άνω Πόλη έχει ακόμα σκεπαστές και εσωτερικές επιλογές — βυζαντινά μνημεία, δρομάκια και τείχη υπό στέγη.',
      intro:
        'Μια βροχερή μέρα στη Θεσσαλονίκη δεν χαλάει την Άνω Πόλη. Αρκετά από τα σημεία της είναι σκεπασμένα: μικρές βυζαντινές εκκλησίες, το Βυζαντινό Λουτρό και δρομάκια μονών, συν τα σκεπασμένα τμήματα των τειχών κοντά στον πύργο.',
      updated: 'Οκτώβριος 2026',
      sections: [
        { id: 'churches', title: 'Βυζαντινές εκκλησίες', body: 'Η Άνω Πόλη έχει αρκετές μικρές βυζαντινές εκκλησίες με ήσυχα εσωτερικά — ο Όσιος Δαβίδ και ο Άγιος Νικόλαος ο Ορφανός ξεχωρίζουν για τις τοιχογραφίες τους. Αποτελούν φυσικές στάσεις βροχερής μέρας (δείτε τις σελίδες τους), αν και οι ώρες λειτουργίας ποικίλλουν.' },
        { id: 'bath', title: 'Βυζαντινό Λουτρό', body: 'Το Βυζαντινό Λουτρό είναι ένα συμπαγές, σκεπασμένο μνημείο που ταιριάζει σε μια σύντομη επίσκεψη ανάμεσα στις μπόρες. Ελέγξτε τις τοπικές ώρες λειτουργίας πριν πάτε.' },
        { id: 'monastery', title: 'Μονή Βλατάδων', body: 'Χτισμένη στον λόφο με θέα την πόλη, η μονή και ο ναός προσφέρουν μια σκεπασμένη επίσκεψη και μια ήσυχη παύση από τη βροχή.' },
        { id: 'walls', title: 'Τείχη υπό στέγη', body: 'Τμήματα της διαδρομής των τειχών κοντά στον πύργο έχουν σκεπασμένα ή στοές· μείνετε σε αυτά και στα δρομάκια αντί για τα εκτεθειμένα τείχη όταν βρέχει, καθώς η πέτρα γλιστράει.' },
      ],
      faq: [
        { q: 'Αξίζει η Άνω Πόλη στη βροχή;', a: 'Ναι — οι βυζαντινές εκκλησίες, το λουτρό και τα δρομάκια των μονών δίνουν σκεπασμένες επιλογές, και τα τείχη έχουν κάποια σκεπασμένα τμήματα.' },
        { q: 'Ποια μνημεία είναι εσωτερικά;', a: 'Ο Όσιος Δαβίδ, ο Άγιος Νικόλαος ο Ορφανός, το Βυζαντινό Λουτρό και η Μονή Βλατάδων έχουν εσωτερικά τμήματα· επιβεβαιώστε τις ώρες τοπικά.' },
        { q: 'Γλιστράει στα τείχη;', a: 'Η πέτρα γίνεται ολισθηρή όταν βραχεί· χρησιμοποιήστε τα σκεπασμένα τμήματα και τα δρομάκια, και φορέστε παπούτσια με πρόσφυση.' },
        { q: 'Τι αν βρέχει όλη μέρα;', a: 'Συνδυάστε δύο εκκλησίες και το λουτρό με ένα μεσημεριανό σε ταβέρνα· η άνω πόλη είναι αρκετά συμπαγής για να την κάνετε με τα πόδια ανάμεσα στις μπόρες.' },
      ],
      related: ['nearby/hosios-david', 'nearby/agios-nikolaos-orphanos', 'nearby/byzantine-bath', 'nearby/vlatadon-monastery', 'history'],
    },
  },

};

addNearbyTopics(CONTENT);
for (const slug of nearbySlugs) {
  if (!TOPIC_SLUGS.includes(slug)) TOPIC_SLUGS.push(slug);
}

export function getTopic(slug: string, locale: TopicLocale): TopicContent | undefined {
  return CONTENT[slug]?.[locale];
}

export function topicLocales(slug: string): TopicLocale[] {
  const entry = CONTENT[slug];
  if (!entry) return [];
  return (Object.keys(entry) as TopicLocale[]).filter((l) => entry[l]);
}

export function topicSlugsForLocale(locale: TopicLocale): string[] {
  return TOPIC_SLUGS.filter((slug) => CONTENT[slug]?.[locale]);
}

export function topicAlternates(
  slug: string,
  baseUrl: string,
): Array<{ hreflang: string; href: string }> {
  const locales = topicLocales(slug);
  const out: Array<{ hreflang: string; href: string }> = locales.map((l) => ({
    hreflang: l === 'el' ? 'el-GR' : l === 'en' ? 'en-US' : 'zh-CN',
    href: `${baseUrl}/${l}/${slug}`,
  }));
  // x-default points to the default locale (el) if present, otherwise the first.
  const def = locales.includes('el') ? 'el' : locales[0];
  if (def) {
    out.push({ hreflang: 'x-default', href: `${baseUrl}/${def}/${slug}` });
  }
  return out;
}


