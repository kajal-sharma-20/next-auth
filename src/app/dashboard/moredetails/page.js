'use client'
import SessionWrapper from '@/app/components/SessionWrapper.js'
import { signOut } from 'next-auth/react'

export default function MoreDetailsPage() {
  return(
  <div className="min-h-screen bg-blue-100 flex items-center justify-center">
      <SessionWrapper>
        {(session) => (
          <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">More Details</h2>

            {session?.user?.image && (
              <img
                src={session.user.image}
                alt="User Avatar"
                className="w-24 h-24 mx-auto rounded-full mb-4 border border-blue-300"
              />
            )}

            <h3 className="text-lg font-semibold text-gray-800 mb-1">
              {session?.user?.fname} {session?.user?.lname}
            </h3>
            <p className="text-gray-600 mb-6">
              Email: {session?.user?.email}
            </p>

            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition duration-300"
            >
              Logout
            </button>
          </div>
        )}
      </SessionWrapper>
    </div>
  )
}
