import { useState } from 'react';
import { Link } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';
import Sparkles from '../components/Sparkles';
import { createBirthdaySurprise } from '../services/api';
import { RELATIONSHIPS, THEMES } from '../utils/constants';

function CreatePage() {
  const [formData, setFormData] = useState({
    birthday_name: '',
    birthday_email: '',
    sender_name: '',
    relationship: 'Friend',
    theme: 'purple',
    message: '',
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Photo must be less than 5MB');
        return;
      }
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) data.append(key, value);
      });
      if (photo) data.append('photo', photo);

      const response = await createBirthdaySurprise(data);

      if (response.success) {
        setSuccess(response.data);
      } else {
        setError(response.message || 'Failed to create surprise');
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.message ||
        'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen relative">
        <AnimatedBackground theme={formData.theme} />
        <Sparkles count={20} />
        <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
          <div className="glass-card p-8 md:p-12 max-w-lg w-full text-center animate-zoom-in">
            <div className="text-6xl mb-4 animate-bounce-soft">🎉</div>
            <h2 className="font-display text-3xl font-bold gradient-text mb-4">
              Surprise Created!
            </h2>
            <p className="text-white/80 mb-6">
              Your birthday surprise for <strong className="text-white">{formData.birthday_name}</strong> is ready!
            </p>

            <div className="bg-white/10 rounded-2xl p-4 mb-6 break-all">
              <p className="text-white/60 text-sm mb-1">Share this link:</p>
              <a
                href={success.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-300 hover:text-pink-200 font-medium"
              >
                {success.url}
              </a>
            </div>

            {success.emailSent ? (
              <p className="text-emerald-300 text-sm mb-6">
                ✅ Email sent successfully to {formData.birthday_email}
              </p>
            ) : (
              <p className="text-amber-300 text-sm mb-6">
                ⚠️ Email not sent. Share the link manually.
                {success.emailError && (
                  <span className="block text-xs mt-1 text-white/50">{success.emailError}</span>
                )}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/create" className="btn-secondary" onClick={() => {
                setSuccess(null);
                setFormData({
                  birthday_name: '',
                  birthday_email: '',
                  sender_name: '',
                  relationship: 'Friend',
                  theme: 'purple',
                  message: '',
                });
                setPhoto(null);
                setPhotoPreview(null);
              }}>
                Create Another
              </Link>
              <a href={success.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Preview Surprise
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground theme="purple" />
      <Sparkles count={10} />

      <div className="relative z-10 min-h-screen py-8 px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors">
            ← Back to Home
          </Link>

          <div className="glass-card p-8 md:p-10 animate-fade-in-up">
            <div className="text-center mb-8">
              <div className="text-5xl mb-3">🎁</div>
              <h1 className="font-display text-3xl md:text-4xl font-bold gradient-text">
                Create Birthday Surprise
              </h1>
              <p className="text-white/70 mt-2">Fill in the details to create a magical experience</p>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500/30 rounded-2xl p-4 mb-6 text-red-200 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Birthday Person Name *
                </label>
                <input
                  type="text"
                  name="birthday_name"
                  value={formData.birthday_name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Satguru"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Birthday Person Email *
                </label>
                <input
                  type="email"
                  name="birthday_email"
                  value={formData.birthday_email}
                  onChange={handleChange}
                  required
                  placeholder="e.g., satguru@email.com"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Sender Name *
                </label>
                <input
                  type="text"
                  name="sender_name"
                  value={formData.sender_name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Ajay"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Relationship
                </label>
                <select
                  name="relationship"
                  value={formData.relationship}
                  onChange={handleChange}
                  className="select-field"
                >
                  {RELATIONSHIPS.map((rel) => (
                    <option key={rel} value={rel}>{rel}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Theme
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {THEMES.map((t) => (
                    <label
                      key={t.value}
                      className={`cursor-pointer rounded-2xl p-3 text-center border-2 transition-all duration-300 ${
                        formData.theme === t.value
                          ? 'border-white bg-white/20 scale-105'
                          : 'border-white/20 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <input
                        type="radio"
                        name="theme"
                        value={t.value}
                        checked={formData.theme === t.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className="text-2xl mb-1">{t.emoji}</div>
                      <div className="text-white text-sm font-medium">{t.label}</div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Custom Birthday Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write a personal message (optional)..."
                  className="textarea-field"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Optional Photo Upload
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={handlePhotoChange}
                    className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white/20 file:text-white hover:file:bg-white/30"
                  />
                </div>
                {photoPreview && (
                  <div className="mt-4 flex justify-center">
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-24 h-24 rounded-full object-cover border-2 border-white/30"
                    />
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating...
                  </span>
                ) : (
                  '🎂 Create Surprise'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreatePage;
