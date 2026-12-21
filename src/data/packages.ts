import type { TourPackage } from "@/types";

export const PACKAGES_DATA: TourPackage[] = [
  {
    id: "pkg-agra-taj-express",
    slug: "agra-taj-mahal-tour",
    destination_slug: "agra",
    destination_name: "Agra (Taj Mahal)",
    title: "Agra & Taj Mahal: Sunrise Express & Royal Heritage",
    subtitle: "Priority Taj Mahal tickets, Agra Fort & Yamuna sunset experience",
    duration_days: 2,
    duration_nights: 1,
    price_inr: 14500,
    price_label: "Per Traveller (Twin Sharing)",
    group_size: "2 – 12 Travellers",
    difficulty: "Relaxed",
    highlights: [
      "Skip-the-line sunrise entry tickets to the Taj Mahal",
      "Guided tour of Agra Fort & Mehtab Bagh sunset view",
      "Luxury AC coach / private SUV transfer from Delhi or Jaipur",
      "Traditional Mughlai dinner & marble inlay workshop visit",
    ],
    inclusions: [
      "1 night 5-star heritage hotel in Agra",
      "Taj Mahal & Agra Fort monument entry tickets",
      "Licensed historian guide & private AC transport",
    ],
    exclusions: ["Personal shopping", "Tips & gratuities"],
    hero_image_url:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Village Highway Drive to Agra & Mehtab Bagh Sunset",
        location: "Agra",
        description:
          "Scenic drive through North Indian countryside villages to Agra. Check in and witness the Taj Mahal glow orange-gold across the Yamuna from Mehtab Bagh.",
        meals: "Lunch & Mughlai Dinner",
        stay: "Heritage Courtyard Hotel, Agra",
        highlight: "Yamuna Sunset View",
      },
      {
        day: 2,
        title: "Dawn Taj Mahal Entry & Agra Fort",
        location: "Agra",
        description:
          "Priority sunrise entry to the Taj Mahal before the crowds, followed by Agra Fort's marble pavilions and an artisan inlay studio.",
        meals: "Breakfast",
        stay: "Departure",
        highlight: "Sunrise Taj Mahal",
      },
    ],
  },
  {
    id: "pkg-kashmir-signature",
    slug: "kashmir-tour",
    destination_slug: "kashmir",
    destination_name: "Kashmir",
    title: "Kashmir: Lakes, Meadows & Saffron Trails",
    subtitle: "Private houseboat, Gulmarg Gondola & Pahalgam riverside retreat",
    duration_days: 6,
    duration_nights: 5,
    price_inr: 48500,
    price_label: "Per Traveller (Twin Sharing)",
    group_size: "2 – 8 Travellers (Private)",
    difficulty: "Relaxed",
    highlights: [
      "2 nights in a heritage cedar-wood houseboat on Nigeen Lake",
      "Sunrise shikara glide past Srinagar's floating markets",
      "Phase I & II Gulmarg Gondola ascent to Apharwat ridge",
      "Guided riverside walk through Betaab & Aru Valleys",
      "Private chauffeur-driven Innova Crysta throughout",
    ],
    inclusions: [
      "Boutique heritage stays & Nigeen houseboat",
      "Daily breakfast & curated Kashmiri Wazwan dinner",
      "Private airport transfers & all sightseeing",
      "Gulmarg Gondola tickets & shikara ride",
    ],
    exclusions: [
      "Domestic flights to Srinagar (SXR)",
      "Pony rides & personal winter gear rental",
      "Travel insurance & personal expenses",
    ],
    hero_image_url:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Arrival in Srinagar & Nigeen Houseboat",
        location: "Srinagar",
        description:
          "Warm airport welcome followed by transfer to a hand-carved cedar houseboat on quiet Nigeen Lake. Unwind with spiced kahwa on the veranda as dusk settles over the Zabarwan hills.",
        meals: "Kahwa & Dinner",
        stay: "Heritage Houseboat, Nigeen Lake",
        highlight: "Sunset Shikara Ride",
      },
      {
        day: 2,
        title: "Mughal Gardens & Old City Craft Trail",
        location: "Srinagar",
        description:
          "Morning visit to Nishat Bagh and Shalimar Bagh terraces, followed by an insider walk through Srinagar's copperware, walnut-wood, and Pashmina artisan quarters.",
        meals: "Breakfast & Dinner",
        stay: "Heritage Houseboat, Nigeen Lake",
        highlight: "Artisan Atelier Visit",
      },
      {
        day: 3,
        title: "Ascend to the Meadow of Flowers",
        location: "Gulmarg",
        description:
          "Drive through pine-lined Tangmarg into Gulmarg. Board the Gondola cable car up to Apharwat Peak for sweeping Himalayan panoramas.",
        meals: "Breakfast & Dinner",
        stay: "Alpine Pine Resort, Gulmarg",
        highlight: "Gulmarg Gondola Phase II",
      },
      {
        day: 4,
        title: "Pampore Saffron Fields to Pahalgam",
        location: "Pahalgam",
        description:
          "Journey south past Pampore saffron fields and Avantipura ruins to Pahalgam, where the glacial Lidder River winds beside your woodland lodge.",
        meals: "Breakfast & Dinner",
        stay: "Riverside Lodge, Pahalgam",
        highlight: "Saffron & Ruin Trail",
      },
      {
        day: 5,
        title: "Aru & Betaab Valley Alpine Exploration",
        location: "Pahalgam",
        description:
          "Spend a relaxed day exploring Aru Valley's shepherd meadows and Betaab Valley's cedar-framed streams with a picnic lunch.",
        meals: "Breakfast, Picnic & Dinner",
        stay: "Riverside Lodge, Pahalgam",
        highlight: "Lidder Valley Picnic",
      },
      {
        day: 6,
        title: "Return to Srinagar & Departure",
        location: "Srinagar",
        description:
          "Morning drive back to Srinagar Airport with curated dry-fruit and saffron hampers.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
  },
  {
    id: "pkg-kolhapur-solapur",
    slug: "kolhapur-solapur-heritage",
    destination_slug: "kolhapur",
    destination_name: "Kolhapur & Solapur",
    title: "Deccan Heartland: Kolhapur & Solapur Trail",
    subtitle: "Maratha citadels, sacred shrines, handlooms & culinary mastery",
    duration_days: 4,
    duration_nights: 3,
    price_inr: 22500,
    price_label: "Per Traveller (Twin Sharing)",
    group_size: "2 – 10 Travellers",
    difficulty: "Relaxed",
    highlights: [
      "Private heritage walk at Mahalaxmi Temple & New Palace",
      "Misty morning expedition to Panhala Fort",
      "Authentic Kolhapuri Tambda-Pandhra Rassa feast",
      "Solapur Bhuikot Fort & GI-tagged textile loom visit",
    ],
    inclusions: [
      "Heritage boutique hotel stays",
      "Daily breakfast & curated local lunches",
      "Private AC sedan/SUV across Maharashtra",
      "Local historian & craft guide",
    ],
    exclusions: [
      "Train or flight tickets to Kolhapur/Pune",
      "Personal shopping & camera fees",
    ],
    hero_image_url:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Kolhapur Temples, Wadas & Rankala Dusk",
        location: "Kolhapur",
        description:
          "Arrive in Kolhapur, explore the carved stone sanctuaries of Mahalaxmi Temple, New Palace Museum, and enjoy sunset tea beside Rankala Lake.",
        meals: "Breakfast & Dinner",
        stay: "Heritage Wada Hotel, Kolhapur",
        highlight: "Tambda-Pandhra Rassa Tasting",
      },
      {
        day: 2,
        title: "Panhala Fort & Artisan Chappal Workshops",
        location: "Panhala & Kolhapur",
        description:
          "Morning ascent to Panhala Fort's ramparts and Sajja Kothi, returning to meet master Kolhapuri chappal leather crafters.",
        meals: "Breakfast & Lunch",
        stay: "Heritage Wada Hotel, Kolhapur",
        highlight: "Panhala Citadel",
      },
      {
        day: 3,
        title: "Deccan Drive to Solapur & Handloom Clusters",
        location: "Solapur",
        description:
          "Scenic Deccan drive to Solapur. Visit the island-set Siddheshwar Temple, Bhuikot Fort, and historic jacquard chaddar weaving looms.",
        meals: "Breakfast & Dinner",
        stay: "Boutique Courtyard Stay, Solapur",
        highlight: "Solapur Chaddar Looms",
      },
      {
        day: 4,
        title: "Nannaj Grasslands & Departure",
        location: "Solapur",
        description:
          "Dawn drive into Nannaj Wildlife Sanctuary to spot blackbuck and grassland birds before onward departure.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
  },
  {
    id: "pkg-goa-slow",
    slug: "goa-coastal-escape",
    destination_slug: "goa",
    destination_name: "Goa",
    title: "Goa Slow Coast: Latin Quarters & Secret Coves",
    subtitle: "Fontainhas heritage, island ferries & southern lagoon retreats",
    duration_days: 4,
    duration_nights: 3,
    price_inr: 31000,
    price_label: "Per Traveller (Twin Sharing)",
    group_size: "2 – 6 Travellers",
    difficulty: "Relaxed",
    highlights: [
      "Boutique stay in a restored Portuguese heritage villa",
      "Divar Island e-bike trail & spice plantation lunch",
      "Sunset catamaran sail along the Konkan cliffs",
      "Unspoiled southern lagoons at Cola & Palolem",
    ],
    inclusions: [
      "3 nights boutique heritage & beach resort stays",
      "Daily breakfast & one Konkan tasting dinner",
      "Private transfers, ferry & e-bike guided tour",
    ],
    exclusions: ["Flights to GOI/GOX", "Water sports & personal bar bills"],
    hero_image_url:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Fontainhas Latin Quarter & Mandovi Dusk",
        location: "Panjim",
        description:
          "Check into a restored Panjim heritage home. Guided evening architectural walk through Fontainhas' pastel lanes.",
        meals: "Welcome Drink & Dinner",
        stay: "Heritage Villa, Panjim",
        highlight: "Fontainhas Walk",
      },
      {
        day: 2,
        title: "Divar Island Ferry & Old Goa UNESCO Trail",
        location: "Divar & Old Goa",
        description:
          "Morning ferry to sleepy Divar Island for cycling through mangroves, followed by Old Goa's grand laterite cathedrals.",
        meals: "Breakfast & Plantation Lunch",
        stay: "Heritage Villa, Panjim",
        highlight: "Divar E-Bike Trail",
      },
      {
        day: 3,
        title: "South Goa Lagoons & Catamaran Sunset",
        location: "South Goa",
        description:
          "Head south to quiet Cola Beach lagoon and Palolem's palm-lined bay, concluding with a golden-hour coastal sail.",
        meals: "Breakfast",
        stay: "Eco Beach Retreat, South Goa",
        highlight: "Konkan Sunset Sail",
      },
      {
        day: 4,
        title: "Morning Tides & Departure",
        location: "Goa",
        description:
          "Slow coastal breakfast overlooking the Arabian Sea before airport transfer.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
  },
  {
    id: "pkg-kerala-backwaters",
    slug: "kerala-backwaters-highlands",
    destination_slug: "kerala",
    destination_name: "Kerala",
    title: "Kerala: Tea Mist, Backwaters & Fort Kochi",
    subtitle: "From colonial spice ports to Munnar hills and Alleppey canals",
    duration_days: 6,
    duration_nights: 5,
    price_inr: 44000,
    price_label: "Per Traveller (Twin Sharing)",
    group_size: "2 – 8 Travellers",
    difficulty: "Relaxed",
    highlights: [
      "Private luxury kettuvallam houseboat in Alleppey",
      "Munnar high-range tea tasting with estate planters",
      "Fort Kochi spice-warehouse & heritage walk",
    ],
    inclusions: [
      "4 nights boutique estates & 1 night private houseboat",
      "All meals onboard houseboat, daily breakfast elsewhere",
      "Private AC vehicle & local naturalists",
    ],
    exclusions: ["Flights to Kochi (COK)", "Ayurvedic spa add-ons"],
    hero_image_url:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    itinerary: [
      {
        day: 1,
        title: "Fort Kochi Harbour & Chinese Fishing Nets",
        location: "Kochi",
        description:
          "Arrive in Kochi, wander Mattancherry's spice markets, and watch sunset silhouettes at the Chinese fishing nets.",
        meals: "Dinner",
        stay: "Colonial Heritage Hotel, Fort Kochi",
        highlight: "Kathakali Performance",
      },
      {
        day: 2,
        title: "Ascent to Munnar Tea Highlands",
        location: "Munnar",
        description:
          "Wind past waterfalls into misty cardamom and tea estates perched at 1,600 metres.",
        meals: "Breakfast & Dinner",
        stay: "Tea Planter's Bungalow, Munnar",
        highlight: "Sunset Tea Ridge",
      },
      {
        day: 3,
        title: "Shola Forests & Tea Tasting",
        location: "Munnar",
        description:
          "Morning walk in Eravikulam's cloud grasslands and private orthodox tea cupping session.",
        meals: "Breakfast",
        stay: "Tea Planter's Bungalow, Munnar",
      },
      {
        day: 4,
        title: "Thekkady Spice Groves",
        location: "Thekkady",
        description:
          "Descend through pepper and vanilla plantations to Periyar's lakeside forest.",
        meals: "Breakfast & Lunch",
        stay: "Forest Spice Lodge, Thekkady",
      },
      {
        day: 5,
        title: "Alleppey Private Houseboat Cruise",
        location: "Alleppey",
        description:
          "Board your private wooden kettuvallam to drift through palm-lined village canals and Vembanad Lake.",
        meals: "Breakfast, Lunch & Dinner",
        stay: "Private Luxury Kettuvallam",
        highlight: "Backwater Sunset",
      },
      {
        day: 6,
        title: "Kochi Departure",
        location: "Kochi",
        description: "Disembark after morning tea and transfer to Kochi International Airport.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
  },
  {
    id: "pkg-ladakh-expedition",
    slug: "ladakh-trans-himalayan-odyssey",
    destination_slug: "ladakh",
    destination_name: "Ladakh",
    title: "Ladakh: Gompas, Nubra Dunes & Pangong Tso",
    subtitle: "Acclimatized Trans-Himalayan expedition across high passes",
    duration_days: 7,
    duration_nights: 6,
    price_inr: 56000,
    price_label: "Per Traveller (Twin Sharing)",
    group_size: "2 – 8 Travellers",
    difficulty: "Expedition",
    highlights: [
      "Gradual 2-day Leh acclimatization with monastery dawn prayers",
      "Khardung La crossing into Nubra's silver dunes",
      "Lakeside glamping under Milky Way skies at Pangong Tso",
    ],
    inclusions: [
      "Boutique eco-stays in Leh, Nubra & Pangong",
      "Oxygen-equipped SUV & experienced mountain driver",
      "Inner Line Permits & daily breakfast + dinner",
    ],
    exclusions: ["Flights to Leh (IXL)", "Personal high-altitude gear"],
    hero_image_url:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=80",
    featured: false,
    itinerary: [
      {
        day: 1,
        title: "Leh Arrival & Gentle Acclimatization",
        location: "Leh",
        description:
          "Rest and hydrate at 3,500m with a gentle evening walk to Shanti Stupa.",
        meals: "Dinner",
        stay: "Ladakhi Courtyard Inn, Leh",
      },
      {
        day: 2,
        title: "Thiksey Dawn Chants & Hemis Monastery",
        location: "Indus Valley",
        description:
          "Sunrise prayer ceremony at Thiksey Gompa followed by Shey Palace and Hemis.",
        meals: "Breakfast & Dinner",
        stay: "Ladakhi Courtyard Inn, Leh",
        highlight: "Thiksey Morning Prayers",
      },
      {
        day: 3,
        title: "Khardung La Pass to Nubra Valley",
        location: "Nubra Valley",
        description:
          "Cross one of the world's highest motorable passes into Diskit and Hunder sand dunes.",
        meals: "Breakfast & Dinner",
        stay: "Orchard Camp, Hunder",
        highlight: "Bactrian Camel Dunes",
      },
      {
        day: 4,
        title: "Turtuk Apricot Village Excursion",
        location: "Turtuk",
        description:
          "Visit India's northernmost Balti village framed by Karakoram peaks.",
        meals: "Breakfast & Dinner",
        stay: "Orchard Camp, Hunder",
      },
      {
        day: 5,
        title: "Shyok River Route to Pangong Tso",
        location: "Pangong Tso",
        description:
          "Dramatic canyon drive arriving at cobalt Pangong Lake by late afternoon.",
        meals: "Breakfast & Dinner",
        stay: "Lakeside Eco Cottages, Pangong",
        highlight: "Stargazing by Pangong",
      },
      {
        day: 6,
        title: "Chang La Pass Back to Leh",
        location: "Leh",
        description:
          "Morning reflections by Pangong before crossing Chang La back to Leh.",
        meals: "Breakfast & Dinner",
        stay: "Ladakhi Courtyard Inn, Leh",
      },
      {
        day: 7,
        title: "Leh Airport Departure",
        location: "Leh",
        description: "Early morning transfer to Kushok Bakula Rimpochee Airport.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
  },
  {
    id: "pkg-jaipur-royal",
    slug: "jaipur-royal-craft-trail",
    destination_slug: "jaipur",
    destination_name: "Jaipur",
    title: "Jaipur: Sandstone Citadels & Living Craft",
    subtitle: "Haveli stays, Amber sunrise & Bagru block-print ateliers",
    duration_days: 3,
    duration_nights: 2,
    price_inr: 24500,
    price_label: "Per Traveller (Twin Sharing)",
    group_size: "2 – 8 Travellers",
    difficulty: "Relaxed",
    highlights: [
      "Private sunrise tour of Amber Fort & Panna Meena Kund",
      "Hands-on Bagru natural indigo block-printing workshop",
      "Candlelit Rajasthani courtyard dinner",
    ],
    inclusions: [
      "2 nights restored heritage haveli",
      "Daily breakfast & private heritage walks",
      "Private AC chauffeur & monument entry assistance",
    ],
    exclusions: ["Flights/Trains to Jaipur", "Gratuities"],
    hero_image_url:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=80",
    featured: false,
    itinerary: [
      {
        day: 1,
        title: "Pink City Heritage & Nahargarh Sunset",
        location: "Jaipur",
        description:
          "Explore Hawa Mahal, Jantar Mantar, and watch the city glow rose-gold from Nahargarh ramparts.",
        meals: "Dinner",
        stay: "Restored Heritage Haveli, Jaipur",
        highlight: "Nahargarh Sunset",
      },
      {
        day: 2,
        title: "Amber Fort Dawn & Bagru Craft Studio",
        location: "Amber & Bagru",
        description:
          "Beat the crowds at Amber Fort before spending an afternoon with master block-printers in Bagru.",
        meals: "Breakfast & Lunch",
        stay: "Restored Heritage Haveli, Jaipur",
        highlight: "Indigo Block Printing",
      },
      {
        day: 3,
        title: "Old Bazaar Spice Walk & Departure",
        location: "Jaipur",
        description:
          "Morning walk through Johari Bazaar's gem cutters and lassi stalls before departure.",
        meals: "Breakfast",
        stay: "Departure",
      },
    ],
  },
];

export function getStaticPackageBySlug(slug: string): TourPackage | undefined {
  return PACKAGES_DATA.find((p) => p.slug === slug);
}
