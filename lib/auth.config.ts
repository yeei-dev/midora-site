import type { NextAuthConfig } from "next-auth";
import Discord from "next-auth/providers/discord";

/**
 * Edge-безопасный конфиг авторизации (без обращений к базе).
 * Используется middleware и как основа полного конфига в lib/auth.ts.
 */
export const authConfig = {
  providers: [
    Discord({
      authorization: {
        params: { scope: "identify" },
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
} satisfies NextAuthConfig;
