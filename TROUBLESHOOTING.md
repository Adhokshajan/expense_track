# Troubleshooting Guide

## Navigation Issues

### Error: "The action 'NAVIGATE' with payload {"name":"ExpenseList"} was not handled by any navigator"

This error occurs when trying to navigate to a screen that doesn't exist in the current navigation context.

**Solution:**
The navigation structure has been fixed. The correct way to navigate between screens is:

1. **From Home Screen to Expenses Tab:**
   ```javascript
   navigation.navigate('Expenses')
   ```

2. **From Home Screen to Add Expense:**
   ```javascript
   navigation.navigate('AddExpense')
   ```

3. **From Expense List to Edit Expense:**
   ```javascript
   navigation.navigate('EditExpense', { expense })
   ```

### Navigation Structure

The app uses nested navigation:

```
AppNavigator (Stack)
└── MainTabs (Bottom Tabs)
    ├── Home (Stack)
    │   ├── HomeMain
    │   └── AddExpense
    ├── Expenses (Stack)
    │   ├── ExpenseListMain
    │   ├── AddExpense
    │   └── EditExpense
    ├── Analytics
    └── Profile
```

### Common Navigation Patterns

1. **Tab Navigation:**
   - Use tab names: 'Home', 'Expenses', 'Analytics', 'Profile'

2. **Stack Navigation within tabs:**
   - From Home tab: navigate to 'AddExpense'
   - From Expenses tab: navigate to 'AddExpense' or 'EditExpense'

3. **Cross-tab navigation:**
   - To switch tabs: navigate to tab name ('Expenses', 'Analytics', etc.)

## Firebase Issues

### Authentication not working
1. Check if Email/Password is enabled in Firebase Console
2. Verify Firebase configuration in `firebase/config.js`
3. Check console for authentication errors

### Firestore permission denied
1. Verify Firestore security rules
2. Check if user is authenticated
3. Ensure user ID matches the document owner

### Firestore indexing error
**Error:** "The query requires an index"
**Solution:**
1. **Quick Fix:** The query has been updated to avoid indexing requirements
2. **Alternative:** Click the provided link in the error to create the index automatically
3. **Manual:** Go to Firebase Console → Firestore → Indexes → Create Index
4. **Best Practice:** Use client-side sorting for small datasets

### Data not syncing
1. Check internet connection
2. Verify Firestore rules allow read/write
3. Check Firebase Console for errors
4. Ensure no indexing errors in console

## App Crashes

### Common causes:
1. Missing dependencies - run `npm install`
2. Firebase config not set up
3. Navigation to non-existent screens
4. Missing assets (icons, splash screen)

### Solutions:
1. Check console logs for specific error messages
2. Verify all imports are correct
3. Ensure Firebase is properly configured
4. Check that all required assets are in the assets folder

## Performance Issues

### Slow loading:
1. Check Firestore query efficiency
2. Implement pagination for large datasets
3. Use proper indexing in Firestore

### Memory issues:
1. Check for memory leaks in useEffect hooks
2. Properly clean up listeners and subscriptions
3. Optimize image loading and caching

## Development Tips

1. **Use React Native Debugger** for better debugging
2. **Check Metro bundler logs** for build issues
3. **Use Firebase Console** to monitor data and authentication
4. **Test on both iOS and Android** for platform-specific issues

## Getting Help

If you encounter issues not covered here:

1. Check the console logs for specific error messages
2. Verify your Firebase configuration
3. Ensure all dependencies are installed
4. Check the React Navigation documentation
5. Review the Firebase documentation

## Quick Fixes

### Reset navigation state:
```javascript
// In your component
import { CommonActions } from '@react-navigation/native';

const resetNavigation = () => {
  navigation.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    })
  );
};
```

### Clear AsyncStorage:
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const clearStorage = async () => {
  await AsyncStorage.clear();
};
```

### Reset Firebase Auth:
```javascript
import { signOut } from 'firebase/auth';
import { auth } from './firebase/config';

const resetAuth = async () => {
  await signOut(auth);
};
```
