
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { randomBytes, createHash } from 'crypto';
import {
  sendVerificationEmail,
  sendPasswordResetEmail,
} from '../utils/emailService';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    const skipEmailVerification =
      process.env.NODE_ENV === 'development' &&
      process.env.DEV_SKIP_EMAIL_VERIFICATION === 'true';
      console.log('Registration bypass check:', {
  nodeEnv: process.env.NODE_ENV,
  skipSetting: process.env.DEV_SKIP_EMAIL_VERIFICATION,
  bypassActive: skipEmailVerification,
});

    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: 'Please provide all required fields.',
      });
    }

    // Only students and parents can register publicly
    if (!['student', 'parent'].includes(role)) {
      return res.status(403).json({
        message: 'This account role cannot register publicly.',
      });
    }

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return res.status(400).json({
        message: 'Invalid input format.',
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2 || cleanName.length > 80) {
      return res.status(400).json({
        message: 'Name must contain between 2 and 80 characters.',
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        message: 'Please enter a valid email address.',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters.',
      });
    }

    // Check whether the account already exists
    const existingUser = await User.findOne({ email: cleanEmail });

    if (existingUser) {
      return res.status(409).json({
        message: 'An account with this email already exists.',
      });
    }

    // Securely hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Generate verification token only when verification is required
    const verificationToken = skipEmailVerification
      ? undefined
      : randomBytes(32).toString('hex');

    const hashedToken = verificationToken
      ? createHash('sha256')
          .update(verificationToken)
          .digest('hex')
      : undefined;

    const verificationTokenExpires = verificationToken
      ? new Date(Date.now() + 30 * 60 * 1000)
      : undefined;

    // Create account
    const user = await User.create({
      name: cleanName,
      email: cleanEmail,
      password: hashedPassword,
      role,
      isVerified: skipEmailVerification,
      verificationToken: hashedToken,
      verificationTokenExpires,
    });

    // Send verification email when bypass is disabled
    if (verificationToken) {
      const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;

      await sendVerificationEmail({
        email: user.email,
        verificationUrl,
      });
    }

    return res.status(201).json({
      message: skipEmailVerification
        ? 'Test account created successfully. You can now log in.'
        : 'Account created! Please verify your email before logging in.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
      },
    });
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'An account with this email already exists.',
      });
    }

    console.error('Registration error:', error);

    return res.status(500).json({
      message: 'Something went wrong during registration.',
    });
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  try {
    const token = req.query.token;

    if (typeof token !== 'string' || !token) {
      return res.status(400).json({
        message: 'Verification token is missing.',
      });
    }

    const hashedToken = createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await User.findOne({
      verificationToken: hashedToken,
      verificationTokenExpires: { $gt: new Date() },
    }).select('+verificationToken +verificationTokenExpires');

    if (!user) {
      return res.status(400).json({
        message: 'Verification link is invalid or has expired.',
      });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;

    await user.save();

    return res.status(200).json({
      message: 'Email verified successfully! You can now log in.',
    });
  } catch (error) {
    console.error('Email verification error:', error);

    return res.status(500).json({
      message: 'Something went wrong during email verification.',
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Please provide email and password.',
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select('+password');

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message: 'Please verify your email before logging in.',
      });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not configured.');
    }

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role,
      },
      jwtSecret,
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);

    return res.status(500).json({
      message: 'Something went wrong during login.',
    });
  }
};

export const resendVerificationEmail = async (
  req: Request,
  res: Response
) => {
  try {
    const { email } = req.body;

    if (typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        message: 'Please provide your email address.',
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(200).json({
        message: 'If the account exists, a verification email will be sent.',
      });
    }

    if (user.isVerified) {
      return res.status(200).json({
        message: 'Your email is already verified. You can log in.',
      });
    }

    const verificationToken = randomBytes(32).toString('hex');

    const hashedToken = createHash('sha256')
      .update(verificationToken)
      .digest('hex');

    user.verificationToken = hashedToken;
    user.verificationTokenExpires = new Date(
      Date.now() + 30 * 60 * 1000
    );

    await user.save();

    const frontendUrl = process.env.FRONTEND_URL;

    if (!frontendUrl) {
      throw new Error('FRONTEND_URL is not configured.');
    }

    const verificationUrl =
      `${frontendUrl}/verify-email?token=${verificationToken}`;

    await sendVerificationEmail({
      email: user.email,
      verificationUrl,
    });

    return res.status(200).json({
      message: 'A new verification email has been sent.',
    });
  } catch (error) {
    console.error('Resend verification error:', error);

    return res.status(500).json({
      message: 'Unable to resend verification email.',
    });
  }
};

export const forgotPassword = async (
  req: Request,
  res: Response
) => {
  try {
    const { email } = req.body;

    if (typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        message: 'Please provide your email address.',
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
      isVerified: true,
    }).select('+resetPasswordToken +resetPasswordExpires');

    // Do not reveal whether an account exists.
    if (!user) {
      return res.status(200).json({
        message: 'If your verified account exists, a password reset email will be sent.',
      });
    }

    const resetToken = randomBytes(32).toString('hex');

    const hashedToken = createHash('sha256')
      .update(resetToken)
      .digest('hex');

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(
      Date.now() + 30 * 60 * 1000
    );

    await user.save();

    const frontendUrl = process.env.FRONTEND_URL;

    if (!frontendUrl) {
      throw new Error('FRONTEND_URL is not configured.');
    }

    const resetUrl =
      `${frontendUrl}/reset-password?token=${resetToken}`;

    await sendPasswordResetEmail({
      email: user.email,
      resetUrl,
    });

    return res.status(200).json({
      message: 'If your verified account exists, a password reset email will be sent.',
    });
  } catch (error) {
    console.error('Forgot password error:', error);

    return res.status(500).json({
      message: 'Unable to process your password reset request.',
    });
  }
};

export const resetPassword = async (
  req: Request,
  res: Response
) => {
  try {
    const { token, newPassword } = req.body;

    if (
      typeof token !== 'string' ||
      !token ||
      typeof newPassword !== 'string'
    ) {
      return res.status(400).json({
        message: 'Please provide the reset token and new password.',
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: 'Password must contain at least 8 characters.',
      });
    }

    const hashedToken = createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpires');

    if (!user) {
      return res.status(400).json({
        message: 'Password reset link is invalid or has expired.',
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    return res.status(200).json({
      message: 'Password reset successfully. You can now log in.',
    });
  } catch (error) {
    console.error('Reset password error:', error);

    return res.status(500).json({
      message: 'Unable to reset your password.',
    });
  }
};
