// All page copy from thelampcamp.com, verbatim (typos and all — see AUDIT.md §6).
// Inline markers rendered by <Rich>: **bold**, __italic__, \n = line break.
// Image keys are original WordPress upload paths (served locally from /media).

export const amenityIcons = {
  clubhouse: '2023/01/club-building-1.svg',
  dune: '2023/01/map-1.svg',
  fire: '2023/01/bonfire-1-1.svg',
  kitchen: '2023/01/kitchen-1-1.svg',
  wifi: '2023/01/wifi-1.svg',
  herb: '2023/01/herb-1.svg',
  restrooms: '2023/01/restrooms-1.svg',
  picnic: '2023/01/picnic-1.svg',
};

export const rating = {
  title: 'The Lamp Camp',
  rank: { home: '#1 of 8 campgrounds in Long Beach', tribe: '#1 of 8 campgrounds in Long Beach.' },
  score: '4.5',
  stars: 'Rated 4.5 out of 5',
  bars: [
    { title: 'Location', inner: 'Great Location in Long Beach!' },
    { title: 'Cleanliness', inner: 'Clean And Beautiful!' },
    { title: 'Service', inner: 'Amazing Customer Service' },
    { title: 'Value', inner: 'The Best Campground In Town!' },
  ],
  blurb: {
    home: 'A 30 site oceanside campground with space for tents, RVs, vans and car campers. This location is a dream for those exploring the Pacific Northwest with private access to 28 miles of sandy beach. With renovated bathrooms and a cozy woodfire-heated clubhouse, these grounds are perfect for campers to meet one another and share stories. Come camp at the lamp!',
    tribe: 'A 21 site oceanside campground with space for tents, RVs, vans and car campers. This location is a dream for those exploring the Pacific Northwest with private access to 28 miles of sandy beach. With renovated bathrooms and a cozy woodfire-heated clubhouse, these grounds are perfect for campers to meet one another and share stories. Come camp at the lamp!',
  },
};

export const home = {
  heroVideo: '2023/01/production-ID_5192705.mp4',
  textPath: 'Long Beach, Washington',
  title: 'The Lamp Camp',
  subtitle: 'Is an Oceanside RV Park and Campground',
  intro: 'Nestled between the coastal forest and the dunes of the Pacific. Come enjoy the world’s longest beach and explore all that the Long Beach Peninsula has to offer.',
  book: 'Book Now',
  explore: {
    title: 'Explore The Long Beach Peninsula',
    images: ['2023/01/lamp-camp-2.jpg', '2023/01/lamp-camp-3.jpg'],
    paragraphs: [
      'At The Lamp Camp, we want our guests to meet each other. We have designed the shared spaces at our campground and RV Park to foster creativity, relaxation, and new friendships. Join us for days on the beach and nights around our community fire pit.',
      'The Lamp Camp has 17 RV sites available and 13 dry sites for RV Travelers, Vanlife adventurers and good old-fashioned tent campers.',
    ],
  },
  amenitiesTitle: 'Amenities',
  amenities: [
    { icon: 'clubhouse', title: 'Community Clubhouse', detail: 'with fireplace, game corner, lending library and cozy seating' },
    { icon: 'dune', title: 'Private Dune Path', detail: 'with access to the beach' },
    { icon: 'fire', title: 'Community Fire Pits', detail: 'firewood available for purchase' },
    { icon: 'kitchen', title: 'Community Kitchen', detail: 'with two gas grills & a wood-fired oven' },
    { icon: 'wifi', title: 'Free Wifi' },
    { icon: 'herb', title: 'Community Herb Garden' },
    { icon: 'restrooms', title: 'Newly Renovated Restrooms', detail: 'with hot showers (Deep Cleaned Multiple Times Daily)' },
    { icon: 'picnic', title: 'Picnic Tables at All Sites' },
  ],
  galleryTitle: 'Gallery',
  gallery: ['2023/01/Gallery-1.jpg', '2023/01/Gallery-2.jpg', '2023/01/Gallery-3.jpg', '2023/01/Gallery-4.jpg', '2023/01/Gallery-5.jpg', '2023/01/Gallery-6.jpg'],
  testimonialsTitle: 'Testimonials',
  testimonialsSub: 'Our Happy Clients',
  testimonials: [
    { content: 'I love the clean restrooms!!! There is a community outdoor kitchen and fire pit. The sites are perfect size and it’s so close to the ocean, the trail made it easy to get there. We will definitely be back Good for backpackers', name: 'Michelle Thorin', title: 'Facebook' },
    { content: 'One of my most favorite places to visit. Aaron, the camp host, has always been so helpful in making reservations, getting us information on local activities and/or addressing our camping needs. Such as, firewood, finding the dog wash, availability on the club house or the large group fire pit. Aaron is absolutely the best camp host Ive had the pleasure to work with. I think because of his hospitality we continue to pick Lamp Camp first over other locations. I absolutely love this location. It is ideally located to quickly be at Long Beach or Ocean Park. I can\'t wait to go back again and again!', name: 'Missy Catt', title: 'Facebook' },
    { content: 'We always love the Lamp Camp! Great amenities like hot showers, clean bathrooms, and nice people!', name: 'Sunshine Surface Nelson', title: 'Facebook' },
    { content: 'Beautiful spot every time I go! I usually hit up the LaMp Camp a few times a year and it never disappoints! A+ amenities, wonderful hosts and the people that camp here are always friendly! If you have a dog definitely bring them! Glad they have a second big bathroom and outdoor shower/kitchen closer to the tent sites! Always will recommend this place! Now they just need to sell beer/wine! Then I will never leave!', name: 'Nikolai Alex', title: 'Facebook' },
  ],
  qr: '2024/03/qr.png',
  share: 'Share your incredible journey with us! Inspire others by sharing your positive experiences and incredible stories. Your voice can make a huge difference today.',
};

export const guide = {
  title: 'Guide to The Lamp Camp',
  intro: [
    'We hope to provide a place for people to meet one another, to enjoy the outdoors and to relax on vacation. In order to ensure everyone has a a great experience, we ask that each camper follow a few basic guidelines.',
    'Each day, a camp host will be on duty, however there may be times when we have to step out. Please follow these guidelines, even when hosts are not present.',
    'If you have any questions or concerns, call the camp phone at 360-777-3949.',
  ],
  sections: [
    {
      id: 'arrivals', title: 'ARRIVALS AND DEPARTURES', icon: 'clock',
      blocks: [
        { p: 'Our campsite number is assigned when you make your reservation. Please do not change sites unless specifically approved by a camp host. This will prevent confusion for other campers – especially if we have late arrivals.' },
        { p: '**We are now offering “remote” check-in’s for our guests who wish to have a contactless visit with us. You will receive more information regarding how to check-in remotely prior to your trip.**' },
        { ul: ['1pm check-in', '11am check-out'] },
        { p: 'Please leave a clean site for the next campers. Leaving trash behind will result in a cleaning fee. Please take out what you bring in.' },
      ],
      images: ['2023/01/guide-to-the-lamp-camp-6-1.jpg', '2023/01/guide-to-the-lamp-camp-7-1.jpg'],
    },
    {
      id: 'cancellations', title: 'CANCELLATIONS', icon: 'calendar',
      blocks: [{ p: 'There are no refunds within 7 days of a reservation, weather restrictions included. Should you wish to cancel your reservation more than 7 days prior to your reservation start day, there will be a one-night per site booked deducted from the refund.' }],
    },
    {
      id: 'campsites', title: 'CAMPSITE DETAILS', icon: 'tent',
      blocks: [
        { p: 'Campers at all campsites have access to the amenities throughout the campground including the outdoor kitchen areas, clean, hot showers, beach volleyball court and clubhouse.' },
        { p: 'Each RV campsite has a maximum capacity of 6 campers.' },
        { p: 'RV Sites: The Lamp Camp has 17 full hookup RV sites that can handle RVs up to 38 feet in length. These campsites include:' },
        { p: '**30 AMP power**\n**Water hookup**\n**Sewar hookup**\n\nForest Sites and Dune Sites:' },
        { p: 'Beginning in June of 2021, the Forest and Dune sites will have a newly operating bathhouse and coming later in the summer, a new outdoor kitchen area.' },
        { p: '**8 Total Forest Sites (No Hook Ups)**\n**5 Total Dune Sites (No Hook UPs)**' },
      ],
      images: ['2023/01/guide-to-the-lamp-camp-8-1.jpg', '2023/01/guide-to-the-lamp-camp-9-1.jpg'],
    },
    {
      id: 'dogs', title: 'DOGS', icon: 'dog',
      blocks: [
        { p: 'All non-aggressive dogs are welcome at The Lamp Camp with a maximum of 2 dogs per site. Dogs must remain on a leash and, of course, owners must clean up after their pets.' },
        { p: 'Owners who fail to pick up after their pets will be asked to leave the campground immediately.' },
      ],
    },
    {
      id: 'vehicles', title: 'VEHICLES', icon: 'car',
      blocks: [
        { p: 'The maximum number of vehicles per site is 1 plus 1 trailer.' },
        { p: 'The maximum length of any RV or trailer is 38 feet at our Full Hook Up sites & Forest Sites (__Please see property map above for more details).__ Unfortunately our property cannot accommodate big rigs over 38 feet.' },
        { p: 'Additional parking __may__ be available for $5 per vehicle per night on a first-come, first-served basis. We cannot guarantee parking for extra vehicles.' },
        { p: 'All campers and vehicles must be fully functioning, registered, insured with valid drivers license.' },
        { p: 'Unfortunately, we do not have parking spaces for boats or extra trailers.' },
      ],
      images: ['2023/01/guide-to-the-lamp-camp-10-1.jpg', '2023/01/guide-to-the-lamp-camp-11-1.jpg'],
    },
    {
      id: 'length-of-stay', title: 'LENGTH OF STAY', icon: 'moon',
      blocks: [{ p: 'The Lamp Camp is a vacation destination. As such, the maximum number of nights is 21. Interested in staying the season? Inquire about host opportunities at aaron@thelampcamp .' }],
    },
    {
      id: 'music', title: 'MUSIC AND NOISE', icon: 'music',
      blocks: [
        { p: 'As this is a campground designed for meeting each other, we encourage our campers to enjoy and play music. We do ask that you consider those around you and play music at reasonable levels.' },
        { p: 'After 9pm, we ask that music be turned down to levels only audible within your individual campsite, or played at the campfire.' },
        { p: 'Similarly, we ask that no generators be used after 9pm as it impedes other campers ability to fall asleep to the sound of the ocean.' },
      ],
      images: ['2023/01/guide-to-the-lamp-camp-12-1.jpg', '2023/01/guide-to-the-lamp-camp-13-1.jpg'],
    },
    {
      id: 'swimming', title: 'SWIMMING', icon: 'waves', warning: true,
      blocks: [
        { p: 'Swimming in the ocean is not advised on the Long Beach Peninsula, even on the calmest days' },
        {
          ul: [
            'Lifeguards do not patrol the beach.',
            'The ocean currents are strong and dangerous no matter the time of tide. You cannot swim against these currents.',
            'Wear a life jacket when playing near the water’s edge.',
            'Stay away from logs in the surf or wet sand.',
            'Our average water temperatures range from the mid-40s to the mid-60s. These temperatures can cause hypothermia.\nDo not attempt to rescue someone in the ocean. You will likely become a victim yourself. Call 911 and stay there! Never turn your back on the waves. Sneaker waves are powerful waves that come high up on the beach without warning.',
            'Keep a close eye on your children',
          ],
        },
      ],
    },
    {
      id: 'firepit', title: 'FIREPIT', icon: 'flame',
      blocks: [{ p: 'Our community fire pit is available for all campers to enjoy. Individual firepits are also at every campsite, however use of individual fire pits may be restricted during burn bans as determined by the Pacific County Fire Department. Firewood is available for purchase at the campground.' }],
      images: ['2023/01/guide-to-the-lamp-camp-14-1.jpg'],
    },
  ],
};

export const amenities = {
  title: 'Campground Amenities',
  intro: 'The Lamp Camp is an oceanfront campground in Long Beach, Washington. In keeping with the belief that life should be a balance of adventure and do-nothingness we offer shelter, occasional entertainment, opportunity for learning/doing/making, and direct access to the world’s longest beach. From its spectacular coastline to the vast canopy of stars above, The Lamp Camp provides a camp-cation experience unlike any other. It is a second home to intrepid travelers and wanderers from all corners of the planet.',
  listTitle: 'Amenities',
  // `heading: true` = this item was an H2 on the original page.
  items: [
    { icon: 'clubhouse', title: 'Community Clubhouse', detail: 'fireplace, game corner, lending library and cozy seating', heading: true },
    { icon: 'dune', title: 'Private Dune Path', detail: 'with access to the beach' },
    { icon: 'fire', title: 'Community Fire Pits', detail: 'firewood available for purchase' },
    { icon: 'kitchen', title: 'Community Kitchen', detail: 'with two gas grills & a wood fired oven' },
    { icon: 'wifi', title: 'Free Wifi', heading: true },
    { icon: 'herb', title: 'Community Herb Garden' },
    { icon: 'restrooms', title: 'Newly Renovated Restrooms', detail: 'with hot showers (Deep Cleaned Multiple Times Daily)' },
    { icon: 'picnic', title: 'Picnic Tables at all sites' },
  ],
  headline: { before: 'While staying at ', highlight: 'the Lamp Camp', after: ' enjoy our entirely newly renovated RV Park, equipped with 30 RV and tent campsites. The property also offers several communal spaces for guests – an outdoor kitchen and dining area, a community lounge, outdoor fire pits, lawn games and more.' },
  faq: 'Check out our **FAQ** page for more details.',
  gallery: ['2023/01/Gallery-1-1.jpg', '2023/01/Gallery-2-1.jpg', '2023/01/Gallery-3-1.jpg', '2023/01/Gallery-4-1.jpg', '2023/01/Gallery-5-1.jpg', '2023/01/Gallery-6-1.jpg'],
};

export const siteMap = {
  title: 'Site map',
  image: '2024/03/Lamp-Camp_PROOF-01-approved-8-2-21.jpg',
};

export const visit = {
  title: 'About Long Beach',
  intro: [
    'Welcome to Long Beach, WA! Spend your stay visiting some of our favorite spots, we hope you love this town as much as we do!',
    'Whether you’re looking to walk the beaches of Washington coast, forage for tasty mushrooms, dig for razor clams, check out some local music, or try coastal cuisine – the peninsula has plenty of activities to offer.',
    'When we aren’t at The Lamp Camp, you can generally find us biking the Lewis and Clark Discovery Trail, hiking to one of the peninsula’s famous lighthouses, checking out some local music or playing pickleball down the street at The Lighthouse Resort.',
  ],
  // Sections in original order. `eyebrow`/`sub` are the original template sub-headings.
  sections: [
    {
      id: 'quick-bites', title: 'BEST QUICK BITES', eyebrow: 'Do', sub: 'Places to see, ways to wander, and signature experiences.', logos: true,
      cards: [
        { img: '2023/01/north-beach-tavern-1.png', title: 'North Beach Tavern', text: '**Pizza** – North Beach Tavern. They also have great live music.' },
        { img: '2023/01/the-cove-restaurant-long-beach-1.png', title: 'The Cove Restaurant', text: '**Burgers** – The Cove at the golf course has the best burger in town!' },
        { img: '2023/01/surfer-sands-1.png', title: 'Surfer Sands', text: '**Sandwiches / Cheesesteaks** – Homemade bread daily. Enough said, right?' },
        { img: '2023/01/malai-thai-1.png', title: 'Malai Thai Cafe', text: '**Ethnic Food** – Malai Thai.' },
      ],
    },
    {
      id: 'breakfast', title: 'BEST BREAKFAST', feature: true,
      text: 'The best breakfast comes off the grill at **The Lamp Camp!**',
      images: ['2023/01/best-breakfast-1.jpg', '2023/01/best-breakfast-2-1.jpg'],
    },
    {
      id: 'bars', title: 'BEST bars', eyebrow: 'Do', sub: 'Places to see, ways to wander, and signature experiences.',
      cards: [
        { img: '2023/01/crown-alley-irish-pub-1.jpg', title: 'Sarah’s Rusty Spur', text: 'Good food and a view of the ocean. You’ll likely find townies & spontaneous dance parties here.' },
        { img: '2023/01/long-beach-tavern-1.jpg', title: 'Long Beach Tavern', text: 'Right downtown, super popular for locals and tourists alike. Also good pizza.' },
        { img: '2023/01/north-beach-tavern-2-1.jpg', title: 'The Crown Alley', text: 'The best collection of whisky on the peninsula and lots of live music.' },
        { img: '2023/01/the-pickled-fish-1.jpg', title: 'The Pickled Fish', text: 'Live music every night, along with the best views in town and some delicious house-distilled spirits! Don’t miss out on ordering the Love Warrior Gin' },
      ],
    },
    {
      id: 'brewery', title: 'BEST BREWERY', feature: true,
      text: '**North Jetty Brewing** has great beer and they are friends of ours!',
      images: ['2023/01/brewery-1.jpg', '2023/01/brewery-2-1.jpg'],
    },
    {
      id: 'activities', title: 'ACTIVITIES', eyebrow: 'things to do', sub: 'Places to see, ways to wander, and signature experiences.',
      cards: [
        { img: '2023/01/golf-course-1.jpg', title: 'Golfing', text: '**The Peninsula Golf Course** is a little 9 hole spot down the street from The Lamp Camp.' },
        { img: '2023/01/biking-1.jpg', title: 'Biking', text: '**The Discovery Trail** is incredible, you can rent bikes downtown at Beachin’ Bicycles or Long Beach Bicycles.' },
        { img: '2023/01/pickeball-1.jpg', title: 'Pickleball', text: 'The **Lighthouse Resort** offers discounts for Lamp Camp guests!' },
        { img: '2023/01/lighthouse-1.jpg', title: 'Lighthouses', text: '**The Cape Disappointment Lighthouse** or the North Head Lighthouse, which has been undergoing renovations and will resume public tours starting August 22, 2019.' },
      ],
    },
    {
      id: 'museums', title: 'MUSEUMS', eyebrow: 'things to do', sub: 'Places to see, ways to wander, and signature experiences.',
      cards: [
        { img: '2023/01/museums-1-1.jpg', title: 'The Lewis and Clark Museum', text: 'Learn about the westward journey of the Lewis and Clark Expedition.' },
        { img: '2023/01/museums-2-1.jpg', title: 'Marsh’s Free \nMuseum', text: 'Is a Long Beach staple that has been around for 100+ years. They have taxidermies and oddities all over the walls, with souvenirs scattered throughout the store. We love it! Be sure to check out Jake the Alligator Man.' },
        { img: '2023/01/museums-3-1.jpg', title: 'World Kite \nMuseum', text: 'Home of the Washington State International Kite Festival | Aug. 19th – Aug. 25th' },
      ],
    },
  ],
  events: {
    title: 'Events',
    intro: 'The peninsula has a wide range of events and festivals throughout the year. Here are a few of our favorites:',
    list: [
      { label: 'The Washington State International Kite Festival', href: 'http://kitefestival.com/events/wa-state-intl-kite-festival/' },
      { label: 'Jake The Alligator Man’s Birthday Celebration', href: 'http://jakethealligatorman.com/' },
      { label: 'The Razor Clam Festival', href: 'http://longbeachrazorclamfestival.com/' },
      { label: 'Rod Run to the End of the World', href: 'http://www.beachbarons.com/' },
      { label: 'Coastal Celtic Music Festival', href: 'https://www.visitlongbeachpeninsula.com/event/coastal-celtic-music-festival/https://www.visitlongbeachpeninsula.com/event/coastal-celtic-music-festival/' },
      { label: 'Sandsations', href: 'http://sandsationslongbeach.com/', after: ' Sand Castle Sculpting Competition' },
      { label: 'Northwest Garlic Festival', href: 'https://www.nwgarlicfestival.org/' },
    ],
    images: ['2023/01/events-1-1.jpg', '2023/01/events-2-1.jpg'],
  },
};

export const partners = {
  title: 'Partners',
  sections: [
    {
      title: 'RV & Van Rentals',
      paragraphs: [
        'One of the questions we get asked most often is whether we have trailers, RVs or vans for guests to rent. While we don’t rent out any of these rigs ourselves, we have friends who do!',
        'Big Paw Tours: Mark at Big Paw Tours has a range of camper experiences. Ask him about options for catered meal packages to go along with the rentals. This is a perfect option for anyone looking for a ready-made camping experience.',
      ],
      image: '2023/01/partners-1.jpg',
    },
    {
      title: 'Pickleball',
      paragraphs: [
        'Switch up your game to enjoy a round of Pickelball during your visit to the The Lamp Camp! This facility’s tennis courts double as pickleball courts, making it easy to pick up the sport or host an upcoming tournament. As a Lamp Camp guest, enjoy a discounted rate of – $2. Don’t have a racquet? No problem! Guests can rent specific pickleball racquets at the center’s front desk.',
        'Indoor Courts (noon – 2 pm) – The Lighthouse Resort\nOutdoor Courts (9 am – noon) – Ocean Park Pickleball',
      ],
      image: '2023/01/partners-2-1.jpg',
    },
  ],
};

export const tribe = {
  title: 'our tribe',
  paragraphs: ['Still unsure about camping at The Lamp? Check out what people are saying about us!'],
  ambassador: { before: 'Interested in joining our “Lamp Camp Ambassadors” Program? Fill out our ', link: 'Inquiry Form', href: 'https://thelampcamp.com/?page_id=521', after: ' today!' },
  testimonial: {
    content: 'The Best Campground In Town! The Lamp Camp was one of the best camp grounds I have ever stayed at. The location is perfect, with just a little stroll to the beach. The hosts are extremely friendly and make sure to tell you good morning or ask how your stay is going so far. The amenities are top notch as well! I am looking forward to coming back when the community fire pit and clubhouse are back open!!',
    name: 'Sarah C',
    img: '2023/01/lighthouse-1.jpg',
  },
};

export const contactPage = {
  hello: 'Hello 🙂',
  title: 'Contact Us!',
  text: 'Online reservations are live! If you have questions or require assistance please call us at 360-777-3949. We will be happy to answer any questions or make a reservation for your stay.',
  info: [
    { label: 'Address', value: '5301 Pacific Way, Long Beach, WA, 98631' },
    { label: 'Phone', value: '(360) 777-3949', href: 'tel:+13607773949' },
    { label: 'Email', value: 'david@thelampcamp.com', href: 'mailto:david@thelampcamp.com' },
  ],
  form: { name: 'Name', email: 'Email', message: 'Message', submit: 'Send' },
};

export const host = {
  title: 'Host Opportunities',
  text: {
    before: 'The Lamp Camp is looking for energetic, laid back host or host couple to come have some fun on the Long Beach Washington coast. The Lamp Camp is needing a host or host couple to help 3 to 4 days a week in the daily care and some very light maintenance of the camp. Must be good with people, able to trouble shoot, and take reservations, and work a computer. Enjoy a full hook-up RV site with all utilities paid for, a laid back work environment, and a monthly salary. If you are interested or have any questions you can email me at ',
    email: 'david@thelampcamp.com',
    after: ' or call us at (360) 777-3949.',
  },
  // WPForms "Host Opportunities" application, field for field.
  steps: [
    {
      title: 'Personal Information',
      fields: [
        { name: 'Full Name', label: 'Full Name', required: true, placeholder: 'e.g., Jane Doe', autoComplete: 'name' },
        { name: 'Phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
        { name: 'Date of Birth', label: 'Date of Birth', type: 'date', required: true, placeholder: 'MM/DD/YY', autoComplete: 'bday' },
        { name: 'Email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
        { group: 'Address', required: true, fields: [
          { name: 'Address Line 1', label: 'Address Line 1', autoComplete: 'address-line1', required: true, wide: true },
          { name: 'Address Line 2', label: 'Address Line 2', autoComplete: 'address-line2', wide: true },
          { name: 'City', label: 'City', autoComplete: 'address-level2', required: true },
          { name: 'State / Province / Region', label: 'State / Province / Region', autoComplete: 'address-level1', required: true },
          { name: 'Postal Code', label: 'Postal Code', autoComplete: 'postal-code', required: true },
          { name: 'Country', label: 'Country', type: 'country', autoComplete: 'country-name', required: true },
        ] },
      ],
    },
    {
      title: 'Employment and Education',
      fields: [
        { name: 'Current Organization', label: 'Current Organization', required: true, placeholder: 'e.g., ABC Corporation' },
        { name: 'Employment Start Date', label: 'Employment Start Date', type: 'date', required: true, placeholder: 'MM/DD/YY' },
        { name: 'Degree/Diploma', label: 'Degree/Diploma', required: true, placeholder: 'e.g., Bachelor\'s Degree' },
        { name: 'Professional Certifications', label: 'Professional Certifications', required: true, placeholder: 'e.g., None' },
        { name: 'Job Title', label: 'Job Title', required: true, placeholder: 'e.g., Sales Associate' },
        { name: 'Reason for Leaving', label: 'Reason for Leaving', required: true, placeholder: 'e.g., Relocating to a different city' },
        { name: 'School Name', label: 'School Name', required: true, placeholder: 'e.g., XYZ University' },
        { name: 'Relevant Training or Courses', label: 'Relevant Training or Courses', required: true, placeholder: 'e.g., Completed Sales Training Workshop' },
        { name: 'Job Responsibilities and Achievements', label: 'Job Responsibilities and Achievements', type: 'textarea', required: true, placeholder: 'e.g., Managed customer inquiries, achieved 20% sales growth.', wide: true },
        { name: 'resume', label: 'Attach Resume/CV', type: 'file', required: true },
        { name: 'cover_letter', label: 'Attach Cover Letter', type: 'file', required: true },
      ],
    },
    {
      title: 'Availability and Work Preferences',
      fields: [
        { name: 'Desired Position', label: 'Desired Position', required: true, placeholder: 'e.g., Sales Manager' },
        { name: 'Preferred Work Schedule', label: 'Preferred Work Schedule', required: true, placeholder: 'e.g., Monday to Friday, 9 am to 5 pm' },
        { name: 'Availability to Start', label: 'Availability to Start', required: true, placeholder: 'e.g., Immediately' },
        { name: 'Salary Expectations', label: 'Salary Expectations', required: true, placeholder: 'e.g., $50,000 per year' },
      ],
    },
    {
      title: 'References',
      fields: [
        { name: 'Reference 1 Name', label: 'Reference 1 Name', placeholder: 'e.g., Jane Smith' },
        { name: 'Reference 2 Name', label: 'Reference 2 Name', placeholder: 'e.g., Mark Johnson' },
        { name: 'Reference 1 Relationship', label: 'Relationship', placeholder: 'e.g., Sales Manager' },
        { name: 'Reference 2 Relationship', label: 'Relationship', placeholder: 'e.g., Former Colleague' },
        { name: 'Reference 1 Contact Information', label: 'Contact Information', type: 'tel' },
        { name: 'Reference 2 Contact Information', label: 'Contact Information', type: 'tel' },
      ],
    },
    {
      title: 'Consent and Agreement',
      fields: [
        { name: 'Legally authorized to work', label: 'Are you legally authorized to work in the country?', type: 'yesno', required: true, wide: true },
        { name: 'Agrees to terms', label: 'Do you agree to the terms and conditions of employment', type: 'yesno', required: true, wide: true },
        { name: 'Felony conviction', label: 'Have you ever been convicted of a felony?', type: 'yesno', required: true, wide: true },
        { name: 'Authorizes background check', label: 'Do you authorize a background check as part of the employment?', type: 'yesno', required: true, wide: true },
        { name: 'Date of Application', label: 'Date of Application', type: 'date', required: true },
      ],
    },
  ],
  submit: 'Submit',
};
