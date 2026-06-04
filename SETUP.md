# Dutch Student Budget Tracker - Setup Instructions

## Quick Start Guide

### 1. Install Dependencies
Open a terminal in the project directory and run:
```bash
npm install
```

### 2. Set Up Firebase

#### Create a Firebase Project
1. Go to https://console.firebase.google.com
2. Click "Create a project"
3. Enter project name "DutchStudentBudgetTracker"
4. Click "Create project"

#### Enable Authentication
1. In Firebase Console, go to **Authentication**
2. Click **Get started**
3. Enable **Email/Password** provider
4. Save

#### Create Firestore Database
1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Select **Start in test mode** (for development)
4. Click **Create**

#### Get Firebase Config
1. In Firebase Console, click **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click the `</>` icon to create a web app
4. Copy ALL the config values

### 3. Configure Environment Variables
1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Open `.env.local` and paste your Firebase config:
```
VITE_FIREBASE_API_KEY=your_key_here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Run Development Server
```bash
npm run dev
```

The app will open at http://localhost:3000

### 5. Create Sample Account
- Sign up with: student@example.com / password123
- Start tracking expenses!

## Features Ready to Use

✅ User authentication (signup/login)
✅ Add, view, and delete expenses
✅ Categorize expenses (Rent, Groceries, Transport, etc.)
✅ Set monthly budgets
✅ Track spending vs budget
✅ Create and monitor savings goals
✅ Dashboard with quick overview
✅ Profile management
✅ Responsive mobile design

## Firestore Security Rules (for testing)

In Firebase Console → Firestore Database → Rules, use:

```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /expenses/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    match /budgets/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    match /goals/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

## Build for Production

```bash
npm run build
npm run preview
```

## Troubleshooting

**Issue**: "Cannot GET /"
- Make sure Firebase config is correct in `.env.local`
- Check that Firestore is initialized

**Issue**: "Firebase is not initialized"
- Verify all environment variables are set
- Restart the dev server: `npm run dev`

**Issue**: Can't login
- Check email/password is correct
- Ensure Email/Password auth is enabled in Firebase Console

## Next Steps

1. Deploy to Vercel or Netlify
2. Add expense categories customization
3. Implement expense splitting feature
4. Add recurring expenses
5. Create monthly reports/exports

---
Happy budgeting! 💚
