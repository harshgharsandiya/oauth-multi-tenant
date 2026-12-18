import GoogleSignIn from '@/components/sign-in/google-sign-in'

export default function Home() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                        Welcome
                    </h1>
                    <p className="mt-1.5 text-sm text-gray-500">
                        Sign in to continue to your workspace
                    </p>
                </div>

                <GoogleSignIn />
            </div>
        </main>
    )
}
