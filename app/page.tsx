'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { Bookmark } from '@/lib/models/Bookmark';
import Header from '@/components/Header';
import AddBookmarkForm from '@/components/AddBookmarkForm';
import BookmarkList from '@/components/BookmarkList';

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = useCallback(async () => {
    try {
      const response = await fetch('/api/bookmarks');
      if (response.ok) {
        const data = await response.json();
        setBookmarks(data);
      }
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    } else if (status === 'authenticated') {
      fetchBookmarks();
    }
  }, [status, router, fetchBookmarks]);

  // Real-time polling for updates (every 5 seconds)
  useEffect(() => {
    if (status !== 'authenticated') return;

    const interval = setInterval(fetchBookmarks, 1000);
    return () => clearInterval(interval);
  }, [status, fetchBookmarks]);

  const handleAddBookmark = async (url: string, title: string) => {
    const response = await fetch('/api/bookmarks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, title }),
    });

    if (response.ok) {
      const newBookmark = await response.json();
      setBookmarks([newBookmark, ...bookmarks]);
    } else {
      alert('Failed to add bookmark');
    }
  };

  const handleDeleteBookmark = async (id: string) => {
    const response = await fetch(`/api/bookmarks/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      setBookmarks(bookmarks.filter((b) => b._id?.toString() !== id));
    } else {
      alert('Failed to delete bookmark');
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <svg
              className="animate-spin h-12 w-12 text-indigo-600 mx-auto mb-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <p className="text-gray-600 font-medium">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <AddBookmarkForm onAdd={handleAddBookmark} />
          <BookmarkList
            bookmarks={bookmarks}
            onDelete={handleDeleteBookmark}
          />
        </div>
      </main>

      <footer className="mt-16 py-6 text-center text-gray-600 text-sm">
        <p>
          Made with ❤️ using Next.js, MongoDB, and Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
