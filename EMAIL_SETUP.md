# Email Setup Instructions

## ✅ EmailJS Setup Complete

The "Contact Us" and "Get in Touch" forms are now fully configured to send emails to `mani@mshglobal.com` using EmailJS.

### Current Configuration:

- **Public Key**: `kAHeiOtuhEB4QBq-`
- **Service ID**: `eM_VLRcz9K51idvRVZv_1`
- **Template ID**: `template_6f2u8de`

### Environment Variables (in .env.local):
```
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=kAHeiOtuhEB4QBq-
NEXT_PUBLIC_EMAILJS_SERVICE_ID=eM_VLRcz9K51idvRVZv_1
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_6f2u8de
```

### Testing the Forms:

1. Run `npm run dev`
2. Go to `/contact` or `/get-started`
3. Fill out and submit the forms
4. Emails will be sent to `mani@mshglobal.com`

### Note:
- The forms are now fully functional and will send emails to the specified address.
- All form submissions will be sent to `mani@mshglobal.com`.
