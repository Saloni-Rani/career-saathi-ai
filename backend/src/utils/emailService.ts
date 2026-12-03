 
import { Resend } from 'resend';

interface VerificationEmailParams {
  email: string;
  verificationUrl: string;
}

export const sendVerificationEmail = async ({
  email,
  verificationUrl,
}: VerificationEmailParams) => {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const recipient =
    process.env.RESEND_TEST_EMAIL || email;

  const from = process.env.RESEND_FROM_EMAIL;

  if (!process.env.RESEND_API_KEY || !from) {
    throw new Error('Resend email configuration is missing.');
  }

  const { data, error } = await resend.emails.send({
    from,
    to: recipient,
    subject: 'Verify your CareerSaathi AI account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2>Welcome to CareerSaathi AI!</h2>
        <p>Thank you for creating your account.</p>
        <p>Please click the button below to verify your email address.</p>
        <a href="${verificationUrl}"
           style="display: inline-block; padding: 12px 24px;
           background: #0f766e; color: white; text-decoration: none;
           border-radius: 6px;">
          Verify My Email
        </a>
        <p>This verification link expires in 30 minutes.</p>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const sendPasswordResetEmail = async ({
  email,
  resetUrl,
}: {
  email: string;
  resetUrl: string;
}) => {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const recipient = process.env.RESEND_TEST_EMAIL || email;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!process.env.RESEND_API_KEY || !from) {
    throw new Error('Resend email configuration is missing.');
  }

  const { data, error } = await resend.emails.send({
    from,
    to: recipient,
    subject: 'Reset your CareerSaathi AI password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2>Password Reset Request</h2>
        <p>We received a request to reset your CareerSaathi AI password.</p>
        <p>Click below to choose a new password.</p>
        <a href="${resetUrl}"
           style="display: inline-block; padding: 12px 24px;
           background: #0f766e; color: white; text-decoration: none;
           border-radius: 6px;">
          Reset My Password
        </a>
        <p>This link expires in 30 minutes.</p>
        <p>If you did not request this, you can ignore this email.</p>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

