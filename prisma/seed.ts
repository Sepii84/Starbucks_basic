import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/auth/password";

const prisma = new PrismaClient();

const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@starbucks.local";
const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin12345!";
const adminName = process.env.SEED_ADMIN_NAME || "Local Admin";
const userEmail = process.env.SEED_USER_EMAIL || "user@starbucks.local";
const userPassword = process.env.SEED_USER_PASSWORD || "User12345!";
const userName = process.env.SEED_USER_NAME || "Local User";

const menuItems = [
  {
    id: "menu_seed_caffe_latte",
    name: "Caffe Latte",
    description: "Espresso with steamed milk and a light layer of foam.",
    price: 4.95,
    category: "Coffee",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "menu_seed_cold_brew",
    name: "Cold Brew",
    description: "Slow-steeped cold coffee with a smooth finish.",
    price: 4.75,
    category: "Cold Drinks",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "menu_seed_chai_tea",
    name: "Chai Tea Latte",
    description: "Black tea infused with cinnamon, clove, and warming spices.",
    price: 4.65,
    category: "Tea",
    isAvailable: true,
    isFeatured: false,
  },
  {
    id: "menu_seed_blueberry_muffin",
    name: "Blueberry Muffin",
    description: "Soft bakery muffin with blueberries and a sugared top.",
    price: 3.45,
    category: "Bakery",
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: "menu_seed_protein_box",
    name: "Protein Snack Box",
    description: "A simple grab-and-go snack box for busy mornings.",
    price: 6.95,
    category: "Snacks",
    isAvailable: true,
    isFeatured: false,
  },
  {
    id: "menu_seed_seasonal_mocha",
    name: "Seasonal Mocha",
    description: "A rotating seasonal mocha for limited-time menus.",
    price: 5.75,
    category: "Seasonal",
    isAvailable: false,
    isFeatured: false,
  },
];

async function main() {
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      role: "ADMIN",
    },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash: await hashPassword(adminPassword),
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: userEmail },
    update: {
      name: userName,
      role: "USER",
    },
    create: {
      name: userName,
      email: userEmail,
      passwordHash: await hashPassword(userPassword),
      role: "USER",
    },
  });

  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { id: item.id },
      update: item,
      create: item,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
