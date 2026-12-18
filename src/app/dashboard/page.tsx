import { Suspense } from 'react'
import { authConfig } from '@/lib/auth'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import SignOutButton from '@/components/sign-out/sign-out-button'

// 1. Dynamic component that reads the session cookies
async function DashboardContent() {
    const session = await getServerSession(authConfig)

    const user = session?.user
    const initials = (user?.name ?? user?.email ?? 'U')
        .split(' ')
        .filter(Boolean)
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    {user?.image ? (
                        <img
                            src={user.image}
                            alt={user.name ?? 'Profile'}
                            referrerPolicy="no-referrer"
                            className="h-16 w-16 rounded-full border border-gray-200 object-cover"
                        />
                    ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-lg font-semibold text-gray-700">
                            {initials}
                        </div>
                    )}

                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-xl font-semibold text-gray-900">
                                Hello, {user?.name ?? 'Unknown user'}
                            </h1>
                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                                Active
                            </span>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">
                            {user?.email ?? 'No email provided'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-8 border-t border-gray-100 pt-6">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Session Details
                </h2>
                <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
                        <dt className="text-xs font-medium text-gray-500">
                            Full Name
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-gray-900">
                            {user?.name ?? 'Unknown user'}
                        </dd>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
                        <dt className="text-xs font-medium text-gray-500">
                            Email Address
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-gray-900">
                            {user?.email ?? 'Not available'}
                        </dd>
                    </div>
                </dl>
            </div>
        </div>
    )
}

// 2. Main page renders static shell + Suspense boundary
export default function Dashboard() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 text-sm font-semibold text-white">
                            M
                        </div>
                        <span className="text-base font-semibold text-gray-900">
                            Dashboard
                        </span>
                    </div>

                    <SignOutButton />
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <Suspense
                    fallback={
                        <div className="h-64 animate-pulse rounded-2xl border border-gray-200 bg-white p-8" />
                    }
                >
                    <DashboardContent />
                </Suspense>
            </main>
        </div>
    )
}
