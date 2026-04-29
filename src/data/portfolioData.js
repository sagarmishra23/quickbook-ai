export const portfolioData = {
  worldLayout: {
    slimePond: {
      location: [25, 0, -2],
      radius: 4.8,
      mascotHeight: 0.9,
    },
  },
  identity: {
    name: 'Ayan Veritas',
    age: '24',
    location: 'Kolkata, India',
    title: 'Immersive Frontend and Gameplay Engineer',
    guild: 'Architect of Diegetic Interfaces',
    tagline:
      'I design cinematic web experiences where interface, world-building, and engineering all speak the same language.',
    summary:
      'Senior engineer specializing in React, WebGL, physics-driven interaction, and experiential product design. I build systems that feel authored, performant, and memorable.',
    status: 'Available for ambitious product, platform, and interactive portfolio work.',
  },
  stats: [
    { label: 'Years Forged', value: '8+' },
    { label: 'Products Shipped', value: '24' },
    { label: 'Core Specialties', value: 'R3F / React / Systems' },
    { label: 'Preferred Quests', value: 'Creative Tech + UX' },
  ],
  districts: [
    {
      id: 'house',
      name: 'Origin House',
      title: "The Adventurer's Background",
      subtitle: 'Lore, identity, and design philosophy',
      theme: '#d9c6a3',
      location: [-12, 0, -8],
      sensorOffset: [0, 2.8, 4.3],
      sensorSize: [5.2, 3.2, 4.8],
      collision: [
        { center: [0, 0, -2.95], size: [6.6, 5, 0.8] },
        { center: [-3.05, 0, 0.3], size: [0.8, 5, 5.2] },
        { center: [3.05, 0, 0.3], size: [0.8, 5, 5.2] },
        { center: [-2.3, 0, 3.05], size: [1.8, 5, 0.8] },
        { center: [2.3, 0, 3.05], size: [1.8, 5, 0.8] },
      ],
      description:
        'A warm hall that frames the engineer behind the craft: systems thinking, product empathy, and a taste for dramatic presentation.',
      sections: [
        {
          heading: 'Class',
          items: [
            'Immersive Frontend Engineer with a gameplay mindset',
            'Bridges design systems, animation, and technical architecture',
          ],
        },
        {
          heading: 'Philosophy',
          items: [
            'Build interfaces that feel like places, not pages',
            'Use motion and spatial hierarchy to teach the user where meaning lives',
            'Treat performance as part of the aesthetic, not an afterthought',
          ],
        },
      ],
      callout: 'Best fit for teams building premium product surfaces, spatial storytelling, or standout brand experiences.',
    },
    {
      id: 'store',
      name: 'Arcane Armory',
      title: 'Systems and Skill Arsenal',
      subtitle: 'Technical depth, tools, and delivery strengths',
      theme: '#74d9ff',
      location: [13, 0, -6],
      sensorOffset: [0, 2.8, 3.8],
      sensorSize: [5.8, 3.2, 4.3],
      collision: [
        { center: [0, 0, -2.45], size: [8.2, 4.8, 0.8] },
        { center: [-4.1, 0, 0], size: [0.8, 4.8, 5.2] },
        { center: [4.1, 0, 0], size: [0.8, 4.8, 5.2] },
        { center: [-2.55, 0, 2.55], size: [2.2, 4.8, 0.8] },
        { center: [2.55, 0, 2.55], size: [2.2, 4.8, 0.8] },
      ],
      description:
        'The armory stores the frameworks, runtime instincts, and production habits that turn ambitious ideas into stable software.',
      sections: [
        {
          heading: 'Signature Weapons',
          items: [
            'React and modern frontend architecture',
            'React Three Fiber, Drei, and custom scene systems',
            'Rapier physics and interaction design grounded in game logic',
            'State modeling with Zustand and modular component design',
          ],
        },
        {
          heading: 'Battle Traits',
          items: [
            'Translates vague creative direction into shippable systems',
            'Prioritizes frame stability, clarity, and maintainable structure',
            'Comfortable owning polish, implementation, and experience details end-to-end',
          ],
        },
      ],
      callout: 'Especially strong on immersive marketing sites, premium product launches, and 3D-heavy interfaces.',
    },
    {
      id: 'archives',
      name: 'Chronicle Archives',
      title: 'Project Codex',
      subtitle: 'Selected quests and crafted outcomes',
      theme: '#c48cff',
      location: [0, 0, -16],
      sensorOffset: [0, 3.1, 4.8],
      sensorSize: [6.4, 3.5, 5],
      collision: [
        { center: [0, 0, -2.9], size: [11.2, 6.8, 0.8] },
        { center: [-5.45, 0, 0], size: [0.8, 6.8, 6] },
        { center: [5.45, 0, 0], size: [0.8, 6.8, 6] },
        { center: [-3.35, 0, 3.05], size: [3.2, 6.8, 0.8] },
        { center: [3.35, 0, 3.05], size: [3.2, 6.8, 0.8] },
      ],
      description:
        'A violet archive where shipped work is preserved as artifacts, each one balancing engineering rigor with visual authorship.',
      sections: [
        {
          heading: 'Featured Quests',
          items: [
            'Built interactive product storytelling surfaces with cinematic transitions and deliberate motion language',
            'Delivered component systems that helped teams scale UI quality without losing personality',
            'Prototyped 3D and spatial concepts that transformed otherwise standard portfolio and campaign experiences',
          ],
        },
      ],
      callout: 'Every project here is treated like a world with rules, pacing, and a clear emotional arc.',
    },
    {
      id: 'guild',
      name: 'Guild Hall',
      title: 'Alliance and Hire Portal',
      subtitle: 'Collaboration style, services, and next steps',
      theme: '#ffcc7a',
      location: [1, 0, -28],
      sensorOffset: [0, 3.8, 5.2],
      sensorSize: [8, 4.5, 5.8],
      collision: [
        { center: [0, 0, -4.15], size: [13.2, 8.8, 0.9] },
        { center: [-6.35, 0, 0.15], size: [0.9, 8.8, 8.3] },
        { center: [6.35, 0, 0.15], size: [0.9, 8.8, 8.3] },
        { center: [-3.95, 0, 4.25], size: [3.9, 8.8, 0.9] },
        { center: [3.95, 0, 4.25], size: [3.9, 8.8, 0.9] },
      ],
      description:
        'The guild is where product teams commission new quests, whether they need a flagship experience, a rebuilt interface, or a specialized prototype.',
      sections: [
        {
          heading: 'Open Quest Types',
          items: [
            'Interactive portfolios and brand worlds',
            'Polished product marketing experiences',
            'Complex frontend architecture and UI systems',
            'Prototypes that need to feel premium from day one',
          ],
        },
        {
          heading: 'Working Style',
          items: [
            'Collaborative, high-ownership, and detail-driven',
            'Comfortable moving from concept to production implementation',
            'Strong bias toward clarity, modularity, and presentational quality',
          ],
        },
      ],
      callout: 'Currently open to select freelance, contract, and full-time opportunities.',
    },
  ],
  skillCards: [
    { name: 'React Architecture', level: 'Legendary', mastery: 96 },
    { name: 'Three.js and R3F', level: 'Master', mastery: 93 },
    { name: 'Rapier Physics', level: 'Master', mastery: 89 },
    { name: 'Gameplay UX', level: 'Mythic', mastery: 91 },
    { name: 'Design Systems', level: 'Master', mastery: 88 },
    { name: 'Performance Tuning', level: 'Legendary', mastery: 94 },
  ],
  projects: [
    {
      title: 'Project Astral Gate',
      role: 'Lead Frontend Engineer',
      summary: 'A cinematic launch experience unifying 3D storytelling, product education, and high-conversion CTA flow.',
      impact: 'Lifted perceived product quality and gave the team a reusable visual interaction language.',
    },
    {
      title: 'Nexus Operations Console',
      role: 'Senior React Engineer',
      summary: 'A modular interface system for dense workflows with faster navigation, cleaner information hierarchy, and scalable components.',
      impact: 'Reduced UI fragmentation and accelerated feature delivery across multiple squads.',
    },
    {
      title: 'Chronicle Builder',
      role: 'Creative Technologist',
      summary: 'An immersive spatial portfolio prototype blending architecture, world-building, and interactive storytelling.',
      impact: 'Proved that a portfolio could feel like a game space instead of a brochure.',
    },
  ],
  testimonials: [
    {
      author: 'Creative Director',
      quote: 'He thinks like an engineer, directs like a designer, and polishes like a game dev.',
      color: '#ff8b8b',
      position: [-7, 0.8, -12],
      range: 4,
    },
    {
      author: 'Product Lead',
      quote: 'The strongest part of the work was how intentional every interaction felt.',
      color: '#85d885',
      position: [7, 0.8, -20],
      range: 5,
    },
    {
      author: 'Founder',
      quote: 'He brought clarity to a messy idea and turned it into something people remembered.',
      color: '#8ab8ff',
      position: [16, 0.8, -10],
      range: 3.5,
    },
  ],
  questBoard: {
    headline: 'Ready to build something players, customers, or stakeholders will remember?',
    bullets: [
      'Frontend architecture for ambitious interfaces',
      'Creative technology prototypes and launch surfaces',
      '3D storytelling, portfolio direction, and polished interaction design',
    ],
  },
  controls: [
    'Move with WASD or Arrow Keys',
    'Hold Shift to sprint',
    'Walk into glowing districts to reveal their dossier',
    'On the court, click or press Space to shoot Vermilior Ball',
  ],
  minigames: {
    basketballCourt: {
      name: 'Skycourt',
      location: [18, 0, 12],
      size: [12, 18],
      hoopCenter: [18, 3.45, 4.85],
      trigger: {
        minX: 12,
        maxX: 24,
        minZ: 3,
        maxZ: 21,
      },
      summary: 'Step into the village court and Vermilior morphs into a basketball for a quick arcade shot challenge.',
    },
  },
  guideBot: {
    name: 'Vermilior',
    title: 'Wayfinder Bot',
    greeting: 'Hi, I am Vermilior. I can explain this world in a short and simple way.',
    topics: [
      {
        id: 'start',
        label: 'Start Here',
        summary: 'Walk forward on the main path. Each glowing building shows one part of the portfolio.',
      },
      {
        id: 'house',
        label: 'About',
        summary: 'Origin House tells who Ayan is, how he thinks, and what kind of work style he brings.',
      },
      {
        id: 'store',
        label: 'Skills',
        summary: 'Arcane Armory shows the main tools, engineering strengths, and interaction design skills.',
      },
      {
        id: 'archives',
        label: 'Projects',
        summary: 'Chronicle Archives gives a short view of selected work, project roles, and impact.',
      },
      {
        id: 'guild',
        label: 'Hire',
        summary: 'Guild Hall explains what kind of projects Ayan is open to and how to work with him.',
      },
    ],
    location: [10, 0, 6],
  },
};
