const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const warehouse1 = await prisma.warehouse.create({
    data: {
      name: "Chennai Warehouse",
    },
  });

  const warehouse2 = await prisma.warehouse.create({
    data: {
      name: "Bangalore Warehouse",
    },
  });

  const product1 = await prisma.product.create({
    data: {
      name: "Laptop",
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: "Keyboard",
    },
  });

  await prisma.inventory.createMany({
    data: [
      {
        productId: product1.id,
        warehouseId: warehouse1.id,
        totalStock: 20,
        reservedStock: 5,
      },
      {
        productId: product2.id,
        warehouseId: warehouse2.id,
        totalStock: 50,
        reservedStock: 10,
      },
    ],
  });

  console.log("Seed data inserted");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });