# Contact Form Setup Guide

## 🚨 IMPORTANT: Contact Form Configuration Required

The contact form is currently configured with placeholder values and **will not work** until you set up an email service.

## 📧 Email Service Options

### Option 1: Formspree (Recommended for Static Sites)

**Steps:**
1. Go to [formspree.io](https://formspree.io)
2. Sign up for a free account
3. Create a new form
4. You'll get a URL like: `https://formspree.io/f/xpzgkqyw`
5. Replace `YOUR_FORM_ID` in `src/components/sections/contact-form.tsx` with your actual form ID

**Configuration:**
- Set up email notifications
- Configure spam protection
- Set up auto-responders if needed

### Option 2: EmailJS (Alternative)

**Steps:**
1. Go to [emailjs.com](https://emailjs.com)
2. Sign up for a free account
3. Connect your email provider (Gmail, Outlook, etc.)
4. Create an email template
5. Get your service ID, template ID, and public key

**Code Changes:**
1. Uncomment the EmailJS code in `src/components/sections/contact-form.tsx`
2. Replace placeholder values with your actual IDs:
   ```typescript
   const serviceId = 'YOUR_SERVICE_ID';
   const templateId = 'YOUR_TEMPLATE_ID';
   const publicKey = 'YOUR_PUBLIC_KEY';
   ```
3. Comment out the Formspree code

### Option 3: Netlify Forms (Netlify deployment only)

**Steps:**
1. Add `netlify` attribute to the form in `src/components/sections/contact-form.tsx`
2. Add hidden input for form name
3. Deploy to Netlify

## 🧪 Testing the Form

### Before Setup:
- Form validation works (try submitting empty fields)
- Error messages display correctly
- Form resets after submission attempt

### After Setup:
- Fill out all fields correctly
- Submit the form
- Check for success message
- Verify emails are received
- Check spam folder if emails don't arrive

## 🔧 Current Form Features

✅ **Working Features:**
- Field validation (name, email, subject, message)
- Success/error message display via toast notifications
- Form reset after successful submission
- Responsive design
- Proper error handling with fallback contact info

❌ **Requires Setup:**
- Email delivery service
- Actual form submission endpoint

## 📞 Fallback Contact Information

If the form fails, users can contact directly:
- **Email**: sgpartnerindia@gmail.com
- **Phone**: 63633 75377
- **Address**: KG Halli, D'Souza Layout, Ashok Nagar, Bengaluru, Karnataka 560001

## 🚀 Quick Setup Commands

### For Formspree:
1. Sign up at formspree.io
2. Create form
3. Replace `YOUR_FORM_ID` in contact-form.tsx
4. Test form submission

### For EmailJS:
1. Sign up at emailjs.com
2. Configure email service
3. Uncomment EmailJS code
4. Add your credentials
5. Test form submission

## ⚠️ Important Notes

- **Free Plans**: Most services offer free plans with limited submissions
- **Spam Protection**: Configure spam protection to avoid abuse
- **Testing**: Always test with multiple email addresses
- **Backup**: Keep the direct contact information visible as backup

## 🆘 Troubleshooting

### Form not submitting:
- Check browser console for errors
- Verify the form endpoint URL is correct
- Check network tab for failed requests

### Emails not received:
- Check spam folder
- Verify email service configuration
- Test with different email addresses
- Check service limits (free plans have restrictions)

### Validation errors:
- Check form schema in the code
- Verify all required fields are present
- Test with different input values

---

**Next Step**: Choose an email service and configure the contact form before deploying to production.