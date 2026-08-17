export interface RetailerVenue {
  id: string;
  name: string;
  type: 'Luxury Boutique Cellar' | '5-Star Hotel & Heritage Bar' | 'Airport Duty Free';
  city: string;
  state: string;
  address: string;
  phone: string;
  timings: string;
  featuredSpirits: string[];
  googleMapsQuery: string;
}

export const RETAILER_VENUES: RetailerVenue[] = [
  // Bengaluru
  {
    id: 'blr-1',
    name: 'Tonique Luxury Cellars',
    type: 'Luxury Boutique Cellar',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: 'Kasturba Road, Opp. Cubbon Park / Lavelle Road',
    phone: '+91 80 4965 2200',
    timings: '10:00 AM – 10:30 PM',
    featuredSpirits: ['STSP Himalayan Cask Single Malt', 'STSP Nilgiri Botanical Gin', 'STSP Goa Solera Dark Rum'],
    googleMapsQuery: 'Tonique Kasturba Road Bengaluru'
  },
  {
    id: 'blr-2',
    name: 'The Library Bar at The Leela Palace',
    type: '5-Star Hotel & Heritage Bar',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: '23, HAL Old Airport Road, Kodihalli',
    phone: '+91 80 2521 1234',
    timings: '05:00 PM – 01:00 AM',
    featuredSpirits: ['STSP Sovereign Royal Reserve Single Malt', 'STSP Himalayan Cask Single Malt'],
    googleMapsQuery: 'The Leela Palace Bengaluru Library Bar'
  },
  {
    id: 'blr-3',
    name: 'Bengaluru Kempegowda T2 International Duty Free',
    type: 'Airport Duty Free',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: 'Terminal 2 Departures & Arrivals, BLR Airport',
    phone: '+91 80 6678 2400',
    timings: '24 Hours Open',
    featuredSpirits: ['STSP Sovereign Royal Reserve Single Malt', 'STSP Nilgiri Botanical Gin', 'STSP Sikkim Glacial Craft Vodka'],
    googleMapsQuery: 'Kempegowda International Airport Terminal 2 Duty Free'
  },

  // Mumbai
  {
    id: 'mum-1',
    name: 'La Cave Fine Spirits & Wines',
    type: 'Luxury Boutique Cellar',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Palladium Mall, Senapati Bapat Marg, Lower Parel',
    phone: '+91 22 6662 8844',
    timings: '11:00 AM – 10:00 PM',
    featuredSpirits: ['STSP Himalayan Cask Single Malt', 'STSP Nilgiri Botanical Gin', 'STSP Deccan Reserve Vintage Brandy'],
    googleMapsQuery: 'Palladium Mall Lower Parel Mumbai'
  },
  {
    id: 'mum-2',
    name: 'Harbour Bar at The Taj Mahal Palace',
    type: '5-Star Hotel & Heritage Bar',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Apollo Bunder, Colaba, Mumbai 400001',
    phone: '+91 22 6665 3366',
    timings: '04:00 PM – 01:30 AM',
    featuredSpirits: ['STSP Sovereign Royal Reserve Single Malt', 'STSP Nilgiri Botanical Gin', 'STSP Goa Solera Dark Rum'],
    googleMapsQuery: 'The Taj Mahal Palace Colaba Mumbai Harbour Bar'
  },
  {
    id: 'mum-3',
    name: 'Mumbai CSMIA T2 International Duty Free',
    type: 'Airport Duty Free',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Chhatrapati Shivaji Maharaj T2 International Departures',
    phone: '+91 22 6685 1098',
    timings: '24 Hours Open',
    featuredSpirits: ['STSP Sovereign Royal Reserve Single Malt', 'STSP Himalayan Cask Single Malt', 'STSP Goa Solera Dark Rum'],
    googleMapsQuery: 'Mumbai T2 Duty Free Departures'
  },

  // New Delhi & NCR
  {
    id: 'del-1',
    name: 'Tonique Experience Centre & Boutique',
    type: 'Luxury Boutique Cellar',
    city: 'Delhi NCR',
    state: 'Haryana / Delhi',
    address: 'Golf Course Road, Sector 54, Gurugram',
    phone: '+91 124 489 9100',
    timings: '10:00 AM – 11:00 PM',
    featuredSpirits: ['STSP Himalayan Cask Single Malt', 'STSP Nilgiri Botanical Gin', 'STSP Sikkim Glacial Craft Vodka'],
    googleMapsQuery: 'Tonique Golf Course Road Gurugram'
  },
  {
    id: 'del-2',
    name: '1911 Bar at The Imperial Hotel',
    type: '5-Star Hotel & Heritage Bar',
    city: 'Delhi NCR',
    state: 'Delhi',
    address: 'Janpath Lane, Connaught Place, New Delhi',
    phone: '+91 11 2334 1234',
    timings: '12:00 PM – 12:30 AM',
    featuredSpirits: ['STSP Sovereign Royal Reserve Single Malt', 'STSP Himalayan Cask Single Malt'],
    googleMapsQuery: 'The Imperial Janpath New Delhi 1911 Bar'
  },
  {
    id: 'del-3',
    name: 'Delhi IGI Airport Terminal 3 Duty Free',
    type: 'Airport Duty Free',
    city: 'Delhi NCR',
    state: 'Delhi',
    address: 'T3 International Departures & Arrivals, Indira Gandhi Airport',
    phone: '+91 11 4963 8000',
    timings: '24 Hours Open',
    featuredSpirits: ['STSP Sovereign Royal Reserve Single Malt', 'STSP Nilgiri Botanical Gin', 'STSP Deccan Reserve Vintage Brandy'],
    googleMapsQuery: 'Delhi Airport Terminal 3 Duty Free'
  },

  // Goa
  {
    id: 'goa-1',
    name: 'The Vault Boutique & Tasting Parlour',
    type: 'Luxury Boutique Cellar',
    city: 'Goa',
    state: 'Goa',
    address: 'Fontainhas Latin Quarter, Panaji, Goa 403001',
    phone: '+91 832 242 1990',
    timings: '11:00 AM – 10:00 PM',
    featuredSpirits: ['STSP Goa Solera Dark Rum', 'STSP Nilgiri Botanical Gin', 'STSP Himalayan Cask Single Malt'],
    googleMapsQuery: 'Fontainhas Panaji Goa'
  },
  {
    id: 'goa-2',
    name: 'Living Room Lounge at W Goa',
    type: '5-Star Hotel & Heritage Bar',
    city: 'Goa',
    state: 'Goa',
    address: 'Vagator Beach, Bardez, Goa 403509',
    phone: '+91 832 671 8888',
    timings: '04:00 PM – 02:00 AM',
    featuredSpirits: ['STSP Goa Solera Dark Rum', 'STSP Nilgiri Botanical Gin', 'STSP Sikkim Glacial Craft Vodka'],
    googleMapsQuery: 'W Goa Vagator Beach'
  },

  // Hyderabad
  {
    id: 'hyd-1',
    name: 'Tonique Signature Cellar',
    type: 'Luxury Boutique Cellar',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Road No. 36, Jubilee Hills, Hyderabad',
    phone: '+91 40 2355 8899',
    timings: '10:00 AM – 11:00 PM',
    featuredSpirits: ['STSP Himalayan Cask Single Malt', 'STSP Deccan Reserve Vintage Brandy', 'STSP Nilgiri Botanical Gin'],
    googleMapsQuery: 'Tonique Jubilee Hills Hyderabad'
  },
  {
    id: 'hyd-2',
    name: 'The Jade Room at Taj Falaknuma Palace',
    type: '5-Star Hotel & Heritage Bar',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Engine Bowli, Falaknuma, Hyderabad',
    phone: '+91 40 6629 8585',
    timings: '06:00 PM – 12:00 AM',
    featuredSpirits: ['STSP Sovereign Royal Reserve Single Malt', 'STSP Deccan Reserve Vintage Brandy'],
    googleMapsQuery: 'Taj Falaknuma Palace Hyderabad'
  }
];
