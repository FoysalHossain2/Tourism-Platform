import "dotenv/config";
import mongoose from "mongoose";
import { connectDatabase, disconnectDB } from "../db";
import { Destination } from "../models/destination.model";
import { uniqueSlug } from "../utils/slug";

const SAMPLE_DESTINATIONS = [
  {
    name: "Cox's Bazar Sea Beach",
    country: "Bangladesh",
    region: "Chattogram",
    division: "Chattogram",
    district: "Cox's Bazar",
    category: "beach" as const,
    description: "The world's longest natural unbroken sea beach stretching along the Bay of Bengal.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    rating: 4.8,
    reviewCount: 1280,
    price: 220,
    days: 3,
    people: "1-8",
    featured: true,
    location: { type: "Point" as const, coordinates: [91.981, 21.4272] },
  },
  {
    name: "Sajek Valley",
    country: "Bangladesh",
    region: "Chattogram",
    division: "Chattogram",
    district: "Rangamati",
    category: "hill" as const,
    description: "Known as the Queen of Hills, famous for sea of clouds and scenic sunrise views.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    rating: 4.9,
    reviewCount: 940,
    price: 260,
    days: 2,
    people: "1-6",
    featured: true,
    location: { type: "Point" as const, coordinates: [92.2947, 23.3818] },
  },
  {
    name: "Ratargul Swamp Forest",
    country: "Bangladesh",
    region: "Sylhet",
    division: "Sylhet",
    district: "Sylhet",
    category: "forest" as const,
    description: "Freshwater swamp forest in Gowainghat with tranquil boat rides through submerged trees.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    rating: 4.7,
    reviewCount: 620,
    price: 180,
    days: 2,
    people: "1-8",
    featured: true,
    location: { type: "Point" as const, coordinates: [91.9255, 25.0029] },
  },
  {
    name: "Jaflong & Bichanakandi",
    country: "Bangladesh",
    region: "Sylhet",
    division: "Sylhet",
    district: "Sylhet",
    category: "river" as const,
    description: "Crystal clear mountain streams, rolling tea gardens, and Khasi hills backdrop.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    rating: 4.6,
    reviewCount: 540,
    price: 195,
    days: 2,
    people: "1-10",
    featured: false,
    location: { type: "Point" as const, coordinates: [92.0168, 25.1636] },
  },
  {
    name: "Sundarbans Mangrove Reserve",
    country: "Bangladesh",
    region: "Khulna",
    division: "Khulna",
    district: "Bagerhat",
    category: "forest" as const,
    description: "UNESCO World Heritage mangrove forest, home to the Royal Bengal Tiger.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    rating: 4.8,
    reviewCount: 815,
    price: 350,
    days: 3,
    people: "1-8",
    featured: true,
    location: { type: "Point" as const, coordinates: [89.5403, 21.9497] },
  },
  {
    name: "Saint Martin's Island",
    country: "Bangladesh",
    region: "Chattogram",
    division: "Chattogram",
    district: "Cox's Bazar",
    category: "island" as const,
    description: "Bangladesh's only coral island with turquoise waters and coconut groves.",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
    rating: 4.9,
    reviewCount: 1120,
    price: 310,
    days: 3,
    people: "1-8",
    featured: true,
    location: { type: "Point" as const, coordinates: [92.3227, 20.6275] },
  },
  {
    name: "Chiang Mai Mountain Eco Tour",
    country: "Thailand",
    region: "Chiang Mai",
    division: "Chiang Mai",
    category: "hill" as const,
    description: "Eco-friendly mountain trek through misty northern Thai highlands and hill-tribe villages.",
    image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80",
    rating: 4.9,
    reviewCount: 410,
    price: 420,
    days: 2,
    people: "1-8",
    featured: true,
    location: { type: "Point" as const, coordinates: [98.9853, 18.7883] },
  },
  {
    name: "Phuket Island Hopping",
    country: "Thailand",
    region: "Phuket",
    division: "Phuket",
    category: "island" as const,
    description: "Snorkeling and speedboat island-hopping across Phi Phi and Andaman coves.",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    rating: 4.8,
    reviewCount: 730,
    price: 310,
    days: 1,
    people: "1-10",
    featured: true,
    location: { type: "Point" as const, coordinates: [98.3923, 7.8804] },
  },
  {
    name: "Bangkok Floating Market & Temples",
    country: "Thailand",
    region: "Bangkok",
    division: "Bangkok",
    category: "heritage" as const,
    description: "Guided canal boat ride, street food tasting, and Grand Palace heritage walk.",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80",
    rating: 4.7,
    reviewCount: 890,
    price: 150,
    days: 1,
    people: "1-12",
    featured: false,
    location: { type: "Point" as const, coordinates: [100.5018, 13.7563] },
  },
  {
    name: "Bali Rice Terraces & Ubud",
    country: "Indonesia",
    region: "Bali",
    division: "Bali",
    category: "hill" as const,
    description: "Lush Tegallalang rice terraces, sacred water temples, and Ubud monkey forest.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    rating: 4.9,
    reviewCount: 10200,
    price: 390,
    days: 3,
    people: "1-8",
    featured: true,
    location: { type: "Point" as const, coordinates: [115.2625, -8.5069] },
  },
];

async function run() {
  await connectDatabase();
  let created = 0;
  let updated = 0;

  for (const item of SAMPLE_DESTINATIONS) {
    const existing = await Destination.findOne({ name: item.name });
    if (existing) {
      await Destination.updateOne(
        { _id: existing._id },
        {
          $set: {
            ...item,
            images: [{ url: item.image, alt: item.name }],
            status: "active",
          },
        },
      );
      updated++;
    } else {
      const slug = await uniqueSlug(Destination, item.name);
      await Destination.create({
        ...item,
        slug,
        images: [{ url: item.image, alt: item.name }],
        status: "active",
      });
      created++;
    }
  }

  console.log(`Destinations seeded: ${created} created, ${updated} updated.`);
  await disconnectDB();
}

run().catch((err) => {
  console.error("Failed to seed destinations:", err);
  process.exit(1);
});
