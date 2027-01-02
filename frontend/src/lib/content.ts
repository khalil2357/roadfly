import type { ImgKey } from "./img";

export const bdt = (n: number) => `৳ ${Math.round(n).toLocaleString("en-US")}`;

export const bdCities = ["Dhaka", "Chattogram", "Sylhet", "Cox's Bazar", "Rajshahi", "Khulna", "Barishal", "Rangpur", "Bogura", "Comilla"];

/* ---------- Hotels ---------- */
export type Hotel = {
  id: string; name: string; city: string; country: string; img: ImgKey; stars: number; rating: number;
  reviews: number; price: number; amenities: string[]; desc: string;
};
export const hotels: Hotel[] = [
  { id: "sea-pearl-coxs-bazar", name: "Sea Pearl Beach Resort", city: "Cox's Bazar", country: "Bangladesh", img: "pool", stars: 5, rating: 4.6, reviews: 1284, price: 14500, amenities: ["Beachfront", "Pool", "Free breakfast", "Wi-Fi", "Spa"], desc: "A beachfront resort on the world's longest natural sea beach, with sea-view rooms, a lagoon pool and a full-service spa." },
  { id: "grand-dhaka-suites", name: "Grand Dhaka Suites", city: "Dhaka", country: "Bangladesh", img: "hotel3", stars: 5, rating: 4.5, reviews: 2210, price: 11800, amenities: ["Airport pickup", "Pool", "Gym", "Wi-Fi", "Restaurant"], desc: "Modern suites in the heart of Gulshan, minutes from business districts and shopping, with rooftop dining." },
  { id: "tea-valley-sylhet", name: "Tea Valley Retreat", city: "Sylhet", country: "Bangladesh", img: "hotel1", stars: 4, rating: 4.4, reviews: 642, price: 7200, amenities: ["Garden", "Free breakfast", "Wi-Fi", "Parking"], desc: "Wooden villas surrounded by tea gardens, a calm base for Ratargul, Jaflong and Lalakhal day trips." },
  { id: "marina-bay-dubai", name: "Marina Bay Hotel Dubai", city: "Dubai", country: "UAE", img: "hotel2", stars: 5, rating: 4.7, reviews: 3920, price: 24800, amenities: ["Infinity pool", "Gym", "Wi-Fi", "Airport shuttle", "Breakfast"], desc: "Skyline views, a rooftop infinity pool and a short metro ride to Burj Khalifa and Dubai Mall." },
  { id: "riverside-bangkok", name: "Riverside Bangkok Hotel", city: "Bangkok", country: "Thailand", img: "hotel4", stars: 4, rating: 4.3, reviews: 1870, price: 8900, amenities: ["River view", "Pool", "Free breakfast", "Wi-Fi"], desc: "Relaxed riverside stay with easy boat access to temples, markets and the Skytrain." },
  { id: "klcc-view-kl", name: "KLCC View Hotel", city: "Kuala Lumpur", country: "Malaysia", img: "resort", stars: 5, rating: 4.6, reviews: 2540, price: 13200, amenities: ["Twin Towers view", "Pool", "Gym", "Breakfast"], desc: "Rooms facing the Petronas Towers with direct mall access and an award-winning breakfast." },
  { id: "bosphorus-istanbul", name: "Bosphorus Palace", city: "Istanbul", country: "Turkey", img: "hotel3", stars: 5, rating: 4.8, reviews: 3105, price: 19600, amenities: ["Bosphorus view", "Hammam", "Breakfast", "Wi-Fi"], desc: "Ottoman-inspired luxury on the Bosphorus, steps from the Blue Mosque and Grand Bazaar." },
  { id: "lagoon-villas-maldives", name: "Lagoon Water Villas", city: "Maldives", country: "Maldives", img: "maldives", stars: 5, rating: 4.9, reviews: 980, price: 58000, amenities: ["Overwater villa", "Private pool", "All meals", "Snorkelling"], desc: "Overwater villas with glass floors, house reef snorkelling and sunset dining on the lagoon." },
];

/* ---------- Bus ---------- */
export const busOperators = [
  { name: "Hanif Enterprise", type: "AC Sleeper", color: "#0b63e5", rating: 4.5, coach: "Scania K410", amenities: ["AC", "Blanket", "Water", "Charging"] },
  { name: "Shyamoli Paribahan", type: "AC Business", color: "#0a7a3d", rating: 4.3, coach: "Hyundai Universe", amenities: ["AC", "Water", "Charging"] },
  { name: "Green Line", type: "AC Sleeper", color: "#15803d", rating: 4.7, coach: "Volvo B11R", amenities: ["AC", "Blanket", "Snacks", "Wi-Fi", "Charging"] },
  { name: "Ena Transport", type: "AC Economy", color: "#c8102e", rating: 4.2, coach: "Hino AK1J", amenities: ["AC", "Water"] },
  { name: "Soudia Paribahan", type: "Non-AC", color: "#6d28d9", rating: 3.9, coach: "Ashok Leyland", amenities: ["Fan", "Water"] },
  { name: "S.R. Travels", type: "AC Business", color: "#b45309", rating: 4.4, coach: "Hyundai Universe", amenities: ["AC", "Water", "Charging"] },
  { name: "Saintmartin Hyundai", type: "AC Sleeper", color: "#0e7490", rating: 4.6, coach: "Hyundai Universe Noble", amenities: ["AC", "Blanket", "Snacks", "Charging"] },
  { name: "Desh Travels", type: "AC Economy", color: "#be185d", rating: 4.1, coach: "Hino RN8J", amenities: ["AC", "Water"] },
  { name: "Shohagh Paribahan", type: "AC Business", color: "#1d4ed8", rating: 4.3, coach: "Scania K360", amenities: ["AC", "Water", "Snacks"] },
  { name: "Eagle Paribahan", type: "Non-AC", color: "#4d7c0f", rating: 3.8, coach: "Tata LP", amenities: ["Fan"] },
];

export const busCounters: Record<string, string[]> = {
  Dhaka: ["Kalabagan", "Arambagh", "Sayedabad", "Gabtoli", "Mohakhali", "Abdullahpur"],
  Chattogram: ["Dampara", "GEC Circle", "Oxygen", "Alankar"],
  Sylhet: ["Kadamtali", "Humayun Rashid Chattar", "Subhanighat"],
  "Cox's Bazar": ["Kolatoli", "Dolphin Mor", "Sugandha Point"],
  Rajshahi: ["Shiroil", "Railgate", "Naodapara"],
  Khulna: ["Sonadanga", "Royal Mor", "Fulbarigate"],
  Barishal: ["Natullabad", "Rupatali"],
  Rangpur: ["Kamarpara", "Modern Mor"],
  Bogura: ["Thanthania", "Charmatha"],
  Comilla: ["Kandirpar", "Poduar Bazar"],
};

/* ---------- eSIM ---------- */
export const esim = [
  { country: "Thailand", flag: "🇹🇭", plans: [["1 GB", 7, 450], ["3 GB", 15, 950], ["10 GB", 30, 2100]] },
  { country: "Malaysia", flag: "🇲🇾", plans: [["1 GB", 7, 420], ["3 GB", 15, 900], ["10 GB", 30, 2000]] },
  { country: "UAE", flag: "🇦🇪", plans: [["1 GB", 7, 650], ["3 GB", 15, 1450], ["10 GB", 30, 3200]] },
  { country: "Turkey", flag: "🇹🇷", plans: [["1 GB", 7, 600], ["3 GB", 15, 1300], ["10 GB", 30, 2900]] },
  { country: "Saudi Arabia", flag: "🇸🇦", plans: [["2 GB", 7, 750], ["5 GB", 15, 1500], ["15 GB", 30, 3400]] },
  { country: "Singapore", flag: "🇸🇬", plans: [["1 GB", 7, 480], ["3 GB", 15, 980], ["10 GB", 30, 2200]] },
  { country: "India", flag: "🇮🇳", plans: [["1 GB", 7, 380], ["3 GB", 15, 800], ["10 GB", 30, 1800]] },
  { country: "United Kingdom", flag: "🇬🇧", plans: [["1 GB", 7, 700], ["3 GB", 15, 1600], ["10 GB", 30, 3500]] },
  { country: "Europe (30+ countries)", flag: "🇪🇺", plans: [["3 GB", 15, 1700], ["5 GB", 30, 2600], ["20 GB", 30, 5200]] },
] as { country: string; flag: string; plans: [string, number, number][] }[];

/* ---------- Hajj / Umrah / Holidays ---------- */
export type Pkg = {
  slug: string; title: string; kind: "Hajj" | "Umrah" | "Holiday"; dest: string; img: ImgKey; days: number; price: number;
  hotel?: string; airline?: string; highlights: string[]; itinerary: [string, string][]; includes: string[]; excludes: string[];
};
const umrahItin: [string, string][] = [
  ["Day 1", "Departure from Dhaka, arrival at Jeddah, transfer to Makkah hotel."],
  ["Day 2-5", "Perform Umrah with guided rituals, daily prayers at Masjid al-Haram."],
  ["Day 6", "Ziyarat of Makkah: Jabal al-Nur, Mina, Arafat and Muzdalifah."],
  ["Day 7", "Transfer to Madinah by high-speed train."],
  ["Day 8-9", "Prayers at Masjid an-Nabawi, Rawdah visit and Madinah ziyarat."],
  ["Final day", "Transfer to airport and flight back to Dhaka."],
];
const commonIncl = ["Return air ticket", "Visa processing", "Hotel accommodation", "Airport transfers", "Guided ziyarat", "Experienced religious guide"];
const commonExcl = ["Personal expenses", "Laundry", "Additional meals", "Travel insurance"];
export const packages: Pkg[] = [
  { slug: "hajj-premium-2027", title: "Hajj Premium Package 2027", kind: "Hajj", dest: "Makkah & Madinah", img: "kaaba", days: 40, price: 1250000, hotel: "5★ within 300m of Haram", airline: "Saudia Direct", highlights: ["Closest hotels to Haram", "Private AC tents in Mina", "Dedicated Mualim team", "Full board meals"], itinerary: [["Week 1", "Arrival in Madinah, Rawdah visits and ziyarat."], ["Week 2", "Transfer to Makkah, Umrah on arrival."], ["Hajj days", "Mina, Arafat, Muzdalifah, Jamarat with guided support."], ["Final week", "Tawaf al-Wida and return flight."]], includes: [...commonIncl, "Mina & Arafat tents", "Full board"], excludes: commonExcl },
  { slug: "hajj-economy-2027", title: "Hajj Economy Package 2027", kind: "Hajj", dest: "Makkah & Madinah", img: "kaabaDoor", days: 35, price: 850000, hotel: "4★ within 1.2km of Haram", airline: "Biman Bangladesh", highlights: ["Shuttle to Haram", "Shared tents", "Group guide", "Breakfast & dinner"], itinerary: [["Week 1", "Arrival in Makkah, Umrah."], ["Week 2", "Madinah visit and ziyarat."], ["Hajj days", "Mina, Arafat, Muzdalifah, Jamarat."], ["Final days", "Return to Dhaka."]], includes: [...commonIncl, "Shuttle bus"], excludes: commonExcl },
  { slug: "umrah-9-days-standard", title: "Umrah Standard – 9 Days", kind: "Umrah", dest: "Makkah & Madinah", img: "nabawi", days: 9, price: 165000, hotel: "4★ near Haram", airline: "Saudia / Biman", highlights: ["4 nights Makkah + 4 nights Madinah", "Breakfast included", "Guided ziyarat", "Visa included"], itinerary: umrahItin, includes: commonIncl, excludes: commonExcl },
  { slug: "umrah-14-days-premium", title: "Umrah Premium – 14 Days", kind: "Umrah", dest: "Makkah & Madinah", img: "kaaba", days: 14, price: 265000, hotel: "5★ Haram view", airline: "Emirates / Saudia", highlights: ["Haram-view rooms", "Full board meals", "Private transport", "Personal guide"], itinerary: umrahItin, includes: [...commonIncl, "Full board"], excludes: commonExcl },
  { slug: "umrah-ramadan-special", title: "Ramadan Umrah Special – 15 Days", kind: "Umrah", dest: "Makkah & Madinah", img: "kaabaDoor", days: 15, price: 310000, hotel: "5★ adjoining Haram", airline: "Saudia Direct", highlights: ["Last 10 nights in Makkah", "Iftar & Suhoor included", "Taraweeh guidance", "Premium transfers"], itinerary: umrahItin, includes: [...commonIncl, "Iftar & Suhoor"], excludes: commonExcl },
  { slug: "maldives-escape", title: "Maldives Island Escape", kind: "Holiday", dest: "Maldives", img: "maldives", days: 5, price: 135000, hotel: "5★ water villa", airline: "Biman / US-Bangla", highlights: ["Overwater villa", "Seaplane transfer", "Snorkelling trip", "Sunset cruise"], itinerary: [["Day 1", "Arrive in Malé, speedboat to resort."], ["Day 2-3", "Snorkelling, diving, beach leisure."], ["Day 4", "Sunset dolphin cruise and candle-lit dinner."], ["Day 5", "Transfer to airport, return flight."]], includes: ["Return flights", "Resort stay with breakfast", "Airport transfers", "Sunset cruise"], excludes: ["Lunch & dinner", "Visa (free on arrival)", "Personal expenses"] },
  { slug: "dubai-discovery", title: "Dubai Discovery", kind: "Holiday", dest: "Dubai, UAE", img: "burj", days: 5, price: 98000, hotel: "4★ city hotel", airline: "Emirates / Fly Dubai", highlights: ["Burj Khalifa At The Top", "Desert safari with BBQ dinner", "Dhow cruise dinner", "Dubai Mall & Gold Souk"], itinerary: [["Day 1", "Arrival and city orientation tour."], ["Day 2", "Burj Khalifa and Dubai Mall, fountain show."], ["Day 3", "Desert safari with dinner."], ["Day 4", "Dhow cruise, shopping."], ["Day 5", "Departure."]], includes: ["Return flights", "Hotel with breakfast", "Transfers", "Listed tours"], excludes: ["UAE visa fee", "Lunch & dinner", "Personal expenses"] },
  { slug: "bangkok-pattaya", title: "Bangkok & Pattaya Getaway", kind: "Holiday", dest: "Thailand", img: "thailand", days: 6, price: 72000, hotel: "4★ hotels", airline: "Thai / US-Bangla", highlights: ["Grand Palace & Wat Arun", "Coral Island tour", "Floating market", "Alcazar cabaret show"], itinerary: [["Day 1", "Arrive Bangkok, hotel check-in."], ["Day 2", "Temples and Chao Phraya cruise."], ["Day 3", "Transfer to Pattaya, Coral Island."], ["Day 4", "Free day and shows."], ["Day 5", "Return to Bangkok, shopping."], ["Day 6", "Departure."]], includes: ["Return flights", "Hotels with breakfast", "Transfers", "Island tour"], excludes: ["Visa fee", "Lunch & dinner"] },
  { slug: "kuala-lumpur-langkawi", title: "Kuala Lumpur & Langkawi", kind: "Holiday", dest: "Malaysia", img: "malaysia", days: 6, price: 78000, hotel: "4★ hotels", airline: "Malaysia Airlines / Batik", highlights: ["Petronas Towers", "Langkawi sky bridge", "Island hopping", "Batu Caves"], itinerary: [["Day 1", "Arrive in Kuala Lumpur."], ["Day 2", "City tour and Petronas Towers."], ["Day 3", "Fly to Langkawi, cable car."], ["Day 4", "Island hopping."], ["Day 5", "Return to KL, shopping."], ["Day 6", "Departure."]], includes: ["Return flights", "Hotels with breakfast", "Domestic flight", "Tours"], excludes: ["Visa fee", "Meals"] },
  { slug: "istanbul-cappadocia", title: "Istanbul & Cappadocia", kind: "Holiday", dest: "Turkey", img: "turkey", days: 7, price: 168000, hotel: "4-5★ hotels", airline: "Turkish Airlines", highlights: ["Hot-air balloon flight", "Blue Mosque & Hagia Sophia", "Bosphorus cruise", "Cave hotel night"], itinerary: [["Day 1", "Arrive Istanbul."], ["Day 2", "Old city tour."], ["Day 3", "Bosphorus cruise, bazaar."], ["Day 4", "Fly to Cappadocia."], ["Day 5", "Balloon ride and valley tour."], ["Day 6", "Return to Istanbul."], ["Day 7", "Departure."]], includes: ["Return flights", "Hotels with breakfast", "Domestic flight", "Tours"], excludes: ["Visa fee", "Balloon ride (optional)"] },
  { slug: "coxs-bazar-getaway", title: "Cox's Bazar Beach Getaway", kind: "Holiday", dest: "Cox's Bazar, Bangladesh", img: "beach", days: 3, price: 18500, hotel: "4★ sea-view", airline: "Domestic flight", highlights: ["Sea-view room", "Inani & Himchari tour", "Sunset at Laboni", "Seafood dinner"], itinerary: [["Day 1", "Flight to Cox's Bazar, check-in, beach."], ["Day 2", "Marine Drive, Himchari, Inani."], ["Day 3", "Breakfast, flight back."]], includes: ["Return domestic flight", "Hotel with breakfast", "Transfers"], excludes: ["Lunch & dinner"] },
  { slug: "singapore-city-break", title: "Singapore City Break", kind: "Holiday", dest: "Singapore", img: "singapore", days: 5, price: 105000, hotel: "4★ city hotel", airline: "Singapore / Biman", highlights: ["Gardens by the Bay", "Sentosa island", "Night Safari", "Marina Bay light show"], itinerary: [["Day 1", "Arrival and Marina Bay walk."], ["Day 2", "Gardens by the Bay."], ["Day 3", "Sentosa and Universal Studios."], ["Day 4", "Night Safari."], ["Day 5", "Departure."]], includes: ["Return flights", "Hotel with breakfast", "Transfers"], excludes: ["Visa fee", "Attraction tickets"] },
];

/* ---------- Visa ---------- */
export const visas = [
  { country: "Thailand", flag: "🇹🇭", type: "Tourist (30 days)", days: "5-7 working days", fee: 6500 },
  { country: "Malaysia", flag: "🇲🇾", type: "eVisa (30 days)", days: "7-10 working days", fee: 7500 },
  { country: "Singapore", flag: "🇸🇬", type: "Tourist (30 days)", days: "5-7 working days", fee: 9500 },
  { country: "UAE", flag: "🇦🇪", type: "Tourist (30 days)", days: "3-5 working days", fee: 14000 },
  { country: "Turkey", flag: "🇹🇷", type: "eVisa (30 days)", days: "3-5 working days", fee: 8000 },
  { country: "United Kingdom", flag: "🇬🇧", type: "Standard Visitor", days: "3-4 weeks", fee: 32000 },
  { country: "Schengen (Europe)", flag: "🇪🇺", type: "Short stay (90 days)", days: "15-30 days", fee: 28000 },
  { country: "India", flag: "🇮🇳", type: "Tourist eVisa", days: "5-7 working days", fee: 6000 },
  { country: "Saudi Arabia", flag: "🇸🇦", type: "Umrah / Tourist", days: "3-5 working days", fee: 12000 },
  { country: "China", flag: "🇨🇳", type: "Tourist (L)", days: "7-10 working days", fee: 9500 },
];
export const visaDocs = ["Passport valid for 6+ months with 2 blank pages", "Recent passport-size photograph (white background)", "Bank statement (last 6 months)", "NID / Birth certificate copy", "Flight and hotel booking", "Trade licence or employment letter"];

/* ---------- Offers ---------- */
export const offers = [
  { title: "Flat 8% off on international flights", code: "ROADFLY8", desc: "Valid on all international one-way and round-trip bookings. Max discount ৳ 4,000.", img: "plane" as ImgKey, tag: "Flights", until: "31 Mar 2027" },
  { title: "Up to 30% off on hotels", code: "STAY30", desc: "Book 4 and 5-star hotels in Bangladesh and abroad and save big on weekend stays.", img: "hotel2" as ImgKey, tag: "Hotels", until: "28 Feb 2027" },
  { title: "Umrah early-bird ৳ 10,000 off", code: "UMRAH10K", desc: "Reserve your Umrah package 60 days ahead and get instant savings.", img: "kaaba" as ImgKey, tag: "Umrah", until: "30 Apr 2027" },
  { title: "Bus tickets – 10% instant discount", code: "BUS10", desc: "Travel intercity with Hanif, Shyamoli, Ena and more. Discount up to ৳ 200 per ticket.", img: "bus" as ImgKey, tag: "Bus", until: "31 Jan 2027" },
  { title: "Free eSIM data on international flights", code: "ESIMFREE", desc: "Get a free 1 GB eSIM on selected destinations with every round-trip flight booking.", img: "phone" as ImgKey, tag: "eSIM", until: "31 May 2027" },
  { title: "Honeymoon packages from ৳ 55,000", code: "LOVEBIRDS", desc: "Romantic Maldives, Bali and Cox's Bazar packages with candle-lit dinners.", img: "bali" as ImgKey, tag: "Holidays", until: "30 Jun 2027" },
];

/* ---------- Blog ---------- */
export const posts = [
  { slug: "umrah-checklist", title: "Umrah checklist: everything to pack and prepare", excerpt: "From documents and vaccinations to what to wear, a practical list for first-time Umrah pilgrims.", img: "kaabaDoor" as ImgKey, date: "12 Dec 2026", tag: "Umrah", body: ["Preparing for Umrah goes smoothly when documents and health requirements are sorted early. Start with a passport valid for at least six months, your visa, vaccination certificates and return tickets.", "Pack lightweight, modest clothing, unscented toiletries, comfortable walking sandals and a small prayer mat. Men need two sets of ihram cloth; women should carry modest, loose clothing.", "Download offline maps, save your hotel addresses in Arabic and English, and keep emergency contacts handy. Stay hydrated and plan rest between Tawaf and Sa'i."] },
  { slug: "cheap-flight-tips", title: "10 ways to find cheaper flights from Dhaka", excerpt: "Flexible dates, midweek departures and the right booking window can save thousands of taka.", img: "plane" as ImgKey, date: "28 Nov 2026", tag: "Flights", body: ["Prices move every day. Tuesdays and Wednesdays are often cheaper than weekends, and early-morning or late-night flights are usually less expensive.", "Book international flights 6 to 10 weeks ahead, compare nearby airports, and look at one-stop itineraries which can cost far less than non-stop flights.", "Set a fare alert, use your card and wallet offers, and always check baggage rules before choosing the lowest fare."] },
  { slug: "thailand-first-timer", title: "Thailand for first-timers: a 6-day plan", excerpt: "Temples in Bangkok, beaches in Pattaya and what to eat along the way.", img: "thailand" as ImgKey, date: "15 Nov 2026", tag: "Holidays", body: ["Spend two days in Bangkok for the Grand Palace, Wat Arun and the river markets. Use the Skytrain to avoid traffic.", "Head to Pattaya for the Coral Island boat trip and walking street, then return for shopping at Chatuchak.", "Carry some cash for street food, download a ride-hailing app and buy a Thai eSIM before you land."] },
  { slug: "visa-tips", title: "Visa application tips that avoid rejection", excerpt: "Clear bank statements, a consistent itinerary and complete documents make all the difference.", img: "airport" as ImgKey, date: "02 Nov 2026", tag: "Visa", body: ["Most refusals come from incomplete or inconsistent documents. Make sure names, dates and amounts match across every paper.", "Show stable income and travel history, include a realistic itinerary and keep bookings refundable until the visa is granted.", "Apply early, and never submit documents you cannot prove."] },
  { slug: "maldives-on-a-budget", title: "Maldives without breaking the bank", excerpt: "Guesthouses, local islands and smart timing bring the Maldives within reach.", img: "maldives" as ImgKey, date: "18 Oct 2026", tag: "Holidays", body: ["Local-island guesthouses cost a fraction of resorts and still offer turquoise water, snorkelling and friendly hosts.", "Travel in the shoulder season, use public ferries instead of seaplanes and pick half-board plans.", "Book early; transfers and tours are easier to arrange through a single package."] },
  { slug: "esim-vs-roaming", title: "eSIM vs roaming: which saves more?", excerpt: "How an eSIM works, which phones support it and how much you can save abroad.", img: "phone" as ImgKey, date: "05 Oct 2026", tag: "eSIM", body: ["An eSIM is a digital SIM you install by scanning a QR code, so you land with data already working.", "Compared with daily roaming packs it is usually 60-80% cheaper. Check that your phone is unlocked and supports eSIM.", "Keep your home SIM active for calls and OTPs while using the eSIM for data."] },
];

/* ---------- FAQ ---------- */
export const faqs: { cat: string; items: [string, string][] }[] = [
  { cat: "Flights", items: [["How do I book a flight?", "Choose your route and dates on the home page, pick a flight, enter traveller details and confirm payment. Your e-ticket is emailed instantly."], ["Can I cancel or change my ticket?", "Yes. Cancellation and change rules depend on the airline fare. You can see them on the flight details page and raise a request from Manage Booking."], ["When do I get my e-ticket?", "Usually within minutes. In rare cases it can take up to 2 hours while the airline confirms."]] },
  { cat: "Payments & Refunds", items: [["Which payment methods are accepted?", "Visa, Mastercard, bKash, Nagad, Rocket, internet banking and selected EMI options."], ["How long do refunds take?", "Refunds are processed within 7-14 working days after the airline or hotel approves the cancellation."]] },
  { cat: "Hotels & Holidays", items: [["Is breakfast included?", "It is shown on every room plan. Look for the 'Free breakfast' tag."], ["Can I customise a holiday package?", "Yes. Contact our team and we will adjust hotels, tours and dates to suit your budget."]] },
  { cat: "Hajj, Umrah & Visa", items: [["Are Hajj packages government-approved?", "All Hajj packages are operated with licensed Hajj agencies in line with current government rules."], ["How long does visa processing take?", "Most tourist visas take 3 to 10 working days; UK and Schengen take longer. See the Visa page for each country."]] },
];

/* ---------- Testimonials ---------- */
export const testimonials = [
  { name: "Rahim Uddin", role: "Business traveller, Dhaka", img: "man" as ImgKey, text: "Booked Dhaka–Dubai in under two minutes and the price was lower than anywhere else. Support replied instantly when I needed a date change." },
  { name: "Nusrat Jahan", role: "Family holiday, Chattogram", img: "woman" as ImgKey, text: "Our Maldives package was perfectly organised. Hotel, transfers and activities all matched what was promised." },
  { name: "Md. Kamal Hossain", role: "Umrah pilgrim, Sylhet", img: "man2" as ImgKey, text: "Roadfly handled visa, hotel near Haram and a great guide. It made our first Umrah calm and stress-free." },
];

export const nav = [
  { label: "Flights", href: "/flights" }, { label: "Hajj & Umrah", href: "/hajj-umrah" }, { label: "Hotels", href: "/hotels" },
  { label: "Bus", href: "/bus" }, { label: "Holidays", href: "/holidays" }, { label: "Visa", href: "/visa" },
  { label: "eSIM", href: "/esim" }, { label: "Offers", href: "/offers" },
];
