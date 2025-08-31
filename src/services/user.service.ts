import "server-only";
import { generateHashedValue } from "@/lib/utils";
import { prisma } from "@/lib/prisma";

export async function createUser(payload: {
  name: string;
  email: string;
  password: string;
}) {
  const hashedPassword = await generateHashedValue(payload.password);
  const user = await prisma.user.create({
    data: {
      password: hashedPassword,
      name: payload.name,
      email: payload.email,
    },
  });
  return user;
}

export async function getUserDetailsByEmailId(email: string) {
  return await prisma.user.findFirst({
    where: {
      email: email,
    },
  });
}

export async function deleteUserAccount(userId: string) {
  return await prisma.user.delete({
    where: {
      id: userId,
    },
  });
}
