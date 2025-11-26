'use client'
import SessionWrapper from '@/app/components/SessionWrapper.js'
import { useRouter } from "next/navigation"

export default function Dashboard() {
  const router = useRouter()

  
  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center">
      <SessionWrapper>
        {(session) => (
          <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">
              Welcome, {session?.user?.email}
            </h2>

            <p className="text-gray-600 mb-6">You are successfully logged in!</p>

            <button
              onClick={() => router.push("/dashboard/moredetails")}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-300"
            >
              More Details
            </button>
          </div>
        )}
      </SessionWrapper>
    </div>
  )
}
