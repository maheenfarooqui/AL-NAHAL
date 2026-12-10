// One-time script: adds the 5 Al-Nahal honey products (with bottle images) to MongoDB.
// Run from the backend folder:  node seedProducts.js
// Products whose slug already exists are skipped, so it is safe to run again.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import connectDB from "./src/db/db.js";
import Product from "./src/models/product.model.js";
import uploadFile from "./services/storage.service.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, "..", "frontend", "src", "assets");

const products = [
  {
    name: "Sidr (Beri) Honey",
    slug: "sidr-beri-honey",
    price: 3000,
    weight: "500g",
    image: "bottle1.png",
    stock: 15,
    description:
      "Premium Sidr honey collected from Beri (Ziziphus) trees in Karak and Kohat. Thick, dark amber and rich in flavour with a buttery, caramel-like taste. Known as one of the finest honeys in the world, it is traditionally used to boost immunity, aid digestion and soothe the throat. 100% pure, raw and unprocessed.",
  },
  {
    name: "Acacia (Phulai) Honey",
    slug: "acacia-phulai-honey",
    price: 1150,
    weight: "500g",
    image: "bottle3.png",
    stock: 20,
    description:
      "Light golden honey harvested from Phulai (Acacia) blossoms in the Potohar and Kohat regions. Mild, delicate and floral in taste, it stays liquid for a long time and is low in sugar crystallisation. Perfect for tea, breakfast and for kids. 100% natural and free from added sugar.",
  },
  {
    name: "Ajwain (Carom Flower) Honey",
    slug: "ajwain-carom-flower-honey",
    price: 1950,
    weight: "500g",
    image: "bottle2.png",
    stock: 12,
    description:
      "Golden amber honey collected from the white blossoms of Ajwain (carom) fields in Punjab. It has a warm, slightly spicy herbal aroma with a rich sweetness. Traditionally used to support digestion, relieve gas and bloating, and soothe coughs and colds. 100% pure, raw and unprocessed.",
  },
  {
    name: "Orange Blossom (Kinnow) Honey",
    slug: "orange-blossom-kinnow-honey",
    price: 1200,
    weight: "500g",
    image: "bottle4.png",
    stock: 18,
    description:
      "Bright amber honey collected from the citrus orchards of Sargodha during the Kinnow and Malta blossom season. Sweet, fruity and with a fresh citrus aroma, it is the best match for toast, pancakes, lemon water and desserts.",
  },
  {
    name: "Wildflower (Freebees) Honey",
    slug: "wildflower-freebees-honey",
    price: 3000,
    weight: "500g",
    image: "bottle5.png",
    stock: 25,
    description:
      "Raw multiflora honey gathered from the wild mountain flowers of Swat and the northern areas. Every batch carries a unique blend of floral notes with a balanced, smooth sweetness. A great everyday honey for the whole family.",
  },
];

async function seed() {
  await connectDB();

  for (const item of products) {
    const exists = await Product.findOne({ slug: item.slug });
    if (exists) {
      console.log(`SKIP  ${item.name} (already exists)`);
      continue;
    }

    const buffer = fs.readFileSync(path.join(assetsDir, item.image));
    const uploaded = await uploadFile(buffer, item.image);

    await Product.create({ ...item, image: uploaded.url });
    console.log(`ADDED ${item.name} -> ${uploaded.url}`);
  }

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch(async (err) => {
  console.error("Seed failed:", err.message);
  await mongoose.disconnect();
  process.exit(1);
});
