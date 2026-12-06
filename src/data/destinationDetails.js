const destinationDetails = {
  1: {
    overview:
      'Experience the magical beauty of Santorini, famous for its whitewashed houses, blue domes, beautiful beaches and unforgettable sunsets.',
    highlights: [
      'Explore Oia sunset viewpoints',
      'Visit the famous blue dome churches',
      'Discover beautiful volcanic beaches',
      'Enjoy traditional Greek cuisine'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900',
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Arrival in Santorini', description: 'Airport transfer, hotel check-in and evening at leisure.' },
      { day: 'Day 02', title: 'Explore Oia', description: 'Discover traditional villages, blue domes and sunset viewpoints.' },
      { day: 'Day 03', title: 'Island Experience', description: 'Enjoy volcanic beaches and a beautiful island cruise.' },
      { day: 'Day 04', title: 'Culture & Cuisine', description: 'Explore local markets and experience Greek food.' },
      { day: 'Day 05', title: 'Departure', description: 'Breakfast, check-out and airport transfer.' }
    ]
  },

  2: {
    overview:
      'Discover Bali, an island paradise filled with tropical beaches, lush rice terraces, beautiful temples and exciting adventures.',
    highlights: [
      'Explore Ubud rice terraces',
      'Visit traditional Balinese temples',
      'Enjoy tropical beaches',
      'Discover beautiful waterfalls'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=900',
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=900'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Arrival in Bali', description: 'Airport pickup and hotel check-in.' },
      { day: 'Day 02', title: 'Ubud Exploration', description: 'Visit rice terraces and traditional villages.' },
      { day: 'Day 03', title: 'Temple Tour', description: 'Explore Bali temples and scenic viewpoints.' },
      { day: 'Day 04', title: 'Beach Experience', description: 'Relax and enjoy water activities.' },
      { day: 'Day 05', title: 'Waterfall Adventure', description: 'Discover Bali waterfalls and nature.' },
      { day: 'Day 06', title: 'Departure', description: 'Breakfast and airport transfer.' }
    ]
  },

  3: {
    overview:
      'Experience the breathtaking Swiss Alps, surrounded by snow-covered mountains, crystal-clear lakes and charming alpine villages.',
    highlights: [
      'Discover beautiful alpine villages',
      'Enjoy mountain railway journeys',
      'Explore crystal-clear lakes',
      'Experience scenic mountain viewpoints'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Arrival in Switzerland', description: 'Hotel check-in and local exploration.' },
      { day: 'Day 02', title: 'Mountain Experience', description: 'Discover beautiful mountain landscapes.' },
      { day: 'Day 03', title: 'Alpine Village Tour', description: 'Explore traditional Swiss villages.' },
      { day: 'Day 04', title: 'Lake Experience', description: 'Enjoy scenic lakes and photography.' },
      { day: 'Day 05', title: 'Scenic Journey', description: 'Experience a memorable mountain journey.' },
      { day: 'Day 06', title: 'Leisure Day', description: 'Explore local markets and attractions.' },
      { day: 'Day 07', title: 'Departure', description: 'Breakfast and airport transfer.' }
    ]
  }
}

export function getDestinationDetails(id) {
  return destinationDetails[id] || {
    overview:
      'Discover this beautiful destination and enjoy its unique attractions, local culture and unforgettable experiences.',
    highlights: [
      'Explore famous local attractions',
      'Discover local culture and traditions',
      'Enjoy memorable sightseeing experiences',
      'Experience local food and activities'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Arrival', description: 'Arrival, transfer and hotel check-in.' },
      { day: 'Day 02', title: 'Local Exploration', description: 'Explore popular attractions.' },
      { day: 'Day 03', title: 'Sightseeing', description: 'Discover local experiences.' },
      { day: 'Day 04', title: 'Departure', description: 'Breakfast and departure transfer.' }
    ]
  }
}