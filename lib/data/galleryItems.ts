export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'forts' | 'himalayas' | 'spiritual' | 'fleet';
  categoryLabel: string;
  image: string;
  caption: string;
  tourSlug?: string;
  tourName?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Taj Mahal at Sunrise',
    location: 'Agra, Uttar Pradesh',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=75',
    caption: 'Pure white Makrana marble reflecting the golden sunrise hues over the Yamuna River.',
    tourSlug: 'golden-triangle-tour',
    tourName: 'Golden Triangle Tour'
  },
  {
    id: 'gal-2',
    title: 'Hawa Mahal — Palace of Winds',
    location: 'Jaipur, Rajasthan',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1706961121783-4ae6c933983a?auto=format&fit=crop&w=1000&q=75',
    caption: '953 latticework honeycomb windows carved from pink and red sandstone in the heart of the Pink City.',
    tourSlug: 'same-day-delhi-jaipur-tour',
    tourName: 'Same Day Delhi • Jaipur Tour'
  },
  {
    id: 'gal-3',
    title: 'Amber Fort & Maota Lake',
    location: 'Jaipur, Rajasthan',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1649073868642-bcbbd06239d8?auto=format&fit=crop&w=1000&q=75',
    caption: 'Majestic Rajput hilltop citadel overlooking serene waters, featuring mirror-mosaic Sheesh Mahal.',
    tourSlug: 'delhi-agra-jaipur-udaipur-tour',
    tourName: 'Delhi • Agra • Jaipur • Udaipur Tour'
  },
  {
    id: 'gal-4',
    title: 'Lake Palace on Lake Pichola',
    location: 'Udaipur, Rajasthan',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1703092289078-ff03b771237c?auto=format&fit=crop&w=1000&q=75',
    caption: 'The Venice of the East bathed in afternoon Mediterranean-like golden glow over tranquil royal waters.',
    tourSlug: 'jaipur-jodhpur-udaipur-tour',
    tourName: 'Jaipur • Jodhpur • Udaipur Tour'
  },
  {
    id: 'gal-5',
    title: 'Mehrangarh Fort & The Blue City',
    location: 'Jodhpur, Rajasthan',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1566873535350-a3f5d4a804b7?auto=format&fit=crop&w=1000&q=75',
    caption: 'Towering 400 feet above the cobalt blue rooftops of Jodhpur, guarding centuries of Marwar valour.',
    tourSlug: 'jaipur-jodhpur-jaisalmer-tour',
    tourName: 'Jaipur • Jodhpur • Jaisalmer Tour'
  },
  {
    id: 'gal-6',
    title: 'Golden Sand Dunes & Desert Safari',
    location: 'Jaisalmer, Thar Desert',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1697464025977-cde058cfce42?auto=format&fit=crop&w=1000&q=75',
    caption: 'Sunset camel caravans sweeping across the shimmering undulating ripples of Sam Sand Dunes.',
    tourSlug: 'rajasthan-heritage-tour',
    tourName: 'Rajasthan Heritage Tour'
  },
  {
    id: 'gal-7',
    title: 'Snow Peaks of Solang & Rohtang',
    location: 'Manali, Himachal Pradesh',
    category: 'himalayas',
    categoryLabel: 'Himalayas & Alpine',
    image: 'https://images.unsplash.com/photo-1563630257272-e43377f07482?auto=format&fit=crop&w=1000&q=75',
    caption: 'Crisp alpine air, pine-scented mountain valleys, and snow-draped Pir Panjal ranges.',
    tourSlug: 'shimla-manali-tour',
    tourName: 'Shimla • Manali Tour'
  },
  {
    id: 'gal-8',
    title: 'Kasol & The Parvati River Rapids',
    location: 'Parvati Valley, Himachal Pradesh',
    category: 'himalayas',
    categoryLabel: 'Himalayas & Alpine',
    image: 'https://images.unsplash.com/photo-1652501834567-937de29c4533?auto=format&fit=crop&w=1000&q=75',
    caption: 'Turquoise glacial waters rushing through deodar forests in India’s serene bohemian mountain sanctuary.',
    tourSlug: 'shimla-manali-kasol-tour',
    tourName: 'Shimla • Manali • Kasol Tour'
  },
  {
    id: 'gal-9',
    title: 'Manikaran Sahib Sacred Hot Springs',
    location: 'Kullu, Himachal Pradesh',
    category: 'himalayas',
    categoryLabel: 'Himalayas & Alpine',
    image: 'https://images.unsplash.com/photo-1588500957263-d39151ba1a2b?auto=format&fit=crop&w=1000&q=75',
    caption: 'Centuries-old geothermal mineral springs revered in Sikh and Hindu pilgrimage traditions.',
    tourSlug: 'manali-kasol-manikaran-tour',
    tourName: 'Manali • Kasol • Manikaran Tour'
  },
  {
    id: 'gal-10',
    title: 'Har Ki Pauri Ghat on the Ganges',
    location: 'Haridwar, Uttarakhand',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Sacred',
    image: 'https://images.unsplash.com/photo-1511754863001-18d44abd0a93?auto=format&fit=crop&w=1000&q=75',
    caption: 'Pilgrims gather at this riverside ghat through the day, and for the Ganga Aarti at dusk.',
    tourSlug: 'rishikesh-haridwar-tour',
    tourName: 'Rishikesh • Haridwar Tour'
  },
  {
    id: 'gal-11',
    title: 'Riverside Temples of Rishikesh',
    location: 'Rishikesh, Uttarakhand',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Sacred',
    image: 'https://images.unsplash.com/photo-1712510817140-917938f92e5b?auto=format&fit=crop&w=1000&q=75',
    caption: 'The tranquil foothills of the Garhwal Himalayas where river spirituality meets world meditation.',
    tourSlug: 'rishikesh-haridwar-mussoorie-tour',
    tourName: 'Rishikesh • Haridwar • Mussoorie Tour'
  },
  {
    id: 'gal-12',
    title: 'UNESCO Temples of Khajuraho & Orchha',
    location: 'Madhya Pradesh',
    category: 'spiritual',
    categoryLabel: 'Spiritual & Sacred',
    image: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1000&q=75',
    caption: 'Intricately sculptured sandstone nagara temples and medieval riverside palaces of Orchha.',
    tourSlug: 'gwalior-orchha-khajuraho-tour',
    tourName: 'Gwalior • Orchha • Khajuraho Tour'
  },
  {
    id: 'gal-13',
    title: 'Our Own Tempo Traveller',
    location: 'On tour in North India',
    category: 'fleet',
    categoryLabel: 'Chauffeur Fleet',
    image: '/client/client-new-6.jpeg',
    caption: 'Our Force Urbania, parked on a forest road during a trip with an English-speaking driver.',
    tourSlug: 'cabs',
    tourName: 'Outstation Cabs Fleet'
  },
  {
    id: 'gal-14',
    title: 'Royal Bengal Tiger Safari',
    location: 'Ranthambore National Park, Rajasthan',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=75',
    caption: 'Open-top 4x4 safari tracking elusive wild Bengal tigers beneath the ancient Ranthambore Fort ruins.',
    tourSlug: 'golden-triangle-ranthambore',
    tourName: 'Golden Triangle + Ranthambore'
  },
  {
    id: 'gal-15',
    title: 'Humayun’s Tomb & Mughal Gardens',
    location: 'New Delhi',
    category: 'forts',
    categoryLabel: 'Royal Forts & Palaces',
    image: 'https://images.unsplash.com/photo-1609670289875-590e8ec05c88?auto=format&fit=crop&w=1000&q=75',
    caption: 'The red sandstone precursor to the Taj Mahal framed by symmetrical Mughal charbagh water channels.',
    tourSlug: 'delhi-sightseeing-old-and-new',
    tourName: 'Delhi Sightseeing Old and New'
  },
  {
    id: 'gal-16',
    title: 'Misty Ridges of Mussoorie',
    location: 'Mussoorie, Uttarakhand',
    category: 'himalayas',
    categoryLabel: 'Himalayas & Alpine',
    image: 'https://images.unsplash.com/photo-1690702812077-cc5b8ee88b01?auto=format&fit=crop&w=1000&q=75',
    caption: 'The Queen of Hills overlooking the Doon Valley and Shivalik mountain ranges under warm sunset skies.',
    tourSlug: 'rishikesh-mussoorie-tour',
    tourName: 'Rishikesh • Mussoorie Tour'
  }
];
