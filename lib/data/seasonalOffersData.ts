import { JAIPUR_GUEST_HERO } from './clientPhotosData';

// Festival and seasonal 2027 offers (/offers/<slug>), listed on the /offers hub.
// Owner policy: no prices, currency amounts, discounts, reviews or awards. Every trip is quoted
// individually and confirmed in writing. Festival dates follow the Hindu lunar calendar, so pages
// give the month and say exact dates are confirmed on enquiry.
// `perks` must only list extras the owner will actually honour; the perks box is hidden while empty.

export interface SeasonalOffer {
  slug: string;
  /** Card and heading name, e.g. "Holi Festival Tour 2027" */
  name: string;
  /** Short badge, e.g. "Festival of Colours" */
  badge: string;
  /** When it runs, e.g. "March 2027" */
  when: string;
  /** Layout appends " | Satnam Voyages" — keep to 45 characters or fewer */
  seoTitle: string;
  /** 160 characters or fewer */
  metaDescription: string;
  h1: string;
  /** One or two sentences for the hub card */
  summary: string;
  intro: string;
  keywords: string[];
  /** The tour this offer is built on; its photo is the hero unless heroImage is set */
  tourSlug: string;
  heroImage?: string;
  highlights: string[];
  plan: { title: string; text: string }[];
  goodToKnow: string[];
  perks: string[];
  faqs: { q: string; a: string }[];
  relatedTourSlugs: string[];
  waText: string;
}

export const SEASONAL_OFFERS: SeasonalOffer[] = [
  {
    slug: 'holi-festival-tour-2027',
    name: 'Holi Festival Tour 2027',
    badge: 'Festival of Colours',
    when: 'March 2027',
    seoTitle: 'Holi Festival Tour 2027: Mathura & Vrindavan',
    metaDescription:
      'Celebrate Holi 2027 in Mathura and Vrindavan on a private Golden Triangle tour: Delhi, the Taj Mahal and Jaipur with your own car and chauffeur. Free quote.',
    h1: 'Holi Festival Tour 2027: Golden Triangle with Mathura & Vrindavan',
    summary:
      'Play Holi where it began, in Mathura and Vrindavan, then see the Taj Mahal and Jaipur with your own car and chauffeur.',
    intro:
      'Holi, the festival of colours, falls on the full moon of the Hindu month of Phalgun, in March 2027. Nowhere celebrates it like Mathura and Vrindavan, the towns linked to Lord Krishna, where the festivities run for days before Holi itself. This private tour puts you there for the celebrations and adds the Golden Triangle of Delhi, Agra and Jaipur, with one car and chauffeur from airport pickup to airport drop.',
    keywords: ['holi festival tour 2027', 'holi in mathura vrindavan', 'holi tour india', 'holi golden triangle tour'],
    tourSlug: 'golden-triangle-mathura-vrindavan-tour',
    highlights: [
      'Holi celebrations in Mathura and Vrindavan, including the temple festivities in the days before Holi',
      'Taj Mahal and Agra Fort, an easy drive from Mathura',
      'Jaipur’s Amber Fort, City Palace and old bazaars',
      'Your own car and English-speaking chauffeur for the whole trip',
    ],
    plan: [
      { title: 'Arrive in Delhi', text: 'Airport pickup and a first look at Old and New Delhi at your own pace.' },
      { title: 'Mathura & Vrindavan', text: 'Drive to Krishna’s country for the Holi celebrations. We time this around the festival dates you travel on.' },
      { title: 'Agra', text: 'The Taj Mahal at sunrise and Agra Fort. The Taj is closed on Fridays, so we plan around it.' },
      { title: 'Jaipur', text: 'Amber Fort, the City Palace and the bazaars of the Pink City, then back to Delhi for your flight.' },
    ],
    goodToKnow: [
      'Hotels in Mathura, Vrindavan and Agra fill up around Holi, so enquire early.',
      'Wear old clothes you don’t mind staining, and keep phones in a zip bag.',
      'The crowds at temple celebrations are big and lively. Your chauffeur knows where to park and when to leave.',
      'Exact festival dates follow the lunar calendar. We confirm them when you enquire.',
    ],
    perks: [],
    faqs: [
      {
        q: 'When is Holi in 2027?',
        a: 'Holi falls on the full moon of Phalgun, in March 2027. The celebrations in Mathura and Vrindavan start several days earlier. We confirm the exact dates for your trip when you enquire.',
      },
      {
        q: 'Is Holi safe for foreign travellers?',
        a: 'Most visitors love it. Go with a group or with your guide, wear old clothes, protect your eyes and phone, and step away from crowds whenever you want. Your chauffeur stays close by.',
      },
      {
        q: 'Can I see Holi and the Taj Mahal on the same trip?',
        a: 'Yes. Mathura is about an hour from Agra, so the Taj Mahal fits easily before or after the Holi celebrations.',
      },
    ],
    relatedTourSlugs: ['golden-triangle-mathura-vrindavan-tour', 'golden-triangle-tour', 'golden-triangle-tour-5-days'],
    waText: 'Hello Satnam Voyages, I would like a quote for the Holi Festival Tour 2027. Travel dates: __ , travellers: __ .',
  },
  {
    slug: 'international-yoga-festival-rishikesh-2027',
    name: 'Yoga Festival Tour, Rishikesh 2027',
    badge: 'Yoga & Ganga Aarti',
    when: 'March 2027',
    seoTitle: 'Rishikesh Yoga Festival Tour 2027',
    metaDescription:
      'Join the International Yoga Festival in Rishikesh in March 2027 with a private car and driver from Delhi, plus Haridwar’s Ganga Aarti. Free quote.',
    h1: 'International Yoga Festival Tour 2027: Rishikesh & Haridwar',
    summary: 'Spend a week of yoga by the Ganges at Rishikesh’s International Yoga Festival, with a private car from Delhi.',
    intro:
      'Every March, Rishikesh hosts the International Yoga Festival, a week of classes, talks and evening Ganga Aarti on the banks of the river. We drive you from Delhi in your own car, stop at Haridwar for the evening aarti, and leave you free to join the sessions you choose.',
    keywords: ['international yoga festival rishikesh 2027', 'rishikesh yoga tour', 'yoga holiday india 2027'],
    tourSlug: 'rishikesh-haridwar-tour',
    highlights: [
      'The International Yoga Festival in Rishikesh, held each March',
      'Evening Ganga Aarti at Haridwar’s Har Ki Pauri',
      'Laxman Jhula, the riverside ashrams and cafés of Rishikesh',
      'Private car and driver from Delhi and back',
    ],
    plan: [
      { title: 'Delhi to Haridwar', text: 'Drive north from Delhi and reach Haridwar in time for the evening Ganga Aarti.' },
      { title: 'Rishikesh', text: 'Settle in near the festival venue. Join the yoga sessions, talks and meditation you choose.' },
      { title: 'Free days by the river', text: 'Your driver is on hand for trips to temples, waterfalls or cafés between sessions.' },
      { title: 'Back to Delhi', text: 'Return to Delhi or straight to the airport for your flight.' },
    ],
    goodToKnow: [
      'The festival is run by its organisers. Book your festival pass directly with them; we handle the travel.',
      'March days in Rishikesh are warm and the evenings cool, so bring a light layer.',
      'Rishikesh is a vegetarian, alcohol-free town.',
    ],
    perks: [],
    faqs: [
      {
        q: 'When is the International Yoga Festival in 2027?',
        a: 'It is usually held in the first week of March. The organisers set the dates each year, and we plan your travel around them.',
      },
      {
        q: 'How long is the drive from Delhi to Rishikesh?',
        a: 'Usually 6 to 7 hours by road, depending on traffic. We start early and can stop at Haridwar on the way.',
      },
    ],
    relatedTourSlugs: ['rishikesh-haridwar-tour', 'rishikesh-haridwar-mussoorie-tour', 'rishikesh-mussoorie-tour'],
    waText: 'Hello Satnam Voyages, I would like a quote for the Rishikesh Yoga Festival Tour 2027. Travel dates: __ , travellers: __ .',
  },
  {
    slug: 'summer-himalaya-tour-2027',
    name: 'Summer in the Himalayas 2027',
    badge: 'Escape the heat',
    when: 'April to June 2027',
    seoTitle: 'Shimla Manali Summer Tour 2027',
    metaDescription:
      'Escape India’s summer heat on a private Shimla and Manali tour in 2027: mountain roads, apple orchards and snow at high passes. Car and driver from Delhi.',
    h1: 'Summer in the Himalayas 2027: Shimla & Manali by Private Car',
    summary: 'Swap the plains’ summer heat for cool mountain air in Shimla and Manali, with a hill-trained driver from Delhi.',
    intro:
      'From April to June, when Delhi and Rajasthan are at their hottest, the Himachal hills are at their best. Shimla’s colonial Mall Road, the pine forests of Kufri and Manali’s river valley are cool and green, and the high passes above Manali open for snow. Your driver knows the mountain roads, so you can enjoy the views.',
    keywords: ['shimla manali summer tour 2027', 'himachal tour from delhi', 'summer holiday india 2027'],
    tourSlug: 'shimla-manali-tour',
    highlights: [
      'Shimla’s Mall Road and the Ridge',
      'Manali, Old Manali and the Solang Valley',
      'Snow at the high passes, where open and permitted',
      'A driver experienced on mountain roads',
    ],
    plan: [
      { title: 'Delhi to Shimla', text: 'Drive up from the plains into the hills.' },
      { title: 'Shimla & Kufri', text: 'Mall Road, the Ridge and the forests around Kufri.' },
      { title: 'Shimla to Manali', text: 'A scenic drive along the Beas river valley.' },
      { title: 'Manali & Solang', text: 'Hadimba Temple, Old Manali and the Solang Valley; the high passes when they are open.' },
      { title: 'Back to Delhi', text: 'Drive back, or fly from Chandigarh to save time.' },
    ],
    goodToKnow: [
      'High passes such as Rohtang open when snow clears and need a permit; we arrange it when they are open.',
      'May and June are the busiest months in the hills, so enquire early.',
      'Bring a warm layer: mountain evenings are cool even in summer.',
    ],
    perks: [],
    faqs: [
      {
        q: 'Is Rohtang Pass open in summer?',
        a: 'It usually opens once the snow is cleared, often in May or June, and needs a permit with a daily limit on vehicles. We check the status and arrange the permit for your dates.',
      },
      {
        q: 'Can families with children do this tour?',
        a: 'Yes. We plan shorter driving days and stops for children, and can provide a larger car or Tempo Traveller.',
      },
    ],
    relatedTourSlugs: ['shimla-manali-tour', 'shimla-manali-kasol-tour', 'manali-kasol-manikaran-tour'],
    waText: 'Hello Satnam Voyages, I would like a quote for the Summer in the Himalayas 2027 tour. Travel dates: __ , travellers: __ .',
  },
  {
    slug: 'diwali-tour-2027',
    name: 'Diwali Tour 2027',
    badge: 'Festival of Lights',
    when: 'October–November 2027',
    seoTitle: 'Diwali Tour 2027: Golden Triangle',
    metaDescription:
      'See Diwali 2027 in India: lit-up Jaipur bazaars, the Taj Mahal and Delhi on a private Golden Triangle tour with your own car and chauffeur. Free quote.',
    h1: 'Diwali Tour 2027: Golden Triangle Festival of Lights',
    summary: 'See Jaipur’s bazaars lit up for Diwali, plus Delhi and the Taj Mahal, on a private Golden Triangle tour.',
    intro:
      'Diwali, the festival of lights, falls on the new moon of the month of Kartik, in late October or early November 2027. Homes, temples and markets glow with oil lamps and lights, and Jaipur’s old city bazaars are among the most beautiful sights of the year. This private Golden Triangle tour times your Jaipur stay for the festival.',
    keywords: ['diwali tour 2027', 'diwali in jaipur', 'diwali india tour', 'festival of lights tour india'],
    tourSlug: 'golden-triangle-tour',
    heroImage: JAIPUR_GUEST_HERO,
    highlights: [
      'Jaipur’s old city bazaars decorated for Diwali',
      'The Taj Mahal and Agra Fort',
      'Old Delhi’s markets in festival season',
      'Your own car and chauffeur from airport to airport',
    ],
    plan: [
      { title: 'Arrive in Delhi', text: 'Airport pickup and Delhi sightseeing, with festival markets in full swing.' },
      { title: 'Agra', text: 'The Taj Mahal at sunrise and Agra Fort. The Taj is closed on Fridays, so we plan around it.' },
      { title: 'Jaipur for Diwali', text: 'Amber Fort and the City Palace by day; the lit-up bazaars on Diwali evening.' },
      { title: 'Back to Delhi', text: 'Drive back for your flight home.' },
    ],
    goodToKnow: [
      'Diwali is a family holiday in India: some shops close on the day itself, and trains and hotels are busy.',
      'Fireworks are loud and late on Diwali night. Ask us for a quieter hotel if you prefer.',
      'Air quality in Delhi can be poor in November; we keep your Delhi time short if you wish.',
      'Exact festival dates follow the lunar calendar. We confirm them when you enquire.',
    ],
    perks: [],
    faqs: [
      {
        q: 'When is Diwali in 2027?',
        a: 'Diwali falls on the new moon of Kartik, in late October or early November 2027. We confirm the exact date when you enquire and plan the tour around it.',
      },
      {
        q: 'Where is the best place to see Diwali on the Golden Triangle?',
        a: 'Jaipur. Its old city bazaars are decorated with lights for the festival, and the evening walk through them is a highlight.',
      },
    ],
    relatedTourSlugs: ['golden-triangle-tour', 'golden-triangle-tour-5-days', 'jaipur-2-day-tour-from-delhi'],
    waText: 'Hello Satnam Voyages, I would like a quote for the Diwali Tour 2027. Travel dates: __ , travellers: __ .',
  },
  {
    slug: 'pushkar-camel-fair-tour-2027',
    name: 'Pushkar Camel Fair Tour 2027',
    badge: 'Rajasthan’s great fair',
    when: 'November 2027',
    seoTitle: 'Pushkar Camel Fair Tour 2027',
    metaDescription:
      'Visit the Pushkar Camel Fair in November 2027 on a private Golden Triangle tour: camels, folk music and the holy lake, with your own car and chauffeur.',
    h1: 'Pushkar Camel Fair Tour 2027: Golden Triangle with Pushkar',
    summary: 'Camel traders, folk music and the holy lake at the Pushkar Fair, with the Golden Triangle on the same private trip.',
    intro:
      'Each November, thousands of camel and livestock traders gather on the dunes outside Pushkar for one of the world’s great fairs, which ends on the full moon of Kartik with a holy dip in Pushkar Lake. This private tour adds Pushkar to Delhi, Agra and Jaipur, with one car and chauffeur throughout.',
    keywords: ['pushkar camel fair 2027', 'pushkar fair tour', 'pushkar mela 2027', 'golden triangle pushkar tour'],
    tourSlug: 'golden-triangle-pushkar-tour',
    highlights: [
      'The camel and livestock fair on the Pushkar dunes',
      'Pushkar Lake, its ghats and the Brahma Temple',
      'The Taj Mahal and Jaipur’s forts and palaces',
      'Your own car and chauffeur for the whole trip',
    ],
    plan: [
      { title: 'Arrive in Delhi', text: 'Airport pickup and Delhi sightseeing.' },
      { title: 'Agra', text: 'The Taj Mahal at sunrise and Agra Fort.' },
      { title: 'Jaipur', text: 'Amber Fort, the City Palace and Hawa Mahal.' },
      { title: 'Pushkar Fair', text: 'The camel fair on the dunes, the lake ghats at sunset and the fair grounds by night.' },
      { title: 'Back to Delhi', text: 'Drive back for your flight, or continue to Udaipur or Jodhpur.' },
    ],
    goodToKnow: [
      'The camel trading is busiest in the first days of the fair; the last days are more religious and crowded.',
      'Pushkar hotels and tented camps sell out months ahead for fair week.',
      'Pushkar is a holy town: no meat, eggs or alcohol.',
      'Exact fair dates follow the lunar calendar. We confirm them when you enquire.',
    ],
    perks: [],
    faqs: [
      {
        q: 'When is the Pushkar Camel Fair in 2027?',
        a: 'The fair runs for several days in November and ends on the full moon of Kartik. We confirm the 2027 dates when you enquire.',
      },
      {
        q: 'Which days of the fair are best?',
        a: 'Come in the first days to see the camel trading at its busiest. The final days centre on the holy dip in the lake and are very crowded.',
      },
    ],
    relatedTourSlugs: ['golden-triangle-pushkar-tour', 'rajasthan-heritage-tour', 'rajasthan-tour-by-car-and-driver'],
    waText: 'Hello Satnam Voyages, I would like a quote for the Pushkar Camel Fair Tour 2027. Travel dates: __ , travellers: __ .',
  },
  {
    slug: 'winter-rajasthan-desert-tour-2027',
    name: 'Winter Rajasthan Desert Tour 2027',
    badge: 'Best weather of the year',
    when: 'December 2027 – February 2028',
    seoTitle: 'Winter Rajasthan Desert Tour 2027',
    metaDescription:
      'Tour Rajasthan in the cool winter of 2027: Jaipur, blue Jodhpur and golden Jaisalmer with a desert night on the dunes. Private car and driver. Free quote.',
    h1: 'Winter Rajasthan Desert Tour 2027: Jaipur, Jodhpur & Jaisalmer',
    summary: 'Winter is Rajasthan’s best season: forts, blue Jodhpur and a night on the Jaisalmer dunes in cool, sunny weather.',
    intro:
      'Rajasthan’s winters are sunny and pleasant by day, which makes December to February the most comfortable time to see the desert. This private tour takes you from Jaipur to blue Jodhpur and on to golden Jaisalmer, with a camel ride and a night under the stars on the dunes.',
    keywords: ['winter rajasthan tour 2027', 'jaisalmer desert tour', 'rajasthan desert safari tour', 'jaipur jodhpur jaisalmer tour'],
    tourSlug: 'jaipur-jodhpur-jaisalmer-tour',
    highlights: [
      'Jaipur’s Amber Fort and City Palace',
      'Mehrangarh Fort above the blue city of Jodhpur',
      'Jaisalmer’s golden fort and havelis',
      'A camel ride and evening on the Thar Desert dunes',
    ],
    plan: [
      { title: 'Jaipur', text: 'Amber Fort, the City Palace and the Pink City’s bazaars.' },
      { title: 'Jodhpur', text: 'Mehrangarh Fort and the blue lanes of the old city.' },
      { title: 'Jaisalmer', text: 'The living fort, Patwon ki Haveli and Gadisar Lake.' },
      { title: 'Desert night', text: 'A camel ride on the dunes at sunset and a night at a desert camp.' },
      { title: 'Onward', text: 'Drive back, or fly out of Jodhpur or Jaisalmer.' },
    ],
    goodToKnow: [
      'Desert nights in winter are cold, close to freezing in January. Bring warm clothes.',
      'Christmas and New Year are the busiest weeks; enquire early for those dates.',
      'Jaisalmer’s Desert Festival is usually held in February. Ask us to plan around it.',
    ],
    perks: [],
    faqs: [
      {
        q: 'What is the weather like in Rajasthan in winter?',
        a: 'Days are sunny and pleasant, usually in the low to mid 20s °C. Nights are cold, especially in the desert, where they can drop close to freezing in January.',
      },
      {
        q: 'Can we add Udaipur?',
        a: 'Yes. Udaipur fits well after Jodhpur, with a stop at the Ranakpur Jain temple on the way. Tell us how many days you have.',
      },
    ],
    relatedTourSlugs: ['jaipur-jodhpur-jaisalmer-tour', 'rajasthan-heritage-tour', 'luxury-rajasthan-tour'],
    waText: 'Hello Satnam Voyages, I would like a quote for the Winter Rajasthan Desert Tour 2027. Travel dates: __ , travellers: __ .',
  },
];

export function getSeasonalOffer(slug: string): SeasonalOffer | undefined {
  return SEASONAL_OFFERS.find((o) => o.slug === slug);
}
