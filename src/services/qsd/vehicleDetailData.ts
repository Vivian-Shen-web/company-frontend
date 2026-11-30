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
    carImages: [asset('u104.png')],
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
  }
}

export const getDetailContent = (id: string): VehicleDetailContent =>
  detailContent[id] ?? detailContent['sun-13']
