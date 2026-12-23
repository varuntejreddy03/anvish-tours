// Client's brochure itineraries. Spelling of place names corrected (see CLIENT_CONFIRM.md).
export type Tour = { name: string; duration: string; nights: number; region: string; weekdaysOnly: boolean; img: string; alt: string; days: string[][]; placesOnly?: boolean };

export const tourSlug = (t: Tour) => t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const tours: Tour[] = [
 {
  "name": "Coorg",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Karnataka",
  "weekdaysOnly": false,
  "img": "coorg.webp",
  "alt": "Abbey Falls, Coorg",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Kushalnagar & Fresh up",
    "Breakfast",
    "Talakaveri, Bagamandala",
    "Lunch",
    "Abbey Falls",
    "Raja Seat",
    "Campfire with Music or DJ",
    "Dinner, Night Halt @ Coorg"
   ],
   [
    "Fresh up & Breakfast",
    "Harangi Elephant Camp, Dubare Forest (No Boating)",
    "Kaveri Nisarga Dhama",
    "Lunch",
    "Golden Temple",
    "Dinner",
    "Arrival"
   ]
  ]
 },
 {
  "name": "Coorg Different Culture",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Karnataka",
  "weekdaysOnly": false,
  "img": "coorg-culture.webp",
  "alt": "Misty green hills near Madikeri, Coorg",
  "days": [
   [
    "Departure, on the Way Nagarahole",
    "Breakfast",
    "Iruppu Falls",
    "Lunch",
    "Dubare Forest (No Boating)",
    "Campfire or DJ Music",
    "Dinner, Night Halt @ Kushalnagar"
   ],
   [
    "Fresh up & Mugilpete (Mandal Patti)",
    "Breakfast",
    "Abbey Falls, Raja Seat",
    "Lunch",
    "Nisargadhama & Golden Temple",
    "Dinner & Return Journey",
    "Arrival"
   ]
  ]
 },
 {
  "name": "Chikkamagaluru-2",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Karnataka",
  "weekdaysOnly": true,
  "img": "contact-journey.webp",
  "alt": "Western Ghats mountains, Chikkamagaluru",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Chikkamagalur, Fresh up",
    "Breakfast",
    "Sightseeing by Jeep: Mullayanagiri, Seethalayanagiri, Honnagala, Honnammana Halla Falls",
    "Lunch",
    "Butter Milk Falls, Kavikal Kandi, Greenland View Point, Bababudan, Giri-Dattapeeta",
    "Campfire or DJ, Dinner, Night Halt @ Chikkamagaluru"
   ],
   [
    "Fresh up",
    "Breakfast",
    "Hire Kolule Lake, Bandey Kalgudda, Kavikal Matta",
    "Lunch",
    "Shooting Point",
    "Belur Temple",
    "Return Journey",
    "Dinner",
    "Arrival"
   ]
  ]
 },
 {
  "name": "Sringeri - Kuppalli - Chikkamagaluru",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Karnataka",
  "weekdaysOnly": true,
  "img": "sringeri.webp",
  "alt": "Vidyashankara Temple, Sringeri",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Sringeri & Refresh",
    "Breakfast",
    "Sringeri Temple",
    "Lunch",
    "Kuppalli Kavishyla",
    "Dinner, Night Halt @ Chikkamagaluru"
   ],
   [
    "Fresh up",
    "Breakfast",
    "Mullayanagiri Hill",
    "Kavikal Kandi, Seethalayanagiri, Honnammana Halla Falls",
    "Lunch",
    "Bababudan Giri, Dattapeeta, Greenland View Point, Siri Coffee & Shopping",
    "Dinner",
    "Departure from Chikkamagaluru (Night Journey)"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Hampi - Badami",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Karnataka",
  "weekdaysOnly": false,
  "img": "hampi-badami.webp",
  "alt": "Stone temple at Hampi",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Hospet & Fresh up",
    "Breakfast",
    "Vijayavitthal Temple, Kadle Kalu Ganapathi, Sasivekalu Ganapathi, Mahanavami Dibba, Queens Bath",
    "Lunch",
    "Virupaksha Temple, Elephant Stables, Lotus Palace, Stepped Tank, Dasara Dibba, Achutharya Temple, Stone Chariot, Musical Stone Pillar",
    "Dinner, Night Halt @ Hospete"
   ],
   [
    "Fresh up & Breakfast",
    "Badami Caves, Banashankari Temple, Mahakoota",
    "Lunch",
    "Aihole, Pattadakallu",
    "Dinner"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Mangalore - Udupi",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Karnataka",
  "weekdaysOnly": false,
  "img": "mangalore-udupi.webp",
  "alt": "Colourful temple gopuram",
  "days": [
   [
    "Journey Towards Mangalore"
   ],
   [
    "Reach Mangalore & Fresh up",
    "Breakfast",
    "Visit to the Zoo",
    "Visit to the Artisans Village and Heritage Villa",
    "Lunch",
    "Water park facilities, tea, coffee & snacks",
    "Lake Garden",
    "Campfire with Music",
    "Dinner, Night Halt @ Mangalore"
   ],
   [
    "Nature Walk",
    "Fresh up & Breakfast",
    "Udupi Sri Krishna Temple",
    "Manipal Museum (Anatomy & Pathology)",
    "Lunch",
    "St Mary's Island, Malpe Beach",
    "Night journey (on the way dinner)"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Hampi - Badami - Vijayapura",
  "duration": "2 Nights 3 Days",
  "nights": 2,
  "region": "Karnataka",
  "weekdaysOnly": false,
  "img": "vijayapura.webp",
  "alt": "Pattadakal temples, Karnataka",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Hospet, Fresh up",
    "Breakfast",
    "Vijaya Vittal Temple, Kadle Kalu Ganapathi, Sasive Kalu Ganapathi, Mahanavami Dibba, Queens Bath",
    "Lunch",
    "Virupaksha Temple, Elephant Stables, Lotus Palace, Stepped Tank, Dasara Dibba, Achutharya Temple, Stone Chariot, Musical Stone Pillar",
    "Dinner, Night Halt @ Hospete"
   ],
   [
    "Fresh up",
    "Breakfast",
    "Badami Caves, Banashankari Temple, Mahakoota",
    "Lunch",
    "Aihole, Pattadakallu",
    "Dinner, Night halt @ Vijayapura"
   ],
   [
    "Breakfast",
    "Bijapur Gol Gumbaz",
    "Alamatti Dam",
    "Lunch",
    "Kudala Sangama",
    "Dinner, Return Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Ooty - Coonoor",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Tamil Nadu",
  "weekdaysOnly": false,
  "img": "ooty.webp",
  "alt": "Nilgiri Mountain Railway near Ooty",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Ooty, Fresh up",
    "Breakfast",
    "Shooting Point, Dolphin House, Lamb's Rock, Suicide Point, Tea Estate",
    "Lunch",
    "Doddabetta Peak",
    "Campfire & DJ",
    "Dinner, Night Halt @ Ooty"
   ],
   [
    "Fresh up",
    "Breakfast",
    "Ooty Lake & Botanical Garden",
    "Lunch",
    "Shooting Point, Tea & Chocolate Factory",
    "Dinner, Night Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Kodaikanal",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Tamil Nadu",
  "weekdaysOnly": false,
  "img": "kodaikanal.webp",
  "alt": "Kodaikanal Lake",
  "days": [
   [
    "Departure"
   ],
   [
    "Reach & Fresh up",
    "Breakfast",
    "Kodai Cokers Walk, Pillar Rock, Fire Watching Tower",
    "Lunch",
    "Green Valley View, Jungle Trek, Guna Caves",
    "Suicide Point, Kodai Lake & Boating",
    "Dinner, Night Halt @ Kodai"
   ],
   [
    "Fresh up, Breakfast",
    "Forest Tour, Cine Tourist Forest, Silent Valley View, Caps Fly Valley View, Berijam Lake",
    "Lunch",
    "Silver Cascade Water Falls",
    "Dinner"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Pondicherry - Mahabalipuram",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Tamil Nadu",
  "weekdaysOnly": false,
  "img": "pondicherry.webp",
  "alt": "French Quarter street, Pondicherry",
  "days": [
   [
    "Departure by Bus"
   ],
   [
    "Reach Mahabalipura",
    "Fresh up & Breakfast, visit to Five Rathas, Krishna's Butter Ball, Sea Shore Temple, Light House, Museum, shopping, visit to Beach & Night Stay at Mahabalipuram"
   ],
   [
    "Journey towards Pondicherry",
    "On the way Breakfast, visit to Manakula Vinayagar Temple, Aurobindo Ashram, Rock Beach, after Lunch visit to Paradise Beach & Boating, Dinner, Return Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Ooty - Coonoor - Black Thunder",
  "duration": "2 Nights 3 Days",
  "nights": 2,
  "region": "Tamil Nadu",
  "weekdaysOnly": false,
  "img": "black-thunder.webp",
  "alt": "Water park slides at Black Thunder",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Ooty & Fresh up",
    "Breakfast",
    "Botanical Garden",
    "Tea & Chocolate Factory",
    "Lunch",
    "Shooting Point, Ooty Lake",
    "Campfire, Dinner, Night Halt @ Ooty"
   ],
   [
    "Fresh up & Breakfast",
    "Doddabetta by Mini Bus",
    "Tea Estate, Sim's Park",
    "Lunch",
    "Coonoor, Dolphin Nose, Lamb's Rock, Suicide Point",
    "Dinner, Night Halt @ Ooty"
   ],
   [
    "Fresh up",
    "Breakfast (on the way)",
    "Amusement Park Black Thunder (Full Day)",
    "Lunch",
    "Dinner, Night Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Rameshwaram - Madhurai",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Tamil Nadu",
  "weekdaysOnly": false,
  "img": "rameshwaram.webp",
  "alt": "Pamban Bridge, Rameshwaram",
  "days": [
   [
    "Departure, Journey Towards Rameswaram"
   ],
   [
    "Reach Rameswaram, Fresh up & Breakfast",
    "Pumban Bridge, Abdul Kalam Museum",
    "Lunch",
    "Dhanushkoti (India Srilanka Border, Beach), Ramanathaswamy Temple (Jyothirlinga)",
    "Dinner, Night Halt @ Rameswaram"
   ],
   [
    "Fresh up, Breakfast, Journey towards Madhurai",
    "Reach Madhurai",
    "Lunch",
    "Meenakshi Temple",
    "Shopping",
    "Dinner, Return Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Hyderabad Package Tour",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Hyderabad",
  "weekdaysOnly": false,
  "img": "hyderabad.webp",
  "alt": "Charminar, Hyderabad",
  "days": [
   [
    "Departure By Bus"
   ],
   [
    "Reach Hyderabad, Fresh up & Breakfast",
    "Ramoji Film City (Full Day)",
    "Dinner, Night Halt @ Hyderabad"
   ],
   [
    "Fresh up & Breakfast",
    "Birla Mandir, NTR Garden, Golconda Fort",
    "Lunch",
    "Charminar, Mecca Masjid, Salarjung Museum",
    "Dinner (on the way)"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Hyderabad",
  "duration": "2 Nights 3 Days",
  "nights": 2,
  "region": "Hyderabad",
  "weekdaysOnly": false,
  "img": "hyderabad-2.webp",
  "alt": "Golconda Fort, Hyderabad",
  "days": [
   [
    "Departure by Bus (Night journey)"
   ],
   [
    "Reach Hyderabad, Fresh up & Breakfast",
    "Birla Mandir, NTR Garden, Lumbini Garden",
    "Lunch",
    "Hussein Sagar Lake, Laser Show",
    "Dinner, Night Halt @ Hyderabad"
   ],
   [
    "Fresh up and Breakfast @ Hotel",
    "Ramoji Film City (Whole Day)",
    "Lunch",
    "Dinner, Night Halt @ Hyderabad"
   ],
   [
    "Fresh up & Breakfast",
    "Golconda Fort, Charminar (Shopping)",
    "Lunch",
    "Mecca Masjid, Salarjung Museum, Ramanujacharya Statue of Equality",
    "Dinner",
    "Return Night Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Alleppey - Cochin - House Boat",
  "duration": "1 Night 2 Days",
  "nights": 1,
  "region": "Kerala",
  "weekdaysOnly": false,
  "img": "alleppey.webp",
  "alt": "Houseboat at Alappuzha",
  "days": [
   [
    "Departure"
   ],
   [
    "Reach Alleppey",
    "Fresh up & Breakfast, Visit Alleppey Beach",
    "Lunch",
    "House boat check in & Sight Seeing",
    "Alleppey back water sight seeing",
    "Dinner, Night Halt @ House Boat"
   ],
   [
    "Fresh up",
    "Breakfast, Checkout the Houseboat & Journey Towards Cochin",
    "Navy Museum",
    "Lunch, Navalbase outside view",
    "Cochin Boating with DJ music & Sight seeing (Chinese Fishing Net Area, Manmade Island, Cochin Shipyard & Fort Kochi Beach)",
    "Dinner (Shopping Optional)",
    "Return Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Alleppey - Cochin - Trivandrum",
  "duration": "2 Nights 3 Days",
  "nights": 2,
  "region": "Kerala",
  "weekdaysOnly": false,
  "img": "alleppey-trivandrum.webp",
  "alt": "Houseboats on the Kerala backwaters",
  "days": [
   [
    "Departure, Journey towards Trivandrum (on the way Dinner)"
   ],
   [
    "Reach Trivandrum, Fresh up & Breakfast",
    "Visit Ananthapadmanabha Swamy Temple, Napier Museum & Zoo",
    "Lunch",
    "Kovalam Beach, Night Halt @ Trivandrum"
   ],
   [
    "Fresh up & Breakfast, Journey towards Jatayu Earth's Center",
    "Visit Jatayu Earth's Center, Journey Towards Alleppey",
    "Reach Alleppey, Back Water Boating, Night Halt @ Cochin"
   ],
   [
    "Fresh up & Breakfast",
    "Navy Museum, Fort Kochi Beach, Navalbase outside view",
    "Lunch",
    "Cochin Boating with DJ music & Sight Seeing (Chinese Fishing Net Area, Manmade Island, Cochin Shipyard & Fort Kochi Beach)",
    "Dinner (Shopping Optional)",
    "Return Journey"
   ]
  ]
 },
 {
  "name": "Goa - Dandeli",
  "duration": "2 Nights 3 Days",
  "nights": 2,
  "region": "Goa",
  "weekdaysOnly": false,
  "img": "goa-dandeli.webp",
  "alt": "Beach in Goa",
  "days": [
   [
    "Departure (Night Journey)"
   ],
   [
    "Reach Goa, Fresh up",
    "Breakfast",
    "Fort Aguada",
    "Lunch",
    "Baga Beach",
    "Calangute Beach, Shopping",
    "Dinner, Night Halt @ Goa"
   ],
   [
    "Fresh up",
    "Breakfast",
    "Miramar Beach, Goa Science Centre, Planetarium & 3D Show",
    "Lunch",
    "Old Goa Church, Art Museum",
    "Mangeshi Temple",
    "Journey towards Dandeli",
    "Dinner, Night Halt @ Dandeli"
   ],
   [
    "Fresh up",
    "Breakfast",
    "Nature Walk, Archery, Moulangi Echo Park, Swimming",
    "Lunch",
    "Disney Park, Rain Dance",
    "Camp Fire",
    "Dinner, Night Journey"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Shirdi - Ajantha - Ellora",
  "duration": "3 Nights 4 Days",
  "nights": 3,
  "region": "Maharashtra",
  "weekdaysOnly": false,
  "img": "shirdi-ellora.webp",
  "alt": "Ajanta cave hills, Maharashtra",
  "days": [
   [
    "Departure, Journey towards Shani Shingnapur (on the way dinner)"
   ],
   [
    "Reach Shani Shingnapur, Fresh up and Breakfast",
    "Visit Shani Shingnapur Temple",
    "Lunch, Ellora Caves, Grushneshwar Jyothirlinga, Hanuman Mandir",
    "Dinner, Night Halt @ Aurangabad"
   ],
   [
    "Fresh up and Breakfast, Full day Ajantha Caves",
    "Lunch",
    "Dinner, Night Halt @ Shirdi"
   ],
   [
    "Fresh up, Visit Shirdi Sai Baba Temple",
    "Breakfast & Shopping, Return Journey (On the way Lunch & Dinner)"
   ],
   [
    "Arrival"
   ]
  ]
 },
 {
  "name": "Honnavara - Murudeshwara - Yana",
  "duration": "2 Nights 3 Days",
  "nights": 2,
  "region": "Karnataka",
  "weekdaysOnly": false,
  "img": "honnavara-murudeshwara-yana.webp",
  "alt": "Murudeshwara temple and Shiva statue from the beach",
  "days": [
   ["Departure, Night Journey towards Honnavara"],
   ["Reach Honnavara, Fresh up and Breakfast","Honnavara Backwater","Lunch","Mangrove Forest","Murudeshwara Temple & Beach","Night Halt @ Honnavara"],
   ["Honnavara Eco Beach","Breakfast","Mirjan Fort","Gokarna Temple & Beach","Karwar Beach","Lunch","INS Warship Armed Force Museum","Return to Honnavara, Night Halt @ Honnavara"],
   ["Fresh up and Breakfast","Journey towards Vibhuthi Falls","Lunch","Yana","Sahasra Linga","Sirsi Marikamba Temple","Dinner, Night Journey towards Bangalore"],
   ["Reach Bangalore"]
  ]
 },
 {
  "name": "North India Tour",
  "duration": "Long tour, ask for dates",
  "nights": 0,
  "region": "North India",
  "weekdaysOnly": false,
  "placesOnly": true,
  "img": "north-india.webp",
  "alt": "Boats and temples on the ghats of Kashi, Varanasi",
  "days": [
   ["Mangalagiri","Vijayawada","Annavaram","Simhachalam","R.K. Beach, Visakhapatnam","Konark Sun Temple","Chandrabhaga Beach","Puri Jagannath Temple","Bhubaneswar Lingaraj Temple"],
   ["Gaya Vishnu Pada","Mangala Gowri Shakti Peetam","Seetharkundu Ghat","Bodh Gaya Thailand Temple","Buddha Statue, Bodhi Vriksha","Kashi Ganga Aarti","Manikarnika Ghat, Harishchandra Ghat","Vishalakshi, Kashi Vishwanath"],
   ["Ayodhya Srirama Mandir","Sarayu River, Hanuman Mandir","Prayagraj Triveni Sangam Snana","Ujjain Mahakala Jyotirlinga","Harsiddhi Mata Shakti Peeth","Shree Kalabhairava","Kali Matha Shakti Peeth, Shipra River & Ghat","Omkareshwar Jyotirlinga"],
   ["Shirdi Sai Baba Darshan","Shani Shingnapur","Pandharpur Vittala Temple","Gajanan Math, Gopalapura","Sakku Bai Mandir","Kaikadi Math, Vishnu Padam"]
  ]
 }
];
