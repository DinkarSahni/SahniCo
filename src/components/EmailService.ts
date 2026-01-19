// Email Service using EmailJS
// To set up: Create an account at https://www.emailjs.com/
// Add your service ID, template ID, and public key

interface EmailData {
  to_email: string;
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
  phone?: string;
  company?: string;
  [key: string]: string | undefined;
}

class EmailService {
  private serviceId = 'service_sahnico'; // Replace with your EmailJS service ID
  private contactTemplateId = 'template_contact'; // Replace with your EmailJS template ID
  private forgotPasswordTemplateId = 'template_forgot_password';
  private publicKey = 'YOUR_PUBLIC_KEY_HERE'; // Replace with your EmailJS public key
  
  // Admin email
  private adminEmail = 'dinkarsahni@gmail.com';

  async sendContactFormEmail(data: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    businessType?: string;
    service?: string;
    message: string;
  }): Promise<boolean> {
    try {
      // In a real implementation, this would call EmailJS API
      // For now, we'll simulate the email sending
      
      console.log('Sending contact form email to:', this.adminEmail);
      console.log('Email data:', data);

      // Construct email body
      const emailBody = `
NEW CONTACT FORM SUBMISSION
=============================

From: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
${data.company ? `Company: ${data.company}` : ''}
${data.businessType ? `Business Type: ${data.businessType}` : ''}
${data.service ? `Service Interested: ${data.service}` : ''}

Message:
${data.message}

=============================
Submitted at: ${new Date().toLocaleString('en-IN')}
      `;

      // In production, replace this with actual EmailJS call:
      /*
      const response = await emailjs.send(
        this.serviceId,
        this.contactTemplateId,
        {
          to_email: this.adminEmail,
          from_name: data.name,
          from_email: data.email,
          phone: data.phone,
          company: data.company || 'N/A',
          business_type: data.businessType || 'N/A',
          service: data.service || 'N/A',
          message: data.message,
          submission_time: new Date().toLocaleString('en-IN')
        },
        this.publicKey
      );
      */

      // Simulate successful email send
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return true;
    } catch (error) {
      console.error('Error sending contact email:', error);
      return false;
    }
  }

  async sendForgotPasswordEmail(data: {
    name: string;
    email: string;
    phone: string;
    pan: string;
    clientId?: string;
  }): Promise<boolean> {
    try {
      console.log('Sending forgot password email to:', this.adminEmail);
      console.log('Password reset request data:', data);

      const emailBody = `
PASSWORD RESET REQUEST
=============================

Client Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
PAN: ${data.pan}
${data.clientId ? `Client ID: ${data.clientId}` : ''}

ACTION REQUIRED:
Please verify this client's identity and contact them with a new password.

=============================
Requested at: ${new Date().toLocaleString('en-IN')}
      `;

      // In production, replace this with actual EmailJS call:
      /*
      const response = await emailjs.send(
        this.serviceId,
        this.forgotPasswordTemplateId,
        {
          to_email: this.adminEmail,
          client_name: data.name,
          client_email: data.email,
          client_phone: data.phone,
          client_pan: data.pan,
          client_id: data.clientId || 'N/A',
          request_time: new Date().toLocaleString('en-IN')
        },
        this.publicKey
      );
      */

      // Simulate successful email send
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return true;
    } catch (error) {
      console.error('Error sending forgot password email:', error);
      return false;
    }
  }

  async sendNotificationEmail(data: {
    clientEmail: string;
    clientName: string;
    subject: string;
    message: string;
    notificationType: string;
  }): Promise<boolean> {
    try {
      console.log('Sending notification email to client:', data.clientEmail);

      // Simulate successful email send
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return true;
    } catch (error) {
      console.error('Error sending notification email:', error);
      return false;
    }
  }

  async sendGeneralEmail(subject: string, body: string, recipientEmail?: string): Promise<boolean> {
    try {
      const emailTo = recipientEmail || this.adminEmail;
      console.log('Sending general email to:', emailTo);
      console.log('Subject:', subject);
      console.log('Body:', body);

      // Simulate successful email send
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return true;
    } catch (error) {
      console.error('Error sending general email:', error);
      return false;
    }
  }
}

export const emailService = new EmailService();

// Helper function for quick email sending
export async function sendEmail(subject: string, body: string, recipientEmail?: string): Promise<boolean> {
  return emailService.sendGeneralEmail(subject, body, recipientEmail);
}

// Instructions for setting up EmailJS:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add an email service (Gmail, Outlook, etc.) and note the Service ID
// 3. Create email templates for:
//    - Contact Form (template_contact)
//    - Forgot Password (template_forgot_password)
// 4. Get your Public Key from EmailJS dashboard
// 5. Replace the placeholder IDs above with your actual IDs
// 6. Install EmailJS: npm install @emailjs/browser
// 7. Import and use: import emailjs from '@emailjs/browser';
// 8. Uncomment the emailjs.send() calls in the methods above
