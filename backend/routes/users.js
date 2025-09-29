const express = require('express');
const { body, validationResult } = require('express-validator');
const Assessment = require('../models/Assessment');
const { auth, authorize } = require('../middleware/auth');
const logger = require('../utils/logger');
const handleUploads = require('../middleware/upload');

// Correct model imports
const Athlete = require('../models/Athlete');
const Coach = require('../models/Coach');
const Official = require('../models/Official');
const User = require('../models/User');

// Helper function to get the correct model based on user type
const getUserModel = (userType) => {
  switch (userType) {
    case 'athlete':
      return Athlete;
    case 'coach':
      return Coach;
    case 'sai_official':
      return Official;
    default:
      throw new Error('Invalid user type');
  }
};

const router = express.Router();

// @route   GET /api/users/profile/:id
// @desc    Get user profile by ID
// @access  Private
router.get('/profile/:id', auth, async (req, res) => {
  try {
    // First try to find the user by ID in any of the models
    let user = await Athlete.findById(req.params.id).select('-password');
    let userType = 'athlete';
    
    if (!user) {
      user = await Coach.findById(req.params.id).select('-password');
      userType = 'coach';
    }
    
    if (!user) {
      user = await Official.findById(req.params.id).select('-password');
      userType = 'sai_official';
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if current user can view this profile
    const canView = req.user._id.toString() === user._id.toString() ||
                   req.user.userType === 'coach' ||
                   req.user.userType === 'sai_official';

    if (!canView) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Get user's assessment statistics if viewing athlete profile
    let assessmentStats = null;
    if (userType === 'athlete') {
      const stats = await Assessment.aggregate([
        { $match: { athlete: user._id } },
        {
          $group: {
            _id: null,
            totalAssessments: { $sum: 1 },
            verifiedAssessments: {
              $sum: { $cond: [{ $eq: ['$verificationStatus', 'verified'] }, 1, 0] }
            },
            averageScore: { $avg: '$normalizedScore' },
            bestScore: { $max: '$normalizedScore' }
          }
        }
      ]);

      assessmentStats = stats[0] || {
        totalAssessments: 0,
        verifiedAssessments: 0,
        averageScore: 0,
        bestScore: 0
      };
    }

    res.json({
      success: true,
      user: {
        ...user.toObject(),
        userType, // Add userType to the response
        assessmentStats
      }
    });

  } catch (error) {
    logger.error('Get user profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving profile'
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile with file uploads
// @access  Private
router.put('/profile', auth, handleUploads, [
  body('name').optional().trim().isLength({ min: 2, max: 100 }),
  body('email').optional().isEmail(),
  body('phone').matches(/^[0-9]{10}$/).withMessage('Phone must be 10 digits'),
  body('city').optional().trim().isLength({ min: 2 }),
  body('state').optional().trim().isLength({ min: 2 }),
  body('address').optional().trim().isLength({ min: 5 }),
  body('pincode').optional().isPostalCode('IN'),
  body('dateOfBirth').optional().isISO8601(),
  body('height').optional().isNumeric(),
  body('weight').optional().isNumeric(),
  body('bloodGroup').optional().isIn(['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']),
  body('aadhaar').optional().matches(/^[0-9]{12}$/).withMessage('Aadhaar must be 12 digits'),
  body('guardianName').optional().trim(),
  body('guardianPhone').optional().matches(/^[0-9]{10}$/).withMessage('Guardian phone must be 10 digits'),
  body('schoolClub').optional().trim(),
  body('domicileState').optional().trim(),
  body('disability').optional().isIn(['yes', 'no']),
  body('achievements').optional().trim(),
  body('sport').optional().trim(),
  body('event').optional().trim(),
  body('level').optional().isIn(['beginner', 'district', 'state', 'national', 'international'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    // Find the user in the appropriate model
    const UserModel = getUserModel(req.user.userType);
    const user = await UserModel.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Common fields that all user types can update
    const commonFields = [
      'name', 'email', 'phone', 'city', 'state', 'address', 'pincode',
      'dateOfBirth', 'gender', 'specialization'
    ];
    
    commonFields.forEach(field => {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    });

    // Handle file uploads
    if (req.files) {
      if (req.files.profileImage) {
        // Handle profile image upload
        user.profileImage = req.files.profileImage[0].path;
      }
      if (req.files.idProof) {
        // Handle ID proof upload
        user.idProof = req.files.idProof[0].path;
      }
      if (req.files.certificates) {
        // Handle multiple certificate uploads
        user.certificates = req.files.certificates.map(file => ({
          name: file.originalname,
          path: file.path,
          uploadedAt: new Date()
        }));
      }
    }

    // Update type-specific fields
    if (req.user.userType === 'athlete') {
      const athleteFields = [
        'height', 'weight', 'bloodGroup', 'aadhaar', 'guardianName',
        'guardianPhone', 'schoolClub', 'domicileState', 'disability',
        'achievements', 'sport', 'event', 'level'
      ];
      
      athleteFields.forEach(field => {
        if (req.body[field] !== undefined) {
          user[field] = req.body[field];
        }
      });
      
      // Handle emergency contact
      if (req.body.emergencyContact) {
        user.emergencyContact = {
          name: req.body.emergencyContactName || user.emergencyContact?.name || '',
          phone: req.body.emergencyContactPhone || user.emergencyContact?.phone || '',
          relation: req.body.emergencyContactRelation || user.emergencyContact?.relation || ''
        };
      }
    } else if (req.user.userType === 'coach') {
      const coachFields = ['experience', 'certifications'];
      coachFields.forEach(field => {
        if (req.body[field] !== undefined) {
          user[field] = req.body[field];
        }
      });
    }

    await user.save();

    logger.info(`Profile updated for user: ${user.email}`);

    // Prepare user data for response
    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      userType: req.user.userType,
      phone: user.phone,
      city: user.city,
      state: user.state,
      address: user.address,
      pincode: user.pincode,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      specialization: user.specialization,
      profileImage: user.profileImage
    };

    // Add athlete-specific fields
    if (req.user.userType === 'athlete') {
      userData.height = user.height;
      userData.weight = user.weight;
      userData.bloodGroup = user.bloodGroup;
      userData.aadhaar = user.aadhaar;
      userData.guardianName = user.guardianName;
      userData.guardianPhone = user.guardianPhone;
      userData.schoolClub = user.schoolClub;
      userData.domicileState = user.domicileState;
      userData.disability = user.disability;
      userData.achievements = user.achievements;
      userData.sport = user.sport;
      userData.event = user.event;
      userData.level = user.level;
      userData.emergencyContact = user.emergencyContact;
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: userData
    });

  } catch (error) {
    logger.error('Profile update error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during profile update'
    });
  }
});

// @route   GET /api/users/search
// @desc    Search users (coaches and SAI officials only)
// @access  Private
router.get('/search', auth, authorize('coach', 'sai_official'), async (req, res) => {
  try {
    const { q = '', userType = 'athlete', state, sport, level, page = 1, limit = 20 } = req.query;

    const pageNum = Math.max(parseInt(page) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(limit) || 20, 1), 100);
    const skip = (pageNum - 1) * pageSize;

    const textFilter = q
      ? [{ name: { $regex: q, $options: 'i' } }, { email: { $regex: q, $options: 'i' } }]
      : [];

    let Model = Athlete; // default to athletes
    let query = {};

    if (state) query.state = state;

    if (userType === 'coach') {
      Model = Coach;
      if (sport) query.specialization = { $regex: sport, $options: 'i' };
      // coaches typically don't have level; ignore level filter
    } else {
      // athlete
      if (sport) query.sport = { $regex: sport, $options: 'i' };
      if (level) query.level = level;
    }

    if (textFilter.length) query.$or = textFilter;

    const [users, total] = await Promise.all([
      Model.find(query)
        .select(userType === 'coach'
          ? 'name email city state specialization'
          : 'name email city state sport level')
        .sort({ name: 1 })
        .skip(skip)
        .limit(pageSize),
      Model.countDocuments(query)
    ]);

    res.json({
      success: true,
      users,
      pagination: {
        page: pageNum,
        limit: pageSize,
        total,
        pages: Math.ceil(total / pageSize)
      }
    });

  } catch (error) {
    logger.error('User search error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during search'
    });
  }
});

// @route   POST /api/users/:id/award-badge
// @desc    Award badge to user (SAI officials only)
// @access  Private
router.post('/:id/award-badge', auth, authorize('sai_official'), [
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Badge name is required'),
  body('description').trim().isLength({ min: 1, max: 200 }).withMessage('Badge description is required'),
  body('icon').optional().trim().isLength({ min: 1, max: 50 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, description, icon } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if user already has this badge
    const existingBadge = user.badges.find(badge => badge.name === name);
    if (existingBadge) {
      return res.status(400).json({
        success: false,
        message: 'User already has this badge'
      });
    }

    const newBadge = {
      name,
      description,
      icon: icon || 'fas fa-medal',
      earnedDate: new Date()
    };

    user.badges.push(newBadge);
    user.points += 50; // Award points for earning a badge
    await user.save();

    logger.info(`Badge "${name}" awarded to user ${user.email} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'Badge awarded successfully',
      badge: newBadge
    });

  } catch (error) {
    logger.error('Award badge error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error awarding badge'
    });
  }
});

// @route   GET /api/users/leaderboard
// @desc    Get user leaderboard
// @access  Public
router.get('/leaderboard', async (req, res) => {
  try {
    const { userType = 'athlete', state, limit = 50 } = req.query;
    
    let query = { userType };
    
    if (state) {
      query.state = state;
    }

    const users = await User.find(query)
      .select('name city state specialization points level badges')
      .sort({ points: -1, level: -1 })
      .limit(parseInt(limit));

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      name: user.name,
      location: `${user.city}, ${user.state}`,
      specialization: user.specialization,
      points: user.points,
      level: user.level,
      badgeCount: user.badges.length
    }));

    res.json({
      success: true,
      leaderboard
    });

  } catch (error) {
    logger.error('Leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving leaderboard'
    });
  }
});

// @route   PUT /api/users/:id/status
// @desc    Update user status (SAI officials only)
// @access  Private
router.put('/:id/status', auth, authorize('sai_official'), [
  body('isActive').isBoolean().withMessage('isActive must be a boolean'),
  body('isVerified').optional().isBoolean().withMessage('isVerified must be a boolean')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { isActive, isVerified } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.isActive = isActive;
    if (isVerified !== undefined) {
      user.isVerified = isVerified;
    }

    await user.save();

    logger.info(`User status updated for ${user.email} by ${req.user.email}`);

    res.json({
      success: true,
      message: 'User status updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
        isVerified: user.isVerified
      }
    });

  } catch (error) {
    logger.error('Update user status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating user status'
    });
  }
});

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Private (SAI Officials only)
router.get('/stats', auth, authorize('sai_official'), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const verifiedUsers = await User.countDocuments({ isVerified: true });
    
    const usersByType = await User.aggregate([
      {
        $group: {
          _id: '$userType',
          count: { $sum: 1 }
        }
      }
    ]);

    const usersByState = await User.aggregate([
      { $match: { userType: 'athlete' } },
      {
        $group: {
          _id: '$state',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    const topPerformers = await User.find({ userType: 'athlete' })
      .select('name city state points level badges')
      .sort({ points: -1 })
      .limit(10);

    res.json({
      success: true,
      stats: {
        totalUsers,
        activeUsers,
        verifiedUsers,
        usersByType,
        usersByState,
        topPerformers
      }
    });

  } catch (error) {
    logger.error('User stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving user statistics'
    });
  }
});

module.exports = router;
