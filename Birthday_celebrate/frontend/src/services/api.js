import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Create a new birthday surprise
 */
export async function createBirthdaySurprise(formData) {
  const response = await api.post('/birthday/create', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
}

/**
 * Get birthday surprise by slug
 */
export async function getBirthdaySurprise(slug) {
  const response = await api.get(`/birthday/${slug}`);
  return response.data;
}

/**
 * Update birthday surprise by ID
 */
export async function updateBirthdaySurprise(id, formData) {
  const response = await api.put(`/birthday/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
}

/**
 * Delete birthday surprise by ID
 */
export async function deleteBirthdaySurprise(id) {
  const response = await api.delete(`/birthday/${id}`);
  return response.data;
}

/**
 * Get full photo URL from backend path
 */
export function getPhotoUrl(photoPath) {
  if (!photoPath) return null;
  if (photoPath.startsWith('http')) return photoPath;
  const baseUrl = API_URL.replace('/api', '');
  return `${baseUrl}${photoPath}`;
}

export default api;
