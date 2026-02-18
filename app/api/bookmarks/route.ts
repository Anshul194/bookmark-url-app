import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { getDatabase } from '@/lib/mongodb';
import { Bookmark } from '@/lib/models/Bookmark';
import { authOptions } from '@/lib/auth';

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const db = await getDatabase();
        const usersCollection = db.collection('users');
        const bookmarksCollection = db.collection<Bookmark>('bookmarks');

        const user = await usersCollection.findOne({ email: session.user.email });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const bookmarks = await bookmarksCollection
            .find({ userId: user._id.toString() })
            .sort({ createdAt: -1 })
            .toArray();

        return NextResponse.json(bookmarks);
    } catch (error) {
        console.error('Error fetching bookmarks:', error);
        return NextResponse.json(
            { error: 'Failed to fetch bookmarks' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { url, title } = await request.json();

        if (!url || !title) {
            return NextResponse.json(
                { error: 'URL and title are required' },
                { status: 400 }
            );
        }

        const db = await getDatabase();
        const usersCollection = db.collection('users');
        const bookmarksCollection = db.collection<Bookmark>('bookmarks');

        const user = await usersCollection.findOne({ email: session.user.email });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const newBookmark: Bookmark = {
            url,
            title,
            userId: user._id.toString(),
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        const result = await bookmarksCollection.insertOne(newBookmark);

        return NextResponse.json(
            { ...newBookmark, _id: result.insertedId },
            { status: 201 }
        );
    } catch (error) {
        console.error('Error creating bookmark:', error);
        return NextResponse.json(
            { error: 'Failed to create bookmark' },
            { status: 500 }
        );
    }
}
