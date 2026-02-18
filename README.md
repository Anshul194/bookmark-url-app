# Smart Bookmark App 🔖

A modern, beautiful bookmark manager built with Next.js, MongoDB, and Google OAuth. Features real-time synchronization and a premium UI design.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-cyan)

## ✨ Features

- ✅ **Google OAuth Authentication** - Secure sign-in with Google accounts (no email/password required)
- ✅ **Private Bookmarks** - Each user can only see their own bookmarks
- ✅ **Real-time Updates** - Bookmark list updates automatically across tabs without page refresh
- ✅ **Beautiful UI** - Premium design with gradients, animations, and glassmorphism effects
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- ✅ **Full CRUD Operations** - Create, read, and delete bookmarks with ease
- ✅ **MongoDB Integration** - Scalable database solution
- ✅ **Vercel Ready** - Optimized for deployment on Vercel

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Authentication**: NextAuth.js with Google OAuth
- **Database**: MongoDB
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A MongoDB database (MongoDB Atlas recommended)
- Google Cloud Console project with OAuth 2.0 credentials

## 🛠️ Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd bookmark
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up MongoDB

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Whitelist your IP address or use `0.0.0.0/0` for all IPs (development only)

### 4. Set up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure the OAuth consent screen
6. Set the authorized redirect URI:
   - Development: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://your-domain.com/api/auth/callback/google`
7. Copy your Client ID and Client Secret

### 5. Configure environment variables

Update the `.env.local` file with your credentials:

```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookmark-app?retryWrites=true&w=majority

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
bookmark/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth configuration
│   │   └── bookmarks/            # Bookmark API routes
│   ├── auth/
│   │   └── signin/               # Sign-in page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── AddBookmarkForm.tsx       # Add bookmark form
│   ├── AuthProvider.tsx          # NextAuth session provider
│   ├── BookmarkList.tsx          # Bookmark list display
│   └── Header.tsx                # App header
├── lib/
│   ├── models/
│   │   ├── Bookmark.ts           # Bookmark model
│   │   └── User.ts               # User model
│   └── mongodb.ts                # MongoDB connection
├── types/
│   └── next-auth.d.ts            # NextAuth type definitions
└── .env.local                    # Environment variables
```

## 🚢 Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repository
4. Add environment variables:
   - `MONGODB_URI`
   - `NEXTAUTH_URL` (use your Vercel domain)
   - `NEXTAUTH_SECRET`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
5. Click "Deploy"

### 3. Update Google OAuth redirect URI

Add your Vercel domain to Google Cloud Console:
```
https://your-app.vercel.app/api/auth/callback/google
```

## 🎨 Features Walkthrough

### Authentication
- Users sign in using their Google account
- No registration form or password management needed
- Secure session management with NextAuth

### Adding Bookmarks
- Simple form with URL and title fields
- Instant validation and feedback
- Smooth animations on submit

### Real-time Updates
- Bookmarks sync automatically every 5 seconds
- Changes appear in all open tabs
- No manual refresh required

### Deleting Bookmarks
- Click the delete button on any bookmark
- Confirmation dialog prevents accidents
- Instant UI update

## 🐛 Troubleshooting

### MongoDB Connection Issues

**Problem:** `MongoServerError: Authentication failed`
- Ensure your MongoDB credentials are correct
- Check if your IP is whitelisted in MongoDB Atlas
- Verify the database name in the connection string

### Google OAuth Issues

**Problem:** `Redirect URI mismatch`
- Make sure the redirect URI in Google Cloud Console matches exactly
- Check both development and production URLs

**Problem:** `Access blocked: Authorization Error`
- Ensure the OAuth consent screen is configured
- Add your test email to the test users list (if in development mode)

### Real-time Updates Not Working

- Check browser console for errors
- Ensure the API routes are accessible
- Verify the session is active

## 📝 API Routes

### `GET /api/bookmarks`
Fetch all bookmarks for the authenticated user.

### `POST /api/bookmarks`
Create a new bookmark.

**Body:**
```json
{
  "url": "https://example.com",
  "title": "Example Website"
}
```

### `DELETE /api/bookmarks/[id]`
Delete a specific bookmark.

## 🎯 Future Enhancements

- [ ] Search and filter bookmarks
- [ ] Bookmark folders/categories
- [ ] Tags and labels
- [ ] Browser extension
- [ ] Export bookmarks
- [ ] Bookmark screenshots
- [ ] Share bookmarks with other users

## 📄 License

MIT License - feel free to use this project for learning or production!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💬 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

**Made with ❤️ using Next.js, MongoDB, and Tailwind CSS**
