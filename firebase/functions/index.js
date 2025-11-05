/**
 * Firebase Cloud Functions for Expense Tracker
 * 
 * To deploy these functions:
 * 1. Install Firebase CLI: npm install -g firebase-tools
 * 2. Login: firebase login
 * 3. Initialize: firebase init functions
 * 4. Install dependencies in functions folder: cd functions && npm install
 * 5. Deploy: firebase deploy --only functions
 * 
 * Required packages (install in functions folder):
 * - firebase-functions
 * - firebase-admin
 * - nodemailer (for email) OR sendgrid/mailgun SDK
 */

const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

/**
 * Send budget alert email when user exceeds monthly budget
 * 
 * This function can be called from the client using:
 * const sendBudgetAlertEmail = httpsCallable(functions, 'sendBudgetAlertEmail');
 * await sendBudgetAlertEmail({ email, userName, budgetAmount, totalExpenses, exceededBy });
 */
exports.sendBudgetAlertEmail = functions.https.onCall(async (data, context) => {
  // Verify authentication
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { email, userName, budgetAmount, totalExpenses, exceededBy } = data;

  if (!email || !userName) {
    throw new functions.https.HttpsError('invalid-argument', 'Email and userName are required');
  }

  try {
    // Option 1: Using Nodemailer (requires SMTP configuration)
    const nodemailer = require('nodemailer');
    
    // Configure your email service (Gmail, SendGrid, etc.)
    const transporter = nodemailer.createTransport({
      service: 'gmail', // or use SMTP settings
      auth: {
        user: functions.config().email.user, // Set using: firebase functions:config:set email.user="your-email@gmail.com"
        pass: functions.config().email.password // Set using: firebase functions:config:set email.password="your-password"
      }
    });

    // Email content
    const mailOptions = {
      from: functions.config().email.user,
      to: email,
      subject: '⚠️ Budget Alert - Monthly Budget Exceeded',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #F44336;">⚠️ Budget Alert</h2>
          <p>Dear ${userName},</p>
          <p>You have exceeded your monthly budget limit.</p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Monthly Budget:</strong> ₹${budgetAmount.toLocaleString('en-IN')}</p>
            <p><strong>Total Expenses:</strong> ₹${totalExpenses.toLocaleString('en-IN')}</p>
            <p><strong>Exceeded by:</strong> ₹${exceededBy.toLocaleString('en-IN')}</p>
          </div>
          <p>Please review your spending habits and adjust your budget if needed.</p>
          <p>Best regards,<br>Expense Tracker App</p>
        </div>
      `,
      text: `
        Budget Alert
        
        Dear ${userName},
        
        You have exceeded your monthly budget limit.
        
        Monthly Budget: ₹${budgetAmount.toLocaleString('en-IN')}
        Total Expenses: ₹${totalExpenses.toLocaleString('en-IN')}
        Exceeded by: ₹${exceededBy.toLocaleString('en-IN')}
        
        Please review your spending habits and adjust your budget if needed.
        
        Best regards,
        Expense Tracker App
      `
    };

    await transporter.sendMail(mailOptions);
    
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new functions.https.HttpsError('internal', 'Failed to send email', error);
  }
});

/**
 * Alternative: Using SendGrid (more reliable, requires SendGrid account)
 * 
 * Install: npm install @sendgrid/mail
 * 
 * Set API key: firebase functions:config:set sendgrid.key="your-api-key"
 */
/*
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(functions.config().sendgrid.key);

exports.sendBudgetAlertEmailSendGrid = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { email, userName, budgetAmount, totalExpenses, exceededBy } = data;

  const msg = {
    to: email,
    from: 'noreply@expensetracker.com', // Verified sender email in SendGrid
    subject: '⚠️ Budget Alert - Monthly Budget Exceeded',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #F44336;">⚠️ Budget Alert</h2>
        <p>Dear ${userName},</p>
        <p>You have exceeded your monthly budget limit.</p>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Monthly Budget:</strong> ₹${budgetAmount.toLocaleString('en-IN')}</p>
          <p><strong>Total Expenses:</strong> ₹${totalExpenses.toLocaleString('en-IN')}</p>
          <p><strong>Exceeded by:</strong> ₹${exceededBy.toLocaleString('en-IN')}</p>
        </div>
        <p>Please review your spending habits and adjust your budget if needed.</p>
        <p>Best regards,<br>Expense Tracker App</p>
      </div>
    `
  };

  try {
    await sgMail.send(msg);
    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Error sending email:', error);
    throw new functions.https.HttpsError('internal', 'Failed to send email', error);
  }
});
*/

