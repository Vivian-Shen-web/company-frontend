import { asset } from './qsdData'

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'figure'; image: string; alt: string; caption: string }

export interface BlogPost {
  id: string
  title: string
  date: string
  excerpt: string
  cover: string
  banner: string
  summary: string
  blocks: BlogBlock[]
}

export const blogPosts: BlogPost[] = [
  {
    id: '217',
    title: 'Electric Tricycle Battery Fire Risk and Thermal Runaway Prevention',
    date: 'October 29, 2026',
    excerpt:
      'Battery incidents are uncommon when an electric tricycle uses a matched pack, charger, BMS, wiring system, and operating procedure.',
    cover: asset('blog-217-cover.webp'),
    banner: asset('blog-217-banner.webp'),
    summary:
      'Battery incidents are uncommon when an electric tricycle uses a matched pack, charger, BMS, wiring system, and operating procedure. However, a damaged or mismanaged battery can escalate quickly, so fleet buyers need controls that start before shipment and continue through charging, storage, inspection, and incident response. This guide explains what you should specify, what your operators should watch for, and when a vehicle must be taken out of service.',
    blocks: [
      { type: 'h2', text: 'Why Battery Fire Risk Needs a System-Level Approach' },
      {
        type: 'p',
        text: 'An electric-tricycle battery does not operate alone. Cells, busbars, fuses, contactors, the battery-management system, charger, vehicle controller, connectors, cable routing, enclosure, and cooling or ventilation all affect safety. A good cell cannot compensate for a charger with the wrong voltage, a loose high-current terminal, or an enclosure that allows water to reach live parts.'
      },
      { type: 'h3', text: 'What thermal runaway means' },
      {
        type: 'p',
        text: 'Thermal runaway is a self-heating chain reaction inside a lithium-ion cell. It can begin after an internal defect, crushing, penetration, an external short circuit, excessive heat, severe overcharge, or another condition that damages the cell. Heat from one cell may then affect adjacent cells, creating smoke, flammable gas, fire, repeated venting, or delayed reignition.'
      },
      {
        type: 'p',
        text: 'A BMS reduces risk by monitoring voltage, current, and temperature, but it cannot correct every mechanical defect or installation error. Therefore, buyers should evaluate both the battery design and the way the pack integrates with the complete vehicle.'
      },
      { type: 'h3', text: 'Lead-acid batteries are not risk-free' },
      {
        type: 'p',
        text: 'Lead-acid batteries do not normally behave like lithium-ion packs during thermal runaway, yet they can release hydrogen while charging, cause electrical arcing, leak corrosive electrolyte, and deliver very high short-circuit current. Ventilation, correctly rated protection, insulated tools, and charger matching still matter. Your emergency plan should address the chemistry actually used in the fleet instead of assuming one universal response.'
      },
      {
        type: 'figure',
        image: asset('blog-217-1.webp'),
        alt: 'Figure 1. Thermal inspection can reveal abnormal heating at the pack, connectors, cables, or charger before a vehicle returns to service.',
        caption:
          'Figure 1. Thermal inspection can reveal abnormal heating at the pack, connectors, cables, or charger before a vehicle returns to service.'
      },
      { type: 'h2', text: 'Recognize Early Warning Signs' },
      {
        type: 'p',
        text: 'Operators should not wait for flames before reporting a battery problem. Add the following signs to the daily inspection and teach drivers that stopping early protects the vehicle, the depot, and nearby people.'
      },
      {
        type: 'table',
        headers: ['Warning sign', 'Immediate fleet action'],
        rows: [
          [
            'New swelling, distortion, cracked casing, or impact marks',
            'Isolate the vehicle and arrange a qualified inspection; do not charge the pack'
          ],
          [
            'Hissing, popping, smoke, vapour, or an unusual sweet or solvent-like odour',
            'Move people away, raise the alarm, and contact emergency services'
          ],
          [
            'Repeated over-temperature, insulation, or cell-voltage alarms',
            'Stop operation and preserve the diagnostic records for investigation'
          ],
          [
            'A connector, cable, fuse holder, or charger that is hotter than similar units',
            'Disconnect only if it is safe to do so and have the circuit inspected'
          ],
          [
            'Unexpected loss of range after an impact, water exposure, or repair',
            'Quarantine the vehicle until the pack and high-current system are checked'
          ],
          [
            'Corrosion, water tracks, damaged seals, or a loose enclosure',
            'Do not continue normal service until the ingress path and electrical condition are assessed'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Temperature comparisons are most useful under the same load and ambient conditions. A single warm reading does not identify the root cause, while a repeatable hot spot often points to resistance, poor contact, cell imbalance, or inadequate cooling.'
      },
      { type: 'h2', text: 'Common Causes and How to Control Them' },
      { type: 'h3', text: 'Pack design and vehicle integration' },
      {
        type: 'p',
        text: 'The supplier should match the pack voltage, discharge current, peak current, connector rating, cable size, fuse strategy, enclosure protection, mounting method, charger profile, and controller settings. Ask for a wiring diagram, protection settings, connector part numbers, and the approved battery/charger combination for your exact vehicle configuration.'
      },
      {
        type: 'p',
        text: 'Mechanical integration matters as much as electrical matching. The enclosure needs secure mounting, protection from cargo impact and road debris, controlled cable bend radius, strain relief, and a service method that does not damage seals. If the tricycle will operate in heavy rain, flooding, salt, dust, or extreme heat, state those conditions in the purchase specification.'
      },
      { type: 'h3', text: 'Operating and service errors' },
      {
        type: 'p',
        text: 'Risk rises when a fleet uses an unapproved charger, bypasses a fuse or BMS function, repairs high-current wiring with unsuitable parts, charges a recently damaged pack, or continues using a battery after repeated alarms. Loose terminals can also create resistance and heat even when the battery cells remain healthy.'
      },
      {
        type: 'p',
        text: 'Set clear authorization levels. Drivers can complete visual checks and report alarms, while trained technicians handle pack isolation, electrical measurements, connector replacement, firmware, and high-voltage or high-current work. Record every battery change so the vehicle, pack, charger, and service history remain traceable.'
      },
      {
        type: 'figure',
        image: asset('blog-217-2.webp'),
        alt: 'Figure 2. A damaged or suspect pack needs a controlled quarantine and qualified assessment, not a trial charge.',
        caption:
          'Figure 2. A damaged or suspect pack needs a controlled quarantine and qualified assessment, not a trial charge.'
      },
      { type: 'h2', text: 'Respond Safely to a Suspected Battery Incident' },
      {
        type: 'p',
        text: 'Your written response plan should match the vehicle, battery chemistry, depot layout, local fire rules, and emergency-service guidance. At minimum, it should tell staff to:'
      },
      {
        type: 'ul',
        items: [
          'Stop operation and warn people nearby.',
          'Avoid touching a smoking, leaking, hot, swollen, or damaged pack.',
          'Move people to a safe location and call the appropriate emergency service.',
          'Keep clear of vapour and smoke and prevent unauthorized re-entry.',
          'Share the battery chemistry, approximate capacity, vehicle location, and observed symptoms with responders.',
          'Treat an apparently extinguished or cooled battery as a possible reignition risk.'
        ]
      },
      {
        type: 'p',
        text: 'Do not rely on an untrained employee to fight a battery fire. Firefighting tactics depend on the incident, battery size, enclosure, surroundings, and local procedures. Trained responders may use large amounts of water to cool involved lithium-ion batteries and limit propagation, but the fleet should follow its site plan and emergency authority rather than improvise.'
      },
      {
        type: 'p',
        text: 'After an event, do not reconnect, recharge, transport, or dispose of the pack through an ordinary waste route. Preserve BMS logs, charger data, photographs, vehicle identification, pack serial number, operating conditions, and witness information. A damaged or defective lithium battery may require special packaging and transport approval.'
      },
      { type: 'h2', text: 'Design a Safer Charging and Storage Area' },
      {
        type: 'p',
        text: 'A charging room should not become an unattended parking area filled with combustible materials. Give the fleet enough space, power capacity, supervision, and vehicle rotation so staff do not resort to extension leads, adapters, or charging in doorways.'
      },
      { type: 'h3', text: 'Depot layout' },
      {
        type: 'p',
        text: 'Use a location approved by the relevant electrical and fire authorities. Keep escape paths and access for emergency responders clear. Protect chargers and cables from vehicle impact, water, oil, sharp edges, and trip hazards. Provide the ventilation, detection, separation, and emergency controls required for the pack chemistry and the quantity stored.'
      },
      {
        type: 'p',
        text: 'If batteries are removable, store them on suitable racks that prevent falling, terminal contact, and enclosure damage. Separate damaged or suspect packs from serviceable stock under a documented quarantine procedure. Do not place batteries beside heaters, direct sunlight, welding, flammable liquids, or routine waste.'
      },
      { type: 'h3', text: 'Daily charging controls' },
      {
        type: 'p',
        text: 'Use only the approved charger and charge profile. Before connection, check the plug, inlet, cable, charger enclosure, pack condition, and error display. After charging begins, verify that the vehicle reports normal status and that no connector develops unusual heat. When practical, schedule charging during staffed periods and use alarms or remote monitoring for exceptions.'
      },
      {
        type: 'figure',
        image: asset('blog-217-3.webp'),
        alt: 'Figure 3. A planned charging area improves supervision, cable protection, housekeeping, and incident access.',
        caption:
          'Figure 3. A planned charging area improves supervision, cable protection, housekeeping, and incident access.'
      },
      { type: 'h2', text: 'Understand UN 38.3 and Shipping Requirements' },
      {
        type: 'p',
        text: 'UN 38.3 is a transport test regime for lithium cells and batteries. It covers conditions such as altitude, thermal cycling, vibration, shock, external short circuit, impact or crush, overcharge, and forced discharge. Passing it supports transport compliance; it does not prove that a complete tricycle is safe for every route, charger, climate, or duty cycle.'
      },
      {
        type: 'p',
        text: 'Ask the supplier for the UN 38.3 test summary that corresponds to the exact cell and battery model in your order. The model identifier on the document should match the label and commercial paperwork. Also confirm the battery’s watt-hour rating, chemistry, net mass, packing instruction, dangerous-goods classification, terminal protection, packaging, labels, and required declarations with your carrier or dangerous-goods specialist.'
      },
      {
        type: 'p',
        text: 'Shipping rules differ depending on whether the battery travels alone, packed with equipment, or contained in equipment. Air-transport state-of-charge restrictions have expanded, including a 30% limit for many batteries shipped alone and, from 2026, batteries packed with equipment under applicable IATA provisions. Requirements can change, so confirm the current edition and carrier conditions for every shipment instead of copying an old packing checklist.'
      },
      {
        type: 'figure',
        image: asset('blog-217-4.webp'),
        alt: 'Figure 4. Match the battery model, transport documents, terminal protection, packaging, and state of charge before release.',
        caption:
          'Figure 4. Match the battery model, transport documents, terminal protection, packaging, and state of charge before release.'
      },
      { type: 'h2', text: 'What Fleet Buyers Should Specify' },
      {
        type: 'p',
        text: 'Include the following items in the request for quotation and final configuration record:'
      },
      {
        type: 'ul',
        items: [
          'Battery chemistry, nominal voltage, usable capacity, continuous and peak current, enclosure rating, mass, and mounting location.',
          'Cell, module, pack, BMS, charger, fuse, contactor, cable, and connector identifiers.',
          'Charge and discharge temperature limits, storage limits, alarm thresholds, and derating behavior.',
          'Protection against overcharge, over-discharge, overcurrent, short circuit, over-temperature, and insulation faults where applicable.',
          'UN 38.3 test summary and transport paperwork for the exact battery model.',
          'Diagnostic access, event-log retention, service isolation, spare-part availability, warranty exclusions, and claim procedure.',
          'A depot charging plan, damaged-pack quarantine procedure, emergency plan, and operator training package.'
        ]
      },
      {
        type: 'p',
        text: 'Finally, test a representative vehicle at the planned operating mass on the real route. Record battery current, voltage, temperature, alarms, energy use, connector temperature, charge time, and post-run condition. This route test does not replace certification, but it shows whether the complete configuration works under your duty cycle.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'Can a battery be returned to service after a minor collision?' },
      {
        type: 'p',
        text: 'Only after the inspection method approved for that battery and vehicle confirms it is safe. External damage may be small while mounting points, seals, internal connections, or cells have been affected. Do not use a trial charge as the inspection.'
      },
      { type: 'h3', text: 'Should every depot install automatic fire suppression?' },
      {
        type: 'p',
        text: 'The correct system depends on battery chemistry, stored energy, building construction, local code, occupancy, detection strategy, and emergency response. Ask a qualified fire-protection professional and the local authority to design the solution rather than selecting equipment from a generic checklist.'
      },
      { type: 'h3', text: 'How long should battery incident records be retained?' },
      {
        type: 'p',
        text: 'Retain them for at least the warranty, insurance, and regulatory period that applies to your market, and longer if your fleet relies on trend analysis. Link each record to the vehicle, battery, charger, date, operator, alarm data, repair, and final disposition.'
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Battery safety comes from a matched vehicle system and disciplined fleet controls, not from one certificate or one electronic protection device. When you combine a verified pack and charger, careful integration, daily inspection, controlled charging, compliant transport, and a practiced incident plan, you reduce both fire risk and avoidable downtime. For a bulk order or fleet project, send QSD your required quantity, payload, route, climate, charging schedule, destination market, and preferred battery chemistry; QSD can then recommend a complete vehicle-and-battery configuration and prepare the technical and transport information needed for your evaluation.'
      }
    ]
  },
  {
    id: '218',
    title: 'Electric Tricycle Charging Plug and Voltage Compatibility',
    date: 'October 22, 2026',
    excerpt:
      'A tricycle can arrive in perfect mechanical condition and still remain unusable if its charger does not match the local grid, outlet, vehicle inlet, or battery system.',
    cover: asset('blog-218-cover.webp'),
    banner: asset('blog-218-banner.webp'),
    summary:
      'A tricycle can arrive in perfect mechanical condition and still remain unusable if its charger does not match the local grid, outlet, vehicle inlet, or battery system. The safest way to avoid adapters, delayed commissioning, and damaged equipment is to define every charging interface before production. This guide shows what you should confirm with the supplier, electrician, and fleet team before vehicles reach your depot.',
    blocks: [
      { type: 'h2', text: 'Treat Charging as Four Separate Interfaces' },
      {
        type: 'p',
        text: 'The word “plug” often hides several different decisions. A complete charging specification should separate the following interfaces:'
      },
      {
        type: 'ol',
        items: [
          'Grid supply: nominal voltage, permitted variation, frequency, phase, earthing system, and available circuit capacity.',
          'Mains connection: local wall outlet or hardwired supply, plug type, current rating, environmental protection, and protective devices.',
          'Charger output: DC voltage and current profile, output connector, pin assignment, polarity, temperature sensing, and any enable circuit.',
          'Vehicle and battery communication: signals exchanged among the charger, BMS, vehicle controller, or charging station, if the system uses them.'
        ]
      },
      {
        type: 'p',
        text: 'Two countries can use similar nominal voltage but different plugs and protective practices. Conversely, two vehicles with the same exterior inlet may use different pin assignments or communication. Therefore, appearance alone does not establish compatibility.'
      },
      {
        type: 'figure',
        image: asset('blog-218-1.webp'),
        alt: 'Figure 1. Check the actual supply, protective devices, plug, charger label, and vehicle inlet before the first charge.',
        caption:
          'Figure 1. Check the actual supply, protective devices, plug, charger label, and vehicle inlet before the first charge.'
      },
      { type: 'h2', text: 'Confirm the Local Grid Before Production' },
      {
        type: 'p',
        text: 'Start with the site, not the vehicle brochure. Ask a qualified local electrician to document the voltage measured under normal load, frequency, phase, earthing arrangement, socket type, circuit rating, breaker and residual-current protection, cable route, ambient conditions, and any generator or solar backup.'
      },
      { type: 'h3', text: 'Voltage and frequency' },
      {
        type: 'p',
        text: 'A charger designed for one input range may fail, derate, overheat, or refuse to start on another. “220 V” on a quotation is not enough; you need the acceptable input range and frequency shown on the exact charger model. If the site experiences voltage dips or high voltage, give the supplier measured data so it can confirm performance rather than guessing.'
      },
      {
        type: 'p',
        text: 'Frequency matters because input components and protective design may be rated specifically for 50 Hz, 60 Hz, or both. Modern switch-mode chargers often accept a broad range, but the nameplate and approved specification remain the authority.'
      },
      { type: 'h3', text: 'Single-phase and three-phase supply' },
      {
        type: 'p',
        text: 'Many low-speed electric tricycles use an off-board single-phase charger even when the depot also has three-phase power. Three-phase supply does not mean you can connect a single-phase charger across any terminals without a designed distribution plan. An electrician should balance circuits, size conductors, coordinate protection, and confirm how many chargers may run simultaneously.'
      },
      {
        type: 'p',
        text: 'For a growing fleet, calculate peak charging demand from charger input power and charging overlap. The result influences switchgear, cable size, transformer capacity, demand control, and whether staggered charging is needed.'
      },
      { type: 'h2', text: 'Match the Charger to the Battery' },
      {
        type: 'p',
        text: 'The local socket feeds the charger; the charger must then deliver the correct DC profile to the battery. Confirm chemistry, series cell count, nominal and maximum charge voltage, permitted current, temperature limits, BMS behavior, connector, pinout, and termination logic.'
      },
      {
        type: 'table',
        headers: ['Item', 'Why it matters', 'Evidence to request'],
        rows: [
          [
            'Charger input range',
            'Determines compatibility with the local grid',
            'Nameplate and datasheet for the supplied model'
          ],
          [
            'Charger output voltage and current',
            'Must match the battery’s approved charge profile',
            'Battery/charger compatibility statement'
          ],
          [
            'Output connector and pinout',
            'Prevents reverse polarity or incorrect signal wiring',
            'Drawing, part number, and labelled sample'
          ],
          [
            'BMS communication or enable circuit',
            'Some systems will not charge without the correct handshake',
            'Protocol or interface description'
          ],
          [
            'Environmental rating',
            'A charger used outdoors or in dust needs suitable protection',
            'Installation limits and enclosure rating'
          ],
          [
            'Safety approvals',
            'Market requirements differ',
            'Certificates and test reports applicable to the destination'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Do not substitute a higher-current charger merely to shorten downtime. Faster charging is only appropriate when the cells, BMS, wiring, connector, thermal design, and warranty all permit it. If your duty cycle needs faster turnaround, define that requirement before the supplier selects the battery.'
      },
      { type: 'h2', text: 'Choose the Correct Connector Strategy' },
      {
        type: 'p',
        text: 'Passenger cars often use standardized AC or DC charging interfaces, but low-speed tricycles may use portable off-board chargers and proprietary DC connectors. Do not assume every vehicle from China uses GB/T, every European vehicle uses Type 2, or every familiar-looking connector follows the same electrical arrangement.'
      },
      { type: 'h3', text: 'Local mains plug' },
      {
        type: 'p',
        text: 'Where a portable charger plugs into a wall outlet, specify the destination-market plug at build time. It should be correctly molded or terminated, rated for continuous charging current, and supplied with appropriate cable length and strain relief. An adapter should not become the permanent fleet solution.'
      },
      { type: 'h3', text: 'Vehicle inlet and charger output' },
      {
        type: 'p',
        text: 'Select an inlet that is mechanically durable, keyed against incorrect connection, protected from water and dirt, and serviceable in your market. Confirm pin count, pin function, polarity, current rating, temperature behavior, locking method, and cover design. Stock replacement plugs, inlets, seals, and cable assemblies under exact part numbers.'
      },
      { type: 'h3', text: 'Communication and interlocks' },
      {
        type: 'p',
        text: 'Some chargers only provide controlled DC output; others require an enable signal or digital exchange with the BMS. The vehicle may also need an interlock that prevents driving while connected. Document these functions because an electrically similar aftermarket charger may still be incompatible.'
      },
      {
        type: 'figure',
        image: asset('blog-218-2.webp'),
        alt: 'Figure 2. A build-time interface check prevents wrong pinouts, weak strain relief, and unsuitable inlet locations.',
        caption:
          'Figure 2. A build-time interface check prevents wrong pinouts, weak strain relief, and unsuitable inlet locations.'
      },
      { type: 'h2', text: 'Plan the Depot, Not Just the Plug' },
      {
        type: 'p',
        text: 'Cable routing and parking geometry affect reliability. If outlets are too far from the vehicles, staff will stretch cables across traffic lanes or use unapproved extension leads. If the connector hangs by its cable, strain can damage pins and seals. If several chargers share an undersized circuit, nuisance trips can leave vehicles uncharged.'
      },
      {
        type: 'p',
        text: 'Design each bay around the vehicle’s inlet position and normal parking direction. Provide cable management, impact protection, lighting, drainage, ventilation, and enough clearance for inspection. Keep connectors off the ground and away from moving wheels, sharp edges, standing water, and loading equipment.'
      },
      {
        type: 'p',
        text: 'Extension leads and travel adapters add connections that can loosen or overheat. If a temporary lead is unavoidable during a controlled test, it must be selected and inspected by a qualified person for the actual current, length, cable routing, and environment. It should not replace a properly installed charging point.'
      },
      {
        type: 'figure',
        image: asset('blog-218-3.webp'),
        alt: 'Figure 3. Parking layout, circuit capacity, cable management, and charger spacing should be designed before fleet delivery.',
        caption:
          'Figure 3. Parking layout, circuit capacity, cable management, and charger spacing should be designed before fleet delivery.'
      },
      { type: 'h2', text: 'Commission the First Vehicle Before Releasing the Fleet' },
      {
        type: 'p',
        text: 'The first charge is an acceptance test. Use one representative vehicle, charger, outlet, and battery configuration before connecting the whole fleet.'
      },
      { type: 'p', text: 'Record:' },
      {
        type: 'ul',
        items: [
          'Supply voltage and frequency before charging and under load.',
          'Earthing and protective-device results from the qualified installer.',
          'Charger input current, DC output, start and stop behavior, and fault indications.',
          'Battery state of charge, cell-voltage spread where available, temperature, and BMS events.',
          'Plug, inlet, cable, and charger temperature at intervals.',
          'Charge duration, delivered energy, final state of charge, and post-charge range check.'
        ]
      },
      {
        type: 'p',
        text: 'Stop if there is abnormal heat, arcing, odour, repeated fault reset, damaged insulation, loose fit, moisture ingress, or inconsistent readings. Do not normalize a fault because “the battery still charged.” A weak connection can worsen with every cycle.'
      },
      {
        type: 'figure',
        image: asset('blog-218-4.webp'),
        alt: 'Figure 4. Commission one complete vehicle-and-charger combination and record electrical and thermal data before fleet release.',
        caption:
          'Figure 4. Commission one complete vehicle-and-charger combination and record electrical and thermal data before fleet release.'
      },
      { type: 'h2', text: 'Specify the Interface in the Purchase Order' },
      {
        type: 'p',
        text: 'Attach a charging schedule to the final vehicle configuration. It should list:'
      },
      {
        type: 'ul',
        items: [
          'Destination country and installation address.',
          'Measured supply conditions, socket or hardwired interface, and protective-device requirements.',
          'Charger manufacturer, model, input range, output profile, enclosure rating, and cable length.',
          'Mains plug, charger output connector, vehicle inlet, pinout, locking, sealing, and spare-part codes.',
          'Battery chemistry, voltage, capacity, approved charge current, BMS version, and communication needs.',
          'Expected daily energy use, charging window, simultaneous charger count, and growth allowance.',
          'Required certificates, labels, manuals, wiring diagrams, and local-language instructions.'
        ]
      },
      {
        type: 'p',
        text: 'Ask for photographs and a pre-shipment sample of the complete charging set. The supplier, importer, and local installer should sign off the same revision. This step prevents a last-minute plug change from creating a new problem elsewhere in the system.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'Can a local electrician replace the charger’s mains plug?' },
      {
        type: 'p',
        text: 'Sometimes, but the charger warranty, cable construction, polarity conventions, strain relief, ingress protection, and local certification must still be respected. A factory-supplied destination plug is usually easier to control across a fleet.'
      },
      { type: 'h3', text: 'Can solar panels charge the tricycle directly?' },
      {
        type: 'p',
        text: 'Normally the solar system should feed a properly designed inverter, charge controller, storage system, or dedicated vehicle charger. Direct connection is not safe unless the complete voltage, current, isolation, protection, and charge-control system was designed for that battery.'
      },
      { type: 'h3', text: 'How many chargers should a fleet keep as spares?' },
      {
        type: 'p',
        text: 'Base the quantity on fleet size, charger reliability, local repair lead time, daily charging demand, and whether chargers are interchangeable. Keep approved spares with the same hardware and firmware revision or a documented compatible replacement.'
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Charging compatibility is a chain: the grid, local outlet, charger input, charger output, vehicle inlet, battery, BMS, and depot layout all have to agree. When you define each interface before production and commission the first unit with real measurements, you avoid improvised adapters, damaged components, and vehicles that miss their operating schedule.'
      },
      {
        type: 'p',
        text: 'For a bulk purchase or fleet deployment, send QSD your vehicle quantity, battery specification, destination market, site voltage and frequency, local plug type, charging window, and planned number of simultaneous chargers. QSD can then configure the charging interface and provide the technical details your local installer needs.'
      }
    ]
  },
  {
    id: '219',
    title: 'Electric Tricycle Tyre Punctures and Roadside Failures',
    date: 'October 15, 2026',
    excerpt:
      'Tyre failures disrupt a tricycle fleet long before they become a major repair expense. The usual causes are not “electric vehicles” in isolation but a combination of load, inflation, road…',
    cover: asset('blog-219-cover.webp'),
    banner: asset('blog-219-banner.webp'),
    summary:
      'Tyre failures disrupt a tricycle fleet long before they become a major repair expense. The usual causes are not “electric vehicles” in isolation but a combination of load, inflation, road debris, rim condition, tyre selection, heat, and inspection discipline. If you control those factors and prepare a safe roadside plan, you can reduce missed deliveries and prevent a simple puncture from damaging the wheel or suspension.',
    blocks: [
      { type: 'h2', text: 'Why Electric Tricycle Tyres Fail' },
      {
        type: 'p',
        text: 'An electric tricycle often carries repeated loads, starts frequently, turns in tight spaces, and works on roads with sharp debris or broken edges. High motor torque can add stress during acceleration, while an overloaded rear axle raises heat and casing deflection. None of these conditions guarantees a puncture, but together they reduce the margin available to the tyre.'
      },
      {
        type: 'p',
        text: 'The three-wheel layout also makes tyre specification important. Front and rear tyres may carry different loads, use different sizes, or experience different wear patterns. A replacement that merely “fits the rim” may not have the correct load index, speed rating, construction, or clearance.'
      },
      { type: 'h3', text: 'Underinflation starts a failure chain' },
      {
        type: 'p',
        text: 'Low pressure increases sidewall flex. That produces heat, increases rolling resistance, changes steering, and can allow the tyre to pinch a tube or move on the rim. A heavily loaded underinflated tyre may look acceptable when parked, so use a gauge rather than visual judgment alone.'
      },
      {
        type: 'p',
        text: 'Overinflation is not a solution. It can reduce the contact patch, worsen ride quality, increase sensitivity to impact, and concentrate wear. Use the pressure specified for the actual tyre, wheel, axle load, and operating condition, measured cold.'
      },
      {
        type: 'figure',
        image: asset('blog-219-1.webp'),
        alt: 'Figure 1. A cold-pressure check and quick sidewall inspection take minutes and prevent many roadside interruptions.',
        caption:
          'Figure 1. A cold-pressure check and quick sidewall inspection take minutes and prevent many roadside interruptions.'
      },
      { type: 'h2', text: 'Build a Useful Pre-Shift Tyre Check' },
      {
        type: 'p',
        text: 'Drivers need a short inspection they can complete consistently. Before the first trip, they should check:'
      },
      {
        type: 'ul',
        items: [
          'Cold pressure with a reliable gauge.',
          'Cuts, bulges, cracking, exposed cords, embedded objects, and uneven wear.',
          'Valve condition, cap, and signs of leakage.',
          'Rim dents, cracks, corrosion, missing fasteners, and loose wheel nuts.',
          'Clearance between the tyre and body, brake, suspension, cable, or mudguard.',
          'Unusual steering effort, vibration, pulling, or wheel noise during the first low-speed movement.'
        ]
      },
      {
        type: 'p',
        text: 'Record pressure by wheel position rather than writing one number for the vehicle. If one tyre repeatedly loses pressure, investigate the valve, bead, tube, rim tape, wheel, and puncture location instead of topping it up every morning.'
      },
      { type: 'h3', text: 'Link pressure to load' },
      {
        type: 'p',
        text: 'The fleet should know the finished vehicle mass, payload limit, gross vehicle weight rating where specified, axle limits, and tyre capacities. Weigh a representative vehicle with occupants, tools, accessories, and normal cargo. Then confirm that no wheel or axle exceeds its approved limit.'
      },
      {
        type: 'p',
        text: 'Load position matters. Cargo placed high or far behind the rear axle can change steering, braking, rear-tyre loading, and stability even when the total mass appears acceptable. Secure cargo and keep the heaviest items low and within the approved loading area.'
      },
      { type: 'h2', text: 'Tube, Tubeless, and Rim Condition' },
      {
        type: 'p',
        text: 'Tube-type and tubeless systems fail differently. A tube can be pinched by low pressure, damaged by poor rim tape, or torn if the tyre slips on the rim. A tubeless tyre relies on the bead, valve, and rim sealing surfaces; corrosion, dents, or an incorrect bead profile can cause slow leakage.'
      },
      {
        type: 'p',
        text: 'Do not convert a wheel casually from tube-type to tubeless or the reverse. The tyre, rim, valve, load, speed, and manufacturer instructions must support the configuration. Mixing incompatible parts can create a failure that appears only under load or heat.'
      },
      {
        type: 'p',
        text: 'During service, inspect the complete wheel. A new tube will not fix a protruding spoke end, damaged rim tape, sharp corrosion, or a tyre casing with internal injury. Similarly, sealant will not restore a bent rim or structural sidewall damage.'
      },
      {
        type: 'figure',
        image: asset('blog-219-2.webp'),
        alt: 'Figure 2. Remove the wheel and inspect the tyre and rim together when the cause is not obvious.',
        caption:
          'Figure 2. Remove the wheel and inspect the tyre and rim together when the cause is not obvious.'
      },
      { type: 'h2', text: 'Decide Whether a Puncture Can Be Repaired' },
      {
        type: 'p',
        text: 'Repairability depends on tyre construction, damage location and size, remaining tread, heat history, and the tyre maker’s policy. The tyre normally needs to be removed so a trained technician can inspect the inside; an external plug alone cannot show whether the casing suffered secondary damage.'
      },
      {
        type: 'p',
        text: 'For passenger and light-truck tyres, USTMA guidance limits repair to qualifying punctures in the tread area, normally no larger than 6 mm, using a combined plug-and-patch method. That rule should not be copied automatically to every tricycle tyre. Follow the specific tyre manufacturer and qualified service provider for your vehicle.'
      },
      {
        type: 'table',
        headers: ['Condition', 'Typical decision'],
        rows: [
          [
            'Small, clean tread-area puncture with no secondary damage',
            'Inspect internally and repair only if the tyre maker permits it'
          ],
          ['Shoulder or sidewall puncture, cut, bulge, or exposed cord', 'Replace the tyre'],
          [
            'Tyre driven flat or heavily underinflated',
            'Remove and inspect; hidden heat or casing damage may require replacement'
          ],
          [
            'Bent, cracked, or badly corroded rim',
            'Remove from service and repair or replace the wheel as approved'
          ],
          [
            'Repeated leakage after a prior repair',
            'Investigate the complete tyre, valve, bead, rim, and repair; do not keep adding sealant'
          ],
          [
            'Mismatched size, load rating, or construction',
            'Fit the approved specification before returning the vehicle to service'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Puncture-resistant liners and sealants can reduce disruption in some applications, but they add compatibility and maintenance questions. Liners must not abrade the tube, and sealant must suit the tyre, valve, temperature, and service method. Foam-filled or solid options change mass, heat, ride, grip, and wheel loads, so they require vehicle-level approval rather than a depot experiment.'
      },
      { type: 'h2', text: 'Respond Safely at the Roadside' },
      {
        type: 'p',
        text: 'A driver should not change a wheel in a dangerous traffic position. The roadside procedure should instruct the operator to slow down without abrupt steering, stop in a safe location, switch on warning equipment, protect passengers and cargo, and contact the fleet or roadside provider.'
      },
      {
        type: 'p',
        text: 'Before lifting the tricycle, use level, firm ground where possible. Apply the parking brake, switch off and isolate the vehicle as instructed, use wheel chocks, and follow the approved jack points and lifting capacity. Never place any part of the body beneath a vehicle supported only by a jack.'
      },
      {
        type: 'p',
        text: 'If the load makes lifting unsafe, unload or transfer it under a controlled process. After fitting a spare, tighten fasteners in the specified sequence and torque, check clearance and pressure, and arrange a re-torque if the wheel procedure requires it. The failed assembly should return to the workshop for root-cause inspection.'
      },
      {
        type: 'figure',
        image: asset('blog-219-3.webp'),
        alt: 'Figure 3. A roadside response needs traffic protection, secure lifting, correct tools, and a workshop follow-up.',
        caption:
          'Figure 3. A roadside response needs traffic protection, secure lifting, correct tools, and a workshop follow-up.'
      },
      { type: 'h2', text: 'Stock the Right Spares and Tools' },
      {
        type: 'p',
        text: 'One spare tyre at a central warehouse does not help a vehicle two hours away. Plan stock by fleet size, tyre position, failure history, route, service coverage, and replenishment lead time.'
      },
      {
        type: 'p',
        text: 'Keep approved tyres or complete wheel assemblies, tubes where used, valves, rim tape, fasteners, caps, and repair materials under controlled part numbers. Also provide calibrated gauges, a suitable jack, wheel chocks, torque tools, warning cones, lighting, and safe storage in service vehicles.'
      },
      {
        type: 'p',
        text: 'A complete spare wheel can shorten roadside time, but only if its size, rotation direction, pressure, load rating, fasteners, brake clearance, and condition match the vehicle. Inspect stored spares; age, sunlight, heat, and low pressure can make an unused wheel unsuitable.'
      },
      {
        type: 'figure',
        image: asset('blog-219-4.webp'),
        alt: 'Figure 4. Standardized tyre codes and local spare stock reduce downtime across a distributed fleet.',
        caption:
          'Figure 4. Standardized tyre codes and local spare stock reduce downtime across a distributed fleet.'
      },
      { type: 'h2', text: 'What to Specify at Build Time' },
      {
        type: 'p',
        text: 'Ask the manufacturer to record the following for the finished configuration:'
      },
      {
        type: 'ul',
        items: [
          'Front and rear tyre size, construction, load index, speed rating, brand or approved alternatives, and cold-pressure guidance.',
          'Rim size, profile, valve type, fastener specification, torque, and approved lifting points.',
          'Gross vehicle and axle limits, with remaining payload after battery, body, accessories, and occupants.',
          'Clearance at full steering, suspension travel, and planned payload.',
          'Spare-wheel location, jack and tool kit, pressure label, operator instructions, and tyre part numbers.',
          'Suitability for your road surface, temperature, rainfall, debris, trip length, and target speed.'
        ]
      },
      {
        type: 'p',
        text: 'Before volume production, load a representative tricycle to the planned operating mass and run the actual route. Measure axle weights and cold/hot pressure, then inspect tread temperature, sidewall condition, clearance, steering, braking, and wheel fasteners. Repeat the check after enough distance to reveal abnormal wear.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'Should replacement tyres always be changed as a pair?' },
      {
        type: 'p',
        text: 'It depends on axle design, wear difference, tyre type, and manufacturer instructions. Even when one tyre is replaced, compare size, construction, tread pattern, load rating, pressure, and rolling circumference across the axle.'
      },
      { type: 'h3', text: 'Can a tyre-pressure monitoring system replace daily checks?' },
      {
        type: 'p',
        text: 'No. A monitoring system can warn about pressure changes, but it does not identify every cut, bulge, embedded object, loose fastener, rim defect, or incorrectly loaded axle. Use it as an additional control.'
      },
      { type: 'h3', text: 'What data should be recorded after a tyre failure?' },
      {
        type: 'p',
        text: 'Record vehicle and wheel position, mileage, load, pressure, route, speed, weather, damage photographs, tyre code and age, repair history, rim condition, and technician findings. Patterns across vehicles often reveal a route hazard, loading problem, or incorrect part.'
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Reliable tyres come from the correct specification, realistic axle loading, disciplined pressure checks, complete wheel inspection, qualified repairs, and a safe roadside plan. When you track failures by wheel position and route, the fleet can correct the cause instead of treating every puncture as bad luck. For a bulk purchase or fleet project, send QSD your quantity, payload, route surface, climate, operating speed, daily distance, preferred tyre type, and local service capability; QSD can recommend a vehicle, wheel, tyre, and spare-parts configuration for evaluation on your real route.'
      }
    ]
  },
  {
    id: '220',
    title: 'Electric Tricycle Rollback, Hill Hold, and Parking Brake Safety',
    date: 'October 8, 2026',
    excerpt:
      'Rollback on a slope is not simply a driver-comfort problem. It can injure people, damage cargo, and expose a mismatch among vehicle mass, gradient, service brakes, parking brake, controller…',
    cover: asset('blog-220-cover.webp'),
    banner: asset('blog-220-banner.webp'),
    summary:
      'Rollback on a slope is not simply a driver-comfort problem. It can injure people, damage cargo, and expose a mismatch among vehicle mass, gradient, service brakes, parking brake, controller logic, tyres, and driver procedure. Fleet buyers should define the real route and load before ordering, then verify holding and restart performance in a controlled acceptance test.',
    blocks: [
      { type: 'h2', text: 'Understand the Functions Before Comparing Vehicles' },
      {
        type: 'p',
        text: 'Several systems may influence how an electric tricycle behaves on a gradient, but they do not perform the same job.'
      },
      {
        type: 'ul',
        items: [
          'Service brake: slows and stops the moving vehicle.',
          'Parking brake: holds a stationary vehicle after the driver parks it.',
          'Hill-hold or hill-start assist: temporarily maintains braking torque while the driver transitions to propulsion.',
          'Regenerative braking: converts some vehicle motion into electrical energy and can add deceleration under suitable conditions.',
          'Motor anti-rollback control: may use the motor and controller to limit backward movement during a start, subject to system design and limits.'
        ]
      },
      {
        type: 'p',
        text: 'Regenerative braking is not a parking brake. Its effect may reduce near zero speed, at high battery state of charge, during a fault, or when the control system limits charging current. A parked vehicle needs a mechanical or otherwise approved holding system designed for that purpose.'
      },
      { type: 'h2', text: 'Why a Tricycle Rolls Back' },
      {
        type: 'p',
        text: 'Rollback can result from one fault or several small problems. Common contributors include an incorrectly adjusted parking-brake cable, contaminated or worn friction components, inadequate brake torque for the loaded mass, excessive lever travel, cable stretch, poor equalization, weak return springs, low tyre grip, an overheated service brake, or controller settings that delay propulsion torque.'
      },
      {
        type: 'p',
        text: 'Driver expectations also matter. A vehicle without hill-hold may move as the driver releases the service brake and applies the accelerator. If the fleet previously used automatic cars or another tricycle model, operators need clear training for the new control sequence.'
      },
      { type: 'h3', text: 'Gradient and load act together' },
      {
        type: 'p',
        text: 'A percentage printed in a brochure cannot describe every slope event. Holding demand increases with vehicle mass and gradient, while available grip depends on the tyres and surface. Starting from rest can also demand more motor current and create more heat than driving on level ground.'
      },
      {
        type: 'p',
        text: 'State the steepest regular gradient, ramp length, surface, direction of travel, stop location, restart frequency, payload, occupants, and climate. Use measured route data rather than an estimated “hill.”'
      },
      {
        type: 'figure',
        image: asset('blog-220-1.webp'),
        alt: 'Figure 1. Test the finished vehicle at the planned operating mass with barriers, chocks, trained staff, and measured gradient.',
        caption:
          'Figure 1. Test the finished vehicle at the planned operating mass with barriers, chocks, trained staff, and measured gradient.'
      },
      { type: 'h2', text: 'Parking Brake Design and Maintenance' },
      {
        type: 'p',
        text: 'Electric tricycles commonly use a hand lever, foot control, or other mechanism linked to rear-wheel brakes. Some vehicles use an electromechanical parking brake. Each design needs enough holding force, clear engagement feedback, durable cables or actuators, and an adjustment method that the local service team can maintain.'
      },
      { type: 'h3', text: 'Cable and lever systems' },
      {
        type: 'p',
        text: 'A cable-operated system is simple and serviceable, but cable stretch, corrosion, damaged sheaths, poor routing, loose mounts, or unequal adjustment can reduce performance. The lever should reach full holding force before it runs out of travel, and the release position should allow the brakes to disengage completely.'
      },
      {
        type: 'p',
        text: 'Maintenance should include inspection of cables, clevis pins, clips, brackets, return springs, equalizers, friction components, drums or discs, and warning switches. Lubrication is only appropriate where the manufacturer permits it; lubricant on a friction surface can destroy braking performance.'
      },
      { type: 'h3', text: 'Electromechanical systems' },
      {
        type: 'p',
        text: 'An electromechanical parking brake can support interlocks and status monitoring, but it adds actuators, wiring, control logic, and diagnostic needs. Confirm manual release, low-voltage behavior, warning strategy, fault storage, water protection, and service procedure. A software feature cannot compensate for undersized or poorly maintained foundation brakes.'
      },
      {
        type: 'figure',
        image: asset('blog-220-2.webp'),
        alt: 'Figure 2. Parking-brake travel, cables, actuators, friction parts, and warning switches need scheduled inspection.',
        caption:
          'Figure 2. Parking-brake travel, cables, actuators, friction parts, and warning switches need scheduled inspection.'
      },
      { type: 'h2', text: 'Hill-Hold and Anti-Rollback Controls' },
      {
        type: 'p',
        text: 'Hill-hold normally keeps brake pressure or braking force for a short transition after the driver releases the control. Anti-rollback motor logic may detect reverse movement and produce forward torque. The exact behavior varies, so ask the manufacturer for activation conditions, hold duration, release logic, maximum supported grade and mass, fault behavior, and driver indication.'
      },
      {
        type: 'p',
        text: 'A good interface should be predictable. The vehicle should not release unexpectedly when the accelerator is applied, a door opens, the direction selector changes, or a time limit expires. If an electronic function becomes unavailable, the driver needs a clear warning and a safe mechanical braking method.'
      },
      {
        type: 'p',
        text: 'Do not retrofit hill-hold by changing controller settings alone unless the manufacturer validates the brake system, sensors, wiring, software, motor, axle, and safety behavior as a complete system. A poorly designed retrofit can create unintended movement or overload components.'
      },
      {
        type: 'figure',
        image: asset('blog-220-3.webp'),
        alt: 'Figure 3. Drivers should learn the exact brake-release and propulsion sequence in a closed, low-risk training area.',
        caption:
          'Figure 3. Drivers should learn the exact brake-release and propulsion sequence in a closed, low-risk training area.'
      },
      { type: 'h2', text: 'Braking, Heat, and Surface Grip' },
      {
        type: 'p',
        text: 'Repeated downhill braking converts vehicle energy into heat. If brakes overheat, friction can fall and stopping distance can increase. Long descents, heavy payload, high speed, poor adjustment, dragging brakes, and repeated stop-start work all affect temperature.'
      },
      {
        type: 'p',
        text: 'Regeneration may reduce friction-brake workload, but the fleet should not depend on it as the only descent control. The battery or controller may limit regeneration, especially near full charge or outside the permitted temperature range. Specify service brakes that can manage the route when regenerative assistance is reduced.'
      },
      {
        type: 'p',
        text: 'Tyres complete the braking system. Incorrect pressure, low tread, oil, mud, gravel, wet markings, or an overloaded axle can reduce grip. A brake that holds on dry concrete may not hold in rain on a polished ramp.'
      },
      { type: 'h2', text: 'Interlocks, Lights, and Direction Control' },
      {
        type: 'p',
        text: 'A parking-brake interlock can prevent or limit propulsion while the brake is applied, reducing wear and driver error. Confirm how it behaves during release, service, towing, and a switch fault. The warning indicator should show the real brake state rather than only the lever position if the design allows.'
      },
      {
        type: 'p',
        text: 'Reverse selection should be deliberate and clear. Check the selector, controller logic, reverse speed limit where specified, audible warning required by the destination market, and lamp operation. Brake lamps should illuminate reliably from the service-brake control and remain visible with the cargo body fitted.'
      },
      {
        type: 'p',
        text: 'Protect harnesses and connectors from water, tyre spray, cargo impact, sharp edges, and repeated flexing. Ask for wiring diagrams, connector codes, fuse locations, and diagnostic procedures so local technicians can trace a fault without bypassing a safety circuit.'
      },
      { type: 'h2', text: 'Run a Controlled Acceptance Test' },
      {
        type: 'p',
        text: 'Never discover the vehicle’s limit with an uncontrolled public-road experiment. Use a closed test area, qualified staff, barriers, wheel chocks, escape space, communication, and a written stop condition.'
      },
      {
        type: 'p',
        text: 'Test the finished configuration with the planned battery, body, accessories, occupants, payload, tyres, and pressures. Record:'
      },
      {
        type: 'ul',
        items: [
          'Vehicle and axle mass.',
          'Measured gradient, surface, direction, and weather.',
          'Service-brake stop and restart behavior.',
          'Parking-brake holding performance in both directions where relevant.',
          'Hill-hold activation, duration, release, warning, and rollback distance.',
          'Motor, controller, brake, and battery temperatures.',
          'Brake-lamp, reverse-lamp, warning, and interlock operation.',
          'Lever travel, pedal feel, noises, odour, and post-test adjustment.'
        ]
      },
      {
        type: 'p',
        text: 'Repeat the test after bedding-in or service if the manufacturer requires it. A passed prototype does not justify changes to brake parts, tyres, mass, controller software, or body configuration without review.'
      },
      {
        type: 'figure',
        image: asset('blog-220-4.webp'),
        alt: 'Figure 4. Acceptance testing should reproduce the fleet’s real stop, hold, release, and restart conditions.',
        caption:
          'Figure 4. Acceptance testing should reproduce the fleet’s real stop, hold, release, and restart conditions.'
      },
      { type: 'h2', text: 'What to Specify Before Ordering' },
      {
        type: 'p',
        text: 'Include these items in the request for quotation and configuration approval:'
      },
      {
        type: 'table',
        headers: ['Requirement', 'Information to provide or request'],
        rows: [
          [
            'Route',
            'Maximum regular gradient, length, surface, direction, stop points, and climate'
          ],
          ['Vehicle', 'Finished mass, payload, axle limits, tyres, body, seats, and accessories'],
          [
            'Brakes',
            'Service and parking-brake type, actuation, adjustment, inspection interval, and spare parts'
          ],
          [
            'Controls',
            'Hill-hold, anti-rollback, interlocks, warning indicators, fault behavior, and software version'
          ],
          [
            'Lighting',
            'Brake lamp, reverse lamp, reverse warning, wiring protection, and market compliance'
          ],
          [
            'Validation',
            'Loaded test method, pass criteria, reports, photographs, and pre-shipment sign-off'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Ask the supplier to identify the standards and certification category that apply in the destination market. For category L vehicles in markets that use UNECE rules, UN Regulation No. 78 may be relevant, but registration and technical requirements still depend on the country and vehicle classification.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'Should drivers use the accelerator to hold position on a hill?' },
      {
        type: 'p',
        text: 'No. Holding the vehicle with motor torque can create heat, consume energy, and produce unpredictable movement. Use the approved service or parking brake and the manufacturer’s hill-start procedure.'
      },
      { type: 'h3', text: 'How often should parking-brake performance be tested?' },
      {
        type: 'p',
        text: 'Follow the manufacturer and local inspection requirements, then shorten the interval if the fleet works on steep routes, carries heavy loads, or shows cable stretch and rapid wear. Add a functional check after brake service or wheel work.'
      },
      { type: 'h3', text: 'Can wheel chocks replace a parking brake?' },
      {
        type: 'p',
        text: 'Chocks are an additional control for parking, loading, service, or testing; they are not a substitute for a working parking brake. Choose the correct size and surface, place them using a safe procedure, and never rely on improvised objects.'
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Safe gradient performance depends on the complete vehicle: mass, tyres, service brakes, parking brake, control logic, wiring, route, and driver behavior. When you specify the real duty cycle and verify the loaded vehicle in a controlled test, rollback becomes a measurable engineering requirement rather than an unpleasant surprise after delivery. For a bulk order or fleet program, send QSD your quantity, finished payload, steepest route gradient, ramp surface, stop-and-start pattern, body configuration, destination market, and required hill-hold features; QSD can then propose a configuration and loaded acceptance test for your project.'
      }
    ]
  },
  {
    id: '221',
    title: 'Electric Tricycle Drivetrain Wear and Failure Prevention',
    date: 'September 30, 2026',
    excerpt:
      'Grinding, chain slap, vibration, or sudden loss of drive rarely begins without earlier clues. Electric-motor torque, repeated starts, heavy payload, contamination, misalignment, and poor…',
    cover: asset('blog-221-cover.webp'),
    banner: asset('blog-221-banner.webp'),
    summary:
      'Grinding, chain slap, vibration, or sudden loss of drive rarely begins without earlier clues. Electric-motor torque, repeated starts, heavy payload, contamination, misalignment, and poor maintenance can turn a small drivetrain defect into roadside failure. This guide helps you identify the drive type, interpret symptoms, set the right service schedule, and specify parts that your fleet can support locally.',
    blocks: [
      { type: 'h2', text: 'Identify the Drivetrain Before You Plan Maintenance' },
      {
        type: 'p',
        text: 'Electric tricycles can use chain drive, belt drive, an integrated reduction gearbox, a differential axle, a hub motor, or a combination of these components. The maintenance task depends on the actual layout; instructions for one model should not be copied to another.'
      },
      {
        type: 'p',
        text: 'Create a configuration record for each fleet variant. It should list the motor, controller, reduction ratio, chain or belt code, sprocket or pulley tooth count, gearbox and axle model, lubricant specification, bearings, seals, guards, fasteners, torque values, and service interval. Photograph the installed assembly and keep the drawing revision with the vehicle identification number.'
      },
      { type: 'h3', text: 'Why electric torque affects wear' },
      {
        type: 'p',
        text: 'An electric motor can deliver useful torque from low speed, which suits loaded urban work. However, abrupt starts, excessive controller current, frequent reversing, and steep gradients can create repeated peak loads in the chain, belt, splines, keys, bearings, and gears. The solution is not simply a stronger chain; the complete ratio, alignment, mounting, controller calibration, and load need to work together.'
      },
      {
        type: 'p',
        text: 'Drivers can reduce shock by using progressive acceleration and stopping before changing direction. Fleet managers should also compare failures with route gradient, payload, controller settings, tyre size, and driver behavior.'
      },
      { type: 'h2', text: 'Chain and Sprocket Wear' },
      {
        type: 'p',
        text: 'A chain drive is durable and serviceable when it has correct alignment, tension, lubrication, guarding, and matched sprockets. It wears quickly when dirt enters the joints, the chain runs too tight or loose, the shafts are misaligned, or the sprocket teeth have already worn.'
      },
      { type: 'h3', text: 'Chain elongation and hooked teeth' },
      {
        type: 'p',
        text: 'Chains do not normally “stretch” because the metal side plates become longer. Wear at the pins and bushings increases pitch, so the chain no longer sits correctly on the sprocket. The resulting load concentration accelerates tooth wear and can produce hooked profiles, noise, vibration, and jumping.'
      },
      {
        type: 'p',
        text: 'Measure elongation using the method and limit specified for that chain. Do not judge only by how far the adjuster has moved. When the chain and sprockets have worn together, fitting a new chain to hooked sprockets can cause poor engagement and rapid repeat failure.'
      },
      { type: 'h3', text: 'Tension, alignment, and lubrication' },
      {
        type: 'p',
        text: 'Too much slack can cause chain slap, derailment, guard contact, or shock loading. Too little slack loads bearings and shafts and may become worse as suspension or axle geometry changes. Check tension at the position defined by the manufacturer and rotate the drive to find tight spots.'
      },
      {
        type: 'p',
        text: 'Use straightedges, alignment tools, or specified reference measurements to confirm the sprockets share the same plane. Apply only the approved lubricant to a clean chain and allow it to reach the pin-and-bushing joints. Over-application attracts abrasive dust; pressure washing can force contamination into joints and bearings.'
      },
      {
        type: 'figure',
        image: asset('blog-221-1.webp'),
        alt: 'Figure 1. Chain condition, sprocket profile, alignment, tension, guards, and fasteners should be inspected as one system.',
        caption:
          'Figure 1. Chain condition, sprocket profile, alignment, tension, guards, and fasteners should be inspected as one system.'
      },
      { type: 'h2', text: 'Belt Drive Inspection' },
      {
        type: 'p',
        text: 'Belts avoid chain lubricant and can run quietly, but they need correct pulley alignment, tension, tooth profile, guarding, and contamination control. Do not lubricate a drive belt unless the belt manufacturer provides a specific approved procedure.'
      },
      {
        type: 'p',
        text: 'Inspect for cracks, frayed cords, polished or missing teeth, glazing, embedded debris, edge wear, chemical damage, and uneven tracking. Check pulleys for damaged teeth, corrosion, wobble, and flange contact. A belt that walks to one side often indicates alignment, bearing, mounting, or pulley runout problems rather than a defective belt alone.'
      },
      {
        type: 'p',
        text: 'Replacement belts must match the tooth pitch, width, length, material, and load rating. A visually similar industrial belt may not suit vehicle shock loads or temperature. Keep belts in their original packaging, protected from bending, sunlight, oil, ozone, and excessive heat.'
      },
      { type: 'h2', text: 'Gearboxes, Differentials, and Axles' },
      {
        type: 'p',
        text: 'Reduction gearboxes and differential axles multiply torque and transmit it to the wheels. Common problems include low or incorrect lubricant, damaged seals, water entry, bearing wear, gear-tooth damage, loose mounts, shaft misalignment, and excessive backlash.'
      },
      { type: 'h3', text: 'Sealed-for-life versus serviceable units' },
      {
        type: 'p',
        text: 'A sealed-for-life gearbox can reduce routine service, but “sealed” does not mean immune to damage or leakage. Confirm its intended life, inspection points, operating limits, replacement method, and warranty. If the unit has a drain or fill plug, follow the specified oil grade, quantity, interval, fill procedure, and level check.'
      },
      {
        type: 'p',
        text: 'Mixing oils can change viscosity, additive performance, and seal compatibility. More oil is not automatically better; overfilling can cause foaming, heat, and leakage. Record the product, batch, quantity, mileage, date, and technician at every service.'
      },
      { type: 'h3', text: 'What a failing drive can sound and feel like' },
      {
        type: 'p',
        text: 'Noise is evidence, not a diagnosis. A whine that changes with road speed may indicate gear or bearing condition, while a click under torque can come from a chain, spline, joint, fastener, or damaged tooth. Vibration may originate in the drivetrain, tyre, wheel, brake, or motor mounting.'
      },
      { type: 'p', text: 'Use a controlled diagnostic sequence:' },
      {
        type: 'ol',
        items: [
          'Confirm the complaint, load, speed, temperature, direction, and road condition.',
          'Inspect guards, fasteners, mounts, tyres, wheels, brakes, leaks, and visible damage.',
          'Safely raise the driven wheels only with approved equipment and follow isolation procedures.',
          'Check free play, runout, tension, alignment, bearing condition, oil level, and fault codes.',
          'Compare sound or vibration with a known-good vehicle of the same configuration.',
          'Repair the cause, then complete a loaded route test and post-test inspection.'
        ]
      },
      {
        type: 'figure',
        image: asset('blog-221-2.webp'),
        alt: 'Figure 2. Use measurements and a known-good comparison before replacing expensive motor, axle, or gearbox parts.',
        caption:
          'Figure 2. Use measurements and a known-good comparison before replacing expensive motor, axle, or gearbox parts.'
      },
      { type: 'h2', text: 'Match the Service Interval to the Duty Cycle' },
      {
        type: 'p',
        text: 'A calendar-only schedule does not reflect a tricycle that works two shifts on steep, dusty roads. Combine time, mileage or operating hours, and duty severity.'
      },
      {
        type: 'table',
        headers: ['Operating condition', 'Maintenance response'],
        rows: [
          [
            'Dust, sand, mud, or frequent washing',
            'Inspect contamination, guards, seals, chain condition, and lubricant more often'
          ],
          [
            'Heavy payload and repeated hill starts',
            'Check tension, mounts, fasteners, temperature, oil condition, and controller current trends'
          ],
          [
            'Frequent reversing and stop-start delivery',
            'Inspect backlash, chain shock, splines, and direction-change behavior'
          ],
          [
            'Rain, flooding, or coastal salt',
            'Check water entry, corrosion, connectors, breathers, seals, and lubricant condition'
          ],
          [
            'New or recently repaired drivetrain',
            'Recheck tension, fastener torque, leaks, noise, and temperature after the initial bedding period'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Daily checks can cover unusual noise, leakage, guard damage, smell, vibration, and drive response. A trained technician should complete periodic measurements and lubrication. After any repair, confirm that guards, locking devices, cable routing, and brake components have been restored.'
      },
      { type: 'h2', text: 'Prevent Dirt and Water from Becoming Abrasives' },
      {
        type: 'p',
        text: 'Dust combines with oil to form an abrasive paste, while water promotes corrosion and lubricant breakdown. Guards should block debris without trapping heat or preventing inspection. Breathers and seals need the orientation and protection intended by the axle or gearbox manufacturer.'
      },
      {
        type: 'p',
        text: 'Clean with methods suitable for the components. Avoid directing high-pressure water at seals, bearings, breathers, electrical connectors, or chain joints. After wet operation, inspect for water tracks, milky oil where visible, corrosion, and abnormal bearing noise.'
      },
      {
        type: 'p',
        text: 'If a vehicle enters deep water or suffers a seal failure, do not assume that changing the visible lubricant restores the unit. Follow the manufacturer’s inspection method and check the motor, controller, connectors, brakes, and wheel bearings that may also have been exposed.'
      },
      { type: 'h2', text: 'Validate the Repair Under Load' },
      {
        type: 'p',
        text: 'A drivetrain can sound normal with the wheels off the ground and fail only when torque increases. After service, complete a staged test: first a low-speed functional check, then a controlled loaded route that represents normal work.'
      },
      {
        type: 'p',
        text: 'Record motor and controller current, battery voltage, component temperatures, noise, vibration, acceleration, coast-down, direction changes, hill starts, and post-test leakage. Stop if the drivetrain binds, jumps, overheats, leaks, or produces a new sound. Reinspect tension, alignment, fasteners, guards, and oil level after the test.'
      },
      {
        type: 'figure',
        image: asset('blog-221-3.webp'),
        alt: 'Figure 3. A loaded route test confirms the repair under torque, heat, vibration, and real operating conditions.',
        caption:
          'Figure 3. A loaded route test confirms the repair under torque, heat, vibration, and real operating conditions.'
      },
      { type: 'h2', text: 'Stock Matched Spare Parts' },
      {
        type: 'p',
        text: 'Parts availability determines how long a simple failure keeps a vehicle off the road. Maintain stock according to fleet size, failure rate, supplier lead time, and local service coverage.'
      },
      {
        type: 'p',
        text: 'Useful items may include matched chain-and-sprocket sets, approved belts and pulleys, tensioners, guards, bearings, seals, keys, splines, fasteners, locking devices, lubricant, gaskets, breathers, and complete gearbox or axle assemblies. Do not mix parts from similar models unless the supplier confirms interchangeability in writing.'
      },
      {
        type: 'p',
        text: 'Label each part with the vehicle variant and revision. Store chains protected from corrosion, belts without tight bends, and oils in sealed containers. Rotate stock and keep installation instructions, torque values, special tools, and warranty procedures with the parts.'
      },
      {
        type: 'figure',
        image: asset('blog-221-4.webp'),
        alt: 'Figure 4. Part-number control and matched replacement sets help local workshops complete the repair correctly the first time.',
        caption:
          'Figure 4. Part-number control and matched replacement sets help local workshops complete the repair correctly the first time.'
      },
      { type: 'h2', text: 'What to Specify Before Production' },
      { type: 'p', text: 'For a fleet purchase, request:' },
      {
        type: 'ul',
        items: [
          'Drivetrain layout, motor and controller model, rated and peak torque or current, reduction ratio, and axle limit.',
          'Chain/belt and sprocket/pulley part numbers, alignment and tension method, wear limits, lubrication, and guards.',
          'Gearbox or differential model, oil specification and quantity, service interval, seal and bearing codes, and replacement procedure.',
          'Fastener grades, tightening torque, locking method, mounting dimensions, and special tools.',
          'Diagnostic access, fault codes, acceptable noise or backlash criteria, inspection forms, and technician training.',
          'Initial spare-parts package, replenishment lead time, warranty process, and revision control.'
        ]
      },
      {
        type: 'p',
        text: 'Make the supplier validate the drivetrain with the finished vehicle mass, tyre size, controller calibration, maximum payload, gradient, target speed, and thermal environment. A component rating without the complete configuration does not prove fleet suitability.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'Should a worn chain and sprockets be replaced together?' },
      {
        type: 'p',
        text: 'Often yes, because they wear as a matched system. The final decision should follow measured wear and the manufacturer’s limit. Installing a new chain on badly hooked sprockets usually shortens chain life and may cause poor engagement.'
      },
      { type: 'h3', text: 'Can software reduce drivetrain wear?' },
      {
        type: 'p',
        text: 'Controller calibration can reduce abrupt torque, limit current, shape acceleration, and manage direction changes. It cannot correct poor alignment, insufficient capacity, worn gears, wrong tension, or excessive payload. Validate any software change for performance, heat, braking interaction, and warranty.'
      },
      { type: 'h3', text: 'Is a quieter drivetrain always healthier?' },
      {
        type: 'p',
        text: 'No. Some serious conditions produce little noise, while harmless guard resonance can sound dramatic. Combine sound with temperature, vibration, free play, lubricant condition, current data, and physical inspection.'
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Drivetrain reliability comes from a matched motor, ratio, chain or belt, gearbox, axle, controller, load, and maintenance plan. When your fleet records symptoms early, measures wear, controls contamination, stocks exact parts, and validates repairs under load, it can prevent many roadside failures and avoid repeated part replacement. For a bulk order or fleet program, send QSD your required quantity, payload, route gradient, road conditions, daily distance, duty cycle, target speed, service capability, and spare-parts lead time; QSD can recommend a drivetrain configuration and maintenance package for your operating environment.'
      }
    ]
  },
  {
    id: '222',
    title: 'Electric Tricycle Corrosion Prevention for Coastal Fleets',
    date: 'September 22, 2026',
    excerpt:
      'Coastal electric tricycles need corrosion protection that covers the frame, brakes, wheels and electrical connections.',
    cover: asset('blog-222-cover.webp'),
    banner: asset('blog-222-banner.webp'),
    summary:
      'Coastal electric tricycles need corrosion protection that covers the frame, brakes, wheels and electrical connections. Salt deposits and persistent moisture can turn small coating defects into seized parts, intermittent faults and lost operating days. This guide explains how you can specify a suitable vehicle and maintain it without damaging its seals or safety systems.',
    blocks: [
      { type: 'h2', text: 'Define the Coastal Duty Before Choosing the Vehicle' },
      {
        type: 'p',
        text: 'A sheltered passenger shuttle and a cargo tricycle working beside a fishing port face different exposure. Distance from the sea matters, but so do direct spray, standing water, wet cargo, road contamination, parking conditions and the frequency of cleaning. Humid inland routes can also keep components wet even without marine salt.'
      },
      {
        type: 'p',
        text: 'Give the supplier your route, operating hours, payload, climate, washing method and storage arrangement. Include photographs of the worst locations and explain whether vehicles encounter brackish water, fish-processing waste or cleaning chemicals. The supplier can then review coatings, drainage and component protection against a defined duty rather than an undefined request for a rustproof vehicle.'
      },
      {
        type: 'p',
        text: "Coastal suitability does not make a tricycle safe to drive through seawater or flooding. Follow the vehicle's water-exposure limits and remove a flood-exposed vehicle from service for qualified inspection before charging or operation."
      },
      {
        type: 'figure',
        image: asset('blog-222-1.webp'),
        alt: 'Figure 1. Coastal routes require an exposure assessment that includes salt spray, road conditions and overnight storage.',
        caption:
          'Figure 1. Coastal routes require an exposure assessment that includes salt spray, road conditions and overnight storage.'
      },
      { type: 'h2', text: 'Inspect the Places Where Salt and Water Collect' },
      {
        type: 'p',
        text: 'Corrosion often starts at coating breaks, joints and areas that remain damp. Inspect the underside as well as the visible panels. A clean body does not show the condition of the battery supports, axle mounts or hidden frame cavities.'
      },
      {
        type: 'table',
        headers: ['Area', 'Early signs', 'Inspection priority'],
        rows: [
          [
            'Frame joints and cargo mounts',
            'Blistering, rust streaks, cracks or loose fixings',
            'Check structural condition and coating damage'
          ],
          [
            'Brake cables and linkages',
            'Stiff movement, slow release or altered lever travel',
            'Check braking and release before further service'
          ],
          [
            'Wheels and bearings',
            'Corrosion, pressure loss, rumble or play',
            'Inspect rim, valve, seals and bearing condition'
          ],
          [
            'Battery supports',
            'Flaking coating, damaged mounts or retained moisture',
            'Confirm mechanical security and electrical clearance'
          ],
          [
            'Electrical connectors',
            'Damaged seals, deposits, discoloration or intermittent faults',
            'Isolate and inspect using the approved service procedure'
          ],
          [
            'Canopy and seat fixings',
            'Loose clamps, damaged holes or rust staining',
            'Check mounting strength and safe passenger access'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Treat brake drag, changed steering, hot connectors, structural cracks and insecure battery mounts as stop signals. Surface staining may need cleaning and coating repair; loss of material at a load-bearing joint needs an engineering assessment. Painting over the area does not establish that it is safe.'
      },
      { type: 'h2', text: 'Specify a Complete Coating System' },
      { type: 'h3', text: 'Preparation and coverage' },
      {
        type: 'p',
        text: "A coating's name is only part of the specification. Surface preparation, pretreatment, primer, topcoat, curing, edge coverage and repair after assembly all affect the result. Ask how the process protects welds, brackets, folded edges and areas hidden after the body is fitted."
      },
      {
        type: 'p',
        text: 'E-coat, powder coating, liquid paint and galvanizing each have suitable applications. None is automatically best for every frame or component. Where galvanizing is proposed, the manufacturer must review fabrication, venting, drainage, dimensional tolerances and the effect of the process on the assembly. Do not ask a workshop to seal every hollow member or grind structural welds as a generic corrosion remedy.'
      },
      {
        type: 'p',
        text: 'Request production checks for coating thickness and adhesion using the agreed method and acceptance limits. Keep the approved coating process tied to the order revision, including the repair procedure for scratches and chips.'
      },
      { type: 'h3', text: 'Fasteners and mixed metals' },
      {
        type: 'p',
        text: 'Stainless steel is not a universal replacement for every chassis bolt. Strength, joint design, fatigue, thread behavior and torque requirements remain important. Use the fastener grade and finish approved for the location.'
      },
      {
        type: 'p',
        text: 'When dissimilar metals contact each other in a wet, conductive environment, the less noble metal can corrode faster. The outcome also depends on the exposed surface areas and joint conditions. Ask the supplier to review material compatibility and, where needed, use an engineered isolation and sealing detail. An insulating washer alone may not isolate a joint if the bolt still bridges the metals.'
      },
      {
        type: 'figure',
        image: asset('blog-222-2.webp'),
        alt: 'Figure 2. Frame condition, brake movement, bearings and battery supports need inspection alongside the paint finish.',
        caption:
          'Figure 2. Frame condition, brake movement, bearings and battery supports need inspection alongside the paint finish.'
      },
      { type: 'h2', text: 'Protect Electrical Connections Without Trapping Moisture' },
      {
        type: 'p',
        text: 'Corrosion at a high-current connection increases resistance, which can create heat during operation. Moisture can also disturb low-current sensor signals and cause intermittent faults. These mechanisms affect different circuits, so avoid treating every electrical symptom as a failed controller.'
      },
      {
        type: 'p',
        text: 'Specify connector part numbers, seals, terminal plating, cable support, locking and strain relief. The harness should avoid abrasion, sharp edges and places where water collects. Technicians should use the approved terminal and crimp tools rather than improvised repairs.'
      },
      {
        type: 'p',
        text: 'An IP rating describes protection against specified ingress conditions; it is not a certificate of corrosion resistance. Verify the rating for the installed assembly, including mating connectors, cable entries and covers. Immersion resistance does not automatically permit close-range pressure washing.'
      },
      {
        type: 'p',
        text: 'Battery and controller enclosures need the ventilation or pressure-equalization arrangement designed by their manufacturer. Do not drill drain holes, block vents or add sealant without approval. A modification can admit water, trap heat or invalidate the tested enclosure design.'
      },
      {
        type: 'figure',
        image: asset('blog-222-3.webp'),
        alt: 'Figure 3. Connector seals and approved repair parts help prevent repeat electrical faults in wet service.',
        caption:
          'Figure 3. Connector seals and approved repair parts help prevent repeat electrical faults in wet service.'
      },
      { type: 'h2', text: 'Build a Cleaning and Inspection Routine' },
      { type: 'h3', text: 'After salt exposure' },
      {
        type: 'p',
        text: "Allow hot components to cool and follow the vehicle's isolation and cleaning instructions. Where permitted, gently rinse salt deposits with fresh water, paying attention to the underside and wheel areas. Keep water away from open electrical connections, charging inlets, vents and bearing seals."
      },
      {
        type: 'p',
        text: 'Use an approved mild cleaner and allow the vehicle to drain and dry. Do not direct a high-pressure jet into seals or wrap a damp vehicle in a tight plastic cover. Before charging, confirm that the inlet, connector and charger are clean, dry and undamaged.'
      },
      {
        type: 'p',
        text: 'Do not apply oil, wax or corrosion inhibitor to brake friction surfaces, tyres, grips or other areas where loss of friction could create danger. Protect adjacent parts when applying a manufacturer-approved product.'
      },
      { type: 'h3', text: 'During scheduled service' },
      {
        type: 'p',
        text: 'Drivers should report changes in brake travel, steering, noise, warning lights and charging behavior. Trained technicians can then check cable return, bearing play, fastener condition, coating breaks and connector integrity. Opening sealed connectors unnecessarily can introduce contamination, so follow a planned inspection method rather than disconnecting everything at every wash.'
      },
      {
        type: 'p',
        text: "Start with the manufacturer's service schedule and shorten relevant intervals when exposure or inspection findings justify it. Review the first vehicles more frequently during the initial coastal deployment, then use the fleet maintenance records to refine the schedule. Do not adopt a universal monthly or quarterly interval for every component."
      },
      {
        type: 'figure',
        image: asset('blog-222-4.webp'),
        alt: 'Figure 4. Approved freshwater cleaning removes salt without forcing water through electrical or bearing seals.',
        caption:
          'Figure 4. Approved freshwater cleaning removes salt without forcing water through electrical or bearing seals.'
      },
      { type: 'h2', text: 'Read Corrosion Test Reports Carefully' },
      {
        type: 'p',
        text: 'ISO 9227 specifies salt-spray test methods, but it does not set a universal exposure period or pass criterion for an electric tricycle. The product specification must identify the specimen, duration, assessment method and acceptable result. Salt-spray hours should not be converted into years of coastal service or used to rank unrelated materials as if they had identical corrosion behavior.'
      },
      {
        type: 'p',
        text: 'Ask whether the report covers a coating coupon, a component or an assembly. Check the material, pretreatment, coating process, scratches or scribes used in the test, inspected areas and production revision. A report on a flat panel does not establish the durability of a battery tray seam or connector seal.'
      },
      {
        type: 'p',
        text: 'Combine laboratory evidence with production inspection and a controlled fleet trial on the real route. Track coating damage, brake condition, electrical faults, cleaning time and parts consumption. This gives you a practical basis for comparing lifecycle cost without promising an unverified service life.'
      },
      { type: 'h2', text: 'Put Coastal Requirements in the Purchase Specification' },
      { type: 'p', text: 'The quotation and inspection plan should record:' },
      {
        type: 'ul',
        items: [
          'Operating exposure, payload, climate, cleaning method and storage conditions.',
          'Coating process by component, including edges, cavities and assembly repairs.',
          'Approved fastener materials, grades and finishes.',
          'Installed enclosure and connector protection, harness routing and service access.',
          'Brake, wheel, bearing and battery-support inspection procedures.',
          'Applicable corrosion tests, specimens, acceptance criteria and report traceability.',
          'Replacement parts, touch-up materials, warranty scope and reporting requirements.'
        ]
      },
      {
        type: 'p',
        text: 'Ask the supplier to identify which options it can provide for the exact model. Do not assume that a corrosion-resistant component shown on another vehicle is included in your order.'
      },
      {
        type: 'p',
        text: 'Technical references: ISO 9227 salt spray testing, American Galvanizers Association guidance on mixed metals and IEC 60529 enclosure protection.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'What information supports a corrosion warranty claim' },
      {
        type: 'p',
        text: 'Keep the vehicle identifier, delivery date, exposure history, cleaning records, service findings and dated photographs showing the affected area and surrounding parts. Report the issue before grinding, repainting or replacing the component unless immediate action is necessary for safety.'
      },
      { type: 'h3', text: 'Should a fleet rotate vehicles between coastal and inland routes' },
      {
        type: 'p',
        text: 'Rotation may spread exposure, but it does not remove deposited salt or make an unsuitable build suitable. Compare the maintenance and scheduling benefit with the extra travel, and keep the cleaning routine attached to the actual exposure of each vehicle.'
      },
      { type: 'h3', text: 'What should a depot do after a long coastal shutdown' },
      {
        type: 'p',
        text: "Inspect stored vehicles before dispatch. Check brakes, tyre pressure, corrosion at supports and fixings, connector condition and battery status using the manufacturer's storage and recommissioning procedure. A vehicle that remained stationary can still deteriorate in damp air."
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Coastal reliability depends on protected joints, suitable materials, controlled water paths and consistent maintenance. Define the exposure before ordering, verify the production specification and use early fleet records to improve the inspection plan.'
      },
      {
        type: 'p',
        text: 'For a bulk order or fleet project, send QSD your requirements, including quantity, payload, coastal route, climate, cleaning facilities and destination market. QSD can review the required vehicle configuration and discuss available corrosion-protection options, inspection evidence and spare parts for your project.'
      }
    ]
  },
  {
    id: '223',
    title: 'Electric Tricycle Container Loading and Packing Guide',
    date: 'September 15, 2026',
    excerpt:
      'An electric tricycle shipment needs a packing plan that protects the vehicles and supports safe unloading.',
    cover: asset('blog-223-cover.webp'),
    banner: asset('blog-223-banner.webp'),
    summary:
      'An electric tricycle shipment needs a packing plan that protects the vehicles and supports safe unloading. Damage prevention starts with the actual packed dimensions, assembly method, restraint design and battery transport classification. This guide explains what you should agree before loading and what your team should record when the container arrives.',
    blocks: [
      { type: 'h2', text: 'Choose the Shipping Configuration Before Booking' },
      {
        type: 'p',
        text: 'Assembled, semi-knocked-down and completely knocked-down shipments use different packing methods and destination labor. A passenger canopy, cargo body, wheel assembly and battery can change the load plan substantially. Therefore, a container count from another model is not a reliable quotation basis.'
      },
      {
        type: 'p',
        text: "Ask for packed dimensions, gross mass, component quantities, assembly instructions and the proposed loading drawing for your model mix. Confirm the container's internal dimensions, door opening, payload, floor limits and inland transport restrictions. Check the final configuration rather than relying only on its nominal 20-foot or 40-foot description."
      },
      {
        type: 'p',
        text: 'Where vehicles travel partly dismantled, define which parts the factory removes and how they remain traceable. Plan the tools, technicians, working space and commissioning time needed at destination. Denser packing may save freight but add handling, assembly and inspection cost.'
      },
      {
        type: 'figure',
        image: asset('blog-223-1.webp'),
        alt: 'Figure 1. Container capacity should follow the approved model mix, packed dimensions, mass and assembly method.',
        caption:
          'Figure 1. Container capacity should follow the approved model mix, packed dimensions, mass and assembly method.'
      },
      { type: 'h2', text: 'Protect the Components Most Exposed to Damage' },
      {
        type: 'p',
        text: 'Mirrors, lamps, body panels, cables and seat edges need separation from adjacent units. Heavy components need engineered supports rather than soft padding alone. The packing plan should prevent movement without transferring restraint forces through fragile parts.'
      },
      {
        type: 'table',
        headers: ['Component', 'Packing risk', 'Control to agree'],
        rows: [
          [
            'Handlebars and steering',
            'Impact or restraint applied to controls',
            'Protect controls and use approved structural restraint points'
          ],
          [
            'Canopy and seat',
            'Crushing from upper loads',
            'Keep loads off these parts unless a validated rack bypasses them'
          ],
          [
            'Lamps and panels',
            'Abrasion and point pressure',
            'Fit clean protective material and maintain separation'
          ],
          [
            'Battery and cables',
            'Movement, crushing or short circuit',
            'Use the approved installed or separate-battery arrangement'
          ],
          [
            'Wheels and tyres',
            'Contact with sharp dunnage or shifted cargo',
            'Protect valves and use the specified shipping pressure and support'
          ],
          [
            'Detached components',
            'Missing parts or mixed configurations',
            'Label parts and reconcile them with the packing list'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Do not reduce tyre pressure by an arbitrary amount or use a seat, roof or battery as a stacking support. Likewise, do not assume that every dent is cosmetic. Damage to a frame, steering mount, axle or battery enclosure needs a qualified assessment before release.'
      },
      { type: 'h2', text: 'Use an Engineered Securing Plan' },
      {
        type: 'p',
        text: 'The IMO, ILO and UNECE CTU Code provides guidance for packing cargo transport units. The plan for your shipment should account for the expected transport forces, cargo mass, friction, blocking, lashings, restraint angles and the strength of the anchoring points. A vehicle that cannot be pushed by hand may still move during transport.'
      },
      {
        type: 'p',
        text: 'Use suitable rated lashings, protected edges and approved frame or rack attachment points. Keep ratchets away from vulnerable surfaces and prevent straps from cutting on metal. Wheel chocks, blocking and bracing must work with the lashings rather than become loose objects themselves.'
      },
      {
        type: 'p',
        text: 'Only stack vehicles or components in a system designed and validated for that arrangement. Check the load path through the rack to the container floor and confirm how staff can remove restraints safely. The container walls and doors are not unlimited-capacity barriers.'
      },
      {
        type: 'p',
        text: 'The loading supervisor should check the completed restraint arrangement against the drawing, including the units near the doors. Record any deviation and obtain approval before sealing. Do not improvise extra strap tension when the real problem is poor geometry or missing support.'
      },
      {
        type: 'figure',
        image: asset('blog-223-2.webp'),
        alt: 'Figure 2. A validated securing arrangement keeps restraint forces away from roofs, seats, controls and battery housings.',
        caption:
          'Figure 2. A validated securing arrangement keeps restraint forces away from roofs, seats, controls and battery housings.'
      },
      { type: 'h2', text: 'Control Moisture Before the Doors Close' },
      {
        type: 'p',
        text: 'Condensation can form when warm, humid air inside the container meets a cooler surface. Moisture may come from wet vehicles, packaging, timber, the loading environment and cargo itself. Desiccant cannot compensate for water trapped during packing.'
      },
      {
        type: 'p',
        text: 'Inspect the container for leaks, contamination, damaged flooring and defective doors. Load dry cargo in suitable conditions and use dry dunnage. Where desiccants, moisture barriers or corrosion-inhibiting materials are appropriate, have the packing specialist select their type, quantity and location for the route and cargo.'
      },
      {
        type: 'p',
        text: "Do not cover a wet vehicle with impermeable wrapping or obstruct required battery ventilation. Keep protective materials away from hot parts, brakes and electrical interfaces. Solid wood packaging and dunnage may also need treatment and marking under the destination's phytosanitary rules."
      },
      { type: 'h2', text: 'Classify the Battery Shipment Correctly' },
      {
        type: 'p',
        text: 'Lithium batteries and vehicles with batteries installed do not always use the same transport entry. Under the IMDG framework applicable in 2026, lithium-ion battery-powered vehicles can fall under UN 3556; separately shipped batteries require their own classification. Exemptions and conditions depend on the precise shipment, so a dangerous-goods specialist and carrier should approve the booking.'
      },
      {
        type: 'p',
        text: 'UN 38.3 concerns the transport testing of lithium cell and battery designs. The test summary should match the battery model in the order; it is not a whole-vehicle approval or proof that a particular pack is undamaged.'
      },
      { type: 'p', text: 'Confirm these points before loading:' },
      {
        type: 'ul',
        items: [
          'Battery chemistry, model, energy rating, mass and installed or separate shipping arrangement.',
          'Applicable transport entry, packing requirements and carrier acceptance.',
          'Terminal protection, mechanical restraint and prevention of accidental activation.',
          'Required documents, package marks, container placards and emergency information.',
          'Any state-of-charge limit for the actual mode and arrangement.'
        ]
      },
      {
        type: 'p',
        text: 'Do not apply an air-freight state-of-charge rule automatically to a sea shipment. Do not send a damaged or suspect battery as ordinary cargo. Carrier rules and the current dangerous-goods provisions must govern the final plan.'
      },
      { type: 'h2', text: 'Build a Continuous Evidence Record' },
      {
        type: 'p',
        text: 'Pre-shipment inspection and loading supervision answer different questions. The inspection checks the goods against the contract; supervision checks how those goods enter and remain secured in the container. Require both where the risk justifies them.'
      },
      {
        type: 'p',
        text: 'Photograph the vehicle condition, component labels, protection, restraint points and accessory count. Capture the container number, interior condition, loading stages and completed arrangement. Record the seal number and retain the approved loading drawing, inspection report, packing list and vehicle identifiers together.'
      },
      {
        type: 'p',
        text: 'At arrival, your team should be able to link an affected unit to its condition before loading. Photographs alone do not establish responsibility, but a consistent record helps the supplier, surveyor, carrier and insurer investigate the cause.'
      },
      {
        type: 'figure',
        image: asset('blog-223-3.webp'),
        alt: 'Figure 3. Vehicle identifiers and dated loading records connect factory condition with the arrival inspection.',
        caption:
          'Figure 3. Vehicle identifiers and dated loading records connect factory condition with the arrival inspection.'
      },
      { type: 'h2', text: 'Separate Packing Obligations From Transit Risk' },
      {
        type: 'p',
        text: 'Incoterms allocate delivery, transport responsibilities, costs and risk; they do not replace the packing specification or decide every defect claim. Under EXW, risk generally transfers when the goods are available at the named place, not loaded. Under FOB, CFR and CIF, the relevant risk point is on board the vessel at origin. Seller-paid freight under CIF does not keep transit risk with the seller until arrival.'
      },
      {
        type: 'p',
        text: 'For containerized cargo handed to a terminal before vessel loading, discuss FCA with your forwarder and supplier. It may reflect the actual handover more clearly. Whatever rule you choose, identify the exact named place or port and state Incoterms 2020.'
      },
      {
        type: 'p',
        text: 'Inadequate contractual packing may still create a seller issue even after transit risk transfers. At the same time, cargo insurance can exclude poor packing and other losses. Read the policy, insured value, deductible, handling and storage cover, and claims procedure instead of assuming that every damaged part will be reimbursed.'
      },
      { type: 'h2', text: 'Inspect Arrival Conditions Before Repair' },
      {
        type: 'p',
        text: 'Prepare unloading equipment, trained staff and a safe exclusion zone before the container arrives. Shifted cargo can press against the doors, so follow a controlled opening procedure rather than standing in the potential fall path.'
      },
      {
        type: 'ol',
        items: [
          'Photograph the exterior, seal, doors and visible damage before disturbing the load.',
          'Record the interior and restraints as found, then unload using approved equipment and lifting points.',
          'Reconcile units, detached parts, chargers, keys and tools with the packing list.',
          'Separate vehicles with structural, battery or electrical concerns from serviceable units.',
          'Notify the supplier, carrier and insurer promptly, following their actual deadlines and survey requirements.',
          'Preserve packaging and evidence, while taking necessary safe measures to prevent further loss.',
          'Complete assembly and commissioning before operator handover.'
        ]
      },
      {
        type: 'p',
        text: 'There is no universal three-day or fourteen-day claim window for every shipment. Deadlines depend on the carriage contract, applicable law, insurance policy and type of claim. Note visible reservations accurately and obtain instructions early rather than repairing first and notifying later.'
      },
      {
        type: 'figure',
        image: asset('blog-223-4.webp'),
        alt: 'Figure 4. Record condition before repairs and release each vehicle only after its commissioning checks pass.',
        caption:
          'Figure 4. Record condition before repairs and release each vehicle only after its commissioning checks pass.'
      },
      {
        type: 'p',
        text: 'Technical references: CTU Code, IMO IMDG Code and ICC guidance on delivery and risk.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'What belongs in the destination assembly kit' },
      {
        type: 'p',
        text: 'Agree the model-specific fasteners, torque instructions, locking parts, electrical connection drawings, tools and replacement protection pieces. The kit should support the actual CKD or SKD configuration rather than a generic vehicle list.'
      },
      { type: 'h3', text: 'Who should coordinate a transit damage investigation' },
      {
        type: 'p',
        text: 'Appoint one person to maintain the evidence, notices and correspondence while technical staff assess safety. Confirm with the insurer whether an independent surveyor is needed and separate transport damage from production or assembly defects.'
      },
      { type: 'h3', text: 'Can spare parts travel in the same container' },
      {
        type: 'p',
        text: 'Often they can, subject to carrier acceptance and any dangerous-goods restrictions. List them separately, secure them without loading the vehicles, and keep part numbers and quantities accessible for customs and arrival reconciliation.'
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'A reliable shipment combines a model-specific packing plan, correct securing, moisture control, approved battery transport and a documented arrival process. These controls protect both the physical vehicles and the evidence needed if damage occurs.'
      },
      {
        type: 'p',
        text: 'For a bulk order, send QSD your requirements, including model mix, quantity, destination, preferred CKD or SKD arrangement and local assembly capability. QSD can review packed dimensions, container planning, protection, documentation and commissioning requirements with your logistics team before booking.'
      }
    ]
  },
  {
    id: '224',
    title: 'Electric Tricycle Firmware and Controller Update Management',
    date: 'September 8, 2026',
    excerpt:
      'An electric tricycle can behave differently after a controller replacement or parameter change even when its mechanical parts remain unchanged.',
    cover: asset('blog-224-cover.webp'),
    banner: asset('blog-224-banner.webp'),
    summary:
      'An electric tricycle can behave differently after a controller replacement or parameter change even when its mechanical parts remain unchanged. Importers need a record of the installed electronics, approved settings and supported service tools to keep those changes under control. This guide explains how you can diagnose faults, validate an update and release a fleet without applying an untested fix to every vehicle.',
    blocks: [
      { type: 'h2', text: 'Identify the Electronics Your Vehicle Actually Uses' },
      {
        type: 'p',
        text: 'Some electric tricycles use a simple controller with discrete wiring for the throttle, brakes and display. Others add a battery management system, digital communications, configurable charger, telematics or connected services. Do not assume that every model has CAN networking, electronic brake blending or over-the-air updates.'
      },
      {
        type: 'p',
        text: 'Ask for an architecture diagram that identifies the fitted modules, their connections and the diagnostic interface. Record the controller and motor models, battery chemistry, BMS where fitted, charger, display and optional communication equipment. A service plan should follow this exact configuration.'
      },
      { type: 'h3', text: 'Firmware and parameters are different' },
      {
        type: 'p',
        text: 'Firmware is the software running inside a module. Parameters are settings that configure its behavior, such as current limits, wheel-size calibration, display units or a supported speed limit. Changing parameters can affect performance and compliance even when the firmware version stays the same.'
      },
      {
        type: 'p',
        text: 'Keep the hardware revision, firmware version and parameter-set identifier together. A version number alone does not establish that two vehicles are equivalent.'
      },
      {
        type: 'figure',
        image: asset('blog-224-1.webp'),
        alt: 'Figure 1. Record hardware, firmware and approved settings before production release or service changes.',
        caption:
          'Figure 1. Record hardware, firmware and approved settings before production release or service changes.'
      },
      { type: 'h2', text: 'Diagnose the Symptom Before Blaming Software' },
      {
        type: 'p',
        text: 'Loss of power, early battery cutoff, noise or weak acceleration can have electrical, mechanical or configuration causes. A loose connector, brake drag, tyre problem or weak battery can resemble a controller fault. Therefore, read fault data and inspect the vehicle before loading a new file.'
      },
      {
        type: 'table',
        headers: ['Symptom', 'Checks before an update', 'Configuration question'],
        rows: [
          [
            'Power cuts under load',
            'Battery condition, voltage drop, terminals and thermal alarms',
            'Does the approved current and voltage configuration match the pack'
          ],
          [
            'Incorrect speed display',
            'Tyre size, sensor condition and reference speed',
            'Are units and wheel calibration correct'
          ],
          [
            'Different acceleration between vehicles',
            'Load, tyre pressure, brakes, component models and battery status',
            'Do the hardware and approved parameter sets match'
          ],
          [
            'Charging stops unexpectedly',
            'Mains supply, charger, connector, battery temperature and alarms',
            'Is the charger approved for this battery and BMS'
          ],
          [
            'Vehicle fails after service',
            'Wiring, module part number, installation and diagnostic status',
            'Was the correct file applied to compatible hardware'
          ]
        ]
      },
      {
        type: 'p',
        text: "Use a stationary diagnostic procedure and a controlled test area. Do not switch off the vehicle while moving to compare braking or disable an interlock to see whether a fault disappears. Changes to braking, speed limits or battery protection require the manufacturer's approved investigation and validation."
      },
      { type: 'h2', text: 'Approve a Baseline Before Production' },
      {
        type: 'p',
        text: 'The production record should connect the electronics to the physical vehicle specification. Include the battery, motor, controller, axle ratio, tyre size, brakes, payload, display units and destination-market requirements. A controller chosen for the same nominal voltage may still have different current capability, sensor support or firmware compatibility.'
      },
      {
        type: 'p',
        text: 'Ask the supplier to record the approved baseline on a representative production vehicle. Validate loaded starts, sustained gradients, temperature, low-charge behavior, braking, charging, display readings and warning functions under controlled conditions. Keep the results with the build revision.'
      },
      {
        type: 'p',
        text: 'Any later substitution needs a compatibility review and documented approval. The review should identify which tests must be repeated and which serial numbers receive the change. A component supply issue should not create an undocumented second specification within the batch.'
      },
      { type: 'h2', text: 'Compare Wired and Wireless Service Methods' },
      {
        type: 'p',
        text: 'A wired update uses an approved tool and service connection at the vehicle. A wireless update transfers software through a supported network or local connection. Either method needs the right package, reliable power, an eligible vehicle state and a defined recovery procedure.'
      },
      {
        type: 'p',
        text: 'Wireless capability can reduce travel, but it also creates account, connectivity, backend-support and security obligations. Ask who operates the service, how long support lasts, how access is authorized and what happens when a vehicle cannot connect. Do not assume that a connected display means the traction controller supports remote updates.'
      },
      {
        type: 'p',
        text: 'Wired servicing can be practical for a local workshop, provided the tools and instructions remain available. Confirm cable and adapter part numbers, software compatibility, licensing, offline operation where supported and technician training. A generic connector or laptop is not sufficient evidence of compatibility.'
      },
      { type: 'h2', text: 'Use Only Authorized Update Packages' },
      {
        type: 'p',
        text: "Obtain the package and instructions through the supplier's verified service channel. Check the intended module, hardware revision, starting version, target version and any prerequisites. Record a checksum where supplied, but remember that a checksum identifies a file; trusted delivery and any required signature validation establish whether it is authorized."
      },
      {
        type: 'p',
        text: 'Protect diagnostic credentials and restrict configuration access to trained staff. A locked controller may provide useful protection against unauthorized changes; the commercial question is whether the supplier offers an adequate authorized service route. Do not bypass access controls or flash an unrelated file to avoid a licensing problem.'
      },
      {
        type: 'figure',
        image: asset('blog-224-2.webp'),
        alt: 'Figure 2. An authorized update needs compatible hardware, stable power and the documented service procedure.',
        caption:
          'Figure 2. An authorized update needs compatible hardware, stable power and the documented service procedure.'
      },
      { type: 'h2', text: 'Validate One Vehicle Before Wider Release' },
      { type: 'p', text: 'Treat the update as a controlled engineering change:' },
      {
        type: 'ol',
        items: [
          'Identify the affected vehicles and preserve fault logs, existing versions and settings.',
          'Obtain the change note, compatible package, installation procedure and release criteria.',
          'Secure one eligible vehicle in a service area and establish the specified power conditions.',
          'Apply the update using authorized equipment without interrupting the process.',
          'Read back the version, settings and faults, then check stationary safety functions.',
          'Complete the required charging and controlled loaded-route tests.',
          'Review the results before releasing a pilot group or subsequent batch.',
          'Record completion, exceptions and any vehicles awaiting service.'
        ]
      },
      {
        type: 'p',
        text: 'If the issue may affect safety, the manufacturer and responsible local party must decide whether operation can continue during the investigation. A staged rollout does not justify continued use of unsafe vehicles or delay any required regulatory action.'
      },
      { type: 'h3', text: 'Verify the recovery method' },
      {
        type: 'p',
        text: 'An approved recovery route may restore a supported image, use a service boot mode or require a replacement module. Not every platform permits rollback, and an older version may contain a known safety or security defect. Use only the recovery version and method approved for the hardware and problem.'
      },
      {
        type: 'p',
        text: 'Validate recovery on a designated test unit when the manufacturer authorizes it. Do not deliberately interrupt an update or downgrade an operating vehicle merely to test resilience. Agree the remote-support and spare-module response before a failure occurs.'
      },
      {
        type: 'figure',
        image: asset('blog-224-3.webp'),
        alt: 'Figure 3. Validation should cover the real load and route conditions that exposed the fault, as well as charging and safety functions.',
        caption:
          'Figure 3. Validation should cover the real load and route conditions that exposed the fault, as well as charging and safety functions.'
      },
      { type: 'h2', text: 'Keep Records at Vehicle Level' },
      {
        type: 'p',
        text: 'A fleet register should show what is installed now and how it changed. Keep the vehicle identifier, module part numbers, hardware revisions, firmware versions, parameter-set identifier, service date, technician, reason for change and validation result. Link the battery and charger identifiers where compatibility depends on them.'
      },
      {
        type: 'p',
        text: 'Mixed versions are not automatically a defect. Different hardware revisions may require different approved software. Your register should make those combinations visible so technicians do not force every module onto one version number.'
      },
      {
        type: 'p',
        text: "Store approved files and records securely with access control and a backup. Where telematics handles driver or location data, define account ownership, user access, data export and local privacy obligations. A maintenance contractor should not become the only holder of the fleet's service history."
      },
      {
        type: 'figure',
        image: asset('blog-224-4.webp'),
        alt: 'Figure 4. Traceable records and compatible spare modules make a field campaign easier to control.',
        caption:
          'Figure 4. Traceable records and compatible spare modules make a field campaign easier to control.'
      },
      { type: 'h2', text: 'Agree Local Support and Compliance Responsibilities' },
      {
        type: 'p',
        text: 'Before ordering, ask who can diagnose and update the vehicle in your market, what tools that person needs and which changes require factory approval. Agree support response, training, spare-module programming, licensing costs, warranty treatment and the expected period of software support.'
      },
      {
        type: 'p',
        text: 'A service campaign and a regulatory recall are different processes. Whether a defect or update requires notification depends on the jurisdiction, vehicle category and safety or compliance effect. Do not assume that a car-oriented software regulation applies to every low-speed tricycle. Ask the manufacturer and destination-market specialist to review changes to approved speed, braking or battery-protection behavior.'
      },
      {
        type: 'p',
        text: "NIST's firmware-resilience guidance describes protection, detection and recovery principles for computing platforms. Those principles are useful when reviewing a service architecture, but they are not a claim that a particular tricycle has NIST certification."
      },
      {
        type: 'p',
        text: 'Further reading: NIST firmware resilience guidance and UK Vehicle Certification Agency guidance on software updates.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'Should a replacement controller arrive preconfigured' },
      {
        type: 'p',
        text: 'That can reduce service work if the supplier confirms the exact vehicle combination and includes a readable configuration record. The workshop must still verify installation, settings, interlocks, faults and required functional tests before release.'
      },
      { type: 'h3', text: 'Can a mobile app replace a workshop diagnostic tool' },
      {
        type: 'p',
        text: 'Only for the functions the manufacturer supports. An app may show basic faults or location while lacking controlled parameter access, recovery or module programming. Compare the documented functions rather than the interface appearance.'
      },
      { type: 'h3', text: 'What should happen when a technician cannot read the version' },
      {
        type: 'p',
        text: "Keep the vehicle's status unresolved and contact the authorized support team. Identify the module through its label and approved diagnostic route rather than assuming it matches a nearby vehicle or overwriting it with a guessed baseline."
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Firmware reliability depends on an approved hardware and settings combination, a sound diagnosis and controlled service changes. Vehicle-level records, authorized tools and validation under real loads help you correct faults without spreading a new problem across the fleet.'
      },
      {
        type: 'p',
        text: 'For a bulk order or fleet program, send QSD your requirements, including quantity, route, payload, battery configuration, required electronic features and local workshop capability. QSD can review the proposed vehicle configuration, available diagnostics, service documentation and spare-module support for your market.'
      }
    ]
  },
  {
    id: '225',
    title: 'Electric Tricycle Payment Terms and Incoterms for Importers',
    date: 'August 31, 2026',
    excerpt:
      'An electric tricycle order needs a clear specification, agreed payment milestones and a defined delivery point.',
    cover: asset('blog-225-cover.webp'),
    banner: asset('blog-225-banner.webp'),
    summary:
      'An electric tricycle order needs a clear specification, agreed payment milestones and a defined delivery point. These provisions determine what the supplier must deliver and how both parties handle inspection, shipping documents and a problem after arrival. This guide helps you prepare the commercial questions for negotiation without assuming that one payment percentage or Incoterm suits every transaction.',
    blocks: [
      { type: 'h2', text: 'Define What the Order Includes' },
      {
        type: 'p',
        text: 'Attach a dated configuration schedule to the contract and proforma invoice. Record the model, quantity, motor and controller, battery chemistry and capacity, charger, body, seats, tyres, brakes, accessories and required destination-market documents. Distinguish rated values from peak values and state the conditions for any range or gradient claim.'
      },
      {
        type: 'p',
        text: 'For CKD or SKD orders, identify the assembly state, components, tools, manuals and local responsibilities. Confirm what the price includes and compare operating and service costs alongside purchase price.'
      },
      {
        type: 'p',
        text: 'Keep the approved production configuration and test record, supported by photographs, part numbers and measurable criteria. Require approval for substitutions affecting performance, compliance, appearance or service parts.'
      },
      {
        type: 'figure',
        image: asset('blog-225-1.webp'),
        alt: 'Figure 1. A dated specification annex gives the quotation, inspection and production teams the same reference.',
        caption:
          'Figure 1. A dated specification annex gives the quotation, inspection and production teams the same reference.'
      },
      { type: 'h2', text: 'Negotiate Payment Milestones That Both Parties Can Perform' },
      {
        type: 'p',
        text: 'Deposits, advance payment, documentary payment, credit and retention depend on the order, supplier, relationship and financing. There is no universal payment percentage, and a reputable manufacturer does not necessarily offer payment after arrival.'
      },
      {
        type: 'p',
        text: 'For example, a contract may require a deposit followed by the balance after an agreed pre-shipment inspection and before loading. Another may use a documentary letter of credit after shipment. These are different sequences: an issued on-board bill of lading cannot be a pre-loading payment condition because the vessel has not yet received the goods.'
      },
      {
        type: 'p',
        text: 'Define the amount, currency, charges, due date and evidence for each milestone. Any retention needs agreed release and dispute conditions; withholding payment does not itself create a right to extra inspection or compensation.'
      },
      { type: 'h2', text: 'Set Inspection and Acceptance Criteria' },
      {
        type: 'p',
        text: 'Pre-shipment inspection checks whether the manufactured goods match the agreement before dispatch. Arrival inspection checks condition, completeness and commissioning after transport. They complement each other and should not share an undefined label such as final inspection.'
      },
      {
        type: 'p',
        text: 'Agree the inspector, location, access, sample plan, tests, acceptance limits, report format and cost allocation. Specify how safety-critical findings are handled and when a sample failure triggers wider inspection. Decide who authorizes rework and whether reinspection is necessary before release.'
      },
      {
        type: 'p',
        text: 'An inspection report cannot establish every hidden defect or future outcome. Use appropriate tests: a label alone does not prove battery capacity or route range.'
      },
      {
        type: 'figure',
        image: asset('blog-225-2.webp'),
        alt: 'Figure 2. Inspection requirements should be measurable and linked to the actual payment and shipment sequence.',
        caption:
          'Figure 2. Inspection requirements should be measurable and linked to the actual payment and shipment sequence.'
      },
      { type: 'h2', text: 'Separate Price Payment Ownership and Transit Risk' },
      {
        type: 'p',
        text: 'Incoterms 2020 allocate delivery obligations, costs and risk between seller and buyer. They do not by themselves define ownership transfer, payment dates, product conformity, warranty remedies or governing law. Those provisions belong elsewhere in the contract.'
      },
      {
        type: 'p',
        text: 'Write the exact rule, named place or port and edition. A quotation marked only FOB China leaves important location questions unresolved. For containerized goods handed to a carrier or terminal before vessel loading, ICC guidance points buyers toward FCA as an appropriate option to consider.'
      },
      {
        type: 'table',
        headers: ['Rule', 'Main delivery and risk point', 'Commercial point to confirm'],
        rows: [
          [
            'EXW',
            'Goods available at the named place, not loaded',
            'Buyer organizes collection and export arrangements'
          ],
          [
            'FCA',
            'Delivery to the nominated carrier at the agreed point',
            'Specify the location and handover details'
          ],
          [
            'FOB',
            'Goods on board the vessel at origin',
            'Sea transport rule with an on-board risk point'
          ],
          [
            'CFR',
            'On board at origin although seller pays freight',
            'Freight payment does not defer risk until arrival'
          ],
          [
            'CIF',
            'On board at origin with seller-arranged freight and insurance',
            'Check the policy rather than assuming broad cover'
          ],
          [
            'CIP',
            'Delivery to the carrier with seller-paid carriage and insurance',
            'Risk transfers before the named destination'
          ],
          [
            'DAP',
            'Goods ready for unloading at the named destination',
            'Confirm access and buyer import responsibilities'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Under the default Incoterms 2020 insurance requirements, CIF uses Institute Cargo Clauses C or similar cover, while CIP requires the broader Clauses A level or similar cover. Exclusions, deductibles and policy wording still matter, and the parties can agree different cover. Neither term guarantees recovery for every loss.'
      },
      {
        type: 'p',
        text: 'Risk transfer does not erase a separate obligation to supply conforming goods or pack them as agreed. If damage appears, investigate the cause and review the sale contract, carriage contract and insurance rather than deciding liability from the three-letter term alone.'
      },
      { type: 'h2', text: 'Match Documents to the Real Shipment' },
      {
        type: 'p',
        text: 'Agree the document schedule with the supplier, forwarder, bank and broker for the actual country, transport and payment arrangement. It may include the invoice, packing list, serial record, transport document, origin evidence, inspection report, insurance and relevant technical documents. Match descriptions, quantities, names and dates.'
      },
      {
        type: 'p',
        text: 'For lithium batteries, obtain the UN 38.3 test summary for the actual design and confirm the applicable transport classification and carrier requirements. A test summary is not whole-vehicle road approval. Likewise, a generic charger report should not be treated as evidence for a different supplied charger model.'
      },
      { type: 'h3', text: 'Understand cargo release documents' },
      {
        type: 'p',
        text: 'A negotiable bill of lading can control delivery through the original or an approved electronic process. A sea waybill is non-negotiable and is not a document of title. It normally allows delivery to the named consignee without presentation of an original waybill.'
      },
      {
        type: 'p',
        text: 'Therefore, align the transport document and release instruction with the payment method. A copy of a sea waybill does not provide the same documentary control as holding an original negotiable bill of lading. Confirm surrender, electronic release or other carrier instructions before relying on document possession for payment security.'
      },
      {
        type: 'figure',
        image: asset('blog-225-3.webp'),
        alt: 'Figure 3. Document descriptions and cargo-release instructions must match the contract and payment method.',
        caption:
          'Figure 3. Document descriptions and cargo-release instructions must match the contract and payment method.'
      },
      { type: 'h2', text: 'Verify the Receiving Account Independently' },
      {
        type: 'p',
        text: "Confirm the supplier's legal identity, invoice issuer and bank beneficiary before transferring funds. An export agent or related company may legitimately receive payment, but the contract should explain that relationship and how payment satisfies the buyer's obligation."
      },
      {
        type: 'p',
        text: 'Treat a bank-account change as a new verification event. Call a previously verified company contact using an established number, confirm through an independent channel and obtain authorized written instructions. Do not rely only on the email or message announcing the change, especially if it adds urgency or requests a personal account.'
      },
      {
        type: 'p',
        text: 'Keep the contract, invoices, payment approval, beneficiary details and transfer receipt together. If the bank flags an inconsistency, resolve it before payment rather than changing the description to make the transfer pass.'
      },
      { type: 'h2', text: 'Agree Remedies Before a Dispute' },
      {
        type: 'p',
        text: 'Specify production and shipment dates, approval responsibilities and the schedule-change process. Any negotiated delay compensation, cancellation or refund mechanism needs triggers, exclusions, limits and payment timing, with legal review for enforceability.'
      },
      {
        type: 'p',
        text: 'Agree how to notify and investigate nonconforming goods and choose repair, parts, replacement, credit or refund remedies. A replacement in the next container may be too slow for a fleet. Allocate transport, duty, labor and disposal costs explicitly.'
      },
      {
        type: 'figure',
        image: asset('blog-225-4.webp'),
        alt: 'Figure 4. A complete handover record links the approved configuration, inspection, documents and agreed remedies.',
        caption:
          'Figure 4. A complete handover record links the approved configuration, inspection, documents and agreed remedies.'
      },
      {
        type: 'p',
        text: 'Define warranty start, duration, component coverage, battery test conditions, claim evidence and response. Distinguish normal wear from manufacturing defects in wear parts, and agree spare parts and service access.'
      },
      {
        type: 'p',
        text: 'Specify governing law, dispute forum, language and document precedence. Obtain jurisdiction-specific legal review of the final agreement.'
      },
      { type: 'h2', text: 'Understand What Bank Instruments Protect' },
      {
        type: 'p',
        text: 'A documentary letter of credit provides a bank payment undertaking subject to compliant documents. Banks examine documents, not the physical quality of the vehicles, so inspection criteria and any required independent certificate still need careful drafting. A letter of credit is not a substitute for supplier due diligence.'
      },
      {
        type: 'p',
        text: "Documentary collection routes documents through banks but does not provide the same payment undertaking. An advance-payment guarantee may address a buyer's deposit exposure if its wording, issuer and claim conditions fit the deal. A standby letter of credit can support different obligations depending on its beneficiary and terms; it does not automatically insure the buyer against supplier failure."
      },
      {
        type: 'p',
        text: 'Agree the instrument with your bank, aligning expiry, shipment dates, documents, claim conditions and fees with the transaction.'
      },
      {
        type: 'p',
        text: 'Further reading: ICC Incoterms 2020, ICC delivery and risk guidance, US International Trade Administration trade finance guide and Maersk transport-document guidance.'
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'How should exchange rate changes be handled' },
      {
        type: 'p',
        text: 'State the quotation and payment currency, validity period and whether any price-adjustment mechanism applies. If the buyer budgets in another currency, discuss hedging with its bank instead of assuming the supplier absorbs exchange movements.'
      },
      { type: 'h3', text: 'Can insurance replace a product warranty' },
      {
        type: 'p',
        text: "No. Cargo insurance addresses covered transit losses under its policy, while warranty and conformity remedies address agreed product obligations. Their scope can overlap in an investigation, but neither should be assumed to cover the other's exclusions."
      },
      { type: 'h3', text: 'What if customs or registration requirements change' },
      {
        type: 'p',
        text: "Allocate responsibility for monitoring requirements and define the process for revised documents, configuration changes, cost and delay. A supplier's export capability does not establish that every configuration can be registered in the destination country."
      },
      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'A workable import contract links a defined vehicle configuration to inspection, payment, delivery, document release and remedies. Clear milestones help both parties identify what is due and what evidence supports the next step.'
      },
      {
        type: 'p',
        text: 'For a bulk inquiry, send QSD your requirements, including model mix, quantity, battery preference, destination, assembly arrangement and proposed delivery basis. QSD can prepare a configuration and commercial quotation for discussion with your purchasing, logistics and finance teams, including the payment terms available for the order.'
      }
    ]
  },
  {
    id: '226',
    title: 'Electric Tricycle Battery Swapping, Leasing and Second Life Planning',
    date: 'August 24, 2026',
    excerpt:
      'Battery swapping can reduce vehicle downtime, but it adds pack inventory, handling and infrastructure costs.',
    cover: asset('blog-226-cover.webp'),
    banner: asset('blog-226-banner.webp'),
    summary:
      'Battery swapping can reduce vehicle downtime, but it adds pack inventory, handling and infrastructure costs. Battery leasing changes ownership and payment obligations, while second-life use raises separate questions about condition and suitability. This guide helps you compare these choices against measured route demand rather than a fixed fleet-size threshold or a promised payback period.',
    blocks: [
      { type: 'h2', text: 'Start With the Energy Needed at Each Time of Day' },
      {
        type: 'p',
        text: 'Record daily distance, payload, gradients, stops, climate and energy used on representative routes. Then map departure times, breaks, return times and the vehicles that must operate simultaneously. A daily energy total alone cannot show whether a vehicle has enough charge for its afternoon departure.'
      },
      {
        type: 'p',
        text: 'Ask for usable battery energy within the approved operating window, not only nominal capacity. Allow for the operational reserve, aging, temperature limits and the actual charge curve. If the fleet runs out of energy only because charging starts late or cables are unavailable, better depot management may solve the problem before new infrastructure is needed.'
      },
      {
        type: 'p',
        text: 'Compare a larger approved battery, revised routing, scheduled charging and a reserve vehicle as well as swapping. Each option changes vehicle mass, payload, charging demand and capital use differently.'
      },
      {
        type: 'figure',
        image: asset('blog-226-1.webp'),
        alt: 'Figure 1. Map energy demand and charging windows before deciding whether a swap system is necessary.',
        caption:
          'Figure 1. Map energy demand and charging windows before deciding whether a swap system is necessary.'
      },
      { type: 'h2', text: 'Distinguish Charging From Pack Exchange' },
      {
        type: 'p',
        text: 'Opportunity charging means plugging in during a suitable break while the battery remains in the vehicle. Replacing a depleted pack with a charged one is battery swapping, whether the process uses a manual trolley or an automated station.'
      },
      {
        type: 'table',
        headers: ['Model', 'What changes', 'Main constraint'],
        rows: [
          [
            'Overnight depot charging',
            'Vehicle charges during a planned idle period',
            'Available time, supply and charging bays'
          ],
          [
            'Opportunity charging',
            'Vehicle takes an approved partial charge during a break',
            'Charge acceptance and timing of the break'
          ],
          [
            'Manual battery exchange',
            'Staff replace an approved removable pack',
            'Safe handling, compatible packs and charged stock'
          ],
          [
            'Dedicated swap station',
            'A managed system exchanges and charges packs',
            'Infrastructure cost, throughput and service support'
          ],
          [
            'Battery leasing',
            'A contract changes ownership and payment',
            'Capacity obligations, pricing and exit terms'
          ]
        ]
      },
      {
        type: 'p',
        text: 'Leasing is not itself a charging method. It can accompany fixed charging or swapping, and it does not automatically include electricity, infrastructure or replacement packs. Compare the technical energy system separately from the commercial ownership model.'
      },
      { type: 'h2', text: 'Check Whether Ordinary Charging Can Meet the Schedule' },
      {
        type: 'p',
        text: 'Use the charger input rating to plan the electrical installation and the actual charging curve to plan availability. Charge power can fall near the end of a cycle or outside the permitted temperature range. The battery, BMS and charger must support any proposed partial or faster charging routine.'
      },
      {
        type: 'p',
        text: "Staggered charging can reduce the site's peak demand if enough time remains to deliver the required energy. It cannot eliminate a daily energy shortfall or recharge packs during an outage. Ask an electrician to assess supply capacity, protection, cable routing and any generator or solar integration."
      },
      {
        type: 'p',
        text: "Do not replace the approved charger with a more powerful unit solely to shorten a break. Check the battery's current and temperature limits, connector rating, wiring, BMS communication and warranty before changing the charge profile."
      },
      { type: 'h2', text: 'Engineer the Vehicle for Repeated Battery Exchange' },
      {
        type: 'p',
        text: 'A battery that a technician can remove for repair is not necessarily designed for daily swapping. A swap-ready system needs mechanical retention, repeatable alignment, safe electrical disconnection, suitable connector cycle life and a procedure that confirms full engagement before operation.'
      },
      {
        type: 'figure',
        image: asset('blog-226-2.webp'),
        alt: 'Figure 2. A handling concept must be validated for the pack mass and approved vehicle interface before regular swapping.',
        caption:
          'Figure 2. A handling concept must be validated for the pack mass and approved vehicle interface before regular swapping.'
      },
      {
        type: 'p',
        text: 'Review pack mass, access height, lifting method, trolley or hoist capacity and the space needed around the vehicle. Keep people clear of pinch points and use trained staff. Do not lift a heavy pack manually because the exchange is expected to take only a few minutes.'
      },
      {
        type: 'p',
        text: "Electrical compatibility includes chemistry, voltage, current limits, charge profile, connectors, polarity, communications and thermal behavior. Matching voltage and a similar plug are insufficient. A replacement pack must also remain within the vehicle's mass, axle-load, mounting and compliance limits."
      },
      { type: 'h2', text: 'Size the Pack Pool and Station Around Peak Demand' },
      {
        type: 'p',
        text: 'The pack pool must cover batteries on vehicles, packs charging or cooling, charged reserve and units unavailable for inspection or repair. The correct ratio depends on exchange timing and recharge duration. One spare per vehicle is neither a universal requirement nor a universal solution.'
      },
      {
        type: 'p',
        text: 'If many vehicles arrive together, a station may run out of charged packs despite having enough energy capacity over the full day. Model that peak queue and include a contingency for delayed returns, hot packs, failed chargers and site outages. Swapping moves charging away from the vehicle; it does not remove the energy requirement.'
      },
      {
        type: 'p',
        text: "The station also needs suitable electrical protection, pack storage, monitoring, emergency access, fire-safety design, security and local approvals. IEC 62840 addresses battery swap systems, but specifying the standard's name alone does not prove that a proposed installation or vehicle interface complies."
      },
      {
        type: 'p',
        text: 'Interoperability should be demonstrated with the exact packs, chargers, software and vehicle revisions. Ask what remains operational if the network connection or service provider becomes unavailable. Where approved, a fallback charging route can reduce dependence on a single station.'
      },
      { type: 'h2', text: 'Compare Total Cost on the Same Basis' },
      {
        type: 'p',
        text: 'Include vehicle changes, additional packs, chargers, racks, station equipment, installation, power upgrades, space, labor, software, maintenance, insurance and finance. Add the cost of battery degradation, reserve stock, transport between sites and disposal. Avoid counting avoided downtime as revenue unless the fleet has demand and capacity to use the recovered hours.'
      },
      {
        type: 'p',
        text: 'Compare operating cost per productive vehicle-day or completed delivery using the same route and service requirement. A station with spare throughput may look inexpensive per exchange only after its fixed costs have been spread over an optimistic volume. Test lower utilization, higher electricity cost, slower charging and longer pack-replacement lead times.'
      },
      { type: 'h3', text: 'A simple energy planning example' },
      {
        type: 'p',
        text: 'Consider an illustrative fleet of 12 tricycles, each requiring 4 kWh of battery energy per day. The fleet needs 48 kWh at the batteries. At an assumed overall wall-to-battery efficiency of 88 percent, charging input is about 54.5 kWh before other site loads.'
      },
      {
        type: 'p',
        text: 'If the charging window is eight hours, the corresponding average input is about 6.8 kW. This is an energy-budget calculation, not the required circuit rating: simultaneous charger peaks, protection, temperature effects and site loads still need an electrical design.'
      },
      {
        type: 'p',
        text: 'The same numbers do not determine the swap-pack count. That requires the timing of each exchange and the recharge curve. A pilot should establish whether opportunity charging, manual exchange or a dedicated station actually meets the departure schedule at the lowest total cost.'
      },
      { type: 'h2', text: 'Write the Battery Lease Around Measurable Service' },
      {
        type: 'p',
        text: 'If you lease batteries, define what the rate buys. It may be a monthly pack rental, energy charge, exchange fee, mileage charge or a combination. State whether electricity, chargers, installation, servicing, taxes and replacement are included.'
      },
      { type: 'p', text: 'The agreement should cover:' },
      {
        type: 'ul',
        items: [
          'Pack ownership, vehicle compatibility and permitted charging methods.',
          'Minimum usable capacity or service level, with a repeatable test method.',
          'Replacement triggers, response time and provision of temporary packs.',
          'Metering, cycle counting, data access, tariff changes and disputed readings.',
          'Responsibility for loss, accidental damage, theft and unsafe handling.',
          'Minimum volume, early termination, return condition and end-of-term options.',
          'Continuity if the provider loses connectivity, stops service or becomes insolvent.'
        ]
      },
      {
        type: 'p',
        text: 'Leasing does not automatically transfer every degradation or residual-value risk to the provider. Minimum-volume fees, damage charges and buyout terms can return those costs to the operator. Accounting treatment also depends on the contract and applicable rules; do not assume the arrangement is automatically off the balance sheet.'
      },
      {
        type: 'figure',
        image: asset('blog-226-3.webp'),
        alt: 'Figure 3. A lease should define capacity, replacement, data access and what happens when service ends.',
        caption:
          'Figure 3. A lease should define capacity, replacement, data access and what happens when service ends.'
      },
      { type: 'h2', text: 'Separate New Used Remanufactured and Repurposed Packs' },
      {
        type: 'p',
        text: 'A new pack, a used pack kept in traction service, a remanufactured pack and a battery repurposed for a different application are not interchangeable descriptions. Second-life projects often move retired traction batteries into stationary storage, but each proposed use still requires an assessment of safety and suitability.'
      },
      {
        type: 'p',
        text: "A state-of-health percentage alone does not establish safety, peak power or remaining life. Review the pack's identity, age, history, physical condition, usable capacity, resistance, cell consistency, insulation where applicable, BMS records and supported operating limits. Verify that test results match the actual serial number and stated conditions."
      },
      {
        type: 'p',
        text: 'Repurposing or rebuilding can change the configuration, protection, approvals and transport obligations. The responsible specialist must assess those changes; a test summary or warranty from the original pack should not be assumed to cover an altered design.'
      },
      {
        type: 'p',
        text: 'UL 1974 addresses evaluation processes for repurposing or remanufacturing batteries. An assessment under that framework does not remove the need to meet the requirements of the final vehicle or stationary system. Keep the intended application and applicable local rules explicit.'
      }
    ]
  }
]

export const getBlogPost = (id: string) => blogPosts.find((post) => post.id === id) ?? blogPosts[0]
