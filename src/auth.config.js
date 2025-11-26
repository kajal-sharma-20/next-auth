// src/auth.config.js ✅ safe for Edge/middleware
import NextAuth from "next-auth"

export const { auth } = NextAuth({
  // Minimal config
  providers: [],
  session: { strategy: "jwt" },
})