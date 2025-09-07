# EmailJS Troubleshooting Guide

## 🚨 422 Error: "The recipients address is empty"

### **SOLUTION FOUND!** 

This error occurs because your EmailJS template is not configured to use the `{{to_email}}` variable. Here's how to fix it:

#### **Step 1: Update Your EmailJS Template**
Go to https://dashboard.emailjs.com/templates and edit your template `template_6f2u8de`:

1. **In the "To Email" field**: Enter `{{to_email}}`
2. **Or set a fixed recipient**: Enter `mani@mshglobal.com` directly
3. **Save and activate** the template

#### **Step 2: Template Configuration**
Your template should look like this:

**To Email:** `{{to_email}}` or `mani@mshglobal.com`

**Subject:** `New Contact Message from {{from_name}}`

**Body:**
```
Hi,

You have received a new contact form message:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Message: {{message}}

Best regards,
MSH Global Website
```

#### **Step 3: Alternative - Remove to_email from Code**
If you prefer to hardcode the recipient, update the contact forms to not send `to_email`:

```javascript
const templateParams = {
  from_name: formData.name,
  from_email: formData.email,
  phone: formData.phone,
  message: formData.message
  // Remove to_email from here
};
```

### **Why This Happens:**
- EmailJS templates need to know where to send emails
- If "To Email" field is empty or not set to a variable/fixed email, you get this error
- The template must be activated after making changes

### **Quick Fix:**
1. Go to EmailJS Dashboard → Templates
2. Edit `template_6f2u8de`
3. In "To Email" field, put: `mani@mshglobal.com`
4. Save and make sure template is activated
5. Test the form again

### **Current Configuration:**
- **Public Key**: `kAHeiOtuhEB4QBq-`
- **Service ID**: `service_ma5a9va`
- **Template ID**: `template_6f2u8de`
