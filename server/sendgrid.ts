import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable not set - email functionality will be limited");
}

const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<{ success: boolean; message: string }> {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      // For demo purposes, simulate email sending
      console.log(`[DEMO] Email sent to ${params.to}: ${params.subject}`);
      return {
        success: true,
        message: `Demo email sent to ${params.to}`
      };
    }

    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });

    return {
      success: true,
      message: `Email sent successfully to ${params.to}`
    };
  } catch (error) {
    console.error('SendGrid email error:', error);
    return {
      success: false,
      message: `Failed to send email: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function sendInvestorEmail(investorEmail: string, pitch: string): Promise<{ success: boolean; message: string }> {
  const subject = "Revolutionary AI Agent Platform - Investment Opportunity";
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">AXIIS - AI Agent Workforce Platform</h2>
      
      <p>Dear Investor,</p>
      
      <p>I hope this email finds you well. I'm excited to share an innovative AI platform that's revolutionizing how startups operate.</p>
      
      <h3>The Opportunity:</h3>
      <p>${pitch}</p>
      
      <h3>Why AXIIS?</h3>
      <ul>
        <li>🤖 Complete AI workforce replacing multiple human roles</li>
        <li>💡 Real-time agent collaboration and thinking processes</li>
        <li>🚀 From idea to MVP in minutes, not months</li>
        <li>📈 Scalable solution for startup ecosystem</li>
      </ul>
      
      <p>I'd love to schedule a demo to show you the platform in action.</p>
      
      <p>Best regards,<br>
      AXIIS Founder</p>
      
      <hr style="margin: 20px 0;">
      <small style="color: #666;">This email was automatically generated and sent by our AI Sales Agent.</small>
    </div>
  `;

  return await sendEmail({
    to: investorEmail,
    from: "founder@axiis.ai", // This should be a verified sender
    subject,
    html,
    text: `AXIIS - AI Agent Platform Investment Opportunity\n\n${pitch}\n\nLet's schedule a demo!`
  });
}

export async function sendOutreachEmails(contacts: Array<{ email: string; name: string; company: string }>, product: string): Promise<Array<{ email: string; success: boolean; message: string }>> {
  const results = [];
  
  for (const contact of contacts) {
    const subject = `Transform ${contact.company} with AI - Quick Demo?`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <p>Hi ${contact.name},</p>
        
        <p>I noticed ${contact.company} is in a competitive space. What if I told you there's a way to get the productivity of an entire startup team for the cost of a single employee?</p>
        
        <p><strong>${product}</strong> is helping companies like yours:</p>
        <ul>
          <li>✅ Reduce operational costs by 80%</li>
          <li>✅ Accelerate development cycles</li>
          <li>✅ Make data-driven decisions instantly</li>
        </ul>
        
        <p>Worth a 15-minute demo this week?</p>
        
        <p>Best,<br>
        Sales Team</p>
        
        <hr style="margin: 20px 0;">
        <small style="color: #666;">Sent by AI Sales Agent</small>
      </div>
    `;

    const result = await sendEmail({
      to: contact.email,
      from: "sales@axiis.ai",
      subject,
      html,
      text: `Hi ${contact.name}, quick question about ${contact.company}'s growth plans...`
    });

    results.push({
      email: contact.email,
      ...result
    });

    // Small delay between emails to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  return results;
}
