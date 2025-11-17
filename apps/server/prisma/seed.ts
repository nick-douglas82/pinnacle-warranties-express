import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const users = [
  { name: "John Smith", email: "john.smith@example.com" },
  { name: "Sarah Johnson", email: "sarah.johnson@example.com" },
  { name: "Michael Brown", email: "michael.brown@example.com" },
  { name: "Emily Davis", email: "emily.davis@example.com" },
  { name: "David Wilson", email: "david.wilson@example.com" },
  { name: "Jessica Martinez", email: "jessica.martinez@example.com" },
  { name: "Christopher Anderson", email: "christopher.anderson@example.com" },
  { name: "Amanda Taylor", email: "amanda.taylor@example.com" },
  { name: "James Thomas", email: "james.thomas@example.com" },
  { name: "Lisa Jackson", email: "lisa.jackson@example.com" },
  { name: "Robert White", email: "robert.white@example.com" },
  { name: "Michelle Harris", email: "michelle.harris@example.com" },
  { name: "William Martin", email: "william.martin@example.com" },
  { name: "Ashley Thompson", email: "ashley.thompson@example.com" },
  { name: "Daniel Garcia", email: "daniel.garcia@example.com" },
  { name: "Jennifer Martinez", email: "jennifer.martinez@example.com" },
  { name: "Matthew Robinson", email: "matthew.robinson@example.com" },
  { name: "Nicole Clark", email: "nicole.clark@example.com" },
  { name: "Andrew Rodriguez", email: "andrew.rodriguez@example.com" },
  { name: "Stephanie Lewis", email: "stephanie.lewis@example.com" },
];

async function main() {
  console.log("Starting seed...");

  // Clear existing users
  await prisma.user.deleteMany();
  console.log("Cleared existing users");

  // Create new users
  for (const user of users) {
    await prisma.user.create({
      data: user,
    });
  }

  console.log(`Created ${users.length} users`);
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
