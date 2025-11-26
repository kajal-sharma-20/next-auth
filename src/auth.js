// src/auth.js ✅ Full version for route.js
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import GitHub from "next-auth/providers/github"
import User from "@/models/User"
import bcrypt from "bcryptjs"
import connectDB from "@/lib/db"

export const {
  auth, handlers, signIn, signOut
} = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        await connectDB()
        const user = await User.findOne({ email: credentials.email })
        if (!user) throw new Error("User not found")
        const isMatch = await bcrypt.compare(credentials.password, user.password)
        if (!isMatch) throw new Error("Incorrect password")
        return {
          id: user._id,
          email: user.email,
          fname: user.fname,
          lname: user.lname,
        }
      },
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.email = user.email
        token.name = user.name
        token.image = user.image
        token.fname = user.fname
        token.lname = user.lname
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = token.id
      session.user.name = token.name
      session.user.image = token.image
      session.user.fname = token.fname
      session.user.lname = token.lname
      return session
    },
  },
})
