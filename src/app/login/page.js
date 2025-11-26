'use client'
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const[error,seterror]=useState("")
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    seterror();

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    })

    if (res?.error) {
      seterror("Invalid Credentials")
      setEmail("")
      setPassword("")
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-6">Login</h2>
         {error&&<h1 className="text-red-500 text-center text-2xl">{error}</h1>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {setEmail(e.target.value) 
              seterror("")}}
            required
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
         
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {setPassword(e.target.value)
               seterror("")}}
            required
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500 mb-2">or</p>
          <button
            type="button"
            onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
            className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
          >
            Sign in with GitHub
          </button>
        </div>
      </div>
    </div>
  )
}
