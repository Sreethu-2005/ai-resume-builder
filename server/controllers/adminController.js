import User from '../models/User.js';
import Resume from '../models/Resume.js';
import ATSReport from '../models/ATSReport.js';

// @desc    Get platform stats for Admin dashboard
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalResumes = await Resume.countDocuments();
    const totalReports = await ATSReport.countDocuments();

    // Average resumes per user
    const avgResumesPerUser = totalUsers > 0 ? (totalResumes / totalUsers).toFixed(1) : 0;

    // Retrieve last 5 user signups
    const recentUsers = await User.find().select('username email role createdAt').sort({ createdAt: -1 }).limit(5);

    // Retrieve resumes count grouped by template
    const templateUsage = await Resume.aggregate([
      {
        $group: {
          _id: '$templateId',
          count: { $sum: 1 }
        }
      }
    ]);

    const templateIds = [
      'modern',
      'minimal',
      'corporate',
      'creative',
      'glassmorphism',
      'vibrant',
      'executive',
      'portfolio',
      'software',
      'ats',
      'elegant',
      'infographic',
      'twocolumn',
      'startup',
      'academic',
      'premium',
      'template1',
      'template2',
      'template3',
      'template4',
      'template5',
      'template6',
      'template7',
      'template8',
      'template9',
      'template10',
      'template11',
      'template12',
      'template13',
      'template14',
      'template15',
      'template16',
      'template17',
      'template18',
      'template19',
      'template20',
      'template21',
      'template22',
      'template23',
      'template24',
      'template25',
      'template26',
      'template27',
      'template28',
      'template29',
      'template30',
      'template31',
      'template32',
      'template33',
      'template34',
      'template35',
      'template36',
      'template37',
      'template38',
      'template39',
      'template40',
      'template41',
      'template42',
      'template43',
      'template44',
      'template45',
      'template46',
      'template47',
      'template48',
      'template49',
      'template50'
    ];

    const templatesCount = templateIds.reduce((acc, id) => {
      acc[id] = 0;
      return acc;
    }, {});

    templateUsage.forEach(item => {
      if (item._id in templatesCount) {
        templatesCount[item._id] = item.count;
      }
    });

    res.json({
      success: true,
      data: {
        totalUsers,
        totalResumes,
        totalReports,
        avgResumesPerUser,
        recentUsers,
        templatesCount
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error retrieving administration statistics' });
  }
};

// @desc    Get all registered users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error retrieving users' });
  }
};

// @desc    Delete user and their records
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role === 'admin' && user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'You cannot delete your own admin account' });
    }

    // Find resumes associated with user
    const userResumes = await Resume.find({ userId: req.params.id });
    const resumeIds = userResumes.map(r => r._id);

    // Delete associated ATSReports, Resumes, and User
    await ATSReport.deleteMany({ resumeId: { $in: resumeIds } });
    await Resume.deleteMany({ userId: req.params.id });
    await user.deleteOne();

    res.json({
      success: true,
      message: 'User and all associated resumes and reports have been permanently removed'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error deleting user' });
  }
};
