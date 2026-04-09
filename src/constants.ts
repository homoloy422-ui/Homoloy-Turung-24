import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'swarashiya',
    title: 'Swarashiya',
    category: 'Music Streaming Platform',
    description: 'Swarashiya is a concept music streaming platform designed exclusively for regional music lovers across India. The platform creates a dedicated ecosystem where users can discover, enjoy, and support music from Assamese, Bengali, Marathi, and other Indian regional languages—genres often underrepresented on mainstream platforms.',
    imageUrl: 'https://associated-amaranth-ztwh5cc8b5.edgeone.app/MOCKUP%20SWARASHIYA.png',
    prototypeUrl: 'https://www.figma.com/proto/drp0YU3rGvbnjXLeS1O2B1/swarashiya-high-fidelt?node-id=33-57&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=33%3A57&show-proto-sidebar=1',
    tags: ['Product Design', 'UI/UX', 'Mobile App'],
    accentColor: '#000000',
    titleColor: '#FFFFFF',
    role: 'UI/UX Designer & Design Lead',
    duration: '8 Weeks',
    team: 'Solo Designer: Homoloy Turung',
    challenge: 'Regional music listeners and artists face persistent challenges: limited availability and weak discoverability of regional music on mainstream platforms, lack of cultural context and storytelling around regional songs, and lesser-known artists struggling with search, visibility, and representation. These gaps result in fragmented listening experiences for users and missed opportunities for regional creators.',
    challengeImageUrl: 'https://associated-amaranth-ztwh5cc8b5.edgeone.app/MOCKUP%20SWARASHIYA.png',
    solution: [
      'Regional Music Explorer: Discovery system built around regions, languages, and cultural themes rather than generic genres.',
      'Lyrics Translation Tool: Real-time lyric translations to bridge language gaps and encourage cross-cultural listening.',
      'Artist Collaboration Space: Dedicated platform for emerging regional artists focusing on their stories, journeys, and direct community support.',
      'Culture-First Interface: Modern design rooted in tradition with deep purple gradients, bold typography, and vernacular-driven visuals.'
    ],
    process: [
      {
        step: 'STEP 1',
        title: 'User Research & Insights',
        description: "Conducted interviews and secondary research into regional music listeners' habits and pain points. Discovered users seek deeper connections through storytelling, cultural significance, and local context, which mainstream apps often lack."
      },
      {
        step: 'STEP 2',
        title: 'Design Goals & Strategy',
        description: 'Defined core objectives to make regional music easily discoverable and culturally relevant. Focused on design language that celebrates diversity while maintaining modern usability standards, ensuring an inclusive and seamless experience.'
      },
      {
        step: 'STEP 3',
        title: 'Feature Ideation & Development',
        description: 'Developed unique features like Regional Music Explorer for cultural discovery, Lyrics Translation Tool for seamless language switching, and Artist Collaboration Space for community engagement and visibility.'
      },
      {
        step: 'STEP 4',
        title: 'Visual Design & Typography',
        description: 'Selected typography that feels regional yet modern. Defined a color palette with deep purple and vibrant accents, inspired by regional textiles and art, to create a unique and culturally resonant visual identity.'
      }
    ],
    features: [
      {
        title: 'Artist Stories & Community Space',
        description: 'Shifting focus from "content" to culture with dedicated through artist profiles, journey narratives, community-driven playlists, and direct support mechanisms.',
        imageUrl: 'https://unexpected-emerald-niu1paiery.edgeone.app/artist.png'
      },
      {
        title: 'Real-Time Lyric Translations',
        description: 'Users can read lyrics in their native language, switch between languages seamlessly, and understand meaning without leaving the player. Bridges language gaps and encourages cross-cultural appreciation.',
        imageUrl: 'https://unusual-coffee-2ufpdjrqof.edgeone.app/lyric.png'
      },
      {
        title: 'Regional Music Explorer',
        description: 'Discovery network for cultural exploration filtered by language, region, musical traditions, and local communities with artist-led stories, regional music collections, and culturally relevant picks.',
        imageUrl: 'https://continental-red-riwgeuuuqi.edgeone.app/regional.png'
      }
    ],
    outcomes: [
      'Created culturally rich, seamless music streaming experience bridging regional artists and listeners.',
      'Empowered regional communities and music lovers through dedicated platform.',
      'Enhanced discoverability for local and emerging artists often overlooked by mainstream platforms.',
      'Celebrated linguistic and cultural diversity across Indian regional music.',
      'Designed with accessibility and inclusivity: high-contrast text, language-first navigation, simple patterns for all ages.'
    ]
  },
  {
    id: 'stratox',
    title: 'Stratox',
    category: 'Wearable Tech & Interface Design',
    description: 'STRATOX reimagines gym strength training through a human-centered wearable exosuit and smart mirror system. This speculative project addresses common gym frustrations like poor form, safety risks, and lack of guidance for beginners and underrepresented groups.',
    imageUrl: 'https://prepared-salmon-v1cdf61pf8.edgeone.app/stratox%20mirror.png',
    prototypeUrl: 'https://www.figma.com/proto/KuojMrVJujwu5Yb11rXmeG/EXOSUIT?node-id=5-2279&p=f&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5%3A2279',
    tags: ['Interface Design', 'Wearable Tech', 'Interaction'],
    accentColor: '#000000',
    titleColor: '#FFFFFF',
    role: 'UI/UX Designer',
    duration: '2 Months',
    team: 'Solo Designer: Homoloy Turung',
    challenge: 'Gyms often fail beginners and women due to unsafe form, equipment mismatches, trainer shortages, and environmental issues like staring or slippery clothing. Research with trainers, physiotherapists, and users revealed critical needs for real-time feedback and adaptive support to prevent injuries and improve accessibility.',
    challengeImageUrl: 'https://good-white-dywgtkcwqq.edgeone.app/stratox%20screens.png',
    challengeImageScale: 1.35,
    solution: [
      'Designed a comprehensive wearable exosuit system using McKibben muscles, BLDC motors, IMUs, force sensors, and joint tracking for real-time form correction and dynamic resistance.',
      'Created companion smart mirror interface with touch, voice, gesture, and haptic feedback for guided workouts.',
      'Developed user-tested prototypes with features like next-day planning, warm-ups, and minimal UI to reduce cognitive load during motion.',
      'Built interactive Figma prototypes showcasing the complete user experience from setup to workout completion.'
    ],
    process: [
      {
        step: 'STEP 1',
        title: 'User Research & Problem Discovery',
        description: 'Conducted interviews with trainers, physiotherapists, and gym users to identify pain points including poor form, safety risks, equipment intimidation, and lack of inclusive environments for women and beginners.'
      },
      {
        step: 'STEP 2',
        title: 'Biomechanics & Technology Integration',
        description: 'Designed the technical architecture combining McKibben muscles and BLDC motors for resistance, IMU sensors for joint tracking, force sensors for resistance feedback, and BLDC motors for dynamic load adjustment.'
      },
      {
        step: 'STEP 3',
        title: 'Interface Design & Prototyping',
        description: 'Created multi-modal interface system with smart mirror display, haptic feedback, voice commands, and gesture controls. Focused on minimal UI during active movement to reduce cognitive load.'
      },
      {
        step: 'STEP 4',
        title: 'Iterative Testing & Refinement',
        description: 'Evolved prototypes through user testing cycles, adding critical features like next-day workout planning, guided warm-ups, and progress tracking based on real user feedback.'
      }
    ],
    features: [
      {
        title: 'Real-Time Form Correction',
        description: 'IMU sensors and joint tracking provide instant feedback on movement quality, preventing injuries and ensuring proper technique through visual, audio, and haptic cues.',
        imageUrl: 'https://functional-cyan-8fghyljsjk.edgeone.app/form%20correction.png'
      },
      {
        title: 'Adaptive Resistance System',
        description: 'McKibben muscles and BLDC motors adjust resistance dynamically based on user strength, form quality, and workout goals, creating a personalized training experience.',
        imageUrl: 'https://confidential-blue-c906zelzg4.edgeone.app/adaptive%20stratox.png'
      },
      {
        title: 'Smart Mirror Interface',
        description: 'Multi-modal interface combining touch, voice, gesture, and haptic feedback displays workout guidance, form analysis, and progress metrics in an intuitive, distraction-free format.',
        imageUrl: 'https://muddy-emerald-ybnasn0ff2.edgeone.app/smart%20mirror%20stratox.png'
      },
      {
        title: 'Inclusive Design',
        description: 'Addresses barriers for beginners and women through guided onboarding, equipment demystification, private training modes, and anti-slip garment integration.',
        imageUrl: 'https://embarrassing-copper-xvb9gbqvev.edgeone.app/suided%20stratox.png'
      }
    ],
    outcomes: [
      'Created comprehensive speculative framework for future fitness technology.',
      'Demonstrated innovative approach to injury prevention and accessibility.',
      'Blended biomechanics, AI, and immersive design for inclusive gym experiences.',
      'Portfolio piece showcasing complex systems thinking and human-centered design.'
    ]
  },
  {
    id: 'hoychoy-cafe',
    title: 'Hoychoy Cafe',
    category: 'Freelance Project',
    description: 'Digital-first cafe brand bringing uncommon international cuisines to a small town in Assam. Full-stack ordering platform featuring quick ordering, home delivery, and table reservations at www.hoychoycafe.com.',
    imageUrl: 'https://occupational-plum-bur4mtq1wg.edgeone.app/hoychoy%20mockup%203%20screens.png',
    liveUrl: 'https://www.hoychoycafe.com/',
    tags: ['Branding', 'Web Design', 'Full-stack'],
    accentColor: '#000000',
    titleColor: '#FFFFFF',
    role: 'UI/UX Designer & Developer',
    duration: '3 Months',
    team: 'Designer: Homoloy Turung | Developer: Ayushman Bharadwaj',
    challenge: 'Establishing a digital-first cafe in a small town without major delivery platforms. Required creating a visually compelling ordering experience that introduces uncommon cuisines while reflecting the brand\'s bold, playful voice.',
    challengeImageUrl: 'https://yabbering-beige-cutnbe7aqp.edgeone.app/hoychoy%20mockup%203%20screen.png',
    challengeImageScale: 0.9,
    solution: [
      'Complete digital ordering platform for mobile ordering, delivery, and table reservations.',
      'Bold, youth-oriented visual identity aligned with "Order, Chorus Flavor & Good Vibes".',
      'Integrated payment systems (STRIPE) for seamless checkout.',
      'Comprehensive admin dashboard for order and inventory management.',
      'SEO and digital marketing strategy for brand awareness.'
    ],
    process: [
      { step: '01', title: 'Discovery', description: 'Understanding the local market and defining the brand\'s unique value proposition.' },
      { step: '02', title: 'Research', description: 'Analyzing competitor ordering systems and identifying user pain points in small-town delivery.' },
      { step: '03', title: 'UX Flows', description: 'Mapping out the customer journey from discovery to checkout and delivery tracking.' },
      { step: '04', title: 'UI Design', description: 'Creating a bold, high-contrast visual language that resonates with a younger audience.' },
      { step: '05', title: 'Development', description: 'Building the full-stack platform with real-time updates and secure payments.' },
      { step: '06', title: 'Admin Panel', description: 'Developing a robust backend for the cafe staff to manage orders and menu items.' },
      { step: '07', title: 'Integration', description: 'Connecting STRIPE for payments and setting up automated notifications.' },
      { step: '08', title: 'Launch', description: 'Deploying the platform and monitoring initial user engagement and feedback.' }
    ],
    processFlows: [
      ['Discovery', 'Research', 'UX Flows', 'UI Design', 'Development'],
      ['Admin Panel', 'Payment Integration', 'Deployment', 'SEO', 'Launch']
    ],
    informationArchitecture: {
      imageUrl: 'https://nosy-tan-5lbe7eumk9.edgeone.app/ia%20hoychoy.png',
      description: 'The Information Architecture (IA) was designed to ensure a seamless and intuitive user experience. By mapping out the hierarchy of content and the flow of information, we created a structure that allows users to easily navigate the cafe\'s offerings, from browsing the menu to placing an order and tracking delivery.'
    },
    features: [
      {
        title: 'Digital-First Ordering Platform',
        description: 'User-centric ordering with intuitive navigation and real-time checkout, optimized for mobile users.',
        imageUrl: 'https://spotless-silver-atlpwitgp8.edgeone.app/hoychoy4.png'
      },
      {
        title: 'Bold Visual Identity',
        description: 'Youth-oriented design linked to "Order, Chorus Flavor & Good Vibes" brand identity, using high-contrast colors.',
        imageUrl: 'https://tropical-jade-fg3pysdfsl.edgeone.app/hoychoy%201.png',
        imageScale: 0.85
      },
      {
        title: 'Home Delivery & Reservations',
        description: 'Integrated delivery tracking and table reservation systems for a complete dining experience.',
        imageUrl: 'https://top-harlequin-rkhqrdudqp.edgeone.app/hoychoy2.png'
      },
      {
        title: 'Comprehensive Admin Dashboard',
        description: 'Order tracking, menu updates, and inventory management with business analytics for the cafe owner.',
        imageUrl: 'https://precise-plum-zy93qy7yfy.edgeone.app/hoychoy3.png',
        aspectRatio: '16/9',
        imageScale: 1.0
      }
    ],
    storyboarding: {
      description: 'The user journey was mapped through detailed storyboarding, visualizing how customers discover, order, and enjoy Hoychoy Cafe\'s unique offerings. This helped identify pain points in the ordering experience and ensure a smooth, intuitive flow from browsing to delivery.',
      imageUrl: 'https://unhappy-pink-wbefe1imtn.edgeone.app/storybo.png'
    },
    designSystem: {
      colors: ['#000000', '#FFD700', '#FFFFFF'],
      fonts: ['Inter'],
      components: ['Menu cards', 'Cart sheet', 'Buttons', 'Search', 'Tagged']
    },
    outcomes: [
      'Launched digital-first cafe at www.hoychoycafe.com.',
      'Introduced uncommon international cuisines to local market.',
      'Created ordering solution without external app dependency.',
      'Established strong digital presence through SEO and branding.',
      'Achieved significant growth in direct orders and customer loyalty.'
    ]
  },
  {
    id: 'udemy-redesign',
    title: 'Reimagining Udemy: Through Human-Centered Design',
    category: 'EdTech & Mobile App Design',
    description: 'This UX/UI case study reimagines the Udemy mobile app using human-centered design principles to address learner engagement issues and usability problems. Through comprehensive analysis and testing, the project identifies and resolves key pain points in the app\'s structure.',
    imageUrl: 'https://frozen-turquoise-rpvpwtvhv9.edgeone.app/frame%20final%20udemy_page-0001.jpg',
    tags: ['Product Design', 'UX Research', 'Usability Testing'],
    accentColor: '#000000',
    titleColor: '#FFFFFF',
    role: 'UX Designer & Researcher',
    duration: '8 Weeks',
    team: 'Homoloy Turung & Swati Khatri (UX Designers)',
    challenge: 'The project identifies critical pain points, including obstructive steps during learning sessions, hard-to-reach controls that strain user interaction, and unnecessary effort required for key tasks. User behavior analysis and transition mapping revealed these hidden disruptions that impacted the overall learning experience.',
    challengeImageUrl: 'https://frozen-turquoise-rpvpwtvhv9.edgeone.app/frame%20final%20udemy_page-0001.jpg',
    challengeImageAspectRatio: '5/4',
    challengeImageScale: 0.94,
    solution: [
      'Thumb zone analysis applied to reduce phone grips, improving reach and reducing physical strain.',
      'High-fidelity adaptive interface that reduces interaction progress visualization and critical notifications.',
      'NASA TLX testing measures that revealed a reduction in mental effort, frustration, and overall cognitive workload.'
    ],
    process: [
      {
        step: 'STEP 1',
        title: 'User Research & Problem Discovery',
        description: 'Analysis of user behavior across the current Udemy app to identify pain points, some learning habits, and areas where users felt frustrated or fatigued.'
      },
      {
        step: 'STEP 2',
        title: 'Thumb-Zone Analysis',
        description: 'Detailed analysis of reachability and interaction patterns on mobile devices to pinpoint areas where users struggled to perform key tasks comfortably.'
      },
      {
        step: 'STEP 3',
        title: 'Wireframing & Prototyping',
        description: 'Created high-fidelity wireframes, focusing on thumb-friendly navigation, streamlined workflows, and simplified interface elements to improve usability and accessibility.'
      },
      {
        step: 'STEP 4',
        title: 'NASA TLX Usability Testing',
        description: 'Conducted post-task NASA TLX testing to measure mental demand, physical demand, temporal demand, performance, effort, and frustration levels, ensuring the new design effectively reduced cognitive load.'
      }
    ],
    features: [
      {
        title: 'Expanded Thumb Zones',
        description: 'Primary interaction elements are moved to the bottom of the screen, making them easily accessible with one hand, especially for larger phone screens.'
      },
      {
        title: 'Optimized Content Hierarchy',
        description: 'Clearer visual hierarchy helps users focus on important learning content, reducing the time spent searching for key information.'
      },
      {
        title: 'Progress-Focused Interface',
        description: 'Visual indicators and simplified progress tracking keep users motivated and informed throughout their learning journey.'
      },
      {
        title: 'Reduced Cognitive Load',
        description: 'Simplified workflows and interface elements reduce the mental effort required to navigate the app, allowing users to focus more on learning.'
      }
    ],
    outcomes: [
      'Measurable improvements in usability recorded through NASA TLX testing.',
      'Expanded reachability system allows for one-hand use and comfort.',
      'More efficient learning experience with reduced physical and cognitive strain.',
      'Human-focused redesign aligning with modern user behavior and interaction patterns.',
      'Transformed basic usability issues into competitive user experience improvements.'
    ],
    originalScreens: [
      'https://armed-bronze-2zny4zolhn.edgeone.app/udemy%20old.png'
    ],
    originalScreensAspectRatio: '5/4',
    originalScreensScale: 0.94,
    analysisSections: [
      {
        title: 'Thumb Zone Analysis: The Problem',
        description: 'The original Udemy interface suffered from poor ergonomic design, placing critical interaction elements in the "Hard" reach zones. This forced users to adjust their grip frequently, leading to physical strain and slower navigation.',
        imageUrl: 'https://related-orange-gfmwwb1xso.edgeone.app/old%20thumb%20zone.png'
      },
      {
        title: 'NASA TLX Usability Testing Results',
        description: 'The NASA Task Load Index (TLX) is a subjective workload assessment tool that allowed us to evaluate the new design across six dimensions: mental demand, physical demand, temporal demand, performance, effort, and frustration. The results showed a significant reduction in overall workload compared to the original app.',
        imageUrl: 'https://magnificent-harlequin-hh7tcji2fw.edgeone.app/nasa%20tlx%20udemy%20app.png'
      },
      {
        title: 'Thumb Zone Analysis: The Solution',
        description: 'The redesigned interface optimizes the layout by placing all primary navigation and interaction elements within the "Natural" reach zone. This allows for comfortable one-handed use and reduces the physical effort required to interact with the app.',
        imageUrl: 'https://governing-salmon-kknvyre0ec.edgeone.app/new%20thumb%20zone.png'
      }
    ]
  }
];
