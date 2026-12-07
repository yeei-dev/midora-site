import type { NextAuthConfig } from "next-auth";
import Discord from "next-auth/providers/discord";

/**
 * Edge-безопасный конфиг авторизации (без обращений к базе).
 * Используется middleware и как основа полного конфига в lib/auth.ts.
 */
export const authConfig = {
  providers: [
    Discord({
      // Discord шлёт iss=https://discord.com в OAuth-callback (RFC 9207).
      // Без явного issuer @auth/core сверяет его с заглушкой и роняет вход.
      issuer: "https://discord.com",
      authorization: {
        params: { scope: "identify" },
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    jwt({ token, profile }) {
      // profile.id — Discord snowflake. Кладём его в токен, чтобы
      // session.user.id был Discord ID (по нему бот матчит tracked_ids и шлёт DM).
      if (profile?.id) (token as Record<string, unknown>).discordId = profile.id;
      return token;
    },
    session({ session, token }) {
      const discordId = (token as Record<string, unknown>).discordId as
        | string
        | undefined;
      if (discordId) session.user.id = discordId;
      else if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
} satisfies NextAuthConfig;
