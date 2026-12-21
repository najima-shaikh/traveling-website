import type { Destination } from "@/types";

export const DESTINATIONS_DATA: Destination[] = [
  {
    id: "dest-agra",
    slug: "agra",
    name: "Agra (Taj Mahal)",
    tagline: "Ivory Marble Wonder, Yamuna Sunrise & Mughal Citadels",
    region: "Uttar Pradesh · Golden Triangle",
    theme_key: "agra",
    primary_color: "#0B1F3A",
    accent_color: "#FF6B00",
    bg_tint: "#FFF5EA",
    overview:
      "Home to the iconic Taj Mahal, Agra stands along the Yamuna River as a timeless jewel of Mughal artistry. Witness the ivory-white marble mausoleum blush rose-gold at dawn, explore the red sandstone ramparts of Agra Fort, and wander Fatehpur Sikri's carved courtyards.",
    best_time_to_visit: "October – March (crisp sunrise views)",
    estimated_duration: "2 – 3 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
    ],
    popular_attractions: [
      {
        name: "Taj Mahal",
        description: "UNESCO World Heritage ivory marble mausoleum & Charbagh gardens.",
        category: "Wonder of the World",
      },
      {
        name: "Agra Fort",
        description: "16th-century red sandstone imperial fortress overlooking the Taj.",
        category: "UNESCO Heritage",
      },
      {
        name: "Mehtab Bagh Sunset Point",
        description: "Moonlit garden directly across the Yamuna framing the Taj Mahal.",
        category: "Gardens",
      },
    ],
    travel_experiences: [
      {
        title: "Skip-the-Line Dawn Taj Mahal Tour",
        description: "Enter at first light with an art historian and priority monument tickets.",
        duration: "3 Hours",
      },
      {
        title: "Pietra Dura Marble Inlay Studio",
        description: "Meet descendants of the Taj's original stone-inlay artisans.",
        duration: "2 Hours",
      },
    ],
    specialities: [
      {
        title: "Pietra Dura Marble Inlay",
        description: "Centuries-old Mughal craft of hand-inlaying semi-precious stones like lapis lazuli and carnelian into white Makrana marble.",
      },
      {
        title: "Symmetrical Mughal Gardens",
        description: "Charbagh four-quadrant gardens and Yamuna riverfront heritage architecture.",
      },
    ],
    famous_foods: [
      {
        name: "Agra Petha",
        description: "Translucent winter-melon sweet infused with kesar (saffron), rose water, or paan.",
        tag: "Iconic Sweet",
      },
      {
        name: "Bedai & Jalebi",
        description: "Crisp spiced puffed kachori served with tangy potato curry and hot syrup jalebi at dawn.",
        tag: "Breakfast Classic",
      },
      {
        name: "Mughlai Dum Biryani & Dalmoth",
        description: "Fragrant slow-cooked saffron rice and spicy lentil-nut namkeen.",
        tag: "Royal Savoury",
      },
    ],
    coordinates: { lat: 27.1751, lng: 78.0421, mapX: 44, mapY: 34 },
    featured: true,
    sort_order: 0,
  },
  {
    id: "dest-kashmir",
    slug: "kashmir",
    name: "Kashmir",
    tagline: "Crown of Snow, Saffron & Silent Lakes",
    region: "Northern Himalayas",
    theme_key: "kashmir",
    primary_color: "#1B4965",
    accent_color: "#62B6CB",
    bg_tint: "#EDF6F9",
    overview:
      "Cradled by the Pir Panjal and Great Himalayan ranges, Kashmir unfolds like a living watercolour—where cedar-wood houseboats drift across mirror-still Dal Lake, chinar leaves turn crimson in autumn, and alpine meadows in Gulmarg and Pahalgam shimmer beneath fresh winter snow.",
    best_time_to_visit: "March – October (bloom & meadows) · December – February (snowfall)",
    estimated_duration: "5 – 7 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    ],
    popular_attractions: [
      {
        name: "Dal Lake & Nigeen Lake",
        description: "Dawn shikara rides past floating vegetable markets and heritage cedar houseboats.",
        category: "Waterways",
      },
      {
        name: "Gulmarg Gondola & Apharwat Peak",
        description: "One of the world's highest cable cars ascending into powder-snow alpine bowls.",
        category: "Mountains",
      },
      {
        name: "Pahalgam & Betaab Valley",
        description: "Glacial Lidder River trails framed by pine forests and shepherd meadows.",
        category: "Valleys",
      },
      {
        name: "Mughal Gardens (Shalimar & Nishat)",
        description: "Terraced Persian-inspired gardens overlooking the Zabarwan foothills.",
        category: "Heritage",
      },
    ],
    travel_experiences: [
      {
        title: "Heritage Houseboat Sojourn",
        description: "Sleep aboard hand-carved walnut-wood houseboats with Kashmiri kahwa served at sunrise.",
        duration: "2 Nights",
      },
      {
        title: "Pampore Saffron & Craft Trail",
        description: "Walk crimson saffron fields and visit master papier-mache and Pashmina weavers.",
        duration: "Half Day",
      },
      {
        title: "Sonamarg Glacier Trek",
        description: "Guided pony or foot trail to the Thajiwas Glacier along turquoise alpine streams.",
        duration: "Full Day",
      },
    ],
    specialities: [
      {
        title: "Pashmina & Kani Shawls",
        description: "Hand-spun Changthangi cashmere wool woven with wooden bobbins into heirloom paisley motifs.",
      },
      {
        title: "Cedar Houseboats & Pampore Saffron",
        description: "Carved walnut-wood floating homes on Dal & Nigeen Lakes and the world's finest Mongra saffron.",
      },
    ],
    famous_foods: [
      {
        name: "Kashmiri Wazwan (Rogan Josh & Gushtaba)",
        description: "Royal multi-course feast slow-cooked in copper pots with Kashmiri red chillies and fennel.",
        tag: "Royal Feast",
      },
      {
        name: "Saffron Kahwa",
        description: "Steaming green tea brewed with Pampore saffron, cardamom, cinnamon, and crushed almonds.",
        tag: "Signature Drink",
      },
      {
        name: "Nadru Yakhni & Noon Chai",
        description: "Crisp lotus-stem yogurt curry and traditional pink salted butter tea.",
        tag: "Local Comfort",
      },
    ],
    coordinates: { lat: 34.0837, lng: 74.7973, mapX: 34, mapY: 14 },
    featured: true,
    sort_order: 1,
  },
  {
    id: "dest-kolhapur",
    slug: "kolhapur",
    name: "Kolhapur",
    tagline: "Royal Maratha Heritage, Temples & Fiery Flavours",
    region: "Western Maharashtra",
    theme_key: "kolhapur",
    primary_color: "#7C3F1D",
    accent_color: "#D96B27",
    bg_tint: "#F9F1E7",
    overview:
      "Resting along the banks of the Panchganga River, Kolhapur is Maharashtra's cultural heartland—renowned for its 7th-century Mahalaxmi Temple, royal Wada palaces, handcrafted leather Kolhapuri chappals, traditional kushti wrestling akhadas, and unmistakable Tambda-Pandhra Rassa cuisine.",
    best_time_to_visit: "October – February (pleasant & festive season)",
    estimated_duration: "2 – 3 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80",
    ],
    popular_attractions: [
      {
        name: "Shri Mahalaxmi Temple",
        description: "Intricately carved Hemadpanthi stone architecture and one of India's revered Shakti Peethas.",
        category: "Sacred Heritage",
      },
      {
        name: "New Palace & Shahu Museum",
        description: "Indo-Saracenic black-basalt palace housing royal Maratha artefacts and gardens.",
        category: "Architecture",
      },
      {
        name: "Panhala Fort",
        description: "Misty hilltop Sahyadri citadel echoing Chhatrapati Shivaji Maharaj's storied past.",
        category: "Forts",
      },
      {
        name: "Rankala Lake Promenade",
        description: "Sunset strolls along a historic stone-rimmed lake with local street delicacies.",
        category: "Lakeside",
      },
    ],
    travel_experiences: [
      {
        title: "Kolhapuri Culinary & Spice Walk",
        description: "Savour authentic Tambda Rassa, Pandhra Rassa, and Misal crafted with heirloom lavangi chillies.",
        duration: "3 Hours",
      },
      {
        title: "Artisan Chappal & Silver Workshop",
        description: "Meet third-generation leather crafters and Hupari silversmiths in their family studios.",
        duration: "Half Day",
      },
      {
        title: "Dajipur Bison Sanctuary Safari",
        description: "Early-morning Western Ghats forest drive spotting Indian gaur and Malabar hornbills.",
        duration: "Full Day",
      },
    ],
    specialities: [
      {
        title: "GI-Tagged Kolhapuri Chappals",
        description: "Hand-stitched vegetable-tanned leather footwear crafted by third-generation artisan families.",
      },
      {
        title: "Maratha Kushti & Lavangi Chillies",
        description: "Traditional mud-pit wrestling akhadas, silver Hupari jewellery, and royal Wada architecture.",
      },
    ],
    famous_foods: [
      {
        name: "Tambda & Pandhra Rassa",
        description: "Kolhapur's legendary duo of fiery red chilli curry and soothing coconut-cashew white broth.",
        tag: "Signature Duo",
      },
      {
        name: "Kolhapuri Misal",
        description: "Sprouted moth-bean curry topped with farsan, onions, lemon, and spicy kat served with pav.",
        tag: "Street Legend",
      },
      {
        name: "Katakirr & Solkadhi",
        description: "Cooling kokum-coconut digestive paired with bold heirloom spice blends.",
        tag: "Local Pairing",
      },
    ],
    coordinates: { lat: 16.705, lng: 74.2433, mapX: 29, mapY: 63 },
    featured: true,
    sort_order: 2,
  },
  {
    id: "dest-solapur",
    slug: "solapur",
    name: "Solapur",
    tagline: "Deccan Stone Citadel, Sacred Shrines & Woven Textiles",
    region: "Southern Deccan, Maharashtra",
    theme_key: "solapur",
    primary_color: "#8C5A2B",
    accent_color: "#C98A3E",
    bg_tint: "#F7EFE3",
    overview:
      "Set across the sun-warmed Deccan plateau, Solapur bridges ancient Chalukya-era spirituality and India's famed textile loom heritage. From the lake-encircled Siddheshwar Temple and Bahmani-era Bhuikot Fort to GI-tagged Solapur chaddars and nearby Pandharpur and Akkalkot, it offers unhurried cultural depth.",
    best_time_to_visit: "October – February (cool Deccan evenings)",
    estimated_duration: "2 – 3 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
    ],
    popular_attractions: [
      {
        name: "Siddheshwar Temple & Lake",
        description: "Serene island shrine standing amidst shimmering waters in the heart of the city.",
        category: "Sacred",
      },
      {
        name: "Solapur Bhuikot Fort",
        description: "14th-century double-walled stone fortress with stepwells and historic bastions.",
        category: "Monument",
      },
      {
        name: "Great Indian Bustard Sanctuary (Nannaj)",
        description: "Golden Deccan grasslands protecting rare grassland birdlife and blackbuck.",
        category: "Wildlife",
      },
      {
        name: "Pandharpur & Akkalkot Circuit",
        description: "Revered pilgrimage towns within an hour's scenic drive across rural Maharashtra.",
        category: "Spiritual",
      },
    ],
    travel_experiences: [
      {
        title: "GI-Tagged Handloom & Chaddar Trail",
        description: "Visit heritage weaving clusters producing Solapur's iconic jacquard cotton chaddars.",
        duration: "3 Hours",
      },
      {
        title: "Deccan Grassland Dawn Drive",
        description: "Guided naturalist excursion into Nannaj Sanctuary at golden hour.",
        duration: "Half Day",
      },
    ],
    specialities: [
      {
        title: "GI-Tagged Solapur Chaddars & Terry Towels",
        description: "World-renowned jacquard cotton weaves crafted across historic handloom and powerloom clusters.",
      },
      {
        title: "Deccan Stone Forts & Spiritual Circuit",
        description: "14th-century Bhuikot Fort, Siddheshwar island shrine, and proximity to Pandharpur & Akkalkot.",
      },
    ],
    famous_foods: [
      {
        name: "Solapur Shengdana Chutney & Jowar Bhakri",
        description: "Coarse roasted peanut-garlic spice chutney served with rustic sorghum millet flatbread.",
        tag: "Deccan Staple",
      },
      {
        name: "Kadak Bhakri & Jhunka",
        description: "Crisp slow-roasted millet bread paired with spiced chickpea-flour mash.",
        tag: "Village Classic",
      },
      {
        name: "Kharvas & Shira",
        description: "Delicate steamed milk pudding flavoured with cardamom and nutmeg.",
        tag: "Local Sweet",
      },
    ],
    coordinates: { lat: 17.6599, lng: 75.9064, mapX: 37, mapY: 60 },
    featured: true,
    sort_order: 3,
  },
  {
    id: "dest-goa",
    slug: "goa",
    name: "Goa",
    tagline: "Emerald Palms, Laterite Cliffs & Konkan Tides",
    region: "Konkan Coast",
    theme_key: "goa",
    primary_color: "#1B5E4A",
    accent_color: "#E07A38",
    bg_tint: "#EEF7F3",
    overview:
      "Beyond its sun-drenched Arabian Sea beaches lies a quieter, deeply atmospheric Goa—winding through mossy Portuguese-era Latin quarters in Fontainhas, spice-scented forested hinterlands, mangrove-lined Mandovi backwaters, and hidden crescent coves in the far south.",
    best_time_to_visit: "November – March (breezy coastal evenings)",
    estimated_duration: "4 – 5 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    ],
    popular_attractions: [
      {
        name: "Fontainhas Latin Quarter",
        description: "Ochre and indigo heritage villas with terracotta roofs and quiet bakery lanes.",
        category: "Heritage",
      },
      {
        name: "Palolem & Cola Beach Lagoon",
        description: "Calm turquoise bays framed by coconut groves and freshwater coastal lagoons.",
        category: "Coastline",
      },
      {
        name: "Old Goa Basilica & Se Cathedral",
        description: "UNESCO-listed 16th-century laterite churches surrounded by manicured lawns.",
        category: "UNESCO",
      },
      {
        name: "Dudhsagar Falls & Spice Plantations",
        description: "Misty four-tiered forest waterfall paired with organic cardamom and pepper estates.",
        category: "Nature",
      },
    ],
    travel_experiences: [
      {
        title: "Divar Island E-Bike & Ferry Trail",
        description: "Cross the Mandovi by ferry to cycle past paddy fields, mangroves, and village chapels.",
        duration: "Half Day",
      },
      {
        title: "Konkan Sunset Catamaran Sail",
        description: "Private coastal sail along Aguada cliffs with coastal tapas and ocean views.",
        duration: "3 Hours",
      },
    ],
    specialities: [
      {
        title: "Indo-Portuguese Heritage & Azulejos",
        description: "Pastel-hued Latin Quarter villas in Fontainhas, laterite cathedrals, and hand-painted ceramic tiles.",
      },
      {
        title: "Spice Estates & Mandovi Backwaters",
        description: "Organic cardamom, nutmeg, and cashew plantations tucked behind tranquil island ferries.",
      },
    ],
    famous_foods: [
      {
        name: "Goan Fish Curry & Rice (Xitt Kodi)",
        description: "Fresh kingfish simmered in tangy coconut, kokum, and roasted coriander gravy.",
        tag: "Coastal Icon",
      },
      {
        name: "Bebinca & Poi Bread",
        description: "Seven-layered caramelized coconut-egg dessert and wood-fired Goan poee pockets.",
        tag: "Heritage Bake",
      },
      {
        name: "Prawn Balchão & Ros Omelette",
        description: "Fiery pickled prawn relish and late-evening spiced xacuti omelette.",
        tag: "Local Favourite",
      },
    ],
    coordinates: { lat: 15.2993, lng: 74.124, mapX: 28, mapY: 68 },
    featured: true,
    sort_order: 4,
  },
  {
    id: "dest-manali",
    slug: "manali",
    name: "Manali",
    tagline: "Deodar Forests, Glacial Rivers & High Passes",
    region: "Himachal Pradesh",
    theme_key: "manali",
    primary_color: "#1B3B2B",
    accent_color: "#4E8EA2",
    bg_tint: "#EEF4F0",
    overview:
      "Tucked at the northern end of the Kullu Valley, Manali blends cedar-scented mountain stillness with high-altitude drama. Wooden Himachali kath-kuni temples in Old Manali give way to apple orchards, bubbling Beas rapids, and the dramatic Atal Tunnel gateway to Lahaul.",
    best_time_to_visit: "April – June · October – February (snow)",
    estimated_duration: "4 – 5 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [],
    popular_attractions: [
      {
        name: "Solang Valley & Rohtang Pass",
        description: "High-altitude snowfields, paragliding ridges, and panoramic glacier vistas.",
        category: "Alpine",
      },
      {
        name: "Hadimba Devi Cedar Temple",
        description: "16th-century pagoda-style wooden shrine nestled inside ancient deodar woods.",
        category: "Heritage",
      },
      {
        name: "Naggar Castle & Roerich Gallery",
        description: "Timber-and-stone Himalayan fortress overlooking terraced valley orchards.",
        category: "Culture",
      },
    ],
    travel_experiences: [
      {
        title: "Old Manali Orchard & Cafe Walk",
        description: "Stroll stone lanes, artisan bakeries, and riverside trails above the Beas.",
        duration: "3 Hours",
      },
      {
        title: "Sissu & Lahaul Valley Day Crossing",
        description: "Journey through Atal Tunnel to stark, dramatic Himalayan waterfalls and stupas.",
        duration: "Full Day",
      },
    ],
    specialities: [
      {
        title: "Kath-Kuni Timber Architecture",
        description: "Interlocking deodar-wood and stone Himalayan temples and heritage Kullu shawls.",
      },
      {
        title: "High-Altitude Apple Orchards",
        description: "Terraced valley orchards and snow-fed Beas river adventures.",
      },
    ],
    famous_foods: [
      {
        name: "Himachali Siddu",
        description: "Warm steamed wheat bun stuffed with spiced walnut-poppy paste, served with pure ghee.",
        tag: "Mountain Classic",
      },
      {
        name: "Kullu Grilled River Trout",
        description: "Fresh snow-stream trout pan-seared with mountain herbs and garlic butter.",
        tag: "Valley Special",
      },
      {
        name: "Kullu Dham & Babru",
        description: "Traditional festive lentil-rice platter and black-gram stuffed flatbreads.",
        tag: "Festive Meal",
      },
    ],
    coordinates: { lat: 32.2432, lng: 77.1892, mapX: 40, mapY: 20 },
    featured: false,
    sort_order: 5,
  },
  {
    id: "dest-jaipur",
    slug: "jaipur",
    name: "Jaipur",
    tagline: "Terracotta Palaces, Astronomies & Rajputana Craft",
    region: "Rajasthan",
    theme_key: "jaipur",
    primary_color: "#9E3B33",
    accent_color: "#D98A2B",
    bg_tint: "#FBF2EC",
    overview:
      "India's Pink City is an architectural symphony of sandstone latticework, hilltop citadels, and living royal craft. From sunrise over Amber Fort's Maota Lake to block-printing studios in Bagru and candlelit courtyard dining, Jaipur radiates timeless Rajputana grandeur.",
    best_time_to_visit: "October – March",
    estimated_duration: "3 – 4 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [],
    popular_attractions: [
      {
        name: "Amber Fort & Sheesh Mahal",
        description: "Hilltop Rajput palace complex famous for its mirror-inlaid chambers and ramparts.",
        category: "Forts",
      },
      {
        name: "Hawa Mahal & Old City Bazaars",
        description: "Iconic 953-window sandstone facade overlooking bustling Johari and Bapu bazaars.",
        category: "Architecture",
      },
      {
        name: "Jantar Mantar Observatory",
        description: "UNESCO 18th-century monumental stone astronomical instruments.",
        category: "UNESCO",
      },
    ],
    travel_experiences: [
      {
        title: "Bagru Indigo Block-Printing Atelier",
        description: "Learn natural mud-resist dabu dyeing alongside master Chhipa artisans.",
        duration: "Half Day",
      },
      {
        title: "Nahargarh Sunset Rampart Walk",
        description: "Golden-hour panoramic views stretching across the entire Pink City.",
        duration: "2 Hours",
      },
    ],
    specialities: [
      {
        title: "Bagru & Sanganer Block Printing",
        description: "Hand-carved teakwood blocks dipped in natural indigo, madder red, and pomegranate dyes.",
      },
      {
        title: "Blue Pottery & Kundan Meenakari",
        description: "Quartz-glazed Persian-inspired ceramics and royal Jaipur gemstone craftsmanship.",
      },
    ],
    famous_foods: [
      {
        name: "Dal Baati Churma",
        description: "Charcoal-baked wheat spheres drenched in ghee, paired with five-lentil dal and sweet churma.",
        tag: "Royal Thali",
      },
      {
        name: "Pyaaz Kachori & Ghewar",
        description: "Flaky onion-stuffed pastry and crisp honeycomb disc soaked in saffron syrup.",
        tag: "Bazaar Icon",
      },
      {
        name: "Laal Maas & Kulhad Lassi",
        description: "Smoky Mathania-chilli mutton curry and thick earthen-pot yogurt.",
        tag: "Rajasthani Bold",
      },
    ],
    coordinates: { lat: 26.9124, lng: 75.7873, mapX: 35, mapY: 34 },
    featured: true,
    sort_order: 6,
  },
  {
    id: "dest-kerala",
    slug: "kerala",
    name: "Kerala",
    tagline: "Emerald Backwaters, Misty Tea Estates & Ayurveda",
    region: "Malabar Coast",
    theme_key: "kerala",
    primary_color: "#1B4D3E",
    accent_color: "#6AA84F",
    bg_tint: "#ECF5EE",
    overview:
      "God's Own Country unspools at a gentler rhythm—where kettuvallam houseboats glide beneath coconut canopies in Alleppey, mist blankets Munnar's manicured tea slopes, and centuries-old spice warehouses perfume Fort Kochi's waterfront.",
    best_time_to_visit: "September – March",
    estimated_duration: "6 – 7 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [],
    popular_attractions: [
      {
        name: "Alleppey & Kumarakom Backwaters",
        description: "Labyrinthine palm-fringed canals explored aboard private traditional rice-barge boats.",
        category: "Backwaters",
      },
      {
        name: "Munnar Tea Highlands",
        description: "Rolling emerald plantations, cloud forests, and Eravikulam's high shola grasslands.",
        category: "Hills",
      },
      {
        name: "Fort Kochi Chinese Fishing Nets",
        description: "Historic spice port blending Dutch, Portuguese, and Malabar heritage.",
        category: "Heritage",
      },
    ],
    travel_experiences: [
      {
        title: "Overnight Kettuvallam Backwater Cruise",
        description: "Freshly caught Malabar pearl-spot fish cooked onboard as dusk settles over Vembanad.",
        duration: "1 Night",
      },
      {
        title: "Kathakali & Kalaripayattu Evening",
        description: "Intimate classical dance-drama and ancient martial art performance.",
        duration: "2 Hours",
      },
    ],
    specialities: [
      {
        title: "Kettuvallam Backwaters & Ayurveda",
        description: "Coir-lashed wooden rice barges drifting through palm canals and centuries-old holistic wellness.",
      },
      {
        title: "Kathakali & Malabar Spices",
        description: "Classical temple theatre and aromatic black pepper, cardamom, and vanilla estates.",
      },
    ],
    famous_foods: [
      {
        name: "Kerala Sadhya on Banana Leaf",
        description: "24-dish vegetarian feast featuring avial, sambar, olan, and sweet payasam.",
        tag: "Festive Feast",
      },
      {
        name: "Appam with Coconut Stew",
        description: "Lacy fermented rice hoppers paired with fragrant cardamom-coconut milk stew.",
        tag: "Breakfast Classic",
      },
      {
        name: "Karimeen Pollichathu",
        description: "Pearl-spot fish marinated in Malabar spices and slow-roasted inside banana leaves.",
        tag: "Backwater Icon",
      },
    ],
    coordinates: { lat: 9.9312, lng: 76.2673, mapX: 36, mapY: 84 },
    featured: true,
    sort_order: 7,
  },
  {
    id: "dest-ladakh",
    slug: "ladakh",
    name: "Ladakh",
    tagline: "Moonlit Passes, Cobalt Lakes & Cliffside Monasteries",
    region: "Trans-Himalaya",
    theme_key: "ladakh",
    primary_color: "#16324F",
    accent_color: "#3A7CA5",
    bg_tint: "#EAF2F8",
    overview:
      "High above the monsoon clouds lies Ladakh—a stark, luminous desert of ochre canyons, whitewashed Buddhist gompas clinging to vertical cliffs, and glacial lakes like Pangong Tso shifting through seven shades of cobalt beneath the clearest skies in India.",
    best_time_to_visit: "May – September",
    estimated_duration: "6 – 8 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [],
    popular_attractions: [
      {
        name: "Pangong Tso & Tso Moriri",
        description: "High-altitude brackish lakes framed by snow-dusted Changthang peaks.",
        category: "Lakes",
      },
      {
        name: "Thiksey & Hemis Monasteries",
        description: "Centuries-old Tibetan Buddhist monastic complexes resonant with morning chants.",
        category: "Monasteries",
      },
      {
        name: "Nubra Valley & Khardung La",
        description: "Silver sand dunes in Hunder crossed by double-humped Bactrian camels.",
        category: "Passes",
      },
    ],
    travel_experiences: [
      {
        title: "Monastery Dawn Prayer & Butter Tea",
        description: "Join resident monks at Thiksey Monastery for sunrise horns and panoramic Indus views.",
        duration: "3 Hours",
      },
      {
        title: "Hanle Dark-Sky Stargazing",
        description: "Witness the Milky Way arc cleanly over the Trans-Himalayan plateau.",
        duration: "Evening",
      },
    ],
    specialities: [
      {
        title: "Tibetan Buddhist Gompas & Thangka Art",
        description: "Cliffside 15th-century monasteries, prayer wheels, and high-altitude dark-sky sanctuaries.",
      },
      {
        title: "Pashmina & Apricot Orchards",
        description: "High-plateau nomadic wool and sun-dried Turtuk apricots.",
      },
    ],
    famous_foods: [
      {
        name: "Thukpa & Skyu",
        description: "Hearty hand-pulled noodle soup and thumb-pressed wheat stews built for high-altitude warmth.",
        tag: "Mountain Warmth",
      },
      {
        name: "Butter Tea (Gur Gur Chai)",
        description: "Rich salted yak-butter tea whisked to ward off crisp Himalayan winds.",
        tag: "Monastery Brew",
      },
      {
        name: "Tingmo & Apricot Jam",
        description: "Fluffy steamed Tibetan spiral bread served with fresh valley apricot preserves.",
        tag: "Local Staple",
      },
    ],
    coordinates: { lat: 34.1526, lng: 77.5771, mapX: 43, mapY: 12 },
    featured: false,
    sort_order: 8,
  },
  {
    id: "dest-mumbai",
    slug: "mumbai",
    name: "Mumbai",
    tagline: "Art Deco Promenades, Arabian Sea & Living Cinema",
    region: "Konkan Coast, Maharashtra",
    theme_key: "mumbai",
    primary_color: "#0F1D2C",
    accent_color: "#D96B27",
    bg_tint: "#F2EFE9",
    overview:
      "India's coastal metropolis pulses with layered history—where Victorian Gothic spires and UNESCO Art Deco ensembles line Marine Drive, ferries cross to ancient rock-cut Elephanta Caves, and vibrant Irani cafes, galleries, and sea-facing promenades never sleep.",
    best_time_to_visit: "November – February",
    estimated_duration: "2 – 3 Days",
    hero_image_url:
      "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=80",
    gallery_urls: [],
    popular_attractions: [
      {
        name: "Marine Drive & Art Deco Precinct",
        description: "Sweeping Queen's Necklace promenade flanked by 1930s coastal Art Deco architecture.",
        category: "UNESCO",
      },
      {
        name: "Gateway of India & Elephanta Caves",
        description: "Harbourfront basalt arch leading to 5th-century rock-cut Shiva sculptures.",
        category: "Heritage",
      },
      {
        name: "Kala Ghoda Art District",
        description: "Leafy crescent of museums, independent bookstores, and heritage cafes.",
        category: "Culture",
      },
    ],
    travel_experiences: [
      {
        title: "Dawn Heritage & Sassoon Dock Walk",
        description: "Watch fishing trawlers unload at sunrise followed by authentic Parsi bun-maska and chai.",
        duration: "3 Hours",
      },
      {
        title: "Bandra Street Art & Coastal Sunset",
        description: "Explore Portuguese-era Pali Hill bungalows and Bandstand sea breeze.",
        duration: "Half Day",
      },
    ],
    specialities: [
      {
        title: "UNESCO Victorian Gothic & Art Deco",
        description: "The world's second-largest Art Deco architectural ensemble facing Marine Drive.",
      },
      {
        title: "Irani Cafes & Cinema Heritage",
        description: "Century-old marble-topped cafes, Kala Ghoda art galleries, and Elephanta rock-cut caves.",
      },
    ],
    famous_foods: [
      {
        name: "Vada Pav & Pav Bhaji",
        description: "Mumbai's iconic spiced potato fritter slider with fiery garlic chutney and buttery pav bhaji.",
        tag: "City Soul",
      },
      {
        name: "Irani Bun Maska & Berry Pulao",
        description: "Sweet glazed bun with whipped butter, masala chai, and Parsi barberry-nut pulao.",
        tag: "Heritage Cafe",
      },
      {
        name: "Bombil Fry & Bhelpuri",
        description: "Crisp semolina-crusted Bombay duck and tangy Chowpatty puffed-rice chaat.",
        tag: "Coastal Street",
      },
    ],
    coordinates: { lat: 19.076, lng: 72.8777, mapX: 24, mapY: 56 },
    featured: false,
    sort_order: 9,
  },
];

export function getStaticDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS_DATA.find((d) => d.slug === slug);
}
