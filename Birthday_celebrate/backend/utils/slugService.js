/**
 * Generate a unique random slug for birthday surprise URLs
 * Format: 10 character alphanumeric string (e.g., ABc89Kd29P)
 */
function generateSlug(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let slug = '';
  for (let i = 0; i < length; i++) {
    slug += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return slug;
}

module.exports = { generateSlug };
