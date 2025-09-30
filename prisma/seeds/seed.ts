import { faker } from "@faker-js/faker";
import { PrismaClient, Prisma, Role } from "../../src/generated/prisma";
import { createRandomUser } from "../../seeds/user.seeds";
import { createRandomCourse } from "../../seeds/course.seed";
import { createArgon2Hash } from "../../utils/hash.util";
const prisma = new PrismaClient();

async function main() {
  console.log("starting database cleanup...");
  await prisma.course.deleteMany({});
  await prisma.user.deleteMany({});
  console.log("database cleanup completed.");

  console.log("starting user creation...");
  console.log("create Admin");
  const hashedPassword = await createArgon2Hash("adminpassword");
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Admin User",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("create Coaches and Students");
  for (let i = 0; i < 5; i++) {
    await prisma.user.create({
      data: { ...createRandomUser(), role: Role.COACH },
    });
  }
  for (let i = 0; i < 20; i++) {
    await prisma.user.create({
      data: { ...createRandomUser(), role: Role.STUDENT },
    });
  }
  console.log("user creation completed.");
  const createdCoaches = await prisma.user.findMany({
    where: { role: Role.COACH },
  });
  const validCoachIds = createdCoaches.map((coach) => coach.id);

  if (validCoachIds.length === 0) {
    console.error("coachIds is empty. Cannot create courses without coaches.");
    return;
  }

  console.log("starting course creation...");
  for (let i = 0; i < 10; i++) {
    const randomCoachId =
      validCoachIds[Math.floor(Math.random() * validCoachIds.length)]!;
    const courseCreateData: Prisma.CourseUncheckedCreateInput = {
      ...createRandomCourse(),
      coachId: randomCoachId,
    };
    await prisma.course.create({ data: courseCreateData });
  }
  console.log("Courses created successfully.");

  const allStudents = await prisma.user.findMany({
    where: { role: Role.STUDENT },
  });
  const allCourses = await prisma.course.findMany();

  if (allStudents.length === 0 || allCourses.length === 0) {
    console.log("no students or no courses to enroll. Exiting...");
    return;
  }

  console.log("starting student enrollment...");
  for (const student of allStudents) {
    const coursesToEnroll = faker.helpers.arrayElements(
      allCourses,
      faker.number.int({ min: 1, max: 3 })
    );

    await prisma.user.update({
      where: { id: student.id },
      data: {
        courses: {
          connect: coursesToEnroll.map((course) => ({ id: course.id })),
        },
      },
    });
  }
  console.log("Students enrolled in courses successfully.");
  console.log("Seeding process completed successfully");
}

main()
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
