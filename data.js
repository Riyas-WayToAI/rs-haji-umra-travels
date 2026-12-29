// Seed data for RS Haji and Umra Service and Travels (India-focused, demo data)
window.RS_DATA = {
  business: {
    name: "RS Haji and Umra Service and Travels",
    shortName: "RS Haji & Umra",
    phoneDisplay: "+91 98400 00000 (Sample)",
    whatsappNumber: "919840000000",
    email: "salaam@rshajiumratravels.example",
    city: "Chennai, Tamil Nadu, India",
    hours: "Mon–Sat · 9:30 AM – 7:30 PM IST",
    modelNote: "Umrah-first partner marketplace · Hajj seats listed strictly via approved CHGO / Ministry of Minority Affairs partners."
  },

  departureCities: ["Chennai", "Mumbai", "Delhi", "Hyderabad", "Bengaluru", "Kochi", "Kolkata"],

  extrasCatalog: [
    { id: "insurance", name: "Comprehensive Travel & Medical Insurance", price: 1800, note: "Emergency hospitalization & baggage cover" },
    { id: "sim", name: "Saudi Arabia 5G eSIM / Physical SIM (15 GB)", price: 1250, note: "Instant activation on arrival in Jeddah/Madinah" },
    { id: "ihram", name: "Ihram & Modest Travel Kit", price: 1650, note: "Cotton Ihram / prayer mat, waist pouch & drawstring bag" },
    { id: "pickup", name: "Private Sedan Airport Pickup (India)", price: 2200, note: "Doorstep drop & return pickup inside city limits" },
    { id: "wheelchair", name: "Dedicated Wheelchair & Escort Support", price: 3500, note: "Airport, Tawaf & Sa'i assistance for seniors" }
  ],

  componentPrices: {
    flight: { label: "Return International Flight", unit: 48000 },
    hotel: { label: "Makkah & Madinah Hotel Stay", unit: 32000 },
    visa: { label: "Umrah Visa (via Nusuk Masar partner)", unit: 14500 },
    transport: { label: "AC Coach / Haramain Rail Transfer", unit: 9500 },
    food: { label: "Indian Buffet Meals (B/L/D)", unit: 12000 },
    ziyarat: { label: "Guided Makkah & Madinah Ziyarat", unit: 4500 }
  },

  packages: [
    {
      id: "umrah-econ-14",
      title: "Economy Umrah — 14 Days",
      type: "Umrah",
      tier: "Economy",
      days: 14,
      price: 89500,
      haramDistance: 850,
      madinahDistance: 650,
      makkahHotel: "3★ Al-Aziziyah Comfort Inn (24×7 Shuttle)",
      madinahHotel: "3★ Markazia Side Residency",
      cities: ["Chennai", "Mumbai", "Hyderabad", "Kochi"],
      nextDates: ["2027-01-18", "2027-02-08", "2027-02-22"],
      seatsLeft: 16,
      rating: 4.8,
      reviews: 64,
      art: "madinah",
      operator: "Partner Umrah Operator A (Sample — Verify ID)",
      operatorRef: "Nusuk Masar Ref: [ADD-PARTNER-ID]",
      inclusions: ["Flight", "Hotel", "Visa", "Transport", "Indian Food", "Ziyarat"],
      refundSummary: "Free date shift 30+ days out; visa fee non-refundable post lodging.",
      leader: { name: "Maulana Abdul Kareem", languages: "Tamil, Urdu, English", phone: "+91 98400 00101" }
    },
    {
      id: "umrah-std-14",
      title: "Standard Umrah — 14 Days",
      type: "Umrah",
      tier: "Standard",
      days: 14,
      price: 118500,
      haramDistance: 400,
      madinahDistance: 250,
      makkahHotel: "4★ Emaar Grand / Equivalent (Walkable)",
      madinahHotel: "4★ Diyar Al-Salam / Equivalent",
      cities: ["Chennai", "Mumbai", "Delhi", "Hyderabad", "Bengaluru", "Kochi"],
      nextDates: ["2027-01-25", "2027-02-14", "2027-03-04"],
      seatsLeft: 11,
      rating: 4.9,
      reviews: 118,
      art: "makkah",
      operator: "Partner Umrah Operator B (Sample — Verify ID)",
      operatorRef: "Nusuk Masar Ref: [ADD-PARTNER-ID]",
      inclusions: ["Flight", "Hotel", "Visa", "Transport", "Indian Food", "Ziyarat"],
      refundSummary: "₹15,000 fee 15–29 days prior; airline/visa actuals under 15 days.",
      leader: { name: "Ustadh Farooq Ahmed", languages: "Tamil, English, Hindi, Urdu", phone: "+91 98400 00102" }
    },
    {
      id: "umrah-prem-10",
      title: "Premium Haram-View Umrah — 10 Days",
      type: "Umrah",
      tier: "Premium",
      days: 10,
      price: 169000,
      haramDistance: 80,
      madinahDistance: 120,
      makkahHotel: "5★ Clock Tower / Safwah Courtyard",
      madinahHotel: "5★ Oberoi / Anwar Al Madinah Wing",
      cities: ["Chennai", "Mumbai", "Delhi", "Bengaluru", "Hyderabad"],
      nextDates: ["2027-01-28", "2027-02-18"],
      seatsLeft: 6,
      rating: 4.95,
      reviews: 52,
      art: "hotel",
      operator: "Partner Umrah Operator A (Sample — Verify ID)",
      operatorRef: "Nusuk Masar Ref: [ADD-PARTNER-ID]",
      inclusions: ["Flight", "Hotel", "Visa", "Haramain Rail", "Buffet Meals", "Private Ziyarat"],
      refundSummary: "Flexible reschedule up to 21 days before departure (fare diff applies).",
      leader: { name: "Br. Syed Salman", languages: "English, Urdu, Hindi", phone: "+91 98400 00103" }
    },
    {
      id: "umrah-ramadan-15",
      title: "Ramadan Last 10 Nights Umrah — 15 Days",
      type: "Umrah",
      tier: "Ramadan",
      days: 15,
      price: 184000,
      haramDistance: 350,
      madinahDistance: 280,
      makkahHotel: "4★+ Ibrahim Al Khalil Road Hotel",
      madinahHotel: "4★ Central Courtyard Hotel",
      cities: ["Chennai", "Mumbai", "Delhi", "Hyderabad", "Kolkata"],
      nextDates: ["2027-02-26"],
      seatsLeft: 5,
      rating: 4.9,
      reviews: 89,
      art: "makkah",
      operator: "Partner Umrah Operator C (Sample — Verify ID)",
      operatorRef: "Nusuk Masar Ref: [ADD-PARTNER-ID]",
      inclusions: ["Flight", "Hotel", "Visa", "Transport", "Suhoor & Iftar", "Ziyarat"],
      refundSummary: "Peak season seats — advance non-refundable after ticketing.",
      leader: { name: "Maulana Mohammed Yusuf", languages: "Tamil, Urdu, Hindi", phone: "+91 98400 00104" }
    },
    {
      id: "umrah-family-12",
      title: "Family Umrah & Heritage Ziyarat — 12 Days",
      type: "Umrah",
      tier: "Family",
      days: 12,
      price: 129000,
      haramDistance: 300,
      madinahDistance: 220,
      makkahHotel: "4★ Interconnecting Family Suites",
      madinahHotel: "4★ Spacious Triple/Quad Rooms",
      cities: ["Chennai", "Bengaluru", "Hyderabad", "Kochi", "Mumbai"],
      nextDates: ["2027-04-12", "2027-05-03"],
      seatsLeft: 14,
      rating: 4.88,
      reviews: 47,
      art: "ziyarat",
      operator: "Partner Umrah Operator B (Sample — Verify ID)",
      operatorRef: "Nusuk Masar Ref: [ADD-PARTNER-ID]",
      inclusions: ["Flight", "Hotel", "Visa", "AC Coach", "Kids-friendly Food", "Ziyarat"],
      refundSummary: "Child discounts available (under 11 yrs) on request.",
      leader: { name: "Sister Ayesha & Ustadh Tariq", languages: "Tamil, English, Hindi", phone: "+91 98400 00105" }
    },
    {
      id: "umrah-senior-12",
      title: "Senior Assisted Care Umrah — 12 Days",
      type: "Umrah",
      tier: "Senior",
      days: 12,
      price: 136500,
      haramDistance: 200,
      madinahDistance: 150,
      makkahHotel: "4★+ Step-Free Lift Access Hotel",
      madinahHotel: "4★+ Flat Plaza Access Hotel",
      cities: ["Chennai", "Mumbai", "Hyderabad", "Delhi", "Kochi"],
      nextDates: ["2027-01-30", "2027-02-20"],
      seatsLeft: 8,
      rating: 4.96,
      reviews: 39,
      art: "madinah",
      operator: "Partner Umrah Operator A (Sample — Verify ID)",
      operatorRef: "Nusuk Masar Ref: [ADD-PARTNER-ID]",
      inclusions: ["Flight", "Hotel", "Visa", "Wheelchair Support", "Low-Spice Meals", "Ziyarat"],
      refundSummary: "Medical cancellation support with hospital certificate.",
      leader: { name: "Haji Rafiq & Nurse Coordinator", languages: "Tamil, Urdu, Hindi, English", phone: "+91 98400 00106" }
    },
    {
      id: "hajj-chgo-waitlist",
      title: "Hajj Partner Quota — Pre-Registration",
      type: "Hajj",
      tier: "Hajj",
      days: 22,
      price: 595000,
      haramDistance: 500,
      madinahDistance: 350,
      makkahHotel: "CHGO-Assigned Aziziyah / Shifting Hotel",
      madinahHotel: "Markazia 4★ Assigned Hotel",
      cities: ["Chennai", "Mumbai", "Delhi", "Hyderabad", "Bengaluru", "Kolkata"],
      nextDates: ["2027-05-10"],
      seatsLeft: 9,
      rating: 4.9,
      reviews: 28,
      art: "makkah",
      operator: "Partner CHGO (Ministry of Minority Affairs Approved — Verify)",
      operatorRef: "HGO/CHGO Reg: [ADD-OFFICIAL-CHGO-ID]",
      inclusions: ["Flight", "Mina/Arafat Tents", "Visa", "Meals", "Ziyarat", "Scholars"],
      refundSummary: "Subject to Ministry of Minority Affairs & CHGO allotment guidelines.",
      leader: { name: "Assigned CHGO Amir-ul-Hajj", languages: "Tamil, Urdu, Hindi, English", phone: "+91 98400 00199" }
    }
  ],

  operators: [
    { name: "Partner Umrah Operator A", type: "Umrah · Nusuk Masar", ref: "[INSERT-NUSUK-LICENSE-ID]", city: "Chennai", status: "Slot Ready (Demo)" },
    { name: "Partner Umrah Operator B", type: "Umrah · Nusuk Masar", ref: "[INSERT-NUSUK-LICENSE-ID]", city: "Mumbai", status: "Slot Ready (Demo)" },
    { name: "Partner CHGO Consortium", type: "Hajj · MoMA Combined HGO", ref: "[INSERT-CHGO-REG-NUMBER]", city: "Pan-India", status: "2027 Quota Waitlist" }
  ],

  reviews: [
    { quote: "My parents are in their 70s and needed Tamil guidance plus step-free access. Having the visa timeline and WhatsApp group leader details clear gave our entire family peace of mind.", name: "Nazar Hussain", city: "Chennai", pkg: "Senior Assisted Umrah" },
    { quote: "Clear pricing in rupees with zero surprise charges in Makkah. The instalment schedule helped us plan our family Umrah three months in advance.", name: "Fathima Begum", city: "Hyderabad", pkg: "Family Umrah" },
    { quote: "Being able to see hotel distance from the Haram before paying an advance made choosing between Economy and Standard so much easier.", name: "Imran Shaikh", city: "Mumbai", pkg: "Standard Umrah" }
  ],

  visaStages: [
    "Enquiry / Docs Received",
    "Partner Verified",
    "Lodged on Nusuk Masar",
    "MOFA Approved",
    "E-Visa Issued"
  ],

  guide: {
    en: {
      dir: "ltr",
      labels: { steps: "Umrah Steps", hajj: "Hajj Overview", duas: "Essential Duas", packing: "Packing List", health: "Health & Senior Rules" },
      steps: [
        { title: "Ihram & Niyyah (Intention)", body: "Before crossing the Miqat (on flight or at Madinah), bathe (ghusl), wear Ihram garments (men: two unstitched white cloths; women: modest everyday attire), and recite the Talbiyah." },
        { title: "Tawaf (7 Circuits around the Kaaba)", body: "Enter Masjid al-Haram with your right foot. Circle the Kaaba 7 times counter-clockwise beginning from the Black Stone line (Hajar al-Aswad), praying with humility." },
        { title: "Two Rak'ahs & Zamzam Water", body: "Offer two rak'ahs behind Maqam Ibrahim (or anywhere in the Haram if crowded). Drink Zamzam water facing the Qibla and make sincere dua." },
        { title: "Sa'i (Safa & Marwah)", body: "Walk 7 laps between Safa and Marwah hills (about 3.15 km total). Men jog lightly only between the green lights." },
        { title: "Halq or Taqsir (Complete Umrah)", body: "Men shave the head completely (Halq) or trim hair evenly (Taqsir). Women clip a fingertip length from the end of their hair. Ihram restrictions now end." }
      ],
      hajj: [
        { title: "8th Dhul Hijjah (Yawm al-Tarwiyah)", body: "Enter Ihram from your Makkah residence and travel to Mina for prayers and rest." },
        { title: "9th Dhul Hijjah (Day of Arafah)", body: "The pinnacle of Hajj: stand at Arafah from Dhuhr until sunset making sincere dua, then travel to Muzdalifah after Maghrib." },
        { title: "10th Dhul Hijjah (Eid al-Adha)", body: "Perform Rami (Jamarat al-Aqabah), Qurbani, Halq/Taqsir, and Tawaf al-Ifadah with Sa'i." },
        { title: "11th–13th Dhul Hijjah (Ayyam al-Tashriq)", body: "Continue Rami of all three Jamarat and conclude with Tawaf al-Wada (Farewell Tawaf) before departure." }
      ],
      duas: [
        { title: "Talbiyah (Recited in Ihram)", arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ", translit: "Labbayka Allahumma labbayk, labbayka la sharika laka labbayk.", meaning: "Here I am, O Allah, here I am. You have no partner; here I am." },
        { title: "Dua Between Rukn Yamani & Hajar al-Aswad", arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", translit: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.", meaning: "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the torment of the Fire." },
        { title: "Drinking Zamzam Water", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ", translit: "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan wasi'an, wa shifa'an min kulli da'.", meaning: "O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every ailment." }
      ],
      packing: [
        "Passport (6+ months validity) & printed E-Visa copy",
        "2 sets of Ihram cloths & secure waist belt",
        "Comfortable cushioned sandals / slippers",
        "Unscented soap, lip balm & moisturizer (for Ihram)",
        "Personal medicines (with doctor prescription)",
        "Travel prayer mat, pocket dua book & Tasbih",
        "Universal Type-G power adapter & power bank",
        "Light cotton clothing & reusable water bottle"
      ],
      health: [
        "Carry valid vaccination certificates as required by Saudi Ministry of Health & Indian embarkation guidelines (check current Meningitis / seasonal flu advisories before travel).",
        "Keep a 15-day supply of regular blood pressure, diabetes, or heart medication in original strips inside cabin baggage.",
        "Hydrate continuously with Zamzam or bottled water, especially during midday Tawaf in warmer months.",
        "Pre-book wheelchair or electric cart support with your group leader for elderly pilgrims."
      ]
    },
    ta: {
      dir: "ltr",
      labels: { steps: "உம்ரா முறைகள்", hajj: "ஹஜ் சுருக்கம்", duas: "முக்கிய துஆக்கள்", packing: "பயணப் பட்டியல்", health: "உடல்நல விதிகள்" },
      steps: [
        { title: "இஹ்ராம் மற்றும் நிய்யத்", body: "மீக்காத் எல்லையைக் கடக்கும் முன் குளித்து, இஹ்ராம் ஆடை அணிந்து (ஆண்கள்: இரு தைக்கப்படாத வெள்ளை ஆடைகள்; பெண்கள்: சாதாரண அடக்கமான ஆடை), தல்பியா ஓத வேண்டும்." },
        { title: "தவாஃப் (7 சுற்றுகள்)", body: "வலது காலை வைத்து மஸ்ஜிதுல் ஹராமில் நுழைந்து, ஹஜருல் அஸ்வத் அருகிலிருந்து கஃபாவை இடப்புறம் வைத்து 7 முறை வலம் வர வேண்டும்." },
        { title: "2 ரக்அத் தொழுகை & ஜம்ஜம் நீர்", body: "மகாமு இப்ராஹீம் அருகே 2 ரக்அத் தொழுது, கிப்லாவை நோக்கி ஜம்ஜம் நீர் அருந்தி மனமுருகி துஆ செய்ய வேண்டும்." },
        { title: "ஸயீ (ஸஃபா – மர்வா)", body: "ஸஃபா மற்றும் மர்வா குன்றுகளுக்கிடையே 7 முறை நடக்க வேண்டும். பச்சை விளக்குகளுக்கு இடையே ஆண்கள் மட்டும் லேசாக ஓட வேண்டும்." },
        { title: "ஹல்க் அல்லது தக்ஸீர்", body: "ஆண்கள் முழுமையாக முடி எடுத்தல் (ஹல்க்) அல்லது குறைத்துக் கொள்ளுதல் (தக்ஸீர்). பெண்கள் நுனி முடியை சிறிது வெட்டினால் உம்ரா நிறைவுபெறும்." }
      ],
      hajj: [
        { title: "துல்ஹஜ் 8 (மினா)", body: "இஹ்ராம் அணிந்து மினாவிற்குச் சென்று தொழுகை மற்றும் ஓய்வில் ஈடுபடுதல்." },
        { title: "துல்ஹஜ் 9 (அரஃபா நாள்)", body: "ஹஜ்ஜின் முக்கிய கடமையான அரஃபா மைதானத்தில் துஆ செய்து, மக்ரிபிற்குப் பின் முஸ்தலிஃபா செல்லுதல்." },
        { title: "துல்ஹஜ் 10 (பெருநாள்)", body: "கல்லெறிதல், குர்பானி, முடி எடுத்தல் மற்றும் தவாஃப் இஃபாதா நிறைவேற்றுதல்." },
        { title: "துல்ஹஜ் 11–13", body: "மூன்று ஜமராக்களிலும் கல்லெறிந்து இறுதியில் தவாஃப் வதா (விடைபெறும் தவாஃப்) செய்தல்." }
      ],
      duas: [
        { title: "தல்பியா", arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ", translit: "லப்பைக்க அல்லாஹும்ம லப்பைக், லப்பைக்க லா ஷரீக்க லக்க லப்பைக்.", meaning: "இறைவா! நான் உனது அழைப்பை ஏற்று வந்துவிட்டேன். உனக்கு இணை யாருமில்லை." },
        { title: "தவாஃபின் துஆ", arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", translit: "ரப்பனா ஆத்தினா ஃபித்துன்யா ஹஸனதன்...", meaning: "எங்கள் இறைவா! இம்மையிலும் மறுமையிலும் நன்மையைத் தந்து, நரக வேதனையிலிருந்து காத்தருள்வாயாக." },
        { title: "ஜம்ஜம் அருந்தும் துஆ", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ", translit: "அல்லாஹும்ம இன்னீ அஸ்அலுக்க இல்மன் நாஃபிஅன்...", meaning: "இறைவா! பயனுள்ள கல்வியையும், விசாலமான வாழ்வாதாரத்தையும், அனைத்து நோய்களிலிருந்தும் நிவாரணத்தையும் கேட்கிறேன்." }
      ],
      packing: [
        "பாஸ்போர்ட் (6+ மாத செல்லுபடி) & இ-விசா நகல்",
        "2 செட் இஹ்ராம் ஆடை & இடுப்பு பெல்ட்",
        "வசதியான மென்மையான செருப்பு",
        "வாசனை இல்லாத சோப் & மாய்ஸ்சரைசர்",
        "மருத்துவர் சீட்டுடன் கூடிய வழக்கமான மருந்துகள்",
        "தொழுகை விரிப்பு & கையடக்க துஆ புத்தகம்",
        "பவர் அடாப்டர் & பவர் பேங்க்",
        "லேசான பருத்தி ஆடைகள் & தண்ணீர் பாட்டில்"
      ],
      health: [
        "சவுதி சுகாதாரத் துறை பரிந்துரைக்கும் தடுப்பூசி சான்றிதழ்களை (மெனிஞ்சைடிஸ் / ஃப்ளூ) சரிபார்த்து உடன் வைத்திருக்கவும்.",
        "இரத்த அழுத்தம் மற்றும் சர்க்கரை நோயாளிகள் மருந்துகளை கைப்பையில் (cabin bag) எடுத்துச் செல்லவும்.",
        "வெயில் நேரங்களில் ஜம்ஜம் அல்லது குடிநீரை அடிக்கடி அருந்தவும்.",
        "முதியோர்களுக்கு சக்கர நாற்காலி (Wheelchair) உதவியை முன்கூட்டியே குழுத் தலைவரிடம் தெரிவிக்கவும்."
      ]
    },
    ur: {
      dir: "rtl",
      labels: { steps: "عمرہ کا طریقہ", hajj: "حج کا خلاصہ", duas: "اہم دعائیں", packing: "سامان کی فہرست", health: "صحت و رہنمائی" },
      steps: [
        { title: "احرام اور نیت", body: "میقات عبور کرنے سے پہلے غسل کر کے احرام باندھیں (مرد: دو بغیر سلے سفید چادریں؛ خواتین: سادہ پردہ دار لباس) اور تلبیہ پڑھیں۔" },
        { title: "طواف (7 چکر)", body: "دایاں قدم رکھ کر مسجد الحرام میں داخل ہوں اور حجرِ اسود سے شروع کر کے کعبہ کے 7 چکر لگائیں۔" },
        { title: "دو رکعت نفل اور آبِ زم زم", body: "مقامِ ابراہیم کے پیچھے دو رکعت نماز پڑھیں اور قبلہ رخ ہو کر آبِ زم زم نوش فرمائیں اور دعا کریں۔" },
        { title: "سعی (صفا اور مروہ)", body: "صفا اور مروہ کے درمیان 7 چکر لگائیں۔ سبز بتیوں کے درمیان صرف مرد ہلکی دوڑ لگائیں۔" },
        { title: "حلق یا قصر", body: "مرد سر منڈوائیں (حلق) یا بال برابر کٹوائیں (قصر)۔ خواتین بالوں کی نوک سے تھوڑا کاٹ لیں۔ اب عمرہ مکمل ہو گیا۔" }
      ],
      hajj: [
        { title: "8 ذوالحجہ (یوم الترویہ)", body: "احرام باندھ کر منیٰ روانہ ہوں اور نماز و آرام کریں۔" },
        { title: "9 ذوالحجہ (یوم عرفہ)", body: "عرفات میں وقوف اور دعا کے بعد مغرب کے بعد مزدلفہ جائیں۔" },
        { title: "10 ذوالحجہ (عید الاضحیٰ)", body: "رمی، قربانی، حلق یا قصر اور طوافِ زیارت ادا کریں۔" },
        { title: "11 تا 13 ذوالحجہ", body: "تینوں جمرات کی رمی کریں اور روانگی سے قبل طوافِ وداع ادا کریں۔" }
      ],
      duas: [
        { title: "تلبیہ", arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ", translit: "لبیک اللّٰہم لبیک، لبیک لا شریک لک لبیک", meaning: "اے اللہ میں حاضر ہوں، تیرا کوئی شریک نہیں، میں حاضر ہوں۔" },
        { title: "طواف کی دعا", arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", translit: "ربنا آتنا فی الدنیا حسنۃ و فی الآخرۃ حسنۃ وقنا عذاب النار", meaning: "اے ہمارے رب! ہمیں دنیا اور آخرت میں بھلائی عطا فرما اور آگ کے عذاب سے بچا۔" },
        { title: "زم زم پینے کی دعا", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ", translit: "اللّٰہم انی اسئلک علماً نافعاً ورزقاً واسعاً وشفاءً من کل داء", meaning: "اے اللہ میں تجھ سے نفع بخش علم، کشادہ رزق اور ہر بیماری سے شفا مانگتا ہوں۔" }
      ],
      packing: [
        "پاسپورٹ (کم از کم 6 ماہ میعاد) اور ای ویزا کاپی",
        "احرام کے 2 جوڑے اور کمر بیلٹ",
        "آرام دہ چپل / سینڈل",
        "خوشبو کے بغیر صابن اور لوشن",
        "ذاتی ادویات مع ڈاکٹر نسخہ",
        "سفری جائے نماز اور دعاؤں کی کتاب",
        "پاور ایڈاپٹر اور پاور بینک",
        "ہلکے سوتی کپڑے اور پانی کی بوتل"
      ],
      health: [
        "سعودی وزارتِ صحت کے مطابق ضروری ویکسینیشن سرٹیفکیٹ اپنے ساتھ رکھیں۔",
        "بلڈ پریشر اور شوگر کی ادویات ہینڈ کیری بیگ میں رکھیں۔",
        "گرمی میں پانی اور آبِ زم زم وقفے وقفے سے پیتے رہیں۔",
        "بزرگ حجاج کے لیے وہیل چیئر کی سہولت پہلے سے بک کروائیں۔"
      ]
    },
    hi: {
      dir: "ltr",
      labels: { steps: "उमराह के तरीके", hajj: "हज संक्षिप्त गाइड", duas: "जरूरी दुआएं", packing: "पैकिंग लिस्ट", health: "स्वास्थ्य नियम" },
      steps: [
        { title: "इहराम और नियत", body: "मीकात पार करने से पहले गुस्ल कर इहराम पहनें (पुरुष: दो बिना सिले सफेद कपड़े; महिलाएं: सादा शालीन पोशाक) और तलबिया पढ़ें।" },
        { title: "तवाफ़ (7 चक्कर)", body: "दाएं पैर से मस्जिद अल-हरम में दाखिल हों और हजर-ए-अस्वद से शुरू कर काबा के 7 चक्कर लगाएं।" },
        { title: "2 रकात नमाज़ और ज़मज़म", body: "मकाम-ए-इब्राहीम के पीछे 2 रकात पढ़ें और क़िबला की ओर मुंह कर ज़मज़म पिएं और दुआ करें।" },
        { title: "सई (सफ़ा और मरवा)", body: "सफ़ा और मरवा पहाड़ियों के बीच 7 चक्कर लगाएं। हरी बत्तियों के बीच केवल पुरुष हल्की दौड़ लगाएं।" },
        { title: "हल्क़ या क़स्र", body: "पुरुष सिर मुंडवाएं (हल्क़) या बाल छोटे कराएं (क़स्र)। महिलाएं बालों के सिरों से थोड़ा काटें। उमराह पूरा हुआ।" }
      ],
      hajj: [
        { title: "8 ज़िलहिज्जा (मिना)", body: "इहराम पहनकर मिना जाएं और नमाज़ व आराम करें।" },
        { title: "9 ज़िलहिज्जा (अरफ़ात)", body: "हज के मुख्य दिन अरफ़ात में दुआ करें और मगरिब के बाद मुज़दलिफ़ा जाएं।" },
        { title: "10 ज़िलहिज्जा (ईद-उल-अज़हा)", body: "रमी, क़ुर्बानी, हल्क़/क़स्र और तवाफ़-ए-इफ़ाज़ा करें।" },
        { title: "11–13 ज़िलहिज्जा", body: "तीनों जमरा पर रमी पूरी कर अंत में तवाफ़-ए-विदा करें।" }
      ],
      duas: [
        { title: "तलबिया", arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ", translit: "लब्बैक अल्लाहुम्म लब्बैक, लब्बैक ला शरीक लका लब्बैक।", meaning: "ऐ अल्लाह, मैं हाज़िर हूँ। तेरा कोई साझीदार नहीं, मैं हाज़िर हूँ।" },
        { title: "तवाफ़ की दुआ", arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", translit: "रब्बना आतिना फ़िद्दुन्या हसनतन...", meaning: "ऐ हमारे रब, हमें दुनिया और आख़िरत में भलाई दे और आग के अज़ाब से बचा।" },
        { title: "ज़मज़म पीने की दुआ", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ", translit: "अल्लाहुम्म इन्नी असअलुक इल्मन नाफ़िअन...", meaning: "ऐ अल्लाह, मैं तुझसे फायदेमंद इल्म, भरपूर रिज़्क और हर बीमारी से शिफ़ा मांगता हूँ।" }
      ],
      packing: [
        "पासपोर्ट (6+ महीने वैधता) और ई-वीज़ा की कॉपी",
        "2 सेट इहराम और सुरक्षित वेस्ट बेल्ट",
        "आरामदायक चप्पल / सैंडल",
        "बिना खुशबू वाला साबुन और लोशन",
        "डॉक्टर के पर्चे के साथ नियमित दवाएं",
        "यात्रा जायनमाज़ और दुआ पुस्तिका",
        "पावर एडाप्टर और पावर बैंक",
        "हल्के सूती कपड़े और पानी की बोतल"
      ],
      health: [
        "सऊदी स्वास्थ्य मंत्रालय द्वारा निर्धारित वैक्सीनेशन प्रमाणपत्र साथ रखें।",
        "ब्लड प्रेशर और शुगर की दवाएं हमेशा केबिन बैग में रखें।",
        "गर्मी में ज़मज़म या पानी समय-समय पर पीते रहें।",
        "वरिष्ठ यात्रियों के लिए व्हीलचेयर की सुविधा पहले ही बुक कराएं।"
      ]
    }
  },

  initialBookings: [
    {
      id: "RS-2027-1042",
      customerName: "Mohammed Irfan",
      phone: "+91 98401 23456",
      packageId: "umrah-std-14",
      packageTitle: "Standard Umrah — 14 Days",
      departureCity: "Chennai",
      departureDate: "2027-02-14",
      travellers: 2,
      roomType: "Double",
      mode: "Full Package",
      extras: ["sim", "insurance"],
      totalAmount: 243100,
      paidAmount: 50000,
      paymentMethod: "UPI Advance + Instalments",
      visaStage: 2,
      status: "Confirmed — Deposit Paid",
      docs: { passport: "irfan_passport_front.pdf (Demo)", photo: "irfan_photo_white_bg.jpg (Demo)" },
      createdAt: "2026-12-20"
    }
  ],

  initialEnquiries: [
    {
      id: "ENQ-901",
      name: "Salma Begum",
      phone: "+91 98402 88991",
      city: "Coimbatore / Chennai",
      pkg: "Senior Assisted Umrah — 12 Days",
      travellers: 3,
      month: "February 2027",
      lang: "Tamil",
      message: "Looking for wheelchair support for my mother and Tamil-speaking group leader.",
      createdAt: "2026-12-27"
    }
  ]
};
