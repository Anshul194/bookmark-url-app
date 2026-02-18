import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { getDatabase } from '@/lib/mongodb';
import { User } from '@/lib/models/User';

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    callbacks: {
        async signIn({ user, account }: any) {
            if (account?.provider === 'google') {
                const db = await getDatabase();
                const usersCollection = db.collection<User>('users');

                const existingUser = await usersCollection.findOne({
                    email: user.email!,
                });

                if (!existingUser) {
                    await usersCollection.insertOne({
                        email: user.email!,
                        name: user.name,
                        image: user.image,
                        googleId: account.providerAccountId,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    });
                } else {
                    await usersCollection.updateOne(
                        { email: user.email! },
                        {
                            $set: {
                                name: user.name,
                                image: user.image,
                                updatedAt: new Date(),
                            },
                        }
                    );
                }
            }
            return true;
        },
        async session({ session }: any) {
            if (session.user?.email) {
                const db = await getDatabase();
                const usersCollection = db.collection<User>('users');
                const dbUser = await usersCollection.findOne({
                    email: session.user.email,
                });

                if (dbUser) {
                    session.user.id = dbUser._id!.toString();
                }
            }
            return session;
        },
    },
    pages: {
        signIn: '/auth/signin',
    },
    secret: process.env.NEXTAUTH_SECRET,
};
