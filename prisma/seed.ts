import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando sembrado de datos (Seeding)...");

  // Crear el Viaje Base
  const hpTrip = await prisma.trip.upsert({
    where: { slug: "tour-magico-harry-potter" },
    update: {},
    create: {
      slug: "tour-magico-harry-potter",
      title: "Experiencia Mágica en Escocia",
      description:
        "Vive 7 días recorriendo castillos, viaductos y callejones mágicos.",
      basePrice: 250000, // $2,500.00
      imageUrl: "https://via.placeholder.com/800x600?text=Hogwarts",
      isActive: true,
      editions: {
        create: [
          {
            name: "Salida Especial Halloween",
            startDate: new Date("2023-10-28"),
            endDate: new Date("2023-11-04"),
            totalSpots: 15,
            bookedSpots: 0,
            status: "OPEN",
          },
        ],
      },
    },
  });

  console.log(`🪄 Viaje creado: ${hpTrip.title}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
