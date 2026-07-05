/**
 * Validation utility functions
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VALID_RELATIONSHIPS = [
  'Friend',
  'Best Friend',
  'Brother',
  'Sister',
  'Mother',
  'Father',
  'Wife',
  'Husband',
  'Other',
];

const VALID_THEMES = ['blue', 'pink', 'purple', 'golden', 'dark'];

function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email).trim());
}

function isValidTheme(theme) {
  return VALID_THEMES.includes(String(theme).toLowerCase());
}

function isValidRelationship(relationship) {
  return VALID_RELATIONSHIPS.includes(relationship);
}

function sanitizeString(str, maxLength = 255) {
  if (!str) return '';
  return String(str).trim().slice(0, maxLength);
}

module.exports = {
  EMAIL_REGEX,
  VALID_RELATIONSHIPS,
  VALID_THEMES,
  isValidEmail,
  isValidTheme,
  isValidRelationship,
  sanitizeString,
};
