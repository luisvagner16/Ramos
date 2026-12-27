import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@ramosecunha.ao").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (password.length < 10) {
    throw new Error("Defina ADMIN_PASSWORD no .env (mínimo 10 caracteres).");
  }

  await db.adminUser.upsert({
    where: { email },
    update: {},
    create: { email, name: "Administrador", passwordHash: await bcrypt.hash(password, 12) },
  });

  if ((await db.service.count()) === 0) {
    await db.service.createMany({
      data: [
        {
          title: "Projectos de paisagismo",
          description:
            "Concepção integral de espaços exteriores que une identidade, funcionalidade e beleza natural.",
          sortOrder: 1,
        },
        {
          title: "Jardinagem profissional",
          description:
            "Implementação cuidada, com espécies selecionadas para prosperar no clima angolano.",
          sortOrder: 2,
        },
        {
          title: "Manutenção sábia",
          description:
            "Planos regulares que preservam cada espaço com eficiência hídrica e rigor técnico.",
          sortOrder: 3,
        },
      ],
    });
  }

  if ((await db.project.count()) === 0) {
    await db.project.createMany({
      data: [
        { title: "Residência Mussulo", category: "Residencial", location: "Mussulo, Luanda", featured: true, sortOrder: 1 },
        { title: "Jardins de Talatona", category: "Manutenção contínua", location: "Talatona, Luanda", featured: true, sortOrder: 2 },
        { title: "Pátio Miramar", category: "Pátios e interiores", location: "Miramar, Luanda", featured: true, sortOrder: 3 },
      ],
    });
  }

  console.log(`Pronto. Administrador: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
