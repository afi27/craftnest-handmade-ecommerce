import "dotenv/config";
import prismaPkg from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const { PrismaClient } = prismaPkg;

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./dev.db",
});

const prisma = new PrismaClient({ adapter });

const createSlug = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const main = async () => {
  console.log("Starting CraftNest seed...");

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.subcategory.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "CraftNest Admin",
      email: "admin@craftnest.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("Admin created:", admin.email);

  const categoryData = [
    {
      name: "Handmade Jewelry",
      description: "Elegant handmade jewelry pieces crafted for everyday beauty.",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Earrings", "Bracelets", "Necklaces", "Rings"],
    },
    {
      name: "Home Decor",
      description: "Beautiful handmade decor items for warm and cozy homes.",
      image:
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Candles", "Wall Hangings", "Table Decor", "Vases"],
    },
    {
      name: "Crochet & Knitted",
      description: "Soft crochet and knitted items made with care and patience.",
      image:
        "https://images.unsplash.com/photo-1610287401742-264f2ec1e38c?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Bags", "Keychains", "Baby Items", "Scarves"],
    },
    {
      name: "Handmade Gifts",
      description: "Thoughtful handmade gifts for birthdays, events, and special days.",
      image:
        "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Gift Boxes", "Greeting Cards", "Personalized Items"],
    },
    {
      name: "Natural Care",
      description: "Simple handmade self-care products inspired by natural beauty.",
      image:
        "https://images.unsplash.com/photo-1607006483224-4389a8a09c44?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Handmade Soaps", "Lip Balms", "Body Scrubs"],
    },
    {
      name: "Art & Crafts",
      description: "Creative art and craft pieces made for decoration and gifting.",
      image:
        "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=1200&auto=format&fit=crop",
      subcategories: ["Paintings", "Resin Art", "Clay Art"],
    },
  ];

  const categoryMap = {};
  const subcategoryMap = {};

  for (const categoryItem of categoryData) {
    const category = await prisma.category.create({
      data: {
        name: categoryItem.name,
        slug: createSlug(categoryItem.name),
        description: categoryItem.description,
        image: categoryItem.image,
      },
    });

    categoryMap[category.name] = category;

    for (const subcategoryName of categoryItem.subcategories) {
      const subcategory = await prisma.subcategory.create({
        data: {
          name: subcategoryName,
          slug: createSlug(`${categoryItem.name}-${subcategoryName}`),
          categoryId: category.id,
        },
      });

      subcategoryMap[`${categoryItem.name}-${subcategoryName}`] = subcategory;
    }
  }

  console.log("Categories and subcategories created.");

  const products = [
    {
      name: "Clay Bloom Earrings",
      category: "Handmade Jewelry",
      subcategory: "Earrings",
      price: 1200,
      stock: 15,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop",
      description:
        "Lightweight handmade clay earrings designed with soft floral details for casual and festive wear.",
    },
    {
      name: "Golden Thread Bracelet",
      category: "Handmade Jewelry",
      subcategory: "Bracelets",
      price: 950,
      stock: 20,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1200&auto=format&fit=crop",
      description:
        "A delicate handmade bracelet with warm golden tones, perfect for everyday styling.",
    },
    {
      name: "Rustic Soy Candle",
      category: "Home Decor",
      subcategory: "Candles",
      price: 1450,
      stock: 18,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1200&auto=format&fit=crop",
      description:
        "A calming handmade soy candle with a rustic finish, ideal for bedrooms, lounges, and gift boxes.",
    },
    {
      name: "Macrame Wall Hanging",
      category: "Home Decor",
      subcategory: "Wall Hangings",
      price: 2800,
      stock: 8,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?q=80&w=1200&auto=format&fit=crop",
      description:
        "A beautiful handmade macrame wall hanging that adds soft texture and warmth to your home.",
    },
    {
      name: "Crochet Mini Bag",
      category: "Crochet & Knitted",
      subcategory: "Bags",
      price: 2200,
      stock: 10,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop",
      description:
        "A stylish crochet mini bag made with soft yarn and a comfortable handmade finish.",
    },
    {
      name: "Crochet Heart Keychain",
      category: "Crochet & Knitted",
      subcategory: "Keychains",
      price: 450,
      stock: 30,
      isFeatured: false,
      image:
        "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?q=80&w=1200&auto=format&fit=crop",
      description:
        "A cute crochet heart keychain that makes a small but thoughtful handmade gift.",
    },
    {
      name: "Birthday Gift Box",
      category: "Handmade Gifts",
      subcategory: "Gift Boxes",
      price: 3200,
      stock: 12,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200&auto=format&fit=crop",
      description:
        "A carefully arranged handmade birthday gift box with warm details and a personal touch.",
    },
    {
      name: "Pressed Flower Greeting Card",
      category: "Handmade Gifts",
      subcategory: "Greeting Cards",
      price: 650,
      stock: 25,
      isFeatured: false,
      image:
        "https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=1200&auto=format&fit=crop",
      description:
        "A handmade greeting card decorated with pressed-flower style details for heartfelt messages.",
    },
    {
      name: "Lavender Handmade Soap",
      category: "Natural Care",
      subcategory: "Handmade Soaps",
      price: 700,
      stock: 22,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1607006483224-4389a8a09c44?q=80&w=1200&auto=format&fit=crop",
      description:
        "A gentle handmade soap with a relaxing lavender-inspired look and a smooth finish.",
    },
    {
      name: "Rose Body Scrub",
      category: "Natural Care",
      subcategory: "Body Scrubs",
      price: 1100,
      stock: 16,
      isFeatured: false,
      image:
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1200&auto=format&fit=crop",
      description:
        "A soft handmade body scrub inspired by rose care rituals and simple self-care routines.",
    },
    {
      name: "Mini Resin Tray",
      category: "Art & Crafts",
      subcategory: "Resin Art",
      price: 1800,
      stock: 9,
      isFeatured: true,
      image:
        "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1200&auto=format&fit=crop",
      description:
        "A handcrafted resin-style mini tray for jewelry, keys, candles, or decorative display.",
    },
    {
      name: "Clay Desk Decor Piece",
      category: "Art & Crafts",
      subcategory: "Clay Art",
      price: 1350,
      stock: 14,
      isFeatured: false,
      image:
        "https://images.unsplash.com/photo-1493106819501-66d381c466f1?q=80&w=1200&auto=format&fit=crop",
      description:
        "A small clay-inspired handmade decor piece for desks, shelves, and creative corners.",
    },
  ];

  for (const product of products) {
    const category = categoryMap[product.category];
    const subcategory =
      subcategoryMap[`${product.category}-${product.subcategory}`];

    await prisma.product.create({
      data: {
        name: product.name,
        slug: createSlug(product.name),
        description: product.description,
        price: product.price,
        image: product.image,
        stock: product.stock,
        isFeatured: product.isFeatured,
        categoryId: category.id,
        subcategoryId: subcategory.id,
      },
    });
  }

  console.log("Products created.");
  console.log("CraftNest seed completed successfully.");
};

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });