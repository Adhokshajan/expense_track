# Email Setup Guide for Budget Alerts

This guide explains how to set up email notifications when users exceed their monthly budget.

## Overview

The app sends both:
1. **Local notifications** (already working)
2. **Email notifications** (requires backend setup)

## Setup Options

### Option 1: Firebase Cloud Functions (Recommended)

#### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
firebase login
```

#### Step 2: Initialize Functions
```bash
firebase init functions
```
- Select your Firebase project
- Choose JavaScript or TypeScript
- Install dependencies

#### Step 3: Install Email Package
```bash
cd functions
npm install nodemailer
# OR for SendGrid
npm install @sendgrid/mail
```

#### Step 4: Configure Email Service

**For Gmail/Nodemailer:**
```bash
firebase functions:config:set email.user="your-email@gmail.com"
firebase functions:config:set email.password="your-app-password"
```

**For SendGrid:**
```bash
firebase functions:config:set sendgrid.key="your-sendgrid-api-key"
```

#### Step 5: Deploy Functions
```bash
firebase deploy --only functions
```

#### Step 6: Update Firebase Config
The `firebase/config.js` already includes Functions initialization.

### Option 2: Backend API Endpoint

If you prefer to use your own backend:

1. Create an API endpoint (Node.js/Express, Python/Flask, etc.)
2. Update `utils/emailService.js` with your endpoint URL
3. Handle email sending on your server

Example endpoint:
```javascript
POST /api/send-budget-alert
Body: {
  email: string,
  userName: string,
  budgetAmount: number,
  totalExpenses: number,
  exceededBy: number
}
```

### Option 3: Third-Party Email Service (Direct)

You can use services like:
- **SendGrid** (Free tier: 100 emails/day)
- **Mailgun** (Free tier: 5,000 emails/month)
- **AWS SES** (Pay as you go)
- **Resend** (Free tier: 3,000 emails/month)

## Email Service Configuration

### Gmail Setup (Nodemailer)

1. Enable 2-Step Verification on your Google account
2. Generate an App Password:
   - Go to Google Account → Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. Use the app password in Firebase config

### SendGrid Setup

1. Sign up at [SendGrid](https://sendgrid.com)
2. Create an API key
3. Verify your sender email
4. Set API key in Firebase config

### Mailgun Setup

1. Sign up at [Mailgun](https://www.mailgun.com)
2. Get API key and domain
3. Verify domain
4. Update Cloud Function to use Mailgun SDK

## Testing

### Test Email Function Locally
```bash
firebase functions:shell
sendBudgetAlertEmail({
  email: "test@example.com",
  userName: "Test User",
  budgetAmount: 10000,
  totalExpenses: 12000,
  exceededBy: 2000
})
```

### Test from App
1. Set a monthly budget
2. Add expenses until budget is exceeded
3. Check email inbox for alert

## Troubleshooting

### Email Not Sending

1. **Check Firebase Functions logs:**
   ```bash
   firebase functions:log
   ```

2. **Verify authentication:**
   - User must be logged in
   - Function must check `context.auth`

3. **Check email service configuration:**
   - Verify API keys/passwords are set correctly
   - Check sender email is verified

4. **Check spam folder:**
   - Emails might be marked as spam

### Functions Not Deploying

1. **Check Node.js version:**
   - Functions require Node.js 14 or higher
   - Update in `package.json` if needed

2. **Check dependencies:**
   ```bash
   cd functions
   npm install
   ```

3. **Check billing:**
   - Firebase requires Blaze plan for Cloud Functions
   - Upgrade if needed

## Security Considerations

1. **Never expose API keys in client code**
2. **Use Firebase Functions config for secrets**
3. **Verify user authentication in functions**
4. **Rate limit email sending**
5. **Validate email addresses**

## Cost Considerations

- **Firebase Functions**: Pay per invocation
- **Email Services**: 
  - Free tiers available (SendGrid, Mailgun)
  - Gmail: Free but limited
  - Consider rate limiting for production

## Production Checklist

- [ ] Functions deployed and tested
- [ ] Email service configured
- [ ] Sender email verified
- [ ] Rate limiting implemented
- [ ] Error handling in place
- [ ] Logging configured
- [ ] Monitoring set up

## Support

For issues:
1. Check Firebase Functions logs
2. Verify email service status
3. Test email sending manually
4. Check Firebase Console for errors

