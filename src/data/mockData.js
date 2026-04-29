export const categories = [
  { id: 'salon', name: 'Salon', icon: '✂️', color: 'bg-gradient-to-br from-pink-500/20 to-purple-500/20 text-pink-700 dark:text-pink-300' },
  { id: 'repair', name: 'Repair', icon: '🔧', color: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-700 dark:text-cyan-300' },
  { id: 'food', name: 'Food', icon: '🍔', color: 'bg-gradient-to-br from-orange-500/20 to-red-500/20 text-orange-700 dark:text-red-300' },
];

export const businesses = [
  // Salon
  {
    id: 's1',
    categoryId: 'salon',
    name: 'Glow Up Beauty',
    rating: 4.8,
    description: 'Premium haircuts and styling for all.',
    services: ['Haircut & Wash', 'Hair Coloring', 'Facial'],
    images: ['https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "Amazing service! The stylist really understood what I wanted.",
      "A bit expensive but worth the quality.",
      "Very clean environment and friendly staff."
    ],
    ratings: { google: 4.8, zomato: null, justdial: 4.6 }
  },
  {
    id: 's2',
    categoryId: 'salon',
    name: 'Cuts & Curls',
    rating: 4.5,
    description: 'Quick and affordable haircuts.',
    services: ['Basic Haircut', 'Beard Trim'],
    images: ['https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "Good for a quick trim.",
      "Usually a long wait, but great barbers.",
      "Standard service, nothing special but gets the job done."
    ],
    ratings: { google: 4.5, zomato: null, justdial: 4.3 }
  },
  {
    id: 's3',
    categoryId: 'salon',
    name: 'Luxe Spa & Salon',
    rating: 4.9,
    description: 'Ultimate relaxation and beauty treatments.',
    services: ['Spa Massage', 'Bridal Makeup', 'Luxury Facial'],
    images: ['https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "The massage was out of this world.",
      "Highly recommend the luxury facial. My skin glows!",
      "Perfect place to unwind."
    ],
    ratings: { google: 4.9, zomato: null, justdial: 4.8 }
  },
  // Repair
  {
    id: 'r1',
    categoryId: 'repair',
    name: 'FixIt Electronics',
    rating: 4.6,
    description: 'Expert repair for AC, Fridge, and Washing Machines.',
    services: ['AC Repair', 'Fridge Servicing', 'Washing Machine Repair'],
    images: ['https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "Fixed my AC in an hour! Great job.",
      "Technician was slightly late but very professional.",
      "Transparent pricing."
    ],
    ratings: { google: 4.6, zomato: null, justdial: 4.7 }
  },
  {
    id: 'r2',
    categoryId: 'repair',
    name: 'Quick Plumbers',
    rating: 4.2,
    description: '24/7 emergency plumbing services.',
    services: ['Pipe Leakage', 'Drain Cleaning'],
    images: ['https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "Helped us out in the middle of the night.",
      "A bit pricey for an emergency visit.",
      "Solved the issue quickly."
    ],
    ratings: { google: 4.2, zomato: null, justdial: 4.0 }
  },
  {
    id: 'r3',
    categoryId: 'repair',
    name: 'Tech Haven Repairs',
    rating: 4.8,
    description: 'Mobile and Laptop repair experts.',
    services: ['Screen Replacement', 'Battery Change', 'Data Recovery'],
    images: ['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "Fixed my cracked screen perfectly.",
      "Very knowledgeable staff.",
      "Recovered my data when I thought it was gone forever."
    ],
    ratings: { google: 4.8, zomato: null, justdial: 4.9 }
  },
  // Food
  {
    id: 'f1',
    categoryId: 'food',
    name: 'Burger Palace',
    rating: 4.4,
    description: 'Best smash burgers in town.',
    services: ['Dine-in', 'Takeaway', 'Delivery'],
    images: ['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "The cheese burger is unmatched.",
      "Fries were a bit soggy.",
      "Fast delivery!"
    ],
    ratings: { google: 4.3, zomato: 4.5, justdial: 4.1 }
  },
  {
    id: 'f2',
    categoryId: 'food',
    name: 'Spice Route',
    rating: 4.7,
    description: 'Authentic Indian curries and tandoor.',
    services: ['Dinner Reservations', 'Catering'],
    images: ['https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "Butter chicken is highly recommended.",
      "Great ambiance.",
      "Can get very crowded on weekends."
    ],
    ratings: { google: 4.6, zomato: 4.8, justdial: 4.5 }
  },
  {
    id: 'f3',
    categoryId: 'food',
    name: 'Vegan Delights',
    rating: 4.9,
    description: '100% plant-based healthy meals.',
    services: ['Meal Plans', 'Takeaway'],
    images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600'],
    reviews: [
      "Finally a good vegan spot!",
      "The salads are incredibly fresh.",
      "Love their smoothies."
    ],
    ratings: { google: 4.9, zomato: 4.9, justdial: 4.8 }
  }
];
