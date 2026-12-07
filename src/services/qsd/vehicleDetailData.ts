import { asset } from '@/services/qsd/qsdData'

export type DetailFactIcon = 'seat' | 'climb' | 'battery'

export interface DetailFact {
  icon: DetailFactIcon
  text: string
}

export interface DetailHighlight {
  label: string
  value: string
  icon: 'motor' | 'range' | 'battery' | 'speed'
}

export interface DetailSpec {
  label: string
  value: string
}

export interface BenefitGlyph {
  src: string
  width: number
  height: number
  left: number
  top: number
}

export interface DetailBenefit {
  title: string
  description: string
  image: string
  glyphs: BenefitGlyph[]
}

export interface DetailStory {
  title: string
  description: string
  image: string
}

export interface DetailFeedback {
  quote: string
  name: string
  role: string
  avatar: string
}

export interface DetailFaq {
  question: string
  answer: string
}

export interface VehicleDetailContent {
  displayName: string
  heroImage: string
  heroLead?: string
  heroDescription: string
  carImages: string[]
  highlights: DetailHighlight[]
  route: {
    title: string
    copy: string
    facts: DetailFact[]
  }
  specs: DetailSpec[]
  benefits: DetailBenefit[]
  stories: DetailStory[]
  feedbackIntro: string
  feedbacks: DetailFeedback[]
  conclusion: string
  faqs: DetailFaq[]
}

const glyphSets = {
  socket: [{ src: 'benefit-i1.svg', width: 60, height: 55, left: 22, top: 22 }],
  battery: [{ src: 'benefit-i2.svg', width: 50, height: 32, left: 25, top: 34 }],
  shock: [{ src: 'benefit-i3.svg', width: 37, height: 56, left: 30, top: 20 }],
  doors: [
    { src: 'benefit-i4a.svg', width: 49, height: 58, left: 25, top: 24 },
    { src: 'benefit-i4b.svg', width: 27, height: 18, left: 36, top: 44 }
  ],
  motor: [
    { src: 'benefit-i5a.svg', width: 71, height: 53, left: 18, top: 23 },
    { src: 'benefit-i5b.svg', width: 34, height: 22, left: 28, top: 31 }
  ],
  clearance: [{ src: 'benefit-i6.svg', width: 51, height: 51, left: 24, top: 23 }]
}

export const detailContent: Record<string, VehicleDetailContent> = {
  'sun-13': {
    displayName: 'SUN 1+3',
    heroImage: asset('detail-banner.png'),
    heroLead: 'Driver + 3 passengers.Compact, comfortable and efficient.',
    heroDescription:
      'A modern electric passenger tricycle built for daily urban mobility. It delivers a smooth ride, reliable performance and low running cost.',
    carImages: ['u61.png', 'u63.png', 'u62.png', 'u64.png', 'u65.png'].map(asset),
    highlights: [
      { label: 'Motor', value: '72V 4kW', icon: 'motor' },
      { label: 'Range', value: '80–100 km', icon: 'range' },
      { label: 'Battery', value: '72V 120Ah', icon: 'battery' },
      { label: 'Top Speed', value: '50-55km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for everyday passenger routes',
      copy: 'The QSD-SUN 1+3 is built to keep your passengers moving — safely, comfortably and affordably. Ideal for city routes, shuttle services and community transport.',
      facts: [
        { icon: 'seat', text: 'Driver + 3 passenger seating' },
        { icon: 'climb', text: '20° max climbing grade' },
        { icon: 'battery', text: '72V 120Ah lithium battery' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '2760*1350*1900 mm' },
      { label: 'Motor type', value: 'Permanent Magnet Synchronous Motor' },
      { label: 'Brake type', value: 'front and Rear oil drum brake' },
      { label: 'Seating Capacity', value: 'Driver + 3 Passengers' },
      { label: 'Front wheel size', value: '4.00-12 × 1 Steel Rim' },
      { label: 'Tire', value: '4.00-12 × 4' },
      { label: 'Battery', value: '72V 120Ah Lithium Battery' },
      { label: 'Motor', value: '72V 4Kw' },
      { label: 'Shock absorption', value: 'Twin Spring Tube Hydraulic Shock Absorber' },
      { label: 'Top speed (km/h)', value: '50–55 km/h' },
      { label: 'Endurance mileage', value: '80-100km' },
      { label: 'Rear Wheel Size', value: '4.00-12 × 3 Steel Rim' },
      { label: 'Climbing ability', value: '≤20°' },
      { label: 'Charging Voltage', value: '220V, 60Hz' }
    ],
    benefits: [
      {
        title: 'Battery Charging Socket',
        description: 'Convenient & Easy Charging',
        image: asset('detail-benefit-sun-1.svg'),
        glyphs: glyphSets.socket
      },
      {
        title: 'Swappable Battery System',
        description: 'Quick Change, Longer Uptime',
        image: asset('detail-benefit-sun-2.svg'),
        glyphs: glyphSets.battery
      },
      {
        title: 'Shock Absorber',
        description: 'Smooth Ride Over Rough Terrain',
        image: asset('detail-benefit-sun-3.svg'),
        glyphs: glyphSets.shock
      },
      {
        title: 'Side Doors for Safety',
        description: 'Enhanced Passenger Protection',
        image: asset('detail-benefit-sun-4.svg'),
        glyphs: glyphSets.doors
      },
      {
        title: 'Motor /Controller',
        description: 'Stable Power Output & Reliable Performance',
        image: asset('detail-benefit-sun-5.svg'),
        glyphs: glyphSets.motor
      },
      {
        title: 'High Ground Clearance',
        description: 'Smooth Ride on All Roads',
        image: asset('detail-benefit-sun-6.svg'),
        glyphs: glyphSets.clearance
      }
    ],
    stories: [
      {
        title: 'Smart Rides for Every Family Journey',
        description:
          'This e-rickshaw carries peace of mind and joy for families on their daily trips.Eco-friendly and economical, it is a trusted mobility partner for short-distance urban travel.',
        image: asset('detail-story-sun-1.svg')
      },
      {
        title: 'Efficient Last-Mile Delivery Partner',
        description:
          'This cargo e-tricycle is built for urban logistics and last-mile parcel delivery.Large loading space and low operating costs help delivery businesses boost profits.',
        image: asset('detail-story-sun-2.svg')
      },
      {
        title: 'Partnership Signing Ceremony',
        description:
          'A formal cooperation agreement was signed with our distributor, laying a solid foundation for long-term market development.',
        image: asset('detail-story-sun-3.svg')
      },
      {
        title: 'Tourism Fleet Mobility Solution',
        description:
          'Reliable and passenger-friendly, this e-rickshaw serves resorts and hospitality businesses. It helps operators deliver great guest experience while keeping running costs low.',
        image: asset('detail-story-sun-4.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD-SUN1+3.',
    feedbacks: [
      {
        quote:
          'The SUN1+3 is very practical for our daily routes. It’s comfortable, easy to drive and the running cost is low.',
        name: 'Mr. Sharma',
        role: 'Fleet Owner, India',
        avatar: asset('detail-avatar-sun-1.png')
      },
      {
        quote:
          'Our passengers like the smooth and quiet ride. The build quality is solid and the battery range meets our needs.',
        name: 'Ms. Rahman',
        role: 'Transport Operator, Bangladesh',
        avatar: asset('detail-avatar-sun-2.png')
      },
      {
        quote:
          'Reliable, efficient and easy to maintain. It’s a great choice for community passenger service.',
        name: 'Mr. Karki',
        role: 'Operator, Nepal',
        avatar: asset('detail-avatar-sun-3.png')
      }
    ],
    conclusion:
      'QSD-SUN 1+3 is an efficient electric three-wheeler featuring open-sided cabin and 72V permanent magnet synchronous motor. With 1+3 seating layout, driver-friendly controls and good running economy, it offers a comfortable, profitable urban passenger transport option. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question: '1. What makes the QSD SUN1+3 different from other electric three-wheelers?',
        answer:
          'QSD SUN1+3 is designed for comfortable, practical, and efficient urban passenger transportation. With its modern exterior styling, passenger-focused cabin layout, and all-electric powertrain, it offers a smart mobility solution for everyday city travel and commercial passenger services.'
      },
      {
        question: '2. What is the driving range of the QSD SUN1+3 on a single charge?',
        answer:
          'The QSD SUN1+3 delivers an endurance mileage of 80–100 km on a single charge under normal urban load conditions.'
      },
      {
        question: '3. How long does it take to fully charge the QSD SUN1+3?',
        answer:
          'A full charge typically takes 6–8 hours with the standard charger, and opportunity charging can be arranged around daily operating schedules.'
      },
      {
        question: '4. What safety and comfort features does the QSD SUN1+3 offer?',
        answer:
          'The vehicle features front and rear oil drum brakes, a U hydraulic shock absorber, a digital dashboard display, integrated LED turn-signal mirrors and a driver-focused control layout for safer, more comfortable trips.'
      },
      {
        question: '5. What is the passenger capacity of the QSD SUN1+3?',
        answer: 'The QSD SUN1+3 uses a 1+3 seating layout — one driver plus three passengers.'
      }
    ]
  },
  'sun-cargo': {
    displayName: 'SUN-CARGO',
    heroImage: asset('sun-cargo.png'),
    heroDescription:
      'A rugged electric cargo tricycle built for heavy-duty urban & rural haulage. It delivers powerful traction, solid durability and excellent load capacity.',
    carImages: [1, 2, 3, 4].map((n) => asset(`detail-sun-cargo-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '60V 4kW', icon: 'motor' },
      { label: 'Range', value: '100 km', icon: 'range' },
      { label: 'Battery', value: '60V 100Ah', icon: 'battery' },
      { label: 'Top Speed', value: '≤50km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for heavy daily cargo runs',
      copy: 'The QSD-CARGO 1+1 is built to keep your goods moving — steadily, reliably and cost-effectively. Ideal for farm deliveries, local logistics and market haulage.',
      facts: [
        { icon: 'seat', text: '1-2persons' },
        { icon: 'climb', text: '≤25° climbing ability' },
        { icon: 'battery', text: '60V/72V 100Ah LFP battery' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '3100*1280*1710mm' },
      { label: 'Motor type', value: 'Permanent Magnet Synchronous Motor' },
      { label: 'Brake type', value: 'Hydraulic Braking System' },
      { label: 'Loading capacity', value: '1000kg' },
      { label: 'Front wheel size', value: '450- 10* 1' },
      { label: 'Tire', value: 'F:450-10*1  R:450-12*2' },
      { label: 'Battery', value: '60V 100Ah lithium battery' },
      { label: 'Motor', value: '60V 4kW' },
      { label: 'Shock absorption', value: 'Dedicated suspension' },
      { label: 'Top speed (km/h)', value: '≤50km/h' },
      { label: 'Endurance mileage', value: '100+km' },
      { label: 'Rear Wheel Size', value: '450-12*2' },
      { label: 'Climbing ability', value: '≤25°' },
      { label: 'Charging Voltage', value: '220V,60Hz' }
    ],
    benefits: [
      {
        title: 'Battery Charging Socket',
        description: 'Convenient & Easy Charging',
        image: asset('detail-benefit-cargo-1.svg'),
        glyphs: glyphSets.socket
      },
      {
        title: 'Swappable Battery System',
        description: 'Quick Change, Longer Uptime',
        image: asset('detail-benefit-cargo-2.svg'),
        glyphs: glyphSets.battery
      },
      {
        title: 'Front Shock Absorber',
        description: 'Smooth Ride Over Rough Terrain',
        image: asset('detail-benefit-sun-3.svg'),
        glyphs: glyphSets.shock
      },
      {
        title: 'Rear Shock Absorber',
        description: 'Independent Suspension System',
        image: asset('detail-benefit-cargo-4.svg'),
        glyphs: glyphSets.shock
      },
      {
        title: 'Motor /Controller',
        description: 'Stable Power Output & Reliable Performance',
        image: asset('detail-benefit-sun-5.svg'),
        glyphs: glyphSets.motor
      },
      {
        title: 'High Ground Clearance',
        description: 'Smooth Ride on All Roads',
        image: asset('detail-benefit-cargo-6.svg'),
        glyphs: glyphSets.clearance
      }
    ],
    stories: [
      {
        title: 'Regional Supplier Logistics Case',
        description:
          'QSD Sun Cargo electric cargo trike serves regional suppliers, delivering stable, high-capacity and low-cost transport for local goods distribution.',
        image: asset('detail-story-cargo-1.svg')
      },
      {
        title: 'Construction Site Transport',
        description:
          'QSD Sun Cargo electric trike handles heavy building materials, delivering strong load capacity and reliable performance for construction sites.',
        image: asset('detail-story-cargo-2.svg')
      },
      {
        title: 'Warehouse Bulk Delivery',
        description:
          'QSD Sun Cargo electric trike supports warehouse bulk distribution, with strong loading capacity to streamline hub logistics.',
        image: asset('detail-story-cargo-3.svg')
      },
      {
        title: 'Municipal Greening Projects',
        description:
          'QSD Sun Cargo electric trike transports seedlings and gardening tools, serving urban greening and municipal maintenance efficiently.',
        image: asset('detail-story-cargo-4.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD-Sun Cargo.',
    feedbacks: [
      {
        quote:
          'The Sun Cargo works perfectly for my daily delivery business. It is powerful, easy to operate and keeps running costs low.',
        name: 'Mr. Patel',
        role: 'Cargo Fleet Owner, India',
        avatar: asset('detail-avatar-cargo-1.png')
      },
      {
        quote:
          'It handles rough roads very well. The build is tough, loading space is large, and battery range meets my daily hauling needs.',
        name: 'Ms. Akhter',
        role: 'Logistics Operator, Bangladesh',
        avatar: asset('detail-avatar-cargo-2.png')
      },
      {
        quote:
          'Dependable, high-load and simple to maintain. It is my ideal workhorse for goods transport.',
        name: 'Mr. Thapa',
        role: 'Cargo Operator, Nepal',
        avatar: asset('detail-avatar-cargo-3.png')
      }
    ],
    conclusion:
      'QSD-SUN CARGO is a heavy-duty electric three-wheeler featuring enclosed cabin and 60V permanent magnet synchronous motor. With large cargo bed layout, driver-friendly controls and excellent running economy, it offers a durable, profitable urban and rural cargo transport option. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question:
          '1. What makes the QSD-SUN CARGO different from other electric cargo three-wheelers?',
        answer:
          'It features an enclosed cabin, reinforced chassis and high-load cargo bed. With stable power output and excellent shock absorption, it adapts well to rough roads while keeping running costs low.'
      },
      {
        question: '2. What is the driving range of the QSD-SUN CARGO on a single charge?',
        answer:
          'The QSD-SUN CARGO delivers an endurance mileage of 100+ km on a single charge under normal load conditions.'
      },
      {
        question: '3. How long does it take to fully charge the QSD-SUN CARGO?',
        answer:
          'A full charge typically takes 6–8 hours with the standard charger, and opportunity charging can be arranged around daily operating schedules.'
      },
      {
        question: '4. What safety and load features does the QSD-SUN CARGO offer?',
        answer:
          'The vehicle features a reinforced chassis, hydraulic braking system, dedicated suspension and a high-load cargo bed for safer, more stable haulage.'
      },
      {
        question: '5. What is the maximum loading capacity of the QSD-SUN CARGO?',
        answer: 'The QSD-SUN CARGO offers a maximum loading capacity of 1000 kg.'
      }
    ]
  },
  'raindrop-up12': {
    displayName: 'Raindrop UP1.2',
    heroImage: asset('detail-raindrop-up12-hero.png'),
    heroLead: 'Driver + 6 passengers.Compact, comfortable and efficient.',
    heroDescription:
      'Built for urban passenger transport, Raindrop UP1.2 offers ample seating and agile handling. It stands out with strong endurance and budget-friendly operation for city route operators.',
    carImages: [1, 2, 3, 4, 5].map((n) => asset(`detail-raindrop-up12-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '60V 2kW', icon: 'motor' },
      { label: 'Range', value: '100 km', icon: 'range' },
      { label: 'Battery', value: '72V 100Ah', icon: 'battery' },
      { label: 'Top Speed', value: '50km/h', icon: 'speed' }
    ],
    route: {
      title: 'Max passenger capacity for busy urban trips',
      copy: 'The Raindrop UP1.2 is designed to maximize your trip revenue — with stable power, solid structure and low running cost. Perfect for high-traffic urban routes, town shuttle runs and short-distance passenger transport.',
      facts: [
        { icon: 'seat', text: 'Driver + 6 passenger seating' },
        { icon: 'climb', text: '15° max climbing grade' },
        { icon: 'battery', text: '72V 100Ah' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '2700*1000*1800mm' },
      { label: 'Motor type', value: 'Permanent Magnet Synchronous Motor' },
      { label: 'Brake type', value: 'F&R - drum brake, three brake one time' },
      { label: 'Seating Capacity', value: 'Driver + 6 Passengers' },
      { label: 'Front wheel size', value: '400-12*1 Iron Rim' },
      { label: 'Motor', value: '60V 2Kw' },
      { label: 'Tire', value: '4.00-12 × 4' },
      { label: 'Shock absorption', value: 'U Type Independent suspension shocker' },
      { label: 'Top speed (km/h)', value: '45-50 km/h' },
      { label: 'Endurance mileage', value: '≤100km' },
      { label: 'Rear Wheel Size', value: '400-12*3 Iron Rim' },
      { label: 'Battery', value: '72V100Ah LiFe2PO4 lithium battery' },
      { label: 'Climbing ability', value: '≤15°' },
      { label: 'Charging Voltage', value: '220V, 60Hz' }
    ],
    benefits: [
      {
        title: 'Front LED Headlight',
        description: 'Bright Illumination & Safer Driving',
        image: asset('detail-raindrop-up12-b1.svg'),
        glyphs: [
          { src: 'detail-raindrop-up12-b1-g1.svg', width: 82, height: 71, left: 11, top: 13 },
          { src: 'detail-raindrop-up12-b1-g2.svg', width: 54, height: 52, left: 23, top: 24 },
          { src: 'detail-raindrop-up12-b1-g3.svg', width: 43, height: 37, left: 28, top: 32 },
          { src: 'detail-raindrop-up12-b1-g4.svg', width: 25, height: 25, left: 37, top: 37 },
          { src: 'detail-raindrop-up12-b1-g5.svg', width: 12, height: 12, left: 43, top: 43 }
        ]
      },
      {
        title: 'Multimedia Display Screen',
        description: 'Integrated entertainment & driving display',
        image: asset('detail-raindrop-up12-b2.svg'),
        glyphs: []
      },
      {
        title: 'Front Shock Absorber',
        description: 'Smooth Ride Over Rough Terrain',
        image: asset('detail-raindrop-up12-b3.svg'),
        glyphs: [
          { src: 'detail-raindrop-up12-b3-g1.svg', width: 37, height: 56, left: 30, top: 20 }
        ]
      },
      {
        title: 'Rear Shock Absorber',
        description: 'Independent Suspension System',
        image: asset('detail-raindrop-up12-b4.svg'),
        glyphs: [
          { src: 'detail-raindrop-up12-b4-g1.svg', width: 37, height: 56, left: 32, top: 21 }
        ]
      },
      {
        title: 'Motor /Controller',
        description: 'Stable Power Output & Reliable Performance',
        image: asset('detail-raindrop-up12-b5.svg'),
        glyphs: [
          { src: 'detail-raindrop-up12-b5-g1.svg', width: 71, height: 53, left: 18, top: 26 },
          { src: 'detail-raindrop-up12-b5-g2.svg', width: 34, height: 22, left: 28, top: 34 }
        ]
      },
      {
        title: 'Comfortable Passenger Seat',
        description: 'Soft Cushion for Relaxed Riding',
        image: asset('detail-raindrop-up12-b6.svg'),
        glyphs: [
          { src: 'detail-raindrop-up12-b6-g1.svg', width: 49, height: 58, left: 25, top: 24 },
          { src: 'detail-raindrop-up12-b6-g2.svg', width: 27, height: 18, left: 36, top: 44 }
        ]
      }
    ],
    stories: [
      {
        title: 'Regional Dealer Growth',
        description:
          'The authorized dealer built a thriving business with QSD passenger e-rickshaws. Durable quality and comfortable riding attract many local operators.',
        image: asset('detail-raindrop-up12-s1.svg')
      },
      {
        title: 'Powering Local Trade',
        description:
          'The dealer supplies QSD cargo e-rickshaws for market delivery. Strong load capacity and low running cost make it popular among local traders.',
        image: asset('detail-raindrop-up12-s2.svg')
      },
      {
        title: 'Profitable EV Business',
        description:
          'The dealer expands his business with QSD passenger e-rickshaws. Reliable quality and great value bring stable profits in South Asia.',
        image: asset('detail-raindrop-up12-s3.svg')
      },
      {
        title: 'Mobility for Rural Areas',
        description:
          'She delivers reliable QSD e-rickshaws to hill villages. Low cost and strong performance make daily travel easier for rural residents.',
        image: asset('detail-raindrop-up12-s4.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the Raindrop UP1.2',
    feedbacks: [
      {
        quote:
          'Large seating capacity and strong frame work great on rough city roads, boosting my daily earnings.',
        name: 'Mr. Patel',
        role: 'Fleet Owner, India',
        avatar: asset('detail-raindrop-up12-a1.png')
      },
      {
        quote:
          'Passengers love the open cabin design. The power output is steady during peak hours, and charging is simple for my daily shuttle service.',
        name: 'Ms. Akter',
        role: 'Transport Operator, Bangladesh',
        avatar: asset('detail-raindrop-up12-a2.png')
      },
      {
        quote:
          'Great value for urban passenger routes. The sturdy body structure and good load capacity make it my top pick for city passenger business.',
        name: 'Mr. Thapa',
        role: 'Operator, Nepal',
        avatar: asset('detail-raindrop-up12-a3.png')
      }
    ],
    conclusion:
      'Raindrop UP1.2 is a spacious passenger electric three-wheeler built for busy city shuttle services. It adopts a well-designed open passenger cabin layout with stable power output. With ample seating for 6 passengers plus the driver, agile handling and low maintenance demand, it delivers a high-income, people-focused mobility solution for urban route operators. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question:
          '1. What benefits does the large passenger layout of Raindrop UP1.2 bring for fleet operators?',
        answer:
          'It allows more passengers per trip, lifting daily revenue. The orderly seating arrangement also helps speed up passenger boarding and alighting, improving operation efficiency for your shuttle routes.'
      },
      {
        question: '2. How does Raindrop UP1.2 perform on crowded narrow city streets?',
        answer:
          'Its compact body and agile steering make it easy to handle crowded narrow streets, while the open cabin keeps boarding and alighting quick.'
      },
      {
        question:
          '3. Is the passenger cabin frame of Raindrop UP1.2 strong enough for long-hour daily operation?',
        answer:
          'Yes. The passenger cabin uses a reinforced steel frame built to withstand long-hour daily operation on rough city roads.'
      },
      {
        question: '4. What comfort features are equipped for riders and drivers on Raindrop UP1.2?',
        answer:
          'Passengers get soft cushioned seats, independent suspension and smooth shock absorption, while the driver benefits from a simple, ergonomic control layout.'
      },
      {
        question: '5. Can Raindrop UP1.2 adapt to different urban shuttle routes?',
        answer:
          'Yes — its seating layout and endurance make it suitable for high-traffic urban routes, town shuttles and short-distance passenger transport.'
      }
    ]
  },
  'storm-mini': {
    displayName: 'Storm Mini',
    heroImage: asset('detail-storm-mini-hero.png'),
    heroDescription:
      'Built for all-weather passenger transport, Storm Mini comes with a closed cabin to shield riders from wind and rain. It delivers stable power performance and reliable climbing ability, making it a solid daily transport choice for suburban routes and rainy-area operators.',
    carImages: [1, 2, 3, 4].map((n) => asset(`detail-storm-mini-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '60V 1200W', icon: 'motor' },
      { label: 'Range', value: '100 km', icon: 'range' },
      { label: 'Battery', value: '60V 120Ah', icon: 'battery' },
      { label: 'Top Speed', value: '40km/h', icon: 'speed' }
    ],
    route: {
      title: 'Max passenger capacity for busy urban trips',
      copy: 'The Raindrop UP1.2 is designed to maximize your trip revenue — with stable power, solid structure and low running cost. Perfect for high-traffic urban routes, town shuttle runs and short-distance passenger transport.',
      facts: [
        { icon: 'seat', text: 'Driver + 3 passenger seating' },
        { icon: 'climb', text: '15° max climbing grade' },
        { icon: 'battery', text: '60V 120Ah' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '2500 * 1100* 1750mm' },
      { label: 'Motor type', value: 'Permanent Magnet Synchronous Motor' },
      { label: 'Brake type', value: 'F/R - Oil drum brake' },
      { label: 'Seating Capacity', value: 'Driver + 3 Passengers' },
      { label: 'Front wheel size', value: '400-12*1 Alloy Rim' },
      { label: 'Motor', value: '60V 1200w' },
      { label: 'Tire', value: '400-12*4' },
      { label: 'Shock absorption', value: 'U Type Independent suspension shocker' },
      { label: 'Top speed (km/h)', value: '40 km/h' },
      { label: 'Endurance mileage', value: '≤100km' },
      { label: 'Rear Wheel Size', value: '400-12*3 Alloy Rim' },
      { label: 'Battery', value: '48/60V 120Ah lead acid battery' },
      { label: 'Climbing ability', value: '≤15°' },
      { label: 'Charging Voltage', value: '220V, 60Hz' }
    ],
    benefits: [
      {
        title: 'Battery Charging Socket',
        description: 'Convenient & Easy Charging',
        image: asset('detail-storm-mini-b1.svg'),
        glyphs: [{ src: 'detail-storm-mini-b1-g1.svg', width: 60, height: 55, left: 22, top: 22 }]
      },
      {
        title: 'Swappable Battery System',
        description: 'Quick Change, Longer Uptime',
        image: asset('detail-storm-mini-b2.svg'),
        glyphs: [{ src: 'detail-storm-mini-b2-g1.svg', width: 50, height: 32, left: 25, top: 34 }]
      },
      {
        title: 'Shock Absorber',
        description: 'Smooth Ride Over Rough Terrain',
        image: asset('detail-storm-mini-b3.svg'),
        glyphs: [{ src: 'detail-storm-mini-b3-g1.svg', width: 37, height: 56, left: 30, top: 20 }]
      },
      {
        title: 'Comfortable Passenger Seat',
        description: 'Soft Cushion for Relaxed Riding',
        image: asset('detail-storm-mini-b4.svg'),
        glyphs: [
          { src: 'detail-storm-mini-b4-g1.svg', width: 49, height: 58, left: 25, top: 24 },
          { src: 'detail-storm-mini-b4-g2.svg', width: 27, height: 18, left: 36, top: 44 }
        ]
      },
      {
        title: 'Motor /Controller',
        description: 'Stable Power Output & Reliable Performance',
        image: asset('detail-storm-mini-b5.svg'),
        glyphs: [
          { src: 'detail-storm-mini-b5-g1.svg', width: 71, height: 53, left: 18, top: 26 },
          { src: 'detail-storm-mini-b5-g2.svg', width: 34, height: 22, left: 28, top: 34 }
        ]
      },
      {
        title: 'Front LED Headlight',
        description: 'Bright Illumination & Safer Driving',
        image: asset('detail-storm-mini-b6.svg'),
        glyphs: [
          { src: 'detail-storm-mini-b6-g1.svg', width: 82, height: 71, left: 11, top: 13 },
          { src: 'detail-storm-mini-b6-g2.svg', width: 54, height: 52, left: 23, top: 24 },
          { src: 'detail-storm-mini-b6-g3.svg', width: 43, height: 37, left: 28, top: 32 },
          { src: 'detail-storm-mini-b6-g4.svg', width: 25, height: 25, left: 37, top: 37 },
          { src: 'detail-storm-mini-b6-g5.svg', width: 12, height: 12, left: 43, top: 43 }
        ]
      }
    ],
    stories: [
      {
        title: 'Storm Mini Dealer Success',
        description:
          'This local QSD dealer gained a competitive edge with Storm Mini. Its all-weather enclosed cabin appeals to passengers in changeable weather, helping the dealer expand customer base and achieve stable sales growth.',
        image: asset('detail-storm-mini-s1.svg')
      },
      {
        title: 'Passenger Trike Regional Success',
        description:
          'This distributor grew from a local dealer to a regional partner. The durable passenger three-wheeler serves rural shuttle routes and wins steady local orders.',
        image: asset('detail-storm-mini-s2.svg')
      },
      {
        title: 'New Market with Passenger Trike',
        description:
          'This female dealer wins local market trust with QSD passenger three-wheelers. Stable performance brings steady income.',
        image: asset('detail-storm-mini-s3.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the Storm Mini',
    feedbacks: [
      {
        quote:
          'The enclosed cabin brings great comfort in harsh weather. The powerful motor handles uphill roads easily for my local passenger service.',
        name: 'Mr. Reddy',
        role: 'Fleet Owner, India',
        avatar: asset('detail-storm-mini-a1.png')
      },
      {
        quote:
          'Passengers are happy with the sheltered cabin. It is durable and the energy cost stays low for my regular shuttle runs.',
        name: 'Ms. Sultana',
        role: 'Transport Operator, Bangladesh',
        avatar: asset('detail-storm-mini-a2.png')
      },
      {
        quote:
          'Perfect for all-season operation. Fewer breakdowns let me run my passenger business steadily in rainy and windy areas.',
        name: 'Mr. Karki',
        role: 'Operator, Nepal',
        avatar: asset('detail-storm-mini-a3.png')
      }
    ],
    conclusion:
      'Storm Mini is an all-weather passenger electric three-wheeler engineered for suburban and semi-rural shuttle services. It features a fully enclosed weatherproof cabin and high-torque motor. With driver + 4 passenger seating, reliable climbing capability and low upkeep cost, it offers a steady, weather-resistant mobility solution for operators running routes exposed to sun and rain. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question:
          '1. What advantages does the fully enclosed cabin of Storm Mini bring for passenger operation?',
        answer:
          'The fully enclosed cabin shields passengers from strong sunlight, rain and wind, greatly improving riding comfort. It helps you attract more passengers and keeps your shuttle business running normally in bad weather.'
      },
      {
        question: '2. How well can Storm Mini handle uphill and uneven suburban roads?',
        answer:
          'Its high-torque motor and robust suspension deliver reliable climbing ability, making it stable on uphill and uneven suburban roads.'
      },
      {
        question: '3. Is the sealed cabin structure durable under long-term sun and rain exposure?',
        answer:
          'Yes. The cabin is built with a sealed, weather-resistant structure designed for long-term exposure to sun and rain.'
      },
      {
        question: '4. What safety and riding comfort features does Storm Mini provide?',
        answer:
          'It offers an enclosed cabin, oil drum brakes, a comfortable passenger seat and smooth shock absorption for safer, more comfortable trips.'
      },
      {
        question: '5. Is Storm Mini suitable for year-round shuttle services in humid rainy zones?',
        answer:
          'Yes — its all-weather enclosed cabin and stable power performance make it suitable for year-round operation in humid, rainy areas.'
      }
    ]
  },
  'storm-cargo': {
    displayName: 'Storm-CARGO',
    heroImage: asset('detail-storm-cargo-hero.png'),
    heroDescription:
      'A fully enclosed electric cargo tricycle built for all-weather transport. It delivers reliable protection from wind and rain, stable power output and large loading space for daily urban and rural hauling.',
    carImages: [1, 2, 3].map((n) => asset(`detail-storm-cargo-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '72V 2500W', icon: 'motor' },
      { label: 'Range', value: '100 km', icon: 'range' },
      { label: 'Battery', value: '72V 100Ah', icon: 'battery' },
      { label: 'Top Speed', value: '≤40km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for all-weather cargo delivery',
      copy: 'The Storm-CARGO is built to shield drivers from wind and rain — comfortably, safely and durably. Ideal for rainy routes, long-distance rural runs and daily market haulage.',
      facts: [
        { icon: 'seat', text: '1-2persons' },
        { icon: 'climb', text: '≤20° climbing ability' },
        { icon: 'battery', text: '72V 100AH LFP Lithium battery' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '1800*1300*mm' },
      { label: 'Motor type', value: 'Permanent Magnet Synchronous Motor' },
      { label: 'Brake type', value: 'Rear drum brake' },
      { label: 'Loading capacity', value: '1000kg' },
      { label: 'Front wheel size', value: '400-12*1 Steel rim' },
      { label: 'Motor', value: '72V 2500W' },
      { label: 'Tire', value: 'F:400-12*1 R:450-12*2' },
      { label: 'Shock absorption', value: '43dia front shocker' },
      { label: 'Top speed (km/h)', value: '40km/h' },
      { label: 'Endurance mileage', value: '100+km' },
      { label: 'Rear Wheel Size', value: '450-12*2 Steel rim' },
      { label: 'Battery', value: '72V 100AH' },
      { label: 'Climbing ability', value: '≤20°' },
      { label: 'Charging time', value: '6-8hours' }
    ],
    benefits: [
      {
        title: 'Battery Charging Socket',
        description: 'Convenient & Easy Charging',
        image: asset('detail-storm-cargo-b1.svg'),
        glyphs: [{ src: 'detail-storm-cargo-b1-g1.svg', width: 60, height: 55, left: 22, top: 22 }]
      },
      {
        title: 'Swappable Battery System',
        description: 'Quick Change, Longer Uptime',
        image: asset('detail-storm-cargo-b2.svg'),
        glyphs: [{ src: 'detail-storm-cargo-b2-g1.svg', width: 50, height: 32, left: 25, top: 34 }]
      },
      {
        title: 'Front Shock Absorber',
        description: 'Smooth Ride Over Rough Terrain',
        image: asset('detail-storm-cargo-b3.svg'),
        glyphs: [{ src: 'detail-storm-cargo-b3-g1.svg', width: 37, height: 56, left: 30, top: 20 }]
      },
      {
        title: 'Rear Shock Absorber',
        description: 'Independent Suspension System',
        image: asset('detail-storm-cargo-b4.svg'),
        glyphs: [{ src: 'detail-storm-cargo-b4-g1.svg', width: 37, height: 56, left: 32, top: 21 }]
      },
      {
        title: 'Motor /Controller',
        description: 'Stable Power Output & Reliable Performance',
        image: asset('detail-storm-cargo-b5.svg'),
        glyphs: [
          { src: 'detail-storm-cargo-b5-g1.svg', width: 71, height: 53, left: 18, top: 26 },
          { src: 'detail-storm-cargo-b5-g2.svg', width: 34, height: 22, left: 28, top: 34 }
        ]
      },
      {
        title: 'Front LED Headlight',
        description: 'Bright Illumination & Safer Driving',
        image: asset('detail-storm-cargo-b6.svg'),
        glyphs: [
          { src: 'detail-storm-cargo-b6-g1.svg', width: 82, height: 71, left: 11, top: 13 },
          { src: 'detail-storm-cargo-b6-g2.svg', width: 54, height: 52, left: 23, top: 24 },
          { src: 'detail-storm-cargo-b6-g3.svg', width: 43, height: 37, left: 28, top: 32 },
          { src: 'detail-storm-cargo-b6-g4.svg', width: 25, height: 25, left: 37, top: 37 },
          { src: 'detail-storm-cargo-b6-g5.svg', width: 12, height: 12, left: 43, top: 43 }
        ]
      }
    ],
    stories: [
      {
        title: 'Storm Boosts Dealer Business',
        description:
          'The dealer chose QSD-STORM for local cargo transport. Its all-weather design meets regional demand, helping the dealer expand sales and win more clients.',
        image: asset('detail-storm-cargo-s1.svg')
      },
      {
        title: 'QSD-STORM Serves Local Market',
        description:
          'Local farmers choose QSD-STORM for fruit and vegetable hauling. The all-weather cabin protects drivers, and the big cargo bed meets daily farm delivery needs.',
        image: asset('detail-storm-cargo-s2.svg')
      },
      {
        title: 'Storm Powers Grain Logistics',
        description:
          'Local grain traders trust QSD-STORM. It carries heavy grain sacks steadily, and the enclosed cabin keeps drivers comfortable during long trips.',
        image: asset('detail-storm-cargo-s3.svg')
      },
      {
        title: 'Storm for Rural Vendors',
        description:
          'Rural fruit and vegetable sellers choose QSD-STORM. It is easy to drive and protects drivers from sun and rain for daily market runs.',
        image: asset('detail-storm-cargo-s4.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD-Storm Cargo.',
    feedbacks: [
      {
        quote:
          'The Storm-CARGO’s closed cabin is a game-changer for me. It keeps me safe from sun and rain, while the strong power handles heavy loads smoothly every day.',
        name: 'Mr. Raj',
        role: 'Freight Contractor, India',
        avatar: asset('detail-storm-cargo-a1.png')
      },
      {
        quote:
          'It performs well on muddy rough roads. Strong frame and stable for all-weather hauling.',
        name: 'Ms. Sumi',
        role: 'Rural Logistics Provider, Bangladesh',
        avatar: asset('detail-storm-cargo-a2.png')
      },
      {
        quote:
          'Comfortable cabin, reliable battery and low cost. Perfect for my daily cargo transport.',
        name: 'Mr. Karki',
        role: 'Cargo Transporter, Nepal',
        avatar: asset('detail-storm-cargo-a3.png')
      }
    ],
    conclusion:
      'QSD-STORM is an all-weather electric cargo tricycle built with a fully integrated enclosed cabin and powerful permanent magnet synchronous motor. Its weatherproof cabin, rugged chassis and practical open cargo bed deliver reliable protection for drivers and stable hauling performance. It is a solid all-round transport choice for rainy zones, rural routes and daily commercial delivery. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question: '1. What advantages does the full enclosed cabin of QSD-STORM bring?',
        answer:
          'The fully enclosed cabin shields drivers from strong sunlight, rain and wind. It offers a quieter, safer riding experience and makes all-weather cargo transport possible.'
      },
      {
        question: '2. Can QSD-STORM run steadily on wet and muddy roads?',
        answer:
          'Yes. Its reinforced chassis, sealed cabin and stable power output keep it running steadily on wet and muddy roads.'
      },
      {
        question: '3. Is the cabin shell of QSD-STORM waterproof and scratch-resistant?',
        answer:
          'The cabin shell is built with weather-resistant materials to protect against rain and everyday scratches.'
      },
      {
        question: '4. Does QSD-STORM support CKD packing for local assembly?',
        answer:
          'Yes — QSD-STORM can be supplied in CKD kits to support local assembly and reduce shipping costs.'
      },
      {
        question: '5. What protection features does QSD-STORM have for all-weather driving?',
        answer:
          'It features a fully enclosed cabin, sealed doors and windows, LED lighting and a rugged chassis for reliable all-weather driving.'
      }
    ]
  },
  'cargo-1829': {
    displayName: 'QSD-CARGO1.829',
    heroImage: asset('detail-cargo-1829-hero.png'),
    heroDescription:
      'A robust electric cargo tricycle fitted with a sun canopy and high side cargo bed for all-weather delivery. It delivers steady traction, reinforced frame and generous cargo volume for bulk goods transport.',
    carImages: [1, 2, 3, 4, 5].map((n) => asset(`detail-cargo-1829-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '60V72V2500W', icon: 'motor' },
      { label: 'Max load capacity', value: '≤1500kg', icon: 'battery' },
      { label: 'Range', value: '80 km', icon: 'range' },
      { label: 'Top Speed', value: '≤40km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for all-weather cargo transport',
      copy: 'The QSD-CARGO High Side is built with a sturdy sun canopy and high-wall cargo bed to shield your goods from sun and rain. It delivers steady power, strong load capacity and reliable performance for long-hour outdoor haulage. Perfect for farm produce delivery, market wholesale and rural bulk transport.',
      facts: []
    },
    specs: [
      { label: 'Motor', value: '60V72V2500W motor PMSM' },
      { label: 'Differential', value: '5 hole' },
      { label: 'Rear cargo outer dimensions (L*W)', value: '1829mm*1372mm' },
      { label: 'Tire (F/R)', value: '450-12*4' },
      { label: 'Front suspension', value: 'Φ43 shock absorber' },
      { label: 'Brake (F/R)', value: '180 Drum brake' },
      { label: 'Speedometer', value: 'LCD meter' },
      { label: 'Roof', value: 'Iron' },
      { label: 'Headlamp', value: 'LED' },
      { label: 'Max load capacity', value: '≤1500kg' },
      { label: 'Max speed (km/h)', value: '≤40km/h' },
      { label: 'Range', value: '≤80km' }
    ],
    benefits: [
      {
        title: 'Front LED Headlight',
        description: 'Bright Illumination & Safer Driving',
        image: asset('detail-cargo-1829-b1.svg'),
        glyphs: [
          { src: 'detail-cargo-1829-b1-g1.svg', width: 82, height: 71, left: 11, top: 13 },
          { src: 'detail-cargo-1829-b1-g2.svg', width: 54, height: 52, left: 23, top: 24 },
          { src: 'detail-cargo-1829-b1-g3.svg', width: 43, height: 37, left: 28, top: 32 },
          { src: 'detail-cargo-1829-b1-g4.svg', width: 25, height: 25, left: 37, top: 37 },
          { src: 'detail-cargo-1829-b1-g5.svg', width: 12, height: 12, left: 43, top: 43 }
        ]
      },
      {
        title: 'Side Auxiliary Light',
        description: 'Enhanced Visibility & Safer Driving',
        image: asset('detail-cargo-1829-b2.svg'),
        glyphs: [{ src: 'detail-cargo-1829-b2-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Digital Instrument Panel',
        description: 'Clear Display & Real-Time Vehicle Information',
        image: asset('detail-cargo-1829-b3.svg'),
        glyphs: [{ src: 'detail-cargo-1829-b3-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Reinforced Steel Frame',
        description: 'Sturdy Structure & Reliable Load Support',
        image: asset('detail-cargo-1829-b4.svg'),
        glyphs: [{ src: 'detail-cargo-1829-b4-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Underbody Spare Tire',
        description: 'Convenient Storage & Easy Replacement',
        image: asset('detail-cargo-1829-b5.svg'),
        glyphs: [{ src: 'detail-cargo-1829-b5-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Rear Combination Tail Light',
        description: 'Clear Signals & Safer Driving',
        image: asset('detail-cargo-1829-b6.svg'),
        glyphs: [{ src: 'detail-cargo-1829-b6-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      }
    ],
    stories: [
      {
        title: 'Cargo1.829 Tricycle for Farm Delivery',
        description:
          'The QSD high-side cargo tricycle delivers reliable performance for farm produce and market cargo, lowering running costs and bringing more profit.',
        image: asset('detail-cargo-1829-s1.svg')
      },
      {
        title: 'New Dealer Partnership',
        description:
          'Our new authorized dealer partners with QSD. This high-side electric tricycle brings strong load capacity and low running cost, helping him grow local cargo delivery business.',
        image: asset('detail-cargo-1829-s2.svg')
      },
      {
        title: 'Construction Site Cargo Transport',
        description:
          'Built for heavy construction loads, this QSD tricycle runs steadily on rough roads and cuts logistics costs.',
        image: asset('detail-cargo-1829-s3.svg')
      },
      {
        title: 'Grain Wholesale Delivery',
        description:
          'The QSD Cargo tricycle easily transports bulk grain sacks. Its large cargo bed supports efficient daily distribution and helps the dealer grow his wholesale business.',
        image: asset('detail-cargo-1829-s4.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD-QSD Cargo1.829.',
    feedbacks: [
      {
        quote:
          'This high-side cargo tricycle with canopy protects goods from sun and rain. The large cargo bed is great for bulk farm supplies.',
        name: 'Mr. Ali',
        role: 'Fleet Dealer, Pakistan',
        avatar: asset('detail-cargo-1829-a1.png')
      },
      {
        quote:
          'The reinforced frame is solid for heavy loads. My customers love the all-weather design for market wholesale runs.',
        name: 'Ms. Khatun',
        role: 'Bike & EV Distributor, Bangladesh',
        avatar: asset('detail-cargo-1829-a2.png')
      },
      {
        quote:
          'Easy to assemble and spare parts are readily available. It is a steady seller for my rural client base.',
        name: 'Mr. Gurung',
        role: 'EV Dealer, Nepal',
        avatar: asset('detail-cargo-1829-a3.png')
      }
    ],
    conclusion:
      'QSD-Cargo1.829 is a practical electric three-wheeler fitted with an iron sun canopy and high-wall cargo bed, paired with a reliable permanent magnet synchronous motor. Its tall cargo compartment, weather protection design and affordable operation cost make it a versatile all-weather hauling choice for farm produce and wholesale market delivery. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question: '1. What benefits does the sun canopy of QSD-Cargo bring for drivers and cargo?',
        answer:
          'It shields both the driver and loaded goods from direct sunlight and light rain for all-day outdoor delivery.'
      },
      {
        question: '2. Can the high side cargo bed hold bulky and loose farm goods securely?',
        answer:
          'Yes. The high-wall cargo bed with a reinforced frame keeps bulky and loose farm goods secure during transport.'
      },
      {
        question: '3. Is this tricycle suitable for long hours of outdoor work under hot weather?',
        answer:
          'The sun canopy and durable electrical system make it suitable for long hours of outdoor work in hot weather.'
      },
      {
        question: '4. What extra standard accessories come with the QSD-Cargo?',
        answer:
          'It comes with an LCD speedometer, LED headlamp, iron roof and a heavy-duty differential as standard.'
      },
      {
        question: '5. Can we order this model as CKD kits for local assembly?',
        answer: 'Yes — QSD-Cargo1.829 can be supplied in CKD kits to support local assembly.'
      }
    ]
  },
  'qsd-tiger': {
    displayName: 'QSD-TIGER',
    heroImage: asset('detail-qsd-tiger-hero.png'),
    heroDescription:
      'A rugged enclosed-cab electric cargo four-wheeler built for heavy-duty urban & rural haulage. It delivers powerful traction, all-weather protection, solid durability and excellent load capacity.',
    carImages: [1, 2, 3, 4, 5].map((n) => asset(`detail-qsd-tiger-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '2kW', icon: 'motor' },
      { label: 'Range', value: '50 km', icon: 'range' },
      { label: 'Battery', value: '72V 100Ah', icon: 'battery' },
      { label: 'Top Speed', value: '≤45km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for heavy daily cargo runs',
      copy: 'The QSD-CARGO 1+1 is built to keep your goods moving — steadily, reliably and cost-effectively. Ideal for farm deliveries, local logistics and market haulage.',
      facts: [
        { icon: 'seat', text: '2persons' },
        { icon: 'climb', text: '≤25° climbing ability' },
        { icon: 'battery', text: '72V 100Ah' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '3130 × 1180 × 1670 mm' },
      { label: 'Motor type', value: 'Sine Wave' },
      { label: 'Brake type', value: 'Hydraulic Brake' },
      { label: 'Seating Capacity', value: '2 Passengers' },
      { label: 'Front wheel size', value: '450-12 Rim (Front ×2)' },
      { label: 'Motor', value: '2kW' },
      { label: 'Tire', value: 'F:450-10*1 R:450-12*2' },
      { label: 'Shock absorption', value: 'Hydraulic Shock Absorber' },
      { label: 'Top speed (km/h)', value: '≤45km/h' },
      { label: 'Driving Range', value: '50 km' },
      { label: 'Rear Wheel Size', value: '450-12 Rim (Rear ×2)' },
      { label: 'Battery', value: '72V 100Ah' },
      { label: 'Climbing ability', value: '≤25°' },
      { label: 'Charging Voltage', value: '220V,60Hz' }
    ],
    benefits: [
      {
        title: 'Roof LED Work Light',
        description: 'Bright illumination for night driving',
        image: asset('detail-qsd-tiger-b1.svg'),
        glyphs: [
          { src: 'detail-qsd-tiger-b1-g1.svg', width: 82, height: 41, left: 12, top: 32 },
          { src: 'detail-qsd-tiger-b1-g2.svg', width: 41, height: 38, left: 32, top: 39 },
          { src: 'detail-qsd-tiger-b1-g3.svg', width: 26, height: 13, left: 38, top: 44 }
        ]
      },
      {
        title: 'Front LED Headlight',
        description: 'Stylish lamp shape, stable lighting output',
        image: asset('detail-qsd-tiger-b2.svg'),
        glyphs: [{ src: 'detail-qsd-tiger-b2-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Multimedia Display Screen',
        description: 'Integrated entertainment & driving display',
        image: asset('detail-qsd-tiger-b3.svg'),
        glyphs: [{ src: 'detail-qsd-tiger-b3-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Gear Shift Knob',
        description: 'Simple R/N/D shifting, easy operation',
        image: asset('detail-qsd-tiger-b4.svg'),
        glyphs: [{ src: 'detail-qsd-tiger-b4-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Reinforced Chassis Frame',
        description: 'Robust structure, strong load capacity',
        image: asset('detail-qsd-tiger-b5.svg'),
        glyphs: [{ src: 'detail-qsd-tiger-b5-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      },
      {
        title: 'Patterned Cargo Bed',
        description: 'High-strength cargo box, durable & anti-slip',
        image: asset('detail-qsd-tiger-b6.svg'),
        glyphs: [{ src: 'detail-qsd-tiger-b6-g1.svg', width: 96, height: 96, left: 2, top: 2 }]
      }
    ],
    stories: [
      {
        title: 'Workshop’s Trusted Hauler',
        description:
          'The QSD electric cargo vehicle helps this metal workshop owner move materials and products conveniently every day.',
        image: asset('detail-qsd-tiger-s1.svg')
      },
      {
        title: 'Construction Site Workhorse',
        description:
          'Our client relies on the QSD electric cargo truck to move construction pipes and materials, cutting daily transport costs.',
        image: asset('detail-qsd-tiger-s2.svg')
      },
      {
        title: 'Factory Logistics Upgrade',
        description:
          'Our Indian partner uses the QSD cabin electric truck for factory material runs, cutting logistics cost with stable, efficient transport.',
        image: asset('detail-qsd-tiger-s3.svg')
      },
      {
        title: 'Farm-to-Market Hauling',
        description:
          'Our farmer customer relies on this QSD electric vehicle to ship mango harvest, reducing transport expenses for his fruit business.',
        image: asset('detail-qsd-tiger-s4.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD Tiger.',
    feedbacks: [
      {
        quote:
          'It navigates country roads smoothly. The cargo bed is spacious, and it saves me a lot on daily transport costs for fruits.',
        name: 'Mr. Reddy',
        role: 'Farmer, India',
        avatar: asset('detail-qsd-tiger-a1.png')
      },
      {
        quote:
          'Solid build, strong load capacity. It handles construction materials reliably even on bumpy site roads.',
        name: 'Ms. Sultana',
        role: 'Building Material Trader, Bangladesh',
        avatar: asset('detail-qsd-tiger-a2.png')
      },
      {
        quote:
          'Easy to drive and low maintenance. It has become my trusted daily vehicle for workshop deliveries.',
        name: 'Mr. Karki',
        role: 'Workshop Owner, Nepal',
        avatar: asset('detail-qsd-tiger-a3.png')
      }
    ],
    conclusion:
      'QSD-TIGER is a heavy-duty electric four-wheeler featuring an enclosed cabin and 72V sine wave motor. With large cargo bed layout, driver-friendly controls and excellent running economy, it offers a durable, profitable urban and rural cargo transport option. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question: '1. What makes the QSD-TIGER different from other electric cargo four-wheelers?',
        answer:
          'The QSD-TIGER has a reinforced heavy-duty chassis, robust suspension and 72V sine wave motor. Its enclosed cabin and large cargo box give it outstanding performance on rough rural roads.'
      },
      {
        question: '2. What is the driving range of the QSD-TIGER on a single charge?',
        answer: 'The QSD-TIGER delivers a driving range of 50 km on a single charge.'
      },
      {
        question: '3. How long does it take to fully charge the QSD-TIGER?',
        answer: 'A full charge typically takes 6–8 hours with the standard 220V charger.'
      },
      {
        question: '4. What safety and load features does the QSD-TIGER offer?',
        answer:
          'It features a hydraulic braking system, hydraulic shock absorbers, an enclosed cabin and a large reinforced cargo bed.'
      },
      {
        question: '5. What is the maximum loading capacity of the QSD-TIGER?',
        answer:
          'The QSD-TIGER is engineered for heavy-duty haulage with a robust chassis and large cargo bed for daily commercial loads.'
      }
    ]
  },
  'qsd-stone': {
    displayName: 'QSD-STONE',
    heroImage: asset('detail-qsd-stone-hero.png'),
    heroDescription:
      'A heavy-duty enclosed-cab electric cargo four-wheeler optimized for frequent daily hauling. It features consistent power delivery, weather-resistant cabin, long-lasting build and ample cargo space.',
    carImages: [1, 2, 3, 4, 5, 6].map((n) => asset(`detail-qsd-stone-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '2kW', icon: 'motor' },
      { label: 'Range', value: '≥160km', icon: 'range' },
      { label: 'Battery', value: '72V 150Ah', icon: 'battery' },
      { label: 'Top Speed', value: '45km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for flexible on-demand cargo transport',
      copy: 'The QSD-STONE is made to move your payload efficiently — agile, sturdy and low on running costs. Ideal for roadside trade supply, suburban haulage and regular market drops.',
      facts: [
        { icon: 'seat', text: '2persons' },
        { icon: 'climb', text: '≤15° climbing ability' },
        { icon: 'battery', text: '72V 150Ah' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '3278*1445*1756 mm' },
      { label: 'Motor type', value: 'Permanent Magnet Synchronous Motor' },
      { label: 'Brake type', value: 'front & rear disc brake' },
      { label: 'Seating Capacity', value: '2 Passengers' },
      { label: 'Front wheel size', value: '12" Alloy rim' },
      { label: 'Motor', value: '2kW' },
      { label: 'Tire', value: '155-70-12 tyre' },
      { label: 'Shock absorption', value: 'Independent suspension' },
      { label: 'Top speed (km/h)', value: '≤45km/h' },
      { label: 'Driving Range', value: '≥160km' },
      { label: 'Rear Wheel Size', value: '12" Alloy rim' },
      { label: 'Battery', value: '72V 150Ah' },
      { label: 'Climbing ability', value: '≤15°' },
      { label: 'Charging Voltage', value: '220V,60Hz' }
    ],
    benefits: [
      {
        title: 'Side Rearview Mirror',
        description: 'Wide field of view, safer lane observation',
        image: asset('detail-qsd-stone-b1.svg'),
        glyphs: [
          { src: 'detail-qsd-stone-b1-g1.svg', width: 41, height: 44, left: 31, top: 19 },
          { src: 'detail-qsd-stone-b1-g2.svg', width: 66, height: 21, left: 19, top: 31 },
          { src: 'detail-qsd-stone-b1-g3.svg', width: 33, height: 8, left: 37, top: 49 },
          { src: 'detail-qsd-stone-b1-g4.svg', width: 22, height: 14, left: 43, top: 61 }
        ]
      },
      {
        title: 'Front LED Headlight',
        description: 'Stylish lamp shape, stable lighting output',
        image: asset('detail-qsd-stone-b2.svg'),
        glyphs: [
          { src: 'detail-qsd-stone-b2-g1.svg', width: 60, height: 55, left: 20, top: 21 },
          { src: 'detail-qsd-stone-b2-g2.svg', width: 42, height: 38, left: 29, top: 29 },
          { src: 'detail-qsd-stone-b2-g3.svg', width: 88, height: 38, left: 8, top: 31 },
          { src: 'detail-qsd-stone-b2-g4.svg', width: 22, height: 28, left: 41, top: 36 }
        ]
      },
      {
        title: 'Multifunctional Steering Wheel',
        description: 'Convenient control buttons, easy operation',
        image: asset('detail-qsd-stone-b3.svg'),
        glyphs: [
          { src: 'detail-qsd-stone-b3-g1.svg', width: 64, height: 64, left: 18, top: 16 },
          { src: 'detail-qsd-stone-b3-g2.svg', width: 48, height: 11, left: 28, top: 34 },
          { src: 'detail-qsd-stone-b3-g3.svg', width: 24, height: 24, left: 38, top: 36 },
          { src: 'detail-qsd-stone-b3-g4.svg', width: 60, height: 40, left: 22, top: 39 },
          { src: 'detail-qsd-stone-b3-g5.svg', width: 10, height: 8, left: 47, top: 46 }
        ]
      },
      {
        title: 'Gear Shift Knob',
        description: 'Simple R/N/D shifting, easy operation',
        image: asset('detail-qsd-stone-b4.svg'),
        glyphs: [
          { src: 'detail-qsd-stone-b4-g1.svg', width: 24, height: 14, left: 40, top: 25 },
          { src: 'detail-qsd-stone-b4-g2.svg', width: 8, height: 41, left: 48, top: 27 },
          { src: 'detail-qsd-stone-b4-g3.svg', width: 52, height: 8, left: 26, top: 53 },
          { src: 'detail-qsd-stone-b4-g4.svg', width: 34, height: 14, left: 33, top: 62 }
        ]
      },
      {
        title: 'Inner Door Handle',
        description: 'Smooth operation, convenient window control',
        image: asset('detail-qsd-stone-b5.svg'),
        glyphs: [
          { src: 'detail-qsd-stone-b5-g1.svg', width: 3, height: 3, left: 69, top: 33 },
          { src: 'detail-qsd-stone-b5-g2.svg', width: 48, height: 19, left: 26, top: 42 },
          { src: 'detail-qsd-stone-b5-g3.svg', width: 32, height: 8, left: 35, top: 46 }
        ]
      },
      {
        title: 'Outer Door Handle',
        description: 'Sturdy build, easy to open and close',
        image: asset('detail-qsd-stone-b6.svg'),
        glyphs: [
          { src: 'detail-qsd-stone-b6-g1.svg', width: 64, height: 40, left: 18, top: 30 },
          { src: 'detail-qsd-stone-b6-g2.svg', width: 4, height: 4, left: 71, top: 38 },
          { src: 'detail-qsd-stone-b6-g3.svg', width: 46, height: 16, left: 27, top: 44 },
          { src: 'detail-qsd-stone-b6-g4.svg', width: 28, height: 11, left: 34, top: 46 }
        ]
      }
    ],
    stories: [
      {
        title: 'Farm Fresh Delivery with QSD-STONE',
        description:
          'Ideal for agricultural produce delivery. QSD-STONE handles farm lanes smoothly, offering reliable loading and low running cost for farmers’ daily vegetable supply.',
        image: asset('detail-qsd-stone-s1.svg')
      },
      {
        title: 'South Asia Water Delivery',
        description:
          'A local supplier uses compact electric cargo vehicles for daily water deliveries, ensuring easy loading and efficient short-distance transport.',
        image: asset('detail-qsd-stone-s2.svg')
      },
      {
        title: 'Bangladesh Fresh Produce Delivery',
        description:
          'A local distributor uses QSD electric cargo vehicles for daily produce deliveries, offering easy loading and flexible transport for small businesses.',
        image: asset('detail-qsd-stone-s3.png')
      },
      {
        title: 'South Asia Local Goods Distribution',
        description:
          'A local supplier uses QSD electric cargo vehicles for daily goods delivery, providing flexible and convenient transport for neighborhood businesses.',
        image: asset('detail-qsd-stone-s4.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD Stone.',
    feedbacks: [
      {
        quote:
          'It handles hilly rural roads steadily. The enclosed cabin keeps me comfortable, and it cuts my daily delivery cost greatly.',
        name: 'Mr. Patel',
        role: 'Grocery Supplier, India',
        avatar: asset('detail-qsd-stone-a1.png')
      },
      {
        quote:
          'Tough frame and reliable braking system. It carries bulk goods well even on rough village tracks.',
        name: 'Ms. Akter',
        role: 'Wholesale Merchant, Bangladesh',
        avatar: asset('detail-qsd-stone-a2.png')
      },
      {
        quote:
          'Compact body with large cargo space. Simple to operate and cheap to maintain for my regular supply runs.',
        name: 'Mr. Thapa',
        role: 'Local Distributor, Nepal',
        avatar: asset('detail-qsd-stone-a3.png')
      }
    ],
    conclusion:
      'QSD-STONE is a compact electric four-wheeler optimized for frequent light cargo runs. Equipped with an enclosed cabin and multifunctional steering wheel, it boasts a flexible cargo tray, nimble handling and ultra-low daily operating expense. It is a practical all-weather delivery vehicle for towns, villages and suburban supply routes. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question: '1. What road conditions is the QSD-STONE suitable for?',
        answer:
          'It adapts well to narrow village lanes, bumpy rural roads and short urban suburban delivery routes.'
      },
      {
        question: '2. Can the cargo bed of QSD-STONE be customized?',
        answer:
          'Yes — the cargo bed layout can be customized according to your delivery requirements.'
      },
      {
        question: '3. What battery options are available for the QSD-STONE?',
        answer: 'The QSD-STONE is equipped with a 72V 150Ah battery for a driving range of ≥160km.'
      },
      {
        question:
          '4. Does the QSD-STONE support after-sales service and spare parts supply locally?',
        answer: 'Yes — QSD supports local dealers with spare parts supply and after-sales service.'
      },
      {
        question: '5. Is the enclosed cabin of QSD-STONE waterproof and dustproof?',
        answer:
          'The enclosed cabin is weather-resistant and designed to protect the driver from rain, wind and dust.'
      }
    ]
  },
  'qsd-lion': {
    displayName: 'QSD-LION',
    heroImage: asset('detail-qsd-lion-hero.png'),
    heroDescription:
      'A compact enclosed-cab electric cargo four-wheeler built for urban narrow-road delivery. It boasts flexible maneuverability, comfortable closed cabin, easy operation and practical cargo bed for daily city logistics.',
    carImages: [1, 2, 3, 4, 5].map((n) => asset(`detail-qsd-lion-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '3kW', icon: 'motor' },
      { label: 'Range', value: '≥60km', icon: 'range' },
      { label: 'Battery', value: '72V 100Ah', icon: 'battery' },
      { label: 'Top Speed', value: '45km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for all-weather urban cargo delivery',
      copy: 'The QSD-LION delivers reliable hauling with a fully enclosed cabin — tough, comfortable and easy to maneuver. Perfect for city distribution, grocery supply and daily short-distance freight runs.',
      facts: [
        { icon: 'seat', text: '2persons' },
        { icon: 'climb', text: '≤15° climbing ability' },
        { icon: 'battery', text: '72V 100Ah' }
      ]
    },
    specs: [
      { label: 'Dimensions (L-W-H)', value: '2985*1200*1730mm' },
      { label: 'Motor type', value: 'Sine Wave' },
      { label: 'Brake type', value: 'F & R Drum brake' },
      { label: 'Seating Capacity', value: '2 Passengers' },
      { label: 'Front wheel size', value: '400-12*2 Rim' },
      { label: 'Motor', value: '3kW' },
      { label: 'Tire', value: '400-12*4' },
      { label: 'Shock absorption', value: 'Hydraulic shocker' },
      { label: 'Top speed (km/h)', value: '≤45km/h' },
      { label: 'Driving Range', value: '≥60km' },
      { label: 'Rear Wheel Size', value: '400-12*2 Rim' },
      { label: 'Battery', value: '72V 100Ah' },
      { label: 'Climbing ability', value: '≤15°' },
      { label: 'Charging Voltage', value: '220V,60Hz' },
      { label: 'Charging time', value: '6-8hours' },
      { label: 'Transmission mode', value: 'GEAR' }
    ],
    benefits: [
      {
        title: 'Side Rearview Mirror',
        description: 'Wide field of view, safer lane observation',
        image: asset('detail-qsd-lion-b1.svg'),
        glyphs: [
          { src: 'detail-qsd-lion-b1-g1.svg', width: 41, height: 44, left: 31, top: 19 },
          { src: 'detail-qsd-lion-b1-g2.svg', width: 66, height: 21, left: 19, top: 31 },
          { src: 'detail-qsd-lion-b1-g3.svg', width: 33, height: 8, left: 37, top: 49 },
          { src: 'detail-qsd-lion-b1-g4.svg', width: 22, height: 14, left: 43, top: 61 }
        ]
      },
      {
        title: 'Headlight',
        description: 'Bright LED lighting, clear sight for night delivery',
        image: asset('detail-qsd-lion-b2.svg'),
        glyphs: [
          { src: 'detail-qsd-lion-b2-g1.svg', width: 60, height: 55, left: 20, top: 21 },
          { src: 'detail-qsd-lion-b2-g2.svg', width: 88, height: 38, left: 8, top: 31 },
          { src: 'detail-qsd-lion-b2-g3.svg', width: 42, height: 38, left: 29, top: 29 },
          { src: 'detail-qsd-lion-b2-g4.svg', width: 22, height: 28, left: 41, top: 36 }
        ]
      },
      {
        title: 'Heavy-duty Tire',
        description: 'Deep tread design, strong grip for rough roads',
        image: asset('detail-qsd-lion-b3.svg'),
        glyphs: [{ src: 'detail-qsd-lion-b3-g1.svg', width: 58, height: 58, left: 20, top: 22 }]
      },
      {
        title: 'Leaf Spring Suspension',
        description: 'High load-bearing capacity, stable ride with cargo',
        image: asset('detail-qsd-lion-b4.svg'),
        glyphs: [
          { src: 'detail-qsd-lion-b4-g1.svg', width: 24, height: 14, left: 40, top: 25 },
          { src: 'detail-qsd-lion-b4-g2.svg', width: 8, height: 41, left: 48, top: 27 },
          { src: 'detail-qsd-lion-b4-g3.svg', width: 52, height: 8, left: 26, top: 53 },
          { src: 'detail-qsd-lion-b4-g4.svg', width: 34, height: 14, left: 33, top: 62 }
        ]
      },
      {
        title: 'Digital Dashboard',
        description: 'Clear data display, comfortable enclosed driving space',
        image: asset('detail-qsd-lion-b5.svg'),
        glyphs: [
          { src: 'detail-qsd-lion-b5-g1.svg', width: 64, height: 64, left: 19, top: 18 },
          { src: 'detail-qsd-lion-b5-g2.svg', width: 48, height: 11, left: 29, top: 36 },
          { src: 'detail-qsd-lion-b5-g3.svg', width: 24, height: 24, left: 39, top: 38 },
          { src: 'detail-qsd-lion-b5-g4.svg', width: 60, height: 40, left: 23, top: 41 },
          { src: 'detail-qsd-lion-b5-g5.svg', width: 10, height: 8, left: 48, top: 48 }
        ]
      },
      {
        title: 'Rear Combination Lamp',
        description: 'High visibility warning lights, safer reverse and braking',
        image: asset('detail-qsd-lion-b6.svg'),
        glyphs: [
          { src: 'detail-qsd-lion-b6-g1.svg', width: 64, height: 40, left: 18, top: 30 },
          { src: 'detail-qsd-lion-b6-g2.svg', width: 4, height: 4, left: 71, top: 38 },
          { src: 'detail-qsd-lion-b6-g3.svg', width: 46, height: 16, left: 27, top: 44 },
          { src: 'detail-qsd-lion-b6-g4.svg', width: 28, height: 11, left: 34, top: 46 }
        ]
      }
    ],
    stories: [
      {
        title: 'QSD-LION Dealer Success',
        description:
          'Ideal for local dealership business. QSD-LION gains high market recognition, bringing steady orders and low operating cost for regional electric vehicle dealers.',
        image: asset('detail-qsd-lion-s1.svg')
      },
      {
        title: 'QSD-LION Farm Supply Success',
        description:
          'Ideal for fresh vegetable market supply. QSD-LION carries farm produce reliably, supporting vendors’ daily trade with strong load capacity and affordable operation cost.',
        image: asset('detail-qsd-lion-s2.svg')
      },
      {
        title: 'QSD-LION Logistics Success',
        description:
          'Ideal for warehouse and parcel logistics. QSD-LION easily navigates factory yards, delivers stable load capacity and low running cost for local distribution operators.',
        image: asset('detail-qsd-lion-s3.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD Lion.',
    feedbacks: [
      {
        quote:
          'The QSD Lion attracts lots of local buyers. Its enclosed cab design stands out, sales keep growing, and after-sales support from the team is reliable.',
        name: 'Mr. Arif',
        role: 'Authorized Dealer, Pakistan',
        avatar: asset('detail-qsd-lion-a1.png')
      },
      {
        quote:
          'Customers love its all-weather cabin and stable power. Repeat orders come in steadily, it’s a profitable model for my dealership.',
        name: 'Ms. Devi',
        role: 'Regional Agent, Sri Lanka',
        avatar: asset('detail-qsd-lion-a2.png')
      },
      {
        quote:
          'Easy to demonstrate and introduce. Good build quality brings fewer complaints, helping me build trust with my local buyers.',
        name: 'Mr. Karim',
        role: 'Distributor, Myanmar',
        avatar: asset('detail-qsd-lion-a3.png')
      }
    ],
    conclusion:
      'QSD-LION is a sturdy electric four-wheeler built for reliable daily cargo delivery. With a spacious enclosed cabin and stable power output, it delivers strong load capacity, smooth driving performance and low operational cost. It is an all-weather commercial transport solution for urban distribution, wholesale supply and inter-village hauling. Discover more electric mobility products from QSD.',
    faqs: [
      {
        question: '1. What road conditions is the QSD-LION suitable for?',
        answer:
          'It performs well on city paved roads, suburban roads and rough village tracks. Its stable chassis and good shock absorption let it adapt to complex daily delivery road conditions.'
      },
      {
        question: '2. Can the cargo bed of QSD-LION be customized?',
        answer: 'Yes — the cargo bed can be customized to suit different delivery requirements.'
      },
      {
        question: '3. What battery options are available for the QSD-LION?',
        answer: 'The QSD-LION is equipped with a 72V 100Ah battery for a driving range of ≥60km.'
      },
      {
        question:
          '4. Does the QSD-LION support after-sales service and spare parts supply locally?',
        answer: 'Yes — QSD supports local dealers with spare parts supply and after-sales service.'
      },
      {
        question: '5. Is the enclosed cabin of QSD-LION waterproof and dustproof?',
        answer:
          'The enclosed cabin is weather-resistant and designed to protect the driver from rain, wind and dust.'
      }
    ]
  },
  'qsd-red-rice': {
    displayName: 'QSD-Red Rice',
    heroImage: asset('detail-qsd-red-rice-hero.png'),
    heroDescription:
      'A compact practical electric two-wheeler built for urban daily commuting & light parcel delivery. It boasts flexible maneuverability, easy operation, comfortable seat and sturdy rear rack for daily short-distance logistics.',
    carImages: [1, 2, 3, 4].map((n) => asset(`detail-qsd-red-rice-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '1 kW', icon: 'motor' },
      { label: 'Brake', value: 'Front / Rear Disc Brake', icon: 'range' },
      { label: 'Battery', value: '72V 20Ah', icon: 'battery' },
      { label: 'Top Speed', value: '40-45km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for flexible urban daily commuting & light delivery',
      copy: 'This QSD light electric two-wheeler balances practicality and agility. Compact body, easy to weave through city streets. Great for daily commuting, small parcel delivery and short urban errands.',
      facts: []
    },
    specs: [
      { label: 'Motor', value: '1 kW' },
      { label: 'Alarm', value: 'Dual Remote Alarm' },
      { label: 'Turn Signal', value: 'Front Integrated / Rear Split Turn Signal' },
      { label: 'Front Wheel', value: '3.0-12* Iron Wheel, Disc Brake' },
      { label: 'Front Fork', value: '31-tube Hydraulic Front Fork' },
      { label: 'Dashboard', value: 'Digital Display Dashboard' },
      { label: 'Handlebar', value: 'Aircraft Handlebar' },
      { label: 'Lighting', value: 'Headlight / Rear Integrated Tail Light with Brake Light' },
      { label: 'Tire', value: 'Front / Rear 90/90-12 Tubeless Tire' },
      { label: 'Brake', value: 'Front & Rear Disc Brake' },
      { label: 'Shock Absorber', value: 'YINLIAN Thickened Seat Shock Absorber' },
      { label: 'Seat', value: 'Integrated Comfort Seat' },
      { label: 'Footrest', value: 'Front / Rear Footrest' },
      { label: 'Battery', value: '72V20AH' },
      { label: 'Riding Speed', value: '40-45 km/h' },
      { label: 'Endurance Mileage', value: 'Approx. 2-3 km per 1Ah battery capacity' }
    ],
    benefits: [
      {
        title: 'Headlight',
        description: 'Bright LED lighting, clear vision for night riding',
        image: asset('detail-qsd-red-rice-b1.svg'),
        glyphs: [{ src: 'detail-qsd-red-rice-b1-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Swappable Battery',
        description: 'Quick battery replacement, easy to extend mileage',
        image: asset('detail-qsd-red-rice-b2.svg'),
        glyphs: [{ src: 'detail-qsd-red-rice-b2-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Storage Box',
        description: 'Large-capacity storage, keep goods safe and tidy',
        image: asset('detail-qsd-red-rice-b3.svg'),
        glyphs: [{ src: 'detail-qsd-red-rice-b3-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Shock Absorber',
        description: 'Excellent damping effect, smooth ride on bumpy roads',
        image: asset('detail-qsd-red-rice-b4.svg'),
        glyphs: [{ src: 'detail-qsd-red-rice-b4-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Digital Dashboard',
        description: 'Clear data display, easily check speed and mileage',
        image: asset('detail-qsd-red-rice-b5.svg'),
        glyphs: [{ src: 'detail-qsd-red-rice-b5-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Rear Combination Lamp',
        description: 'High visibility warning lights, safer reverse and braking',
        image: asset('detail-qsd-red-rice-b6.svg'),
        glyphs: [{ src: 'detail-qsd-red-rice-b6-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      }
    ],
    stories: [
      {
        title: 'Red Rice Rural Partner Story',
        description:
          'Built for rural routes, QSD Red Rice brings reliable transport solutions for villagers. This dealer wins trust and steady sales across countryside areas.',
        image: asset('detail-qsd-red-rice-s1.svg')
      },
      {
        title: 'Red Rice Dealer Story',
        description:
          'The QSD Red Rice helps this dealer capture the urban light logistics market. Durable and easy to maintain, it gains great popularity among delivery riders.',
        image: asset('detail-qsd-red-rice-s2.svg')
      },
      {
        title: 'Red Rice Urban EV Retail Success',
        description:
          'QSD Red Rice attracts urban delivery riders. Reliable performance helps this dealer expand steadily.',
        image: asset('detail-qsd-red-rice-s3.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD Red Rice.',
    feedbacks: [
      {
        quote:
          'The QSD Red Rice is lightweight and agile. Its swappable battery greatly cuts downtime for delivery riders.',
        name: 'Mr. Raj',
        role: 'Authorized Dealer, India',
        avatar: asset('detail-qsd-red-rice-a1.png')
      },
      {
        quote:
          'Buyers love its sturdy rear rack and low running cost. It sells fast for urban last-mile delivery.',
        name: 'Ms. Sara',
        role: 'Regional Agent, Bangladesh',
        avatar: asset('detail-qsd-red-rice-a2.png')
      },
      {
        quote:
          'Simple structure, easy maintenance. My customers can fix small issues locally without delay.',
        name: 'Mr. Naveen',
        role: 'Distributor, Nepal',
        avatar: asset('detail-qsd-red-rice-a3.png')
      }
    ],
    conclusion:
      'QSD Red Rice is a practical electric two-wheeler built for last-mile delivery. It features a robust rear cargo rack, flexible swappable battery and comfortable shock absorption. Lightweight and easy to maneuver, it cuts delivery costs greatly. It is ideal for urban courier, small trade and rural short-distance transport. Explore more electric mobility solutions from QSD.',
    faqs: [
      {
        question: '1. What kind of scenarios is the QSD Red Rice suitable for?',
        answer: 'It fits urban courier delivery, shop distribution and rural short trips.'
      },
      {
        question: '2. Does QSD Red Rice support swappable batteries?',
        answer:
          'Yes — the swappable battery design allows quick replacement and extended mileage with minimal downtime.'
      },
      {
        question: '3. How about the maintenance cost of QSD Red Rice?',
        answer:
          'Its simple structure and widely available spare parts keep maintenance fast and affordable.'
      },
      {
        question: '4. Can the rear rack load different delivery containers?',
        answer: 'Yes — the sturdy rear rack can carry a range of delivery boxes and containers.'
      },
      {
        question: '5. Is the QSD Red Rice suitable for long daily delivery shifts?',
        answer:
          'Yes — its comfortable seat, shock absorption and swappable battery make long daily delivery shifts practical.'
      }
    ]
  },
  'qsd-edge': {
    displayName: 'QSD-Edge',
    heroImage: asset('detail-qsd-edge-hero.png'),
    heroDescription:
      'A high-power electric two-wheeler for heavy delivery. It comes with 1000W motor and reliable disc brakes, offering strong load capacity for urban logistics and parcel delivery.',
    carImages: [1, 2, 3, 4, 5].map((n) => asset(`detail-qsd-edge-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '1 kW', icon: 'motor' },
      { label: 'Brake', value: 'Front / Rear Disc Brake', icon: 'range' },
      { label: 'Battery', value: '72V 20Ah', icon: 'battery' },
      { label: 'Top Speed', value: '40-45km/h', icon: 'speed' }
    ],
    route: {
      title: 'Built for heavy-duty commercial delivery',
      copy: 'This QSD-Edge electric two-wheeler features 1000W strong power and dual disc brakes. Upgraded shock absorption ensures smooth rides on rough roads. Perfect for parcel delivery, shop supply and short-haul logistics.',
      facts: []
    },
    specs: [
      { label: 'Motor', value: '1 kW' },
      { label: 'Alarm', value: 'Dual Remote Alarm' },
      { label: 'Turn Signal', value: 'Front Integrated / Rear Split Turn Signal' },
      { label: 'Front Wheel', value: '3.0-12* Iron Wheel, Disc Brake' },
      { label: 'Front Fork', value: '31-tube Hydraulic Front Fork' },
      { label: 'Dashboard', value: 'Digital Display Dashboard' },
      { label: 'Handlebar', value: 'Aircraft Handlebar' },
      { label: 'Lighting', value: 'Headlight / Rear Integrated Tail Light with Brake Light' },
      { label: 'Tire', value: 'Front / Rear 90/90-12 Tubeless Tire' },
      { label: 'Brake', value: 'Front & Rear Disc Brake' },
      { label: 'Shock Absorber', value: 'Thickened Seat Shock Absorber' },
      { label: 'Seat', value: 'Integrated Comfort Seat' },
      { label: 'Footrest', value: 'Front / Rear Footrest' },
      { label: 'Battery', value: '72V20AH' },
      { label: 'Riding Speed', value: '40-45 km/h' },
      { label: 'Endurance Mileage', value: 'Approx. 2-3 km per 1Ah battery capacity' }
    ],
    benefits: [
      {
        title: 'Headlight',
        description: 'Bright LED lighting, clear vision for night riding',
        image: asset('detail-qsd-edge-b1.svg'),
        glyphs: [{ src: 'detail-qsd-edge-b1-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Swappable Battery',
        description: 'Quick battery replacement, easy to extend mileage',
        image: asset('detail-qsd-edge-b2.svg'),
        glyphs: [{ src: 'detail-qsd-edge-b2-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Storage Box',
        description: 'Large-capacity storage, keep goods safe and tidy',
        image: asset('detail-qsd-edge-b3.svg'),
        glyphs: [{ src: 'detail-qsd-edge-b3-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Shock Absorber',
        description: 'Excellent damping effect, smooth ride on bumpy roads',
        image: asset('detail-qsd-edge-b4.svg'),
        glyphs: [{ src: 'detail-qsd-edge-b4-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Digital Dashboard',
        description: 'Clear data display, easily check speed and mileage',
        image: asset('detail-qsd-edge-b5.svg'),
        glyphs: [{ src: 'detail-qsd-edge-b5-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Rear Combination Lamp',
        description: 'High visibility warning lights, safer reverse and braking',
        image: asset('detail-qsd-edge-b6.svg'),
        glyphs: [{ src: 'detail-qsd-edge-b6-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      }
    ],
    stories: [
      {
        title: 'QSD-Edge for Rural Business',
        description:
          'Built for tough rural roads, the QSD-Edge delivers steady power and solid load capacity. It helps this owner run daily delivery work smoothly and earn stable income for his family.',
        image: asset('detail-qsd-edge-s1.svg')
      },
      {
        title: 'Proven Winner for Local Dealers',
        description:
          'With strong power and dependable build, QSD-Edge earns great feedback from local buyers. It helps this dealer attract more customers and grow his delivery vehicle business steadily.',
        image: asset('detail-qsd-edge-s2.svg')
      },
      {
        title: 'QSD-Edge Dealer Success Story',
        description:
          'This reliable electric two-wheeler wins high market recognition. Great power and stable performance help this dealer expand delivery customer groups and boost sales steadily.',
        image: asset('detail-qsd-edge-s3.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD Edge.',
    feedbacks: [
      {
        quote:
          'We have many small business owners choosing this model. It holds up well for daily commercial use and the battery life meets long working hours.',
        name: 'Mr. Arif',
        role: 'Authorized Dealer, Pakistan',
        avatar: asset('detail-qsd-edge-a1.png')
      },
      {
        quote:
          'The ergonomic seat and clear windshield are big pluses. Riders feel less tired after a full day of deliveries, so repurchase rate keeps rising.',
        name: 'Ms. Priya',
        role: 'Regional Agent, Sri Lanka',
        avatar: asset('detail-qsd-edge-a2.png')
      },
      {
        quote:
          'Our market cares a lot about spare parts supply. QSD-Edge has accessible parts support, which helps us solve after-sales problems quickly.',
        name: 'Mr. Kamal',
        role: 'Distributor, Bhutan',
        avatar: asset('detail-qsd-edge-a3.png')
      }
    ],
    conclusion:
      'QSD Edge is built for operators who rely on their vehicle all day long. Prioritizing rider comfort and consistent output, it features an ergonomic seating setup, clear wind deflector and heavy-duty frame. It excels on long-distance daily runs and uneven country roads, keeping operational downtime low. It is well suited for wholesalers, farm suppliers and delivery teams looking for a durable electric work bike. Check out more practical electric transport options from QSD.',
    faqs: [
      {
        question: '1. What makes the QSD Edge different from regular delivery e-bikes?',
        answer:
          'It combines a 1000W high-power motor, dual disc brakes and a heavy-duty frame, giving it stronger load capacity and reliability for commercial delivery.'
      },
      {
        question: '2. How comfortable is it for riders during all-day shifts?',
        answer:
          'The ergonomic seat, upgraded shock absorption and clear windshield reduce rider fatigue during long daily shifts.'
      },
      {
        question: '3. Is the frame resistant to rust in humid coastal areas?',
        answer:
          'The frame is treated with an anti-corrosion process to resist rust in humid and coastal environments.'
      },
      {
        question: '4. Can I customize it with extra lights and cargo fixtures?',
        answer:
          'Yes — optional lights and cargo fixtures can be configured based on your delivery requirements.'
      },
      {
        question: '5. What support does QSD provide for dealer training?',
        answer:
          'QSD provides product training, technical documentation and after-sales support to help dealers serve their local markets.'
      }
    ]
  },
  'qsd-u2': {
    displayName: 'QSD-U2',
    heroImage: asset('detail-qsd-u2-hero.png'),
    heroDescription:
      'A versatile electric two-wheeler for commuting and light cargo. Fitted with an 800W true-rated motor and hydraulic front fork, it rides smoothly with stable braking. Perfect for family trips and local small deliveries.',
    carImages: [1, 2, 3, 4, 5].map((n) => asset(`detail-qsd-u2-car-${n}.png`)),
    highlights: [
      { label: 'Motor', value: '800 W', icon: 'motor' },
      { label: 'Range', value: '90 km', icon: 'range' },
      { label: 'Battery', value: '60/72V', icon: 'battery' },
      { label: 'Top Speed', value: '45km/h', icon: 'speed' }
    ],
    route: {
      title: 'Balanced for Daily Rides & Light Cargo',
      copy: 'U2 electric two-wheeler comes with 800W steady motor and hydraulic front fork. Tubeless tires and dual disc brakes bring reliable safety. Great for family trips, local errands and small daily deliveries.',
      facts: []
    },
    specs: [
      { label: 'Motor', value: '800 W' },
      { label: 'Tire', value: '3.00-16 Tubeless Tire' },
      { label: 'Headlight', value: 'High-brightness dedicated headlight' },
      { label: 'Dashboard', value: 'Digital dashboard' },
      { label: 'Front Fork', value: '31-tube hydraulic front fork' },
      { label: 'Controller', value: '12-tube Controller' },
      { label: 'Range', value: 'approx 90 km at medium speed' },
      { label: 'Battery & Charger', value: '60/72V, 60/72V/3A' },
      { label: 'Saddle', value: 'Foam-padded saddle' },
      { label: 'Braking System', value: 'Front & rear disc brakes' },
      { label: 'Speed', value: '45 km/h' },
      { label: 'Available Colors', value: 'Blue, Red, Purple, White, Black' }
    ],
    benefits: [
      {
        title: 'Headlight',
        description: 'Bright LED lighting, clear vision for night riding',
        image: asset('detail-qsd-u2-b1.svg'),
        glyphs: [{ src: 'detail-qsd-u2-b1-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Swappable Battery',
        description: 'Quick battery replacement, easy to extend mileage',
        image: asset('detail-qsd-u2-b2.svg'),
        glyphs: [{ src: 'detail-qsd-u2-b2-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Shock Absorber',
        description: 'Smooth Ride Over Rough Terrain',
        image: asset('detail-qsd-u2-b3.svg'),
        glyphs: [{ src: 'detail-qsd-u2-b3-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Shock Absorber',
        description: 'Excellent damping effect, smooth ride on bumpy roads',
        image: asset('detail-qsd-u2-b4.svg'),
        glyphs: [{ src: 'detail-qsd-u2-b4-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Digital Dashboard',
        description: 'Clear data display, easily check speed and mileage',
        image: asset('detail-qsd-u2-b5.svg'),
        glyphs: [{ src: 'detail-qsd-u2-b5-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      },
      {
        title: 'Rear Combination Lamp',
        description: 'High visibility warning lights, safer reverse and braking',
        image: asset('detail-qsd-u2-b6.svg'),
        glyphs: [{ src: 'detail-qsd-u2-b6-g1.png', width: 100, height: 100, left: 0, top: 0 }]
      }
    ],
    stories: [
      {
        title: 'U2 Local Launch Success',
        description:
          'Our local dealer hosted a vibrant roadshow for U2. The stylish and practical e-bike won wide recognition from local buyers, bringing strong order demand.',
        image: asset('detail-qsd-u2-s1.svg')
      },
      {
        title: 'U2 On-site Product Consultation',
        description:
          'Our sales team introduces the U2 model to prospective buyers at the outdoor exhibition. Its practical design and affordable positioning attract strong customer interest and potential orders.',
        image: asset('detail-qsd-u2-s2.svg')
      },
      {
        title: 'U2 City Parade Event',
        description:
          'QSD U2 fleet took part in the city parade. The reliable performance and attractive look of the e-bike impressed local audiences and dealers, expanding brand influence.',
        image: asset('detail-qsd-u2-s3.svg')
      }
    ],
    feedbackIntro: 'Hear what our customers say about the QSD U2.',
    feedbacks: [
      {
        quote:
          'We have many family riders and small local vendors picking the U2. It runs smoothly for daily commutes and short errands, with stable battery performance.',
        name: 'Mr. Rajith',
        role: 'Authorized Dealer, Nepal',
        avatar: asset('detail-qsd-u2-a1.png')
      },
      {
        quote:
          'The comfortable foam saddle and responsive dual disc brakes stand out. Riders feel safe and relaxed during city trips, bringing steady repeat orders.',
        name: 'Ms. Zara',
        role: 'Regional Agent, Bangladesh',
        avatar: asset('detail-qsd-u2-a2.png')
      },
      {
        quote:
          'Our local market values affordable and easy-to-maintain models. U2’s spare parts are readily available, making after-sales support simple and efficient.',
        name: 'Mr. Sanjay',
        role: 'Distributor, Maldives',
        avatar: asset('detail-qsd-u2-a3.png')
      }
    ],
    conclusion:
      'The QSD U2 is a well-rounded electric two-wheeler designed to balance daily family travel and light commercial use. It combines steady 800W power output, dependable dual disc brakes and hydraulic front suspension, delivering a smooth, secure ride for city streets. With multiple colour choices and generous mid-speed range, it appeals to private commuters, small shop owners and casual delivery users seeking an affordable, versatile EV. Discover more flexible electric mobility choices from QSD.',
    faqs: [
      {
        question: '1. Who is the U2 most suitable for?',
        answer:
          'It suits private commuters, small shop owners and casual delivery users who need an affordable, versatile electric two-wheeler.'
      },
      {
        question: '2. What range can riders expect at normal cruising speed?',
        answer: 'Riders can expect a range of approximately 90 km at medium speed.'
      },
      {
        question: '3. Are multiple colour options available for bulk orders?',
        answer: 'Yes — U2 is available in Blue, Red, Purple, White and Black for bulk orders.'
      },
      {
        question: '4. Can I swap between 60V and 72V battery setups?',
        answer:
          'Yes — the U2 supports both 60V and 72V battery configurations to match different range and cost requirements.'
      },
      {
        question: '5. Does the U2 require frequent routine maintenance?',
        answer:
          'No — its simple structure, tubeless tires and readily available spare parts keep routine maintenance minimal.'
      }
    ]
  }
}

export const getDetailContent = (id: string): VehicleDetailContent =>
  detailContent[id] ?? detailContent['sun-13']
