
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Assessment from '../models/Assessment';

interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

// Submit a new assessment
export const submitAssessment = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;
    const { assessmentType, answers } = req.body;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        message: 'Invalid user session.',
      });
    }

    if (
      assessmentType !== 'quick' &&
      assessmentType !== 'detailed'
    ) {
      return res.status(400).json({
        message: 'Invalid assessment type.',
      });
    }

    const expectedQuestions =
      assessmentType === 'quick' ? 6 : 30;

    if (
      !Array.isArray(answers) ||
      answers.length !== expectedQuestions
    ) {
      return res.status(400).json({
        message: `Please complete all ${expectedQuestions} questions.`,
      });
    }

    const validAnswers = answers.every(
      (item) =>
        item &&
        typeof item.question === 'string' &&
        typeof item.category === 'string' &&
        typeof item.answer === 'string' &&
        item.question.trim() &&
        item.category.trim() &&
        item.answer.trim()
    );

    if (!validAnswers) {
      return res.status(400).json({
        message: 'Invalid assessment answers.',
      });
    }

    const assessment = await Assessment.create({
      userId,
      assessmentType,
      totalQuestions: expectedQuestions,
      answers,
      completedAt: new Date(),
    });

    return res.status(201).json({
      message: 'Assessment saved successfully.',
      assessmentId: assessment._id,
      assessmentType: assessment.assessmentType,
      totalQuestions: assessment.totalQuestions,
    });
  } catch (error) {
    console.error('Assessment submission error:', error);

    return res.status(500).json({
      message: 'Unable to save assessment. Please try again.',
    });
  }
};

// Get the latest assessment
export const getMyAssessment = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        message: 'Invalid user session.',
      });
    }

    const assessment = await Assessment.findOne({ userId })
      .sort({ completedAt: -1 });

    if (!assessment) {
      return res.status(404).json({
        message: 'No completed assessment found.',
      });
    }

    return res.status(200).json({
      message: 'Assessment retrieved successfully.',
      assessment,
    });
  } catch (error) {
    console.error('Assessment retrieval error:', error);

    return res.status(500).json({
      message: 'Unable to retrieve assessment.',
    });
  }
};

// Get all previous assessments of the logged-in user
export const getMyAssessmentHistory = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        message: 'Invalid user session.',
      });
    }

    const assessments = await Assessment.find({ userId })
      .sort({ completedAt: -1 })
      .select('assessmentType totalQuestions answers completedAt');

    return res.status(200).json({
      message: 'Assessment history retrieved successfully.',
      totalAssessments: assessments.length,
      assessments,
    });
  } catch (error) {
    console.error('Assessment history error:', error);

    return res.status(500).json({
      message: 'Unable to retrieve assessment history.',
    });
  }
};
