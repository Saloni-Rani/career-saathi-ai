
import { Request, Response } from 'express';
import User from '../models/User';
import Assessment from '../models/Assessment';
import Roadmap from '../models/Roadmap';

interface AdminRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

export const getAdminDashboard = async (
  req: AdminRequest,
  res: Response
) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'Admin access required.',
      });
    }

    // Account statistics
    const [
      totalUsers,
      students,
      parents,
      counsellors,
      admins,
      verifiedUsers,
      unverifiedUsers,
      users,
      totalAssessments,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'parent' }),
      User.countDocuments({ role: 'counsellor' }),
      User.countDocuments({ role: 'admin' }),
      User.countDocuments({ isVerified: true }),
      User.countDocuments({ isVerified: false }),
      User.find()
        .select('name email role isVerified createdAt updatedAt')
        .sort({ createdAt: -1 })
        .lean(),
      Assessment.countDocuments(),
    ]);

    // Fetch assessment counts for each user
    const assessmentCounts = await Assessment.aggregate([
      {
        $group: {
          _id: '$userId',
          count: { $sum: 1 },
        },
      },
    ]);

    const assessmentCountMap = new Map(
      assessmentCounts.map((item) => [
        String(item._id),
        item.count,
      ])
    );

    // Fetch roadmap counts for each user
    const roadmapCounts = await Roadmap.aggregate([
      {
        $group: {
          _id: '$userId',
          count: { $sum: 1 },
        },
      },
    ]);

    const roadmapCountMap = new Map(
      roadmapCounts.map((item) => [
        String(item._id),
        item.count,
      ])
    );

    const userDetails = users.map((user) => ({
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      isVerified: user.isVerified,
      registeredAt: user.createdAt,
      updatedAt: user.updatedAt,
      totalAssessments:
        assessmentCountMap.get(String(user._id)) || 0,
      totalRoadmaps:
        roadmapCountMap.get(String(user._id)) || 0,
    }));

    return res.status(200).json({
      statistics: {
        totalUsers,
        students,
        parents,
        counsellors,
        admins,
        verifiedUsers,
        unverifiedUsers,
        totalAssessments,
      },
      users: userDetails,
    });
  } catch (error) {
    console.error('Admin dashboard error:', error);

    return res.status(500).json({
      message: 'Unable to load admin dashboard.',
    });
  }
};
