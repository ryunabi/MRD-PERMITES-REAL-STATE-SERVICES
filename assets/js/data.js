const properties = [
    {
        id: 1,
        title: "Shang Residences at Wack Wack",
        location: "Mandaluyong City, Metro Manila",
        price: "₱ 25,000,000",
        type: "Condo",
        status: "Ready for Occupancy",
        area: "120 sqm",
        bedrooms: 2,
        bathrooms: 2,
        image: "assets/images/2eonuMJKscJZ.jpg",
        description: "Experience the pinnacle of luxury living at Shang Residences at Wack Wack. This exclusive residential development offers breathtaking views of the Wack Wack Golf & Country Club.",
        amenities: ["Swimming Pool", "Fitness Center", "Function Rooms", "24/7 Security", "Concierge Service"]
    },
    {
        id: 2,
        title: "SMDC Gold Residences",
        location: "Parañaque City (Across NAIA Terminal 1)",
        price: "₱ 8,500,000",
        type: "Condo",
        status: "Pre-selling",
        area: "35 sqm",
        bedrooms: 1,
        bathrooms: 1,
        image: "assets/images/vU81hLt1BaIy.jpg",
        description: "Gold Residences is the first residential-office development of SMDC. It is a gold standard in modern living, offering a seamless blend of work and life.",
        amenities: ["Lap Pool", "Jogging Path", "Social Hall", "Sky Lounge", "Business Center"]
    },
    {
        id: 3,
        title: "The Seasons Residences",
        location: "BGC, Taguig City",
        price: "₱ 45,000,000",
        type: "Condo",
        status: "Pre-selling",
        area: "150 sqm",
        bedrooms: 3,
        bathrooms: 3,
        image: "assets/images/pG6MKTSBri22.jpg",
        description: "A Japanese-inspired luxury condominium in the heart of Bonifacio Global City. Experience the four seasons of Japan right in your own home.",
        amenities: ["Onsen", "Zen Garden", "Tea Room", "Infinity Pool", "Karaoke Room"]
    },
    {
        id: 4,
        title: "SMDC Sail Residences",
        location: "Mall of Asia Complex, Pasay City",
        price: "₱ 12,000,000",
        type: "Condo",
        status: "Pre-selling",
        area: "45 sqm",
        bedrooms: 1,
        bathrooms: 1,
        image: "assets/images/Jk0Joz3JWTs6.jpeg",
        description: "Sail Residences is a premium condominium development inspired by the world's most luxurious cruise ships and beach resorts.",
        amenities: ["Resort-style Pool", "Clubhouse", "Gym", "Garden Cabanas", "Viewing Deck"]
    },
    {
        id: 5,
        title: "Shang Salcedo Place",
        location: "Salcedo Village, Makati City",
        price: "₱ 35,000,000",
        type: "Condo",
        status: "Ready for Occupancy",
        area: "100 sqm",
        bedrooms: 2,
        bathrooms: 2,
        image: "assets/images/kDhbeOGdFJNB.jpg",
        description: "Shang Salcedo Place is a luxury high-rise residential development that offers a quiet and exclusive sanctuary in the heart of the Makati Central Business District.",
        amenities: ["Adult & Kids Pool", "Gym", "Children's Play Area", "Multi-purpose Room", "Yoga Room"]
    },
    {
        id: 6,
        title: "SMDC Air Residences",
        location: "Ayala Avenue Extension, Makati City",
        price: "₱ 9,500,000",
        type: "Condo",
        status: "Ready for Occupancy",
        area: "28 sqm",
        bedrooms: 1,
        bathrooms: 1,
        image: "assets/images/eZBvKpJqNjqG.jpg",
        description: "Air Residences gives you a privileged lifestyle combining a convenient location with the luxurious comfort of its signature amenities.",
        amenities: ["Bi-level Amenity Area", "Pool Island", "Game Alley", "Sky Lounge", "Function Terrace"]
    },
    {
        id: 7,
        title: "Tanay House and Lot",
        location: "Tanay, Rizal",
        price: "Contact for Price",
        type: "House & Lot",
        status: "For Sale",
        area: "Varies",
        bedrooms: "Varies",
        bathrooms: "Varies",
        image: "assets/images/s7gJaDfxB70D.jpg",
        description: "Beautiful house and lot properties in the scenic Tanay, Rizal. Perfect for those looking for a peaceful retreat close to nature.",
        amenities: ["Mountain View", "Fresh Air", "Gated Community"]
    },
    {
        id: 8,
        title: "Bulacan Lot Only",
        location: "Bulacan",
        price: "Contact for Price",
        type: "Lot Only",
        status: "For Sale",
        area: "Varies",
        bedrooms: 0,
        bathrooms: 0,
        image: "assets/images/V78Q0M7psvD1.png",
        description: "Prime residential lots available in Bulacan. Build your dream home in a rapidly developing area with great accessibility.",
        amenities: ["Strategic Location", "High Appreciation", "Flood-free"]
    },
    {
        id: 9,
        title: "Batangas Lot Only",
        location: "Batangas",
        price: "Contact for Price",
        type: "Lot Only",
        status: "For Sale",
        area: "Varies",
        bedrooms: 0,
        bathrooms: 0,
        image: "assets/images/kDhbeOGdFJNB.jpg",
        description: "Residential and leisure lots in Batangas. Enjoy the proximity to beaches and the cool breeze of the south.",
        amenities: ["Near Beaches", "Leisure Living", "Gated Community"]
    },
    {
        id: 10,
        title: "Pico de Loro, Batangas",
        location: "Nasugbu, Batangas",
        price: "Contact for Price",
        type: "Condo",
        status: "For Sale",
        area: "Varies",
        bedrooms: "Varies",
        bathrooms: "Varies",
        image: "assets/images/pG6MKTSBri22.jpg",
        description: "Exclusive beach homes and condos in Pico de Loro Cove. Experience luxury resort living at its finest.",
        amenities: ["Beach Club Access", "Swimming Pools", "Sports Facilities", "Eco-trail"]
    },
    {
        id: 11,
        title: "Premium Condominiums",
        location: "Various Locations (BGC, Makati, Pasay)",
        price: "Contact for Price",
        type: "Condo",
        status: "For Sale",
        area: "Varies",
        bedrooms: "Varies",
        bathrooms: "Varies",
        image: "assets/images/eZBvKpJqNjqG.jpg",
        description: "A selection of premium condominiums in the most sought-after locations in Metro Manila.",
        amenities: ["Prime Location", "Luxury Amenities", "High Investment Potential"]
    },
    {
        id: 12,
        title: "Exclusive House & Lot",
        location: "Various Locations",
        price: "Contact for Price",
        type: "House & Lot",
        status: "For Sale",
        area: "Varies",
        bedrooms: "Varies",
        bathrooms: "Varies",
        image: "assets/images/s7gJaDfxB70D.jpg",
        description: "Find your perfect family home among our exclusive house and lot listings in premium gated communities.",
        amenities: ["Gated Community", "Family Friendly", "Spacious Living"]
    },
    {
        id: 13,
        title: "Prime Lot Only",
        location: "Various Locations",
        price: "Contact for Price",
        type: "Lot Only",
        status: "For Sale",
        area: "Varies",
        bedrooms: 0,
        bathrooms: 0,
        image: "assets/images/V78Q0M7psvD1.png",
        description: "Investment-grade lots available for residential or commercial development in key growth areas.",
        amenities: ["High Appreciation", "Flexible Use", "Strategic Location"]
    }
];

// Sort properties: 'For Sale' status first
const sortedProperties = [...properties].sort((a, b) => {
    if (a.status === 'For Sale' && b.status !== 'For Sale') return -1;
    if (a.status !== 'For Sale' && b.status === 'For Sale') return 1;
    return 0;
});

// Always update localStorage with the latest properties to ensure new content is visible
localStorage.setItem('properties', JSON.stringify(sortedProperties));

if (!localStorage.getItem('inquiries')) {
    localStorage.setItem('inquiries', JSON.stringify([]));
}
