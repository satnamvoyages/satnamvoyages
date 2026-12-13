// One photo per place. Every photo below was opened and checked against its label
// on 13 Dec 2026. Look at a photo before adding it: ids alone do not tell you the
// place, and earlier ones showed Japan, Kashmir and tropical beaches.

export const ITINERARY_DAY_PHOTOS = {
  tajMahal: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80', // Taj Mahal and reflecting pool
  tajSunrise: 'https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=800&q=80', // Taj Mahal, pink sky
  indiaGate: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80', // India Gate, Delhi
  humayun: 'https://images.unsplash.com/photo-1609670289875-590e8ec05c88?auto=format&fit=crop&w=800&q=80', // Humayun's Tomb, Delhi
  amber: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=800&q=80', // Amber Fort above Maota Lake, Jaipur
  hawa: 'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=800&q=80', // Hawa Mahal, Jaipur
  mehrangarh: 'https://images.unsplash.com/photo-1566873535350-a3f5d4a804b7?auto=format&fit=crop&w=800&q=80', // Mehrangarh Fort, Jodhpur
  gadisar: 'https://images.unsplash.com/photo-1600871215197-c68059ada01a?auto=format&fit=crop&w=800&q=80', // Gadisar Lake, Jaisalmer
  dunes: 'https://images.unsplash.com/photo-1697464025977-cde058cfce42?auto=format&fit=crop&w=800&q=80', // Camel on Thar Desert dunes
  lakePalace: 'https://images.unsplash.com/photo-1633702738734-443da2c18f3c?auto=format&fit=crop&w=800&q=80', // Lake Palace on Lake Pichola, Udaipur
  tiger: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80', // Bengal tiger
  shimla: 'https://images.unsplash.com/photo-1641735735000-c9719ac2740b?auto=format&fit=crop&w=800&q=80', // Christ Church, Shimla
  manali: 'https://images.unsplash.com/photo-1706696435436-200ba23cda35?auto=format&fit=crop&w=800&q=80', // Manali valley
  kasol: 'https://images.unsplash.com/photo-1652501834567-937de29c4533?auto=format&fit=crop&w=800&q=80', // River in the Parvati Valley
  manikaran: 'https://images.unsplash.com/photo-1588500957263-d39151ba1a2b?auto=format&fit=crop&w=800&q=80', // Manikaran hot springs
  rishikesh: 'https://images.unsplash.com/photo-1650341259809-9314b0de9268?auto=format&fit=crop&w=800&q=80', // Temple on the Ganges, Rishikesh
  haridwar: 'https://images.unsplash.com/photo-1511754863001-18d44abd0a93?auto=format&fit=crop&w=800&q=80', // Har Ki Pauri, Haridwar
  mussoorie: 'https://images.unsplash.com/photo-1690702812077-cc5b8ee88b01?auto=format&fit=crop&w=800&q=80', // Hills near Mussoorie
  gwalior: 'https://images.unsplash.com/photo-1643269877099-ea5393b80320?auto=format&fit=crop&w=800&q=80', // Man Singh Palace, Gwalior Fort
  khajuraho: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=800&q=80', // Temple at Khajuraho
  ranakpur: '/client/client(22).jpeg', // our guests at the Ranakpur Jain temple
  oldDelhi: '/client/client-new-14.jpeg', // our guests on rickshaws outside Jama Masjid
  onTheRoad: '/client/client-new-6.jpeg', // our own vehicle: for places we have no correct photo of
} as const;

type Place = keyof typeof ITINERARY_DAY_PHOTOS;

// First match wins, so specific places come before the cities that contain them.
const RULES: [RegExp, Place][] = [
  [/taj mahal/, 'tajMahal'],
  [/ranakpur/, 'ranakpur'],
  [/mehrangarh/, 'mehrangarh'],
  [/khajuraho (world|departure)|to khajuraho/, 'khajuraho'],
  [/gwalior(?! to)/, 'gwalior'],
  [/fatehpur|mathura|vrindavan|varanasi|sarnath|amritsar|wagah|pushkar|ajmer|bikaner(?! to jaisalmer)|mandawa|orchha|jhansi/, 'onTheRoad'],
  [/agra/, 'tajMahal'],
  [/old delhi|chandni chowk|jama masjid/, 'oldDelhi'],
  [/humayun/, 'humayun'],
  [/hawa mahal|city palace.*jaipur|jaipur.*city palace/, 'hawa'],
  [/ranthambore|safari park|tiger/, 'tiger'],
  [/dunes|desert camp|desert safari/, 'dunes'],
  [/jaisalmer/, 'gadisar'],
  [/jodhpur/, 'mehrangarh'],
  [/pichola|udaipur/, 'lakePalace'],
  [/amber|jaipur|nahargarh|jal mahal/, 'amber'],
  [/manikaran/, 'manikaran'],
  [/kasol|parvati/, 'kasol'],
  [/shimla|kufri/, 'shimla'],
  [/manali|solang|rohtang/, 'manali'],
  [/haridwar|har ki pauri/, 'haridwar'],
  [/rishikesh|ganga/, 'rishikesh'],
  [/mussoorie|kempty/, 'mussoorie'],
  [/gwalior/, 'gwalior'],
  [/khajuraho/, 'khajuraho'],
  [/delhi/, 'indiaGate'],
];

export function getPhotoForItineraryDay(location: string, title: string): string {
  // The title names the day's main sight; fall back to the location.
  for (const text of [title.toLowerCase(), location.toLowerCase()]) {
    const rule = RULES.find(([re]) => re.test(text));
    if (rule) return ITINERARY_DAY_PHOTOS[rule[1]];
  }
  return ITINERARY_DAY_PHOTOS.onTheRoad;
}

// Real trip photos that fit any route, used to fill a gallery up to five photos.
const GALLERY_BACKUPS = [
  '/client/client-new-6.jpeg',
  '/client/client(20).jpeg',
  '/client/client-new-9.jpeg',
  '/client/client(5).jpeg',
  '/client/client-new-2.jpeg',
];

export function getBentoGalleryPhotos(primaryImage: string, galleryImages: string[]): string[] {
  const set = new Set<string>([primaryImage, ...galleryImages].filter(Boolean));
  for (const b of GALLERY_BACKUPS) {
    if (set.size >= 5) break;
    set.add(b);
  }
  return Array.from(set);
}
