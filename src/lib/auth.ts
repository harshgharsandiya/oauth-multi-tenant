import { type NextAuthOptions } from 'next-auth'
import GoogleProvider, { type GoogleProfile } from 'next-auth/providers/google'

export const authConfig: NextAuthOptions = {
    // Configure one or more authentication providers
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            allowDangerousEmailAccountLinking: true,
        }),
        // ...add more providers here
    ],

    callbacks: {
        async signIn({ account, profile }) {
            if (account?.provider == 'google') {
                const googleProfile = profile as GoogleProfile
                return (
                    googleProfile?.email_verified === true &&
                    googleProfile.email?.endsWith('@gmail.com') === true
                )
            }

            return true // Do different verification for other providers that don't have `email_verified`
        },
    },

    pages: {
        signIn: '/',
    },
}
