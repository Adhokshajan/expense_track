# Firebase Setup Guide

Follow these steps to set up Firebase for your Expense Tracker app:

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "Expense Tracker"
4. Enable Google Analytics (optional)
5. Click "Create project"

## 2. Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Click "Save"

## 3. Create Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in production mode"
4. Select a location for your database
5. Click "Done"

## 4. Set Firestore Security Rules

1. In Firestore Database, go to "Rules" tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can only access their own expenses
    match /expenses/{expenseId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

3. Click "Publish"

## 5. Get Firebase Configuration

1. In Firebase Console, go to "Project settings" (gear icon)
2. Scroll down to "Your apps" section
3. Click "Add app" and select the web icon (</>)
4. Register your app with a nickname
5. Copy the Firebase configuration object

## 6. Update App Configuration

1. Open `firebase/config.js` in your project
2. Replace the placeholder configuration with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id"
};
```

## 7. Test the Setup

1. Run your app: `npm start`
2. Try creating a new account
3. Check Firebase Console to see if the user was created
4. Try adding an expense
5. Check Firestore to see if the expense was saved

## Troubleshooting

### Common Issues:

1. **Authentication not working**: Check if Email/Password is enabled in Firebase Console
2. **Database permission denied**: Verify Firestore security rules are correct
3. **App crashes on startup**: Check if Firebase config is properly set
4. **Data not syncing**: Ensure internet connection and check Firebase Console for errors

### Testing in Development:

For development, you can temporarily use these more permissive rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**⚠️ Warning**: Never use these permissive rules in production!

## Next Steps

Once Firebase is set up:

1. Test user registration and login
2. Test adding, editing, and deleting expenses
3. Test budget notifications
4. Deploy your app to Expo or app stores

## Support

If you encounter issues:
1. Check Firebase Console for error logs
2. Verify your configuration matches the Firebase project
3. Ensure all required services are enabled
4. Check the React Native Firebase documentation
