import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function insertDemoData() {
  try {
    // --- FIND OR CREATE MERCHANT ---
    let merchant = await prisma.merchant.findFirst();
    if (!merchant) {
      merchant = await prisma.merchant.create({
        data: {
          name: "Demo Merchant",
          email: "merchant@example.com",
        },
      });
    }

    // --- FIND OR CREATE CATEGORY ---
    const categories = ["Smart Phones", "Laptops", "Headphones", "Cameras"];
    const categoryMap = {};

    for (const name of categories) {
      let cat = await prisma.category.findFirst({ where: { name } });
      if (!cat) {
        cat = await prisma.category.create({ data: { name } });
      }
      categoryMap[name] = cat.id;
    }

    // ----- DEMO PRODUCTS -----
    const demoProducts = [
      {
        title: "Samsung Galaxy S24",
        price: 799,
        rating: 5,
        description: "Flagship Samsung smartphone",
        mainImage: "s24.jpg",
        slug: "samsung-galaxy-s24",
        manufacturer: "Samsung",
        inStock: 15,
        categoryName: "Smart Phones",
      },
      {
        title: "iPhone 15",
        price: 899,
        rating: 5,
        description: "Latest Apple iPhone model",
        mainImage: "iphone15.jpg",
        slug: "iphone-15",
        manufacturer: "Apple",
        inStock: 10,
        categoryName: "Smart Phones",
      },
      {
        title: "Dell XPS 15",
        price: 1400,
        rating: 4,
        description: "Premium ultrabook laptop",
        mainImage: "xps15.jpg",
        slug: "dell-xps-15",
        manufacturer: "Dell",
        inStock: 8,
        categoryName: "Laptops",
      },
      {
        title: "Sony WH-1000XM5",
        price: 350,
        rating: 5,
        description: "Industry-leading noise cancelling headphones",
        mainImage: "sony-xm5.jpg",
        slug: "sony-wh-1000xm5",
        manufacturer: "Sony",
        inStock: 20,
        categoryName: "Headphones",
      },
      {
        title: "Canon EOS R8",
        price: 1499,
        rating: 4,
        description: "Mirrorless 4K video camera",
        mainImage: "canon-r8.jpg",
        slug: "canon-eos-r8",
        manufacturer: "Canon",
        inStock: 5,
        categoryName: "Cameras",
      },
    ];

    // --- INSERT PRODUCTS ---
    for (const product of demoProducts) {
      await prisma.product.create({
        data: {
          title: product.title,
          price: product.price,
          rating: product.rating,
          description: product.description,
          mainImage: product.mainImage,
          slug: product.slug,
          manufacturer: product.manufacturer,
          inStock: product.inStock,

          category: {
            connect: { id: categoryMap[product.categoryName] },
          },

          merchant: {
            connect: { id: merchant.id },
          },
        },
      });
    }

    console.log("✔ All demo products inserted successfully!");
  } catch (error) {
    console.log("❌ Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

insertDemoData();
