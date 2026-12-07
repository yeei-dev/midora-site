import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  events: {
    async signIn({ user }) {
      if (!user.id) return;
      const { upsertUser } = await import("@/lib/db/users");
      await upsertUser({
        id: user.id,
        username: user.name ?? "unknown",
        avatar: user.image ?? null,
      });
    },
  },
});
