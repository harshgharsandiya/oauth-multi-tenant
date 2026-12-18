'use client'

import { signOut } from 'next-auth/react'
import { useState } from 'react'

export default function SignOutButton() {
    const [isLoading, setIsLoading] = useState(false)

    const handleSignOut = async () => {
        setIsLoading(true)
        await signOut({ callbackUrl: '/' })
    }

    return (
        <button
            type="button"
            onClick={handleSignOut}
            disabled={isLoading}
            className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-xs transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
            {isLoading ? 'Signing out...' : 'Sign out'}
        </button>
    )
}
