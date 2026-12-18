'use server'

import { getServerSession } from 'next-auth'
import { type Session } from 'next-auth'

export const getSession = async (): Promise<Session | null> => {
    const session = await getServerSession()

    return session
}
