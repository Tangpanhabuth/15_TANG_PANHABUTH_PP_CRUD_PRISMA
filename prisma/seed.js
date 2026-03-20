import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();
const studentData = [
  {
    name: "SokhaMean",
    gender: "female",
    email: "sokha.mean@example.com",
  },
  {
    name: "DaraChan",
    gender: "male",
    email: "dara.chan@example.com",
  },
  {
    name: "Bopha Roth",
    gender: "male",
    email: "bopha.roth@example.com",
  },
  {
    name: "Vicheka Sam",
    gender: "female",
    email: "vicheka.sam@example.com",
  },
];

export async function addStudent() {
  for (const stu of studentData) {
    await prisma.ppStudent.create({ data: stu });
  }
}
addStudent()