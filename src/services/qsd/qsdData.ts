export type QsdPage =
  'home' | 'vehicles' | 'detail' | 'compare' | 'contact' | 'dealer' | 'service' | 'factory'

export type VehicleCategory =
  '3W Passenger' | '3W Cargo' | '4W Passenger' | '4W Cargo' | '2W Electric'

export interface VehicleModel {
  id: string
  name: string
  category: VehicleCategory
  description: string
  image: string
  speed: string
  range: string
  seats: string
  specs: Record<string, string>
  highlights: string[]
}

const qsdPngAssets = import.meta.glob('../../assets/img/*.png', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

const qsdWebpAssets = import.meta.glob('../../assets/img/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

const qsdJpgAssets = import.meta.glob('../../assets/img/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

const qsdGifAssets = import.meta.glob('../../assets/img/*.gif', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

const qsdSvgAssets = import.meta.glob('../../assets/icons/*.svg', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

const qsdImgSvgAssets = import.meta.glob('../../assets/img/*.svg', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

export const asset = (name: string) => {
  if (name.endsWith('.png')) return qsdPngAssets[`../../assets/img/${name}`] || ''
  if (name.endsWith('.webp')) return qsdWebpAssets[`../../assets/img/${name}`] || ''
  if (name.endsWith('.jpg')) return qsdJpgAssets[`../../assets/img/${name}`] || ''
  if (name.endsWith('.gif')) return qsdGifAssets[`../../assets/img/${name}`] || ''
  if (name.endsWith('.svg')) {
    return (
      qsdImgSvgAssets[`../../assets/img/${name}`] ||
      qsdSvgAssets[`../../assets/icons/${name}`] ||
      ''
    )
  }
  return ''
}

export const vehicles: VehicleModel[] = [
  {
    id: 'sun-13',
    name: 'QSD-SUN 1+3',
    category: '3W Passenger',
    description: 'Built for everyday passenger routes.',
    image: asset('u77.png'),
    speed: '50-55km/h',
    range: '80-100kms',
    seats: '1+3',
    specs: {
      'Dimension (L-W-H)': '2760*1350*1900 mm',
      'Motor type': 'Permanent Magnet Synchronous Motor',
      'Brake type': 'Front & rear oil drum brakes',
      Battery: '72V120Ah lithium battery',
      'Loading capacity': 'D+3 passengers',
      'Front wheel size': '400-12*1 Steel rim',
      Motor: '72V4000W',
      Tire: '4.00-12*4',
      'Shock absorption': 'U Hydraulic shocker',
      'Top speed (km/h)': '50-55km/h',
      'Endurance mileage': '80-100kms',
      'Climbing ability': '<=20degree',
      'Rear Wheel Size': '400-12*3 Steel rim'
    },
    highlights: [
      'Driver + 3 passenger seating',
      '72V120Ah lithium battery',
      'U hydraulic shock absorber',
      'Front & rear oil drum brakes'
    ]
  },
  {
    id: 'sun-cargo',
    name: 'QSD-SUN Loader',
    category: '3W Cargo',
    description: 'Heavy-duty cargo tricycle for urban & rural haulage.',
    image: asset('sun-cargo.png'),
    speed: '≤50km/h',
    range: '100+kms',
    seats: '1000kgs',
    specs: {
      'Dimension (L-W-H)': '3100*1280*1710mm',
      'Motor type': 'Permanent Magnet Synchronous Motor',
      'Brake type': 'Hydraulic Braking System',
      'Loading capacity': '1000kgs',
      'Front wheel size': '450-10*1',
      Motor: '60V4Kw',
      Tire: 'F:450-10*1  R 450-12*2',
      'Shock absorption': 'Dedicated suspension',
      'Top speed (km/h)': '≤50km/h',
      'Endurance mileage': '100+kmS',
      'Rear Wheel Size': '450-12*2',
      Battery: '60V 100Ah lithium battery',
      'Charge Voltage': '220V,60HZ'
    },
    highlights: [
      '1000kgs loading capacity',
      '60V 100Ah lithium battery',
      'Dedicated suspension',
      'Hydraulic braking system'
    ]
  },
  {
    id: 'raindrop-up12',
    name: 'QSD-Raindrop UP1.2',
    category: '3W Passenger',
    description: 'Spacious passenger tricycle for busy urban shuttle routes.',
    image: asset('detail-raindrop-up12-car-1.png'),
    speed: '45-50km/h',
    range: '≤100km',
    seats: '1+6',
    specs: {
      'Dimensions (L-W-H)': '2700*1000*1800mm',
      'Motor type': 'Permanent Magnet Synchronous Motor',
      'Brake type': 'F&R - drum brake, three brake one time',
      'Seating Capacity': 'Driver + 6 Passengers',
      'Front wheel size': '400-12*1 Iron Rim',
      Motor: '60V 2Kw',
      Tire: '4.00-12 × 4',
      'Top speed (km/h)': '45-50 km/h',
      'Endurance mileage': '≤100km',
      'Rear Wheel Size': '400-12*3 Iron Rim',
      Battery: '72V100Ah LiFe2PO4 lithium battery',
      'Charging Voltage': '220V, 60Hz'
    },
    highlights: [
      'Driver + 6 passenger seating',
      '72V 100Ah lithium battery',
      '15° max climbing grade',
      '45-50km/h top speed'
    ]
  },
  {
    id: 'storm-mini',
    name: 'QSD-Storm Mini 1.1',
    category: '3W Passenger',
    description: 'All-weather passenger tricycle with a fully enclosed cabin.',
    image: asset('detail-storm-mini-car-1.png'),
    speed: '40km/h',
    range: '≤100km',
    seats: '1+3',
    specs: {
      'Dimensions (L-W-H)': '2500*1100*1750mm',
      'Motor type': 'Permanent Magnet Synchronous Motor',
      'Brake type': 'F/R - Oil drum brake',
      'Seating Capacity': 'Driver + 3 Passengers',
      'Front wheel size': '400-12*1 Alloy Rim',
      Motor: '60V 1200w',
      Tire: '400-12*4',
      'Top speed (km/h)': '40 km/h',
      'Endurance mileage': '≤100km',
      'Rear Wheel Size': '400-12*3 Alloy Rim',
      Battery: '48/60V 120Ah lead acid battery',
      'Charging Voltage': '220V, 60Hz'
    },
    highlights: [
      'Driver + 3 passenger seating',
      '60V 120Ah battery',
      'Fully enclosed weatherproof cabin',
      '40km/h top speed'
    ]
  },
  {
    id: 'storm-cargo',
    name: 'QSD-Storm Loader',
    category: '3W Cargo',
    description: 'Fully enclosed all-weather electric cargo tricycle.',
    image: asset('detail-storm-cargo-car-1.png'),
    speed: '≤40km/h',
    range: '100+km',
    seats: '1000kg',
    specs: {
      'Dimensions (L-W-H)': '1800*1300*mm',
      'Motor type': 'Permanent Magnet Synchronous Motor',
      'Brake type': 'Rear drum brake',
      'Loading capacity': '1000kg',
      'Front wheel size': '400-12*1 Steel rim',
      Motor: '72V 2500W',
      Tire: 'F:400-12*1 R:450-12*2',
      'Shock absorption': '43dia front shocker',
      'Top speed (km/h)': '40km/h',
      'Endurance mileage': '100+km',
      'Rear Wheel Size': '450-12*2 Steel rim',
      Battery: '72V 100AH',
      'Charging time': '6-8hours'
    },
    highlights: [
      'Fully enclosed all-weather cabin',
      '72V 2500W motor',
      '1000kg loading capacity',
      '6-8 hours charging time'
    ]
  },
  {
    id: 'cargo-1829',
    name: 'QSD-1.829 Loader',
    category: '3W Cargo',
    description: 'High-side cargo tricycle with sun canopy for bulk goods.',
    image: asset('detail-cargo-1829-car-1.png'),
    speed: '≤40km/h',
    range: '80km',
    seats: '1500kg',
    specs: {
      'Tire (F/R)': '450-12*4',
      'Front suspension': 'Φ43 shock absorber',
      Speedometer: 'LCD meter',
      'Max load capacity': '≤1500kg',
      Differential: '5 hole',
      'Max speed (km/h)': '≤40km/h',
      'Rear cargo outer dimensions (L*W)': '1829mm*1372mm',
      'Brake (F/R)': '180 Drum brake',
      Roof: 'Iron',
      Headlamp: 'LED'
    },
    highlights: [
      '≤1500kg max load capacity',
      '1829mm*1372mm cargo bed',
      'Iron sun canopy',
      'LCD meter and LED headlamp'
    ]
  },
  {
    id: 'qsd-tiger',
    name: 'QSD-Tiger',
    category: '4W Cargo',
    description: 'Heavy-duty enclosed-cab electric cargo four-wheeler.',
    image: asset('detail-qsd-tiger-car-1.png'),
    speed: '≤45km/h',
    range: '50km',
    seats: '2',
    specs: {
      'Dimensions (L-W-H)': '3130 × 1180 × 1670 mm',
      'Motor type': 'Sine Wave',
      'Brake type': 'Hydraulic Brake',
      'Seating Capacity': '2 Passengers',
      'Front wheel size': '450-12 Rim (Front ×2)',
      Motor: '2kW',
      Tire: 'F:450-10*1 R:450-12*2',
      'Shock absorption': 'Hydraulic Shock Absorber',
      'Top speed (km/h)': '≤45km/h',
      'Driving Range': '50 km',
      'Rear Wheel Size': '450-12 Rim (Rear ×2)',
      Battery: '72V 100Ah',
      'Charging Voltage': '220V,60Hz'
    },
    highlights: [
      '72V sine wave motor',
      'Enclosed four-wheeler cabin',
      'Large cargo bed',
      '≤45km/h top speed'
    ]
  },
  {
    id: 'qsd-stone',
    name: 'QSD-Stone',
    category: '4W Cargo',
    description: 'Compact enclosed-cab four-wheeler for frequent light cargo runs.',
    image: asset('detail-qsd-stone-car-1.png'),
    speed: '≤45km/h',
    range: '≥160km',
    seats: '2',
    specs: {
      'Dimensions (L-W-H)': '3278*1445*1756 mm',
      'Motor type': 'Permanent Magnet Synchronous Motor',
      'Brake type': 'front & rear disc brake',
      'Seating Capacity': '2 Passengers',
      'Front wheel size': '12" Alloy rim',
      Motor: '2kW',
      Tire: '155-70-12 tyre',
      'Shock absorption': 'Independent suspension',
      'Top speed (km/h)': '≤45km/h',
      'Driving Range': '≥160km',
      'Rear Wheel Size': '12" Alloy rim',
      Battery: '72V 150Ah',
      'Charging Voltage': '220V,60Hz'
    },
    highlights: [
      '72V 150Ah battery',
      '≥160km driving range',
      'Multifunctional steering wheel',
      'Flexible cargo tray'
    ]
  },
  {
    id: 'qsd-lion',
    name: 'QSD-Lion',
    category: '4W Cargo',
    description: 'Compact enclosed-cab four-wheeler for urban narrow-road delivery.',
    image: asset('detail-qsd-lion-car-1.png'),
    speed: '≤45km/h',
    range: '≥60km',
    seats: '2',
    specs: {
      'Dimensions (L-W-H)': '2985*1200*1730mm',
      'Motor type': 'Sine Wave',
      'Brake type': 'F & R Drum brake',
      'Seating Capacity': '2 Passengers',
      'Front wheel size': '400-12*2 Rim',
      Motor: '3kW',
      Tire: '400-12*4',
      'Shock absorption': 'Hydraulic shocker',
      'Top speed (km/h)': '≤45km/h',
      'Driving Range': '≥60km',
      'Rear Wheel Size': '400-12*2 Rim',
      Battery: '72V 100Ah',
      'Charging Voltage': '220V,60Hz',
      'Charging time': '6-8hours',
      'Transmission mode': 'GEAR'
    },
    highlights: [
      '3kW sine wave motor',
      'Fully enclosed cabin',
      'Leaf spring suspension',
      '≥60km driving range'
    ]
  },
  {
    id: 'qsd-red-rice',
    name: 'QSD-Red Rice',
    category: '2W Electric',
    description: 'Compact electric two-wheeler for urban commuting and light delivery.',
    image: asset('detail-qsd-red-rice-car-1.png'),
    speed: '40-45km/h',
    range: '90km',
    seats: '1',
    specs: {
      Motor: '1 kW',
      Alarm: 'Dual Remote Alarm',
      'Turn Signal': 'Front Integrated / Rear Split Turn Signal',
      'Front Wheel': '3.0-12* Iron Wheel, Disc Brake',
      'Front Fork': '31-tube Hydraulic Front Fork',
      Dashboard: 'Digital Display Dashboard',
      Handlebar: 'Aircraft Handlebar',
      Lighting: 'Headlight / Rear Integrated Tail Light with Brake Light',
      Tire: 'Front / Rear 90/90-12 Tubeless Tire',
      Brake: 'Front & Rear Disc Brake',
      'Shock Absorber': 'YINLIAN Thickened Seat Shock Absorber',
      Footrest: 'Front / Rear Footrest',
      Battery: '72V20AH',
      'Riding Speed': '40-45 km/h',
      'Endurance Mileage': 'Approx. 2-3 km per 1Ah battery capacity'
    },
    highlights: [
      '1 kW motor',
      'Swappable 72V 20Ah battery',
      'Front & rear disc brakes',
      'Sturdy rear cargo rack'
    ]
  },
  {
    id: 'qsd-edge',
    name: 'QSD-Edge',
    category: '2W Electric',
    description: 'High-power electric two-wheeler for heavy delivery.',
    image: asset('detail-qsd-edge-car-1.png'),
    speed: '40-45km/h',
    range: '90km',
    seats: '1',
    specs: {
      Motor: '1 kW',
      Alarm: 'Dual Remote Alarm',
      'Turn Signal': 'Front Integrated / Rear Split Turn Signal',
      'Front Wheel': '3.0-12* Iron Wheel, Disc Brake',
      'Front Fork': '31-tube Hydraulic Front Fork',
      Dashboard: 'Digital Display Dashboard',
      Handlebar: 'Aircraft Handlebar',
      Lighting: 'Headlight / Rear Integrated Tail Light with Brake Light',
      Tire: 'Front / Rear 90/90-12 Tubeless Tire',
      Brake: 'Front & Rear Disc Brake',
      'Shock Absorber': 'Thickened Seat Shock Absorber',
      Footrest: 'Front / Rear Footrest',
      Battery: '72V20AH',
      'Riding Speed': '40-45 km/h',
      'Endurance Mileage': 'Approx. 2-3 km per 1Ah battery capacity'
    },
    highlights: [
      '1000W strong power',
      'Dual disc brakes',
      'Upgraded shock absorption',
      'Heavy-duty frame'
    ]
  },
  {
    id: 'qsd-u2',
    name: 'QSD-U2',
    category: '2W Electric',
    description: 'Versatile electric two-wheeler for commuting and light cargo.',
    image: asset('detail-qsd-u2-car-1.png'),
    speed: '45km/h',
    range: '90km',
    seats: '1',
    specs: {
      Motor: '800 W',
      Tire: '3.00-16 Tubeless Tire',
      Headlight: 'High-brightness dedicated headlight',
      Dashboard: 'Digital dashboard',
      'Front Fork': '31-tube hydraulic front fork',
      Controller: '12-tube Controller',
      Range: 'approx 90 km at medium speed',
      'Battery & Charger': '60/72V, 60/72V/3A',
      Saddle: 'Foam-padded saddle',
      'Braking System': 'Front & rear disc brakes',
      Speed: '45 km/h'
    },
    highlights: [
      '800W true-rated motor',
      'approx 90 km range',
      'Front & rear disc brakes',
      'Multiple colour options'
    ]
  }
]

export const footerVehicleGroups = [
  ['3W Passenger', 'SUN 1+3', 'Raindrop UP1.2', 'Storm Mini 1.1'],
  ['3W Cargo', 'SUN Loader', 'Storm Loader', '1.829 Loader'],
  ['4W Cargo', 'QSD-Tiger', 'QSD-Lion', 'QSD-Stone'],
  ['2W Electric', 'QSD-Red Rice', 'QSD-Edge', 'QSD-U2']
]

export const siteContact = {
  email: 'Jeff.cao@pcqs-china.com',
  phone: '+8615030611128',
  whatsapp:
    'https://api.whatsapp.com/send/?phone=8615030611128&text&type=phone_number&app_absent=0',
  companyAddress:
    'Room A516, 5th floor, Efficiency House, 35 Tai Yau Street, San Po Kong, Kowloon, HONGKONG',
  factoryAddress: 'Qianwang Industry Zone, Xianghe County, Langfang City, Hebei Province, China',
  maps: 'https://www.google.com/maps/place/QSPOWER+GROUP+CO.,+LIMITED/@22.3351411,114.196021,21z/data=!4m6!3m5!1s0x340406db351c9ce7:0x8734e06c2b97d345!8m2!3d22.3351411!4d114.196021!16s%2Fg%2F11yqp4p4hc?entry=ttu&g_ep=EgoyMDI1MTAyOC4wIKXMDSoASAFQAw%3D%3D',
  socials: {
    facebook: 'https://www.facebook.com/jeff.cao.507',
    instagram: 'https://www.instagram.com/jeff_e_rickshaw_/',
    linkedin: 'https://www.linkedin.com/company/qspower-group-co-limited/',
    youtube: 'https://www.youtube.com/@JeffCao688'
  }
}

export const categories: VehicleCategory[] = ['3W Passenger', '3W Cargo']

export const testimonials = [
  {
    quote:
      'This electric rickshaw loader sells very fast in our market. Customers like that it can carry daily goods, handle rough roads, and keep running costs low. The frame is strong, the chassis feels stable, and after the first batch sold out, we quickly placed a second order with QSD.',
    name: 'Daniel Mwangi',
    market: 'India'
  },
  {
    quote:
      'We visited three factories before choosing QSD. The difference in organization, cleanliness, and attention to detail was clear from the moment we walked in.',
    name: 'Distributor',
    market: 'Africa'
  },
  {
    quote:
      'Seeing the production line and testing process gave us full confidence in the quality. The team was prepared for every technical question we had.',
    name: 'Fleet Operator',
    market: 'Bangladesh'
  }
]
