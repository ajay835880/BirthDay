const {
  isValidEmail,
  isValidTheme,
  isValidRelationship,
  sanitizeString,
  VALID_RELATIONSHIPS,
  VALID_THEMES,
} = require('../utils/validators');

/**
 * Validate create birthday surprise request
 */
function validateCreateRequest(body, file) {
  const errors = [];

  const birthday_name = sanitizeString(body.birthday_name, 100);
  const birthday_email = sanitizeString(body.birthday_email, 255);
  const sender_name = sanitizeString(body.sender_name, 100);
  const relationship = sanitizeString(body.relationship, 50);
  const theme = sanitizeString(body.theme, 20).toLowerCase();
  const message = sanitizeString(body.message, 2000);

  if (!birthday_name) {
    errors.push({ field: 'birthday_name', message: 'Birthday person name is required' });
  }

  if (!birthday_email) {
    errors.push({ field: 'birthday_email', message: 'Birthday person email is required' });
  } else if (!isValidEmail(birthday_email)) {
    errors.push({ field: 'birthday_email', message: 'Please provide a valid email address' });
  }

  if (!sender_name) {
    errors.push({ field: 'sender_name', message: 'Sender name is required' });
  }

  if (relationship && !isValidRelationship(relationship)) {
    errors.push({ field: 'relationship', message: 'Invalid relationship selected' });
  }

  if (!theme) {
    errors.push({ field: 'theme', message: 'Theme is required' });
  } else if (!isValidTheme(theme)) {
    errors.push({ field: 'theme', message: 'Invalid theme selected' });
  }

  if (file) {
    const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedMimes.includes(file.mimetype)) {
      errors.push({ field: 'photo', message: 'Photo must be JPEG, PNG, GIF, or WebP format' });
    }
    if (file.size > 5 * 1024 * 1024) {
      errors.push({ field: 'photo', message: 'Photo must be less than 5MB' });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    data: {
      birthday_name,
      birthday_email,
      birthday_email_lower: birthday_email.toLowerCase(),
      sender_name,
      relationship: relationship || 'Friend',
      theme,
      message: message || null,
    },
  };
}

/**
 * Validate update birthday surprise request
 */
function validateUpdateRequest(body, file) {
  const errors = [];
  const data = {};

  if (body.birthday_name !== undefined) {
    const birthday_name = sanitizeString(body.birthday_name, 100);
    if (!birthday_name) {
      errors.push({ field: 'birthday_name', message: 'Birthday person name cannot be empty' });
    } else {
      data.birthday_name = birthday_name;
    }
  }

  if (body.birthday_email !== undefined) {
    const birthday_email = sanitizeString(body.birthday_email, 255);
    if (!birthday_email) {
      errors.push({ field: 'birthday_email', message: 'Birthday person email cannot be empty' });
    } else if (!isValidEmail(birthday_email)) {
      errors.push({ field: 'birthday_email', message: 'Please provide a valid email address' });
    } else {
      data.birthday_email = birthday_email;
    }
  }

  if (body.sender_name !== undefined) {
    const sender_name = sanitizeString(body.sender_name, 100);
    if (!sender_name) {
      errors.push({ field: 'sender_name', message: 'Sender name cannot be empty' });
    } else {
      data.sender_name = sender_name;
    }
  }

  if (body.relationship !== undefined) {
    const relationship = sanitizeString(body.relationship, 50);
    if (!isValidRelationship(relationship)) {
      errors.push({ field: 'relationship', message: 'Invalid relationship selected' });
    } else {
      data.relationship = relationship;
    }
  }

  if (body.theme !== undefined) {
    const theme = sanitizeString(body.theme, 20).toLowerCase();
    if (!isValidTheme(theme)) {
      errors.push({ field: 'theme', message: 'Invalid theme selected' });
    } else {
      data.theme = theme;
    }
  }

  if (body.message !== undefined) {
    data.message = sanitizeString(body.message, 2000) || null;
  }

  if (file) {
    const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedMimes.includes(file.mimetype)) {
      errors.push({ field: 'photo', message: 'Photo must be JPEG, PNG, GIF, or WebP format' });
    }
    if (file.size > 5 * 1024 * 1024) {
      errors.push({ field: 'photo', message: 'Photo must be less than 5MB' });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    data,
  };
}

module.exports = {
  validateCreateRequest,
  validateUpdateRequest,
  VALID_RELATIONSHIPS,
  VALID_THEMES,
};
