import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins/username";
import prisma from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  user: {
    additionalFields: {
      phoneNo: {
        type: "string",
        required: true,
        input: true,
      },
      businessName: {
        type: "string",
        required: true,
        input: true,
      },
    },
  },
  plugins: [username(), nextCookies()],
});
