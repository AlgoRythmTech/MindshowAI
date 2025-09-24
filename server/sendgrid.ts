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
      html: params.html || params.text,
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
  const subject = "🧠 Diffuer A.I.R - Agentic Intelligence Investment Opportunity";
  const html = `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #0f172a, #1e293b); color: white; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(90deg, #3b82f6, #8b5cf6); padding: 32px; text-align: center;">
        <h1 style="margin: 0; font-size: 28px; font-weight: 900; background: linear-gradient(45deg, #ffffff, #e2e8f0); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Diffuer A.I.R</h1>
        <p style="margin: 8px 0 0 0; font-size: 14px; letter-spacing: 2px; opacity: 0.9;">AGENTIC INTELLIGENCE FOR REALITY</p>
      </div>
      
      <div style="padding: 32px;">
        <p style="color: #e2e8f0; font-size: 16px; line-height: 1.6;">Dear Visionary Investor,</p>
        
        <p style="color: #cbd5e1; font-size: 16px; line-height: 1.6;">I'm reaching out to share a breakthrough in AI technology that's not just transforming startups—it's <strong style="color: white;">creating reality from pure thought</strong>.</p>
        
        <div style="background: rgba(59, 130, 246, 0.1); border-left: 4px solid #3b82f6; padding: 20px; margin: 24px 0; border-radius: 8px;">
          <h3 style="color: #60a5fa; margin-top: 0;">The Reality Revolution:</h3>
          <p style="color: #e2e8f0; margin-bottom: 0;">${pitch}</p>
        </div>
        
        <h3 style="color: #a78bfa;">Why Diffuer A.I.R Changes Everything:</h3>
        <ul style="color: #cbd5e1; line-height: 1.8;">
          <li>🧠 <strong>Neural Workforce:</strong> 8 specialized AI agents with visible thinking processes</li>
          <li>⚡ <strong>Reality Compiler:</strong> Ideas to deployed MVPs in real-time</li>
          <li>🌐 <strong>Autonomous Execution:</strong> Sends emails, writes code, analyzes markets</li>
          <li>💫 <strong>Infinite Scale:</strong> Complete startup operations for fraction of traditional cost</li>
        </ul>
        
        <div style="text-align: center; margin: 32px 0;">
          <div style="background: linear-gradient(90deg, #8b5cf6, #ec4899); padding: 16px 32px; border-radius: 12px; display: inline-block;">
            <p style="margin: 0; color: white; font-weight: bold;">Ready to witness the future?</p>
          </div>
        </div>
        
        <p style="color: #e2e8f0;">Let's schedule a live demonstration where you'll see our AI agents collaborate in real-time.</p>
        
        <p style="color: #cbd5e1;">Best regards,<br>
        <strong style="color: white;">Diffuer A.I.R Founder</strong></p>
      </div>
      
      <div style="background: rgba(15, 23, 42, 0.5); padding: 16px; text-align: center; border-top: 1px solid rgba(59, 130, 246, 0.2);">
        <small style="color: #64748b;">🤖 This email was autonomously generated and sent by our AI Sales Agent using Diffuer A.I.R</small>
      </div>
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
