# Smart Bookmark App - Setup Guide

## Quick Start (10 minutes)

### Step 1: MongoDB Setup (5 minutes)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account (M0 Sandbox - free forever)
3. Create a cluster (choose AWS, closest region)
4. Click "Connect" → "Connect your application"
5. Copy your connection string (looks like):
   ```
   mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password
7. Add `/bookmark-app` before the `?` in the URL:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/bookmark-app?retryWrites=true&w=majority
   ```

### Step 2: Google OAuth Setup (3 minutes)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (top-left dropdown)
3. Go to "APIs & Services" → "Credentials"
4. Click "Configure Consent Screen"
   - Choose "External"
   - Fill in app name: "Smart Bookmarks"
   - Add your email
   - Click "Save and Continue" through all steps
5. Go back to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
   - Application type: Web application
   - Name: "Smart Bookmarks"
   - Add authorized redirect URLs:
     ```
     http://localhost:3000/api/auth/callback/google
     ```
   - Click "Create"
6. Copy your **Client ID** and **Client Secret**

### Step 3: Environment Variables (1 minute)

Update `.env.local` with your credentials:

```env
# MongoDB - paste your connection string from Step 1
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/bookmark-app?retryWrites=true&w=majority

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-this-by-running-openssl-rand-base64-32

# Google OAuth - paste from Step 2
GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret-here
```

**Generate NEXTAUTH_SECRET:**

Open terminal and run:
```bash
openssl rand -base64 32
```

Or use this Node.js command:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### Step 4: Run the App (1 minute)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deployment to Vercel (5 minutes)

### Prepare for Deployment

1. **Create GitHub Repository**

```bash
git init
git add .
git commit -m "Initial commit - Smart Bookmark App"
git branch -M main
git remote add origin https://github.com/yourusername/smart-bookmark-app.git
git push -u origin main
```

2. **Deploy on Vercel**

   - Go to [Vercel](https://vercel.com)
   - Click "Import Project"
   - Select your  GitHub repository
   - Add environment variables:
     - `MONGODB_URI` - Your MongoDB connection string
     - `NEXTAUTH_URL` - Your Vercel domain (e.g., `https://your-app.vercel.app`)
     - `NEXTAUTH_SECRET` - Same value from development
     - `GOOGLE_CLIENT_ID` - Your Google Client ID
     - `GOOGLE_CLIENT_SECRET` - Your Google Client Secret
   - Click "Deploy"

3. **Update Google OAuth**

   After deployment, add your Vercel URL to Google Cloud Console:
   - Go to Google Cloud Console → Credentials
   - Edit your OAuth 2.0 Client ID
   - Add to "Authorized redirect URIs":
     ```
     https://your-app.vercel.app/api/auth/callback/google
     ```
   - Click "Save"

4. **Test Your Live App**

   Visit your Vercel URL and test all features!

---

## Troubleshooting

### "MongoServerError: bad auth"
✅ **Fix:** Check your MongoDB password in the connection string  
✅ **Fix:** Ensure you have network access (0.0.0.0/0 in MongoDB Atlas Network Access)

### "Redirect URI mismatch"
✅ **Fix:** Verify the redirect URI in Google Console matches exactly:
   - Development: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://your-app.vercel.app/api/auth/callback/google`

### "Access blocked: Authorization Error"
✅ **Fix:** Configure OAuth consent screen in Google Cloud Console
✅ **Fix:** Add your test email to test users (if app is in testing mode)

### Build succeeds but app doesn't work locally
✅ **Fix:** Ensure `.env.local` has all required values
✅ **Fix:** Restart the dev server after updating environment variables

---

## Features Checklist

Test these features after setup:

- [ ] Google sign-in works
- [ ] Can add a bookmark (URL + title)
- [ ] Bookmarks appear in the list
- [ ] Can delete a bookmark
- [ ] Open two browser tabs - bookmark added in one appears in the other (real-time sync)
- [ ] Sign out works
- [ ] After sign-out, cannot access bookmarks
- [ ] Bookmarks are private (create second Google account to test)

---

## Next Steps

After basic setup, you can enhance the app:

1. **Search functionality** - Filter bookmarks by title or URL
2. **Categories/Folders** - Organize bookmarks
3. **Tags** - Add multiple tags per bookmark
4. **Bulk operations** - Delete multiple bookmarks
5. **Export** - Download bookmarks as JSON/CSV
6. **Chrome Extension** - One-click bookmark saving
7. **Sharing** - Share bookmark collections with others

---

## Support

If you encounter issues:

1. Check the [README.md](README.md) for detailed information
2. Review error messages in the browser console (F12)
3. Check the terminal for server errors
4. Verify all environment variables are set correctly

**Emergency reset:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

**Need help?** Open an issue on GitHub with:
- Error message
- Steps to reproduce
- Screenshots (if applicable)
