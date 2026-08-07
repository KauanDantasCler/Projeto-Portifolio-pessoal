import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import * as argon2 from "argon2";
import { prisma } from "@/server/database/prisma";
import { z } from "zod";
import { authConfig } from "./auth.config";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          try {
            const user = await prisma.user.findUnique({ where: { email } });
            if (!user) return null;
            const passwordsMatch = await argon2.verify(user.password, password);
            if (passwordsMatch) return user;
          } catch (e) {
            console.error("Auth DB Error:", e);
            return null;
          }
        }
        return null;
      },
    }),
  ],
});
