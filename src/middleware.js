// middleware.js
import { auth } from "@/auth.config" // ✅ Use the lightweight version

export default auth((req) => {
  const isLoggedIn = !!req.auth

  if (!isLoggedIn) {
    return Response.redirect(new URL("/login", req.url))
  }

  return null // Allow access
})

export const config = {
  matcher: ["/dashboard/:path*"],
}
