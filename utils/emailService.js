import { db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../firebase/config';

/**
 * Send email notification when budget is exceeded
 * This requires a Firebase Cloud Function to be set up
 * 
 * Alternative: Use a third-party email service API (SendGrid, Mailgun, etc.)
 */
export const sendBudgetExceededEmail = async (userEmail, userName, budgetAmount, totalExpenses) => {
  try {
    // Option 1: Using Firebase Cloud Functions (Recommended)
    const sendBudgetAlertEmail = httpsCallable(functions, 'sendBudgetAlertEmail');
    
    await sendBudgetAlertEmail({
      email: userEmail,
      userName: userName,
      budgetAmount: budgetAmount,
      totalExpenses: totalExpenses,
      exceededBy: totalExpenses - budgetAmount
    });
    
    return true;
  } catch (error) {
    console.error('Error sending email via Cloud Function:', error);
    
    // Option 2: Fallback to direct API call (if you have a backend endpoint)
    try {
      return await sendEmailViaAPI(userEmail, userName, budgetAmount, totalExpenses);
    } catch (apiError) {
      console.error('Error sending email via API:', apiError);
      return false;
    }
  }
};

/**
 * Alternative: Send email via a REST API endpoint
 * Replace with your actual backend endpoint
 */
const sendEmailViaAPI = async (userEmail, userName, budgetAmount, totalExpenses) => {
  const response = await fetch('YOUR_BACKEND_API_ENDPOINT/send-budget-alert', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: userEmail,
      userName: userName,
      budgetAmount: budgetAmount,
      totalExpenses: totalExpenses,
      exceededBy: totalExpenses - budgetAmount,
      subject: '⚠️ Budget Alert - Monthly Budget Exceeded',
      message: `Dear ${userName},\n\nYou have exceeded your monthly budget of ₹${budgetAmount.toLocaleString('en-IN')}.\n\nTotal Expenses: ₹${totalExpenses.toLocaleString('en-IN')}\nExceeded by: ₹${(totalExpenses - budgetAmount).toLocaleString('en-IN')}\n\nPlease review your spending habits.\n\nBest regards,\nExpense Tracker App`
    })
  });
  
  if (!response.ok) {
    throw new Error('Failed to send email');
  }
  
  return true;
};

/**
 * Send budget alert email using user data from Firestore
 */
export const sendBudgetAlertEmail = async (userId) => {
  try {
    // Get user data
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (!userDoc.exists()) {
      console.error('User not found');
      return false;
    }
    
    const userData = userDoc.data();
    const userEmail = userData.email;
    const userName = userData.name;
    const budgetAmount = userData.monthlyBudget || 0;
    
    // Calculate total expenses (you may need to pass this as parameter)
    // For now, we'll use the budget amount as a placeholder
    // In actual implementation, calculate from expenses
    
    if (!userEmail) {
      console.error('User email not found');
      return false;
    }
    
    // Send email
    return await sendBudgetExceededEmail(userEmail, userName, budgetAmount, 0);
  } catch (error) {
    console.error('Error in sendBudgetAlertEmail:', error);
    return false;
  }
};

