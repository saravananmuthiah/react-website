// EmailJS Test Script
// Run this in browser console to test your EmailJS configuration

// Test EmailJS configuration
async function testEmailJS() {
  console.log('Testing EmailJS Configuration...');

  // Check environment variables
  console.log('Public Key:', process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
  console.log('Service ID:', process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID);
  console.log('Template ID:', process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID);

  try {
    // Initialize EmailJS
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);

    // Test parameters
    const testParams = {
      from_name: 'Test User',
      from_email: 'test@example.com',
      message: 'This is a test message',
      to_email: 'mani@mshglobal.com'
    };

    console.log('Sending test email with params:', testParams);

    const result = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      testParams
    );

    console.log('✅ Test successful:', result);
    return result;
  } catch (error) {
    console.error('❌ Test failed:', error);
    console.error('Error details:', error.text || error.message);
    return error;
  }
}

// Run the test
testEmailJS();
