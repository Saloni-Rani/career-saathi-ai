
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Roadmap from '../models/Roadmap';

interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

export const getMyRoadmap = async (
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

    const roadmap = await Roadmap.findOne({ userId });

    if (!roadmap) {
      return res.status(404).json({
        message: 'No career roadmap found.',
      });
    }

    return res.status(200).json({
      message: 'Roadmap retrieved successfully.',
      roadmap,
    });
  } catch (error) {
    console.error('Roadmap retrieval error:', error);

    return res.status(500).json({
      message: 'Unable to retrieve roadmap.',
    });
  }
};

export const saveMyRoadmap = async (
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

    const { careerTitle, description, milestones } = req.body;

    if (
      typeof careerTitle !== 'string' ||
      !careerTitle.trim() ||
      typeof description !== 'string' ||
      !description.trim() ||
      !Array.isArray(milestones) ||
      milestones.length === 0
    ) {
      return res.status(400).json({
        message: 'Please provide valid roadmap details.',
      });
    }

    const validMilestones = milestones.every(
      (item) =>
        item &&
        typeof item.title === 'string' &&
        item.title.trim() &&
        typeof item.description === 'string' &&
        item.description.trim() &&
        typeof item.duration === 'string' &&
        item.duration.trim() &&
        typeof item.completed === 'boolean'
    );

    if (!validMilestones) {
      return res.status(400).json({
        message: 'Invalid roadmap milestones.',
      });
    }

    const roadmap = await Roadmap.findOneAndUpdate(
      { userId },
      {
        userId,
        careerTitle: careerTitle.trim(),
        description: description.trim(),
        milestones,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      message: 'Roadmap saved successfully.',
      roadmap,
    });
  } catch (error) {
    console.error('Roadmap saving error:', error);

    return res.status(500).json({
      message: 'Unable to save roadmap.',
    });
  }
};
