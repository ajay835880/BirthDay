const path = require('path');
const fs = require('fs');
const BirthdayModel = require('../models/birthdayModel');
const { sendBirthdayEmail } = require('../services/emailService');
const { validateCreateRequest, validateUpdateRequest } = require('../middleware/validation');

/**
 * Birthday Surprise Controller
 */
const BirthdayController = {
  /**
   * POST /api/birthday/create
   * Create a new birthday surprise
   */
  async create(req, res, next) {
    try {
      const validation = validateCreateRequest(req.body, req.file);

      if (!validation.isValid) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validation.errors,
        });
      }

      const slug = await BirthdayModel.generateUniqueSlug();
      const photo = req.file ? `/uploads/${req.file.filename}` : null;

      const surprise = await BirthdayModel.create({
        slug,
        ...validation.data,
        photo,
      });

      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      const birthdayLink = `${frontendUrl}/birthday/${slug}`;

      let emailSent = false;
      let emailError = null;

      try {
        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
          await sendBirthdayEmail(
            validation.data.birthday_name,
            validation.data.birthday_email,
            birthdayLink
          );
          emailSent = true;
        } else {
          emailError = 'Email not configured. Set SMTP credentials in .env';
        }
      } catch (emailErr) {
        console.error('Email send failed:', emailErr.message);
        emailError = emailErr.message;
      }

      res.status(201).json({
        success: true,
        message: 'Birthday surprise created successfully',
        data: {
          id: surprise.id,
          slug: surprise.slug,
          url: birthdayLink,
          emailSent,
          emailError,
          surprise: {
            id: surprise.id,
            slug: surprise.slug,
            birthday_name: surprise.birthday_name,
            birthday_email: surprise.birthday_email,
            sender_name: surprise.sender_name,
            relationship: surprise.relationship,
            theme: surprise.theme,
            message: surprise.message,
            photo: surprise.photo,
            created_at: surprise.created_at,
          },
        },
      });
    } catch (error) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      next(error);
    }
  },

  /**
   * GET /api/birthday/:slug
   * Get birthday surprise by slug
   */
  async getBySlug(req, res, next) {
    try {
      const { slug } = req.params;

      if (!slug || slug.length < 5) {
        return res.status(400).json({
          success: false,
          message: 'Invalid slug provided',
        });
      }

      const surprise = await BirthdayModel.findBySlug(slug);

      if (!surprise) {
        return res.status(404).json({
          success: false,
          message: 'Birthday surprise not found',
        });
      }

      res.json({
        success: true,
        data: {
          id: surprise.id,
          slug: surprise.slug,
          birthday_name: surprise.birthday_name,
          sender_name: surprise.sender_name,
          relationship: surprise.relationship,
          theme: surprise.theme,
          message: surprise.message,
          photo: surprise.photo,
          created_at: surprise.created_at,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * PUT /api/birthday/:id
   * Update birthday surprise by ID
   */
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const surpriseId = parseInt(id, 10);

      if (isNaN(surpriseId)) {
        if (req.file) fs.unlinkSync(req.file.path);
        return res.status(400).json({
          success: false,
          message: 'Invalid ID provided',
        });
      }

      const existing = await BirthdayModel.findById(surpriseId);

      if (!existing) {
        if (req.file) fs.unlinkSync(req.file.path);
        return res.status(404).json({
          success: false,
          message: 'Birthday surprise not found',
        });
      }

      const validation = validateUpdateRequest(req.body, req.file);

      if (!validation.isValid) {
        if (req.file) fs.unlinkSync(req.file.path);
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validation.errors,
        });
      }

      const updateData = { ...validation.data };

      if (req.file) {
        if (existing.photo) {
          const oldPhotoPath = path.join(__dirname, '..', existing.photo);
          if (fs.existsSync(oldPhotoPath)) {
            fs.unlinkSync(oldPhotoPath);
          }
        }
        updateData.photo = `/uploads/${req.file.filename}`;
      }

      const updated = await BirthdayModel.update(surpriseId, updateData);

      res.json({
        success: true,
        message: 'Birthday surprise updated successfully',
        data: updated,
      });
    } catch (error) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      next(error);
    }
  },

  /**
   * DELETE /api/birthday/:id
   * Delete birthday surprise by ID
   */
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const surpriseId = parseInt(id, 10);

      if (isNaN(surpriseId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid ID provided',
        });
      }

      const existing = await BirthdayModel.findById(surpriseId);

      if (!existing) {
        return res.status(404).json({
          success: false,
          message: 'Birthday surprise not found',
        });
      }

      if (existing.photo) {
        const photoPath = path.join(__dirname, '..', existing.photo);
        if (fs.existsSync(photoPath)) {
          fs.unlinkSync(photoPath);
        }
      }

      await BirthdayModel.delete(surpriseId);

      res.json({
        success: true,
        message: 'Birthday surprise deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = BirthdayController;
