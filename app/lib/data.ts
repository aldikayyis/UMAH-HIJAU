// ─ Navigation ─
export const NAV_LINKS = [
  { label: "Rooms",       href: "#rooms" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery",     href: "#gallery" },
  { label: "About",       href: "#about" },
  { label: "Contact",     href: "#contact" },
];

// ─ Rooms ─
export const ROOMS = [
  {
    id: "garden-pool",
    name: "Garden Pool Villa",
    tag: "Most Popular",
    price: 280,
    meta: ["🌿 Private Pool", "👤 2 Guests"],
    image: "/images/pool-main.jpg",
  },
  {
    id: "jungle-treehouse",
    name: "Jungle Treehouse",
    tag: null,
    price: 350,
    meta: ["🛁 Open Air Bath", "👤 2 Guests"],
    image: "/images/bathroom.jpg",
  },
  {
    id: "rice-terrace",
    name: "Rice Terrace Suite",
    tag: "Honeymoon Pick",
    price: 310,
    meta: ["🛏️ Traditional Suite", "👤 2 Guests"],
    image: "/images/bedroom.jpg",
  },
  {
    id: "riverside",
    name: "Riverside Bungalow",
    tag: null,
    price: 240,
    meta: ["🌿 Garden View", "👤 4 Guests"],
    image: "/images/living-room.jpg",
  },
];

// ─ Experiences ─
export const EXPERIENCES = [
  {
    id: "rice-walk",
    name: "Rice Terrace Walks",
    desc: "Sunrise hikes through Ubud's legendary paddies with local farmers.",
    image: "/images/sunset.jpg",
    icon: "mountain",
  },
  {
    id: "cooking",
    name: "Cooking Class",
    desc: "Craft traditional Balinese spice blends and temple offerings with our chef.",
    image: "/images/cooking-class.jpg",
    icon: "chef",
  },
  {
    id: "temple",
    name: "Sacred Temple Visits",
    desc: "Private ceremony access at Pura Tirta Empul with local guides.",
    image: "/images/temple.jpg",
    icon: "temple",
  },
  {
    id: "yoga",
    name: "Yoga & Jungle Spa",
    desc: "Sunrise yoga overlooking the gorge. Traditional massage in open-air bale.",
    image: "/images/yoga-pool.jpg",
    icon: "yoga",
  },
];

// ─ Testimonials ─
export const TESTIMONIALS = [
  {
    id: 1,
    initials: "SL",
    name: "Sophie L.",
    location: "London, UK",
    date: "May 2025",
    color: "sage",
    text: "The treehouse cottage had us speechless. Waking to the jungle canopy with a private pool — nothing in Southeast Asia compares.",
  },
  {
    id: 2,
    initials: "MK",
    name: "Marco & Klara",
    location: "Berlin, Germany",
    date: "March 2025",
    color: "terra",
    text: "We came for our honeymoon and extended twice. The team remembered every preference — it felt like staying with family.",
  },
  {
    id: 3,
    initials: "AJ",
    name: "Aisha J.",
    location: "Dubai, UAE",
    date: "January 2025",
    color: "gold",
    text: "The farm breakfast alone is worth the trip. Fresh fruit, local eggs, a view that makes you question why you'd ever leave.",
  },
  {
    id: 4,
    initials: "TN",
    name: "Thomas N.",
    location: "Sydney, Australia",
    date: "February 2025",
    color: "sage",
    text: "Third visit in four years. Nothing touches Umah Hijau for that balance of luxury and genuine Balinese spirit.",
  },
];

// ─ Stats ─
export const STATS = [
  { value: "8",   label: "Cottages" },
  { value: "1.2ha", label: "Estate" },
  { value: "60+", label: "Countries" },
  { value: "12+", label: "Years" },
];

// ─ Trust items ─
export const TRUST_ITEMS = [
  { icon: "star",  title: "4.97 / 5.0 Rating",        sub: "Based on 320+ guest reviews" },
  { icon: "lock",  title: "Secure & Flexible Booking", sub: "Free cancellation available" },
  { icon: "clock", title: "24 / 7 Concierge",          sub: "Always here to help" },
  { icon: "home",  title: "8 Private Cottages",         sub: "Set across 1.2ha of jungle" },
];

// ─ Instagram / gallery images ─
export const INSTAGRAM_IMAGES = [
  { src: "/images/breakfast-1.jpg",  alt: "Farm-to-table breakfast by the pool" },
  { src: "/images/monkeys.jpg",      alt: "Morning visitors on the terrace" },
  { src: "/images/bathroom.jpg",     alt: "Open-air bathroom in the treehouse" },
  { src: "/images/garden-path.jpg",  alt: "Tropical garden pathway" },
  { src: "/images/breakfast-2.jpg",  alt: "Morning breakfast at the cottage" },
];

// ─ Sequence frames ─
export const TOTAL_FRAMES = 40;
export const getFramePath = (index: number) =>
  `/frames/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;
