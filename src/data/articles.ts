export interface TravelArticle {
  slug: string;
  category: "Destinations" | "Food & Drink" | "Culture & Heritage" | "Trip Planning";
  title: string;
  subtitle: string;
  destinationSlug: string;
  destinationName: string;
  readTime: string;
  publishedAt: string;
  author: string;
  heroImage: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const ARTICLES_DATA: TravelArticle[] = [
  {
    slug: "first-timers-guide-taj-mahal-agra-sunrise",
    category: "Destinations",
    title: "How to Experience the Taj Mahal at First Light — Beyond the Crowds",
    subtitle:
      "From Mehtab Bagh's quiet Yamuna banks to Agra's centuries-old Petha kitchens and Pietra Dura inlay ateliers.",
    destinationSlug: "agra",
    destinationName: "Agra",
    readTime: "6 min read",
    publishedAt: "December 2026",
    author: "Aarav Verma · Heritage Editor",
    heroImage:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=85",
    excerpt:
      "Arriving at the East Gate thirty minutes before dawn transforms the Taj Mahal from a postcard into a quiet, luminous architectural moment.",
    sections: [
      {
        heading: "Why Dawn Changes Everything",
        body: "At 6:00 AM in winter, soft river mist drifts off the Yamuna while the Makrana marble shifts from cool pearl-blue to warm rose-gold. Entering via the East Gate with pre-booked priority tickets lets you walk the Charbagh reflecting pool in near-silence.",
      },
      {
        heading: "Agra's Living Marble Craft & Petha",
        body: "Just lanes away from Taj Ganj, fourth-generation Pietra Dura artisans still hand-cut lapis lazuli, jasper, and carnelian into floral inlays. Pair your morning walk with warm kesar-rose petha and Mughlai dum biryani in the old bazaar.",
      },
    ],
  },
  {
    slug: "winter-in-kashmir-houseboats-kahwa-snow-valleys",
    category: "Trip Planning",
    title: "Winter in Kashmir: Cedar Houseboats, Saffron Kahwa & Himalayan Silence",
    subtitle:
      "A slow-travel guide to Nigeen Lake, Gulmarg's powder ridges, and Pahalgam's snow-dusted pine trails.",
    destinationSlug: "kashmir",
    destinationName: "Kashmir",
    readTime: "7 min read",
    publishedAt: "December 2026",
    author: "Tariq Lone · Himalayan Correspondent",
    heroImage:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1600&q=85",
    excerpt:
      "When snow blankets the Zabarwan foothills, Kashmir slows to the rhythm of shikara oars, crackling bukhari stoves, and spiced almond kahwa.",
    sections: [
      {
        heading: "Choosing Quiet Nigeen Over Busy Dal",
        body: "While Dal Lake buzzes with floating markets at dawn, neighbouring Nigeen Lake offers mirror-still water and heritage walnut-wood houseboats framed by snow-capped peaks.",
      },
      {
        heading: "What to Pack & How to Pace Your Days",
        body: "Spend two nights on the lake before ascending to Gulmarg's Gondola Phase II and walking Pahalgam's Lidder River trails. Always keep a thermal layer and woollen pheran handy for crisp sub-zero mornings.",
      },
    ],
  },
  {
    slug: "kolhapur-solapur-deccan-heritage-food-trail",
    category: "Food & Drink",
    title: "The Deccan Trail: Kolhapur's Fiery Rassa & Solapur's Handloom Looms",
    subtitle:
      "Uncovering Maharashtra's royal Maratha forts, leather chappal workshops, and GI-tagged textile heritage.",
    destinationSlug: "kolhapur",
    destinationName: "Kolhapur & Solapur",
    readTime: "5 min read",
    publishedAt: "November 2026",
    author: "Meera Deshmukh · Culture Writer",
    heroImage:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1600&q=85",
    excerpt:
      "Away from the usual tourist circuits, western and southern Maharashtra reward travellers with bold regional kitchens and living craft guilds.",
    sections: [
      {
        heading: "Tambda & Pandhra Rassa in Kolhapur",
        body: "Kolhapuri cuisine is defined by balance—the fiery crimson Tambda Rassa crafted with heirloom lavangi chillies alongside soothing, coconut-and-cashew Pandhra Rassa, best enjoyed after a misty morning at Panhala Fort.",
      },
      {
        heading: "Solapur's Bhuikot Fort & Jacquard Chaddars",
        body: "Three hours east across the Deccan plateau, Solapur pairs the island-set Siddheshwar Temple with historic weaving clusters producing India's famous GI-tagged cotton chaddars.",
      },
    ],
  },
  {
    slug: "slow-goa-latin-quarters-island-ferries",
    category: "Culture & Heritage",
    title: "Slow Goa: Fontainhas Bakeries, Island Ferries & Southern Lagoons",
    subtitle:
      "Trading crowded beach shacks for ochre Portuguese lanes, mangrove cycling on Divar Island, and quiet coves.",
    destinationSlug: "goa",
    destinationName: "Goa",
    readTime: "5 min read",
    publishedAt: "November 2026",
    author: "Rohan Naik · Coastal Explorer",
    heroImage:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=85",
    excerpt:
      "Cross the Mandovi River by morning ferry and you'll discover a timeless Konkan rhythm of paddy fields, village chapels, and freshwater lagoons.",
    sections: [
      {
        heading: "Morning Walks in Fontainhas",
        body: "Start early in Panjim's UNESCO-listed Latin Quarter while terracotta roofs catch the golden light and wood-fired bakeries pull fresh poee bread from the oven.",
      },
      {
        heading: "South Goa's Quiet Crescents",
        body: "Head south past Margao to Cola Beach's freshwater lagoon and Palolem's calm emerald bay for unhurried sunsets.",
      },
    ],
  },
  {
    slug: "kerala-backwaters-munnar-tea-highlands",
    category: "Destinations",
    title: "From Munnar's Tea Mist to Alleppey's Canals: A Week in Kerala",
    subtitle:
      "Tracing the spice routes from Fort Kochi's Chinese fishing nets to private wooden kettuvallam houseboats.",
    destinationSlug: "kerala",
    destinationName: "Kerala",
    readTime: "6 min read",
    publishedAt: "October 2026",
    author: "Ananya Menon · Travel Editor",
    heroImage:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=85",
    excerpt:
      "Few journeys in India shift elevation and atmosphere as effortlessly as the road from Kochi's spice warehouses into Munnar's cloud forests.",
    sections: [
      {
        heading: "Highland Tea Estates",
        body: "At 1,600 metres, Munnar's rolling emerald slopes cool the coastal air—ideal for guided shola forest walks and orthodox tea tastings.",
      },
      {
        heading: "Drifting Through Vembanad",
        body: "Board a traditional rice-barge kettuvallam in Alleppey for an overnight glide past coconut groves, village churches, and emerald paddy fields.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): TravelArticle | undefined {
  return ARTICLES_DATA.find((a) => a.slug === slug);
}
