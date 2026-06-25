import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

export async function registerUser(data: {
  fullName: string;
  email: string;
  mobile?: string;
  password: string;
}) {
  const existing = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existing) {
    throw new Error("Email already exists");
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  return prisma.user.create({
    data: {
      fullName: data.fullName,
      email: data.email,
      mobile: data.mobile,
      passwordHash,
    },
  });
}

export async function loginUser(
  email: string,
  password: string
) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const valid = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!valid) {
    throw new Error("Invalid email or password");
  }

  return user;
}