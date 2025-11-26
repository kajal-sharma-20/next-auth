'use client'
import { useSession } from 'next-auth/react'

export default function SessionWrapper({ children }) {
  const { data: session, status } = useSession()

  if (status === 'loading') return <p>Loading...</p>

  return typeof children === 'function' ? children(session) : children
}
