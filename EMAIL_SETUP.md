# 📧 Email Setup Guide - Modern Academy School Website

## Email Integration - Contact Form to Gmail

Your website now has a fully functional contact form that sends emails directly to Gmail. Follow these simple steps to set it up.

## ⚡ QUICK SETUP (Recommended - No Configuration Needed)

### Option 1: Using FormSubmit.co (EASIEST - Zero Setup!)

The website is **already configured** to use **FormSubmit.co**, which requires NO setup!

**What you need to do:**
1. Open `js/script.js`
2. Find this line (around line 70):
   ```javascript
   const response = await fetch('https://formsubmit.co/ajax/modernacademyschool@gmail.com', {
   ```
3. Replace `modernacademyschool@gmail.com` with **your school's Gmail address**
4. Save the file
5. Done! ✓

**How it works:**
- When someone submits the form, the data is sent to FormSubmit.co
- FormSubmit.co forwards it to your Gmail inbox
- You'll receive emails directly in Gmail

**Testing:**
1. Go to the Contact page on your website
2. Fill out the form
3. Click "Send Message"
4. Check your Gmail inbox (it may take a few seconds)

---

## 🔧 Alternative: Using EmailJS (More Features)

If you want more control and features:

### Step 1: Create EmailJS Account
1. Go to: https://www.emailjs.com/
2. Click "Sign Up Free"
3. Create an account (use your Google account to sign up)
4. Verify your email

### Step 2: Connect Gmail
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add Service**
3. Select **Gmail** 
4. Click **Connect**
5. Sign in with your Gmail account and authorize EmailJS

### Step 3: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template:
   ```
   Name: Contact Form
   Subject: New Message from {{firstName}} {{lastName}}
   
   Message Body:
   New Contact Form Submission
   
   Name: {{firstName}} {{lastName}}
   Email: {{email}}
   Phone: {{phone}}
   Subject: {{subject}}
   
   Message:
   {{message}}
   ```

### Step 4: Get Your Keys
1. Go to **Account** → **API Keys**
2. Copy your **Public Key**
3. Open `js/email.js` in your website files
4. Find this line:
   ```javascript
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE';
   ```
5. Paste your public key there
6. Save the file

### Step 5: Update Template and Service IDs
In `js/email.js`, also update:
```javascript
const EMAILJS_SERVICE_ID = 'service_YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'template_YOUR_TEMPLATE_ID';
```

Get these IDs from your EmailJS dashboard.

---

## ✅ Testing the Contact Form

1. Open your website in a browser
2. Navigate to the **Contact** page
3. Fill in all fields:
   - First Name
   - Last Name
   - Email
   - Phone Number
   - Subject (select from dropdown)
   - Message
4. Click **Send Message**
5. You should see a success message
6. Check your Gmail inbox (check spam folder if not in inbox)

---

## 🛡️ Gmail Security Note

### If Using FormSubmit.co:
- No additional security steps needed
- FormSubmit.co handles all security
- Your Gmail is protected

### If Using EmailJS:
- EmailJS uses OAuth2 secure connection
- Your password is never shared
- Very secure and reliable

---

## 📝 Form Fields

The contact form includes:
- **First Name** (required)
- **Last Name** (required)
- **Email** (required, must be valid)
- **Phone** (required, must be valid)
- **Subject** (required, dropdown options)
- **Message** (required)

All fields are validated before sending.

---

## 🔍 Troubleshooting

### Problem: "Emails not arriving"
**Solution:**
1. Check spam/junk folder in Gmail
2. Verify the email address in the code is correct
3. Test with FormSubmit.co first (easiest option)
4. Check browser console for errors (F12 key)

### Problem: "CORS Error"
**Solution:**
- This is normal with FormSubmit.co - it's handled correctly
- The `_captcha: 'false'` setting bypasses this

### Problem: "Form won't submit"
**Solution:**
1. Check all fields are filled (red outline = missing)
2. Verify email format is valid
3. Verify phone number has at least 10 digits
4. Open browser console (F12) and check for errors

### Problem: "Can't see API keys"
**Solution:**
- For EmailJS: Make sure you're logged in
- Check the correct Gmail account is connected

---

## 🚀 Advanced: Custom Email Settings

### Using FormSubmit.co with Additional Features

You can add these optional fields to `contact.html`:

```html
<!-- Redirect after submission -->
<input type="hidden" name="_next" value="https://yourwebsite.com/thankyou.html">

<!-- Custom subject line -->
<input type="hidden" name="_subject" value="New contact from website">

<!-- Change honeypot field (spam protection) -->
<input type="hidden" name="_honey" value="">

<!-- Disable reCAPTCHA -->
<input type="hidden" name="_captcha" value="false">
```

### Rate Limiting
FormSubmit.co allows:
- Unlimited free submissions
- No credit card required
- No rate limiting for small sites

---

## 📧 Sending Test Emails

### From Command Line (Optional)

If you want to test, you can use these services:
- **Postman**: Test API endpoints
- **curl**: Command line testing
- **Mailtrap.io**: Email testing service

---

## 🔐 Security Best Practices

1. **NEVER** commit API keys to public repositories
2. **NEVER** share your EmailJS/FormSubmit keys publicly
3. Use `.env` files for sensitive data in production
4. Consider rate limiting if you expect high traffic
5. Validate email format (already done ✓)
6. Validate phone format (already done ✓)

---

## 📞 Email Format Examples

### What You'll Receive in Gmail:

```
From: FormSubmit.co <noreply@formsubmit.co>
To: yourschool@gmail.com
Subject: New Contact Form: Admissions Inquiry

---

New Contact Form Submission

Name: John Doe
Email: john@example.com
Phone: +1 (555) 123-4567
Subject: Admissions Inquiry

Message:
I'm interested in learning more about your school programs...
```

---

## 💡 Tips & Tricks

1. **Customize Thank You Message**: Edit the success message in `js/script.js` line 49
2. **Auto-Reply**: Set up Gmail filters to auto-reply to contact forms
3. **Labels**: Create a Gmail label "Website Inquiries" and auto-filter
4. **Notifications**: Set Gmail to notify you of new school website emails
5. **Archive**: Auto-archive after replying

---

## 🎯 Next Steps

1. ✅ Choose your email service (FormSubmit.co or EmailJS)
2. ✅ Update the configuration
3. ✅ Test the form
4. ✅ Share your website!

---

**Your contact form is ready to receive real emails from your website visitors!** 🎉

For support:
- FormSubmit.co: https://formsubmit.co/
- EmailJS: https://www.emailjs.com/
