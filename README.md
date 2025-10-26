# Expense Tracker - React Native App

A complete React Native expense tracking application with Firebase integration and notification support.

## 🚀 Features

- **Authentication**: Firebase Auth with email/password login and signup
- **Expense Management**: Add, edit, delete, and view expenses with real-time sync
- **Budget Tracking**: Set monthly budget and get alerts when exceeded
- **Analytics**: Visual charts showing spending patterns and category breakdowns
- **Notifications**: Local notifications when budget is exceeded
- **Offline Support**: Data caching with AsyncStorage
- **Clean UI**: Modern, intuitive interface with smooth navigation

## 📱 Screens

1. **Authentication Flow**
   - Login/Signup screens with form validation
   - Firebase Authentication integration

2. **Home Screen**
   - Budget overview with current month's spending
   - Category-wise spending chart
   - Quick action buttons

3. **Add/Edit Expense Screen**
   - Form with title, amount, category, date, and notes
   - Category dropdown with predefined options
   - Budget validation and notifications

4. **Expense List Screen**
   - All expenses sorted by date
   - Edit and delete functionality
   - Pull-to-refresh support

5. **Analytics Screen**
   - Pie chart for category breakdown
   - Bar chart for weekly spending trends
   - Detailed insights and statistics

6. **Profile/Settings Screen**
   - User information display
   - Monthly budget management
   - App settings and logout

## 🛠 Tech Stack

- **React Native** (Expo)
- **Firebase** (Authentication & Firestore)
- **React Navigation** (Stack + Bottom Tabs)
- **Context API** (State Management)
- **Expo Notifications** (Local Notifications)
- **React Native Chart Kit** (Analytics Charts)
- **AsyncStorage** (Offline Data Caching)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expense-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Get your Firebase configuration
   - Update `firebase/config.js` with your Firebase config

4. **Configure Firebase Config**
   ```javascript
   // firebase/config.js
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "your-app-id"
   };
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

## 🔧 Project Structure

```
expense-tracker/
├── components/
│   └── NotificationService.js
├── context/
│   ├── AuthContext.js
│   └── ExpenseContext.js
├── firebase/
│   └── config.js
├── navigation/
│   ├── AuthNavigator.js
│   └── AppNavigator.js
├── screens/
│   ├── auth/
│   │   ├── LoginScreen.js
│   │   └── SignupScreen.js
│   ├── AddExpenseScreen.js
│   ├── EditExpenseScreen.js
│   ├── ExpenseListScreen.js
│   ├── HomeScreen.js
│   ├── AnalyticsScreen.js
│   └── ProfileScreen.js
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── notifications.js
├── App.js
├── app.json
├── babel.config.js
└── package.json
```

## 🔥 Firebase Setup

### Authentication
1. Go to Firebase Console → Authentication → Sign-in method
2. Enable "Email/Password" provider
3. Configure any additional settings as needed

### Firestore Database
1. Go to Firebase Console → Firestore Database
2. Create database in production mode
3. Set up security rules:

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

## 📱 Usage

1. **Sign Up**: Create a new account with email and password
2. **Set Budget**: Go to Profile screen and set your monthly budget
3. **Add Expenses**: Use the "+" button to add new expenses
4. **Track Spending**: View analytics and spending patterns
5. **Get Alerts**: Receive notifications when budget is exceeded

## 🎨 Customization

### Colors
Update the color scheme in `utils/constants.js`:

```javascript
export const COLORS = {
  primary: '#2E86AB',
  secondary: '#A23B72',
  success: '#4CAF50',
  // ... other colors
};
```

### Categories
Modify expense categories in `utils/constants.js`:

```javascript
export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  // ... add your categories
];
```

## 🚀 Deployment

### Android
```bash
expo build:android
```

### iOS
```bash
expo build:ios
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support, email your-email@example.com or create an issue in the repository.

---

**Note**: Remember to replace the Firebase configuration with your actual project credentials before running the app.
