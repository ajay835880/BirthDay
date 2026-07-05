/**
 * Theme configuration for birthday surprise pages
 */
export const themeConfig = {
  blue: {
    gradient: 'from-blue-600 via-indigo-600 to-purple-700',
    bgGradient: 'linear-gradient(-45deg, #1e3a8a, #3730a3, #4f46e5, #6366f1)',
    accent: 'from-blue-400 to-cyan-400',
    glow: 'rgba(59, 130, 246, 0.4)',
    particle: '#60a5fa',
  },
  pink: {
    gradient: 'from-pink-500 via-rose-500 to-red-500',
    bgGradient: 'linear-gradient(-45deg, #ec4899, #f43f5e, #fb7185, #fda4af)',
    accent: 'from-pink-300 to-rose-300',
    glow: 'rgba(236, 72, 153, 0.4)',
    particle: '#f472b6',
  },
  purple: {
    gradient: 'from-purple-600 via-violet-600 to-indigo-700',
    bgGradient: 'linear-gradient(-45deg, #7c3aed, #8b5cf6, #a78bfa, #c084fc)',
    accent: 'from-purple-300 to-violet-300',
    glow: 'rgba(139, 92, 246, 0.4)',
    particle: '#a78bfa',
  },
  golden: {
    gradient: 'from-amber-500 via-yellow-500 to-orange-500',
    bgGradient: 'linear-gradient(-45deg, #d97706, #f59e0b, #fbbf24, #fcd34d)',
    accent: 'from-amber-200 to-yellow-200',
    glow: 'rgba(245, 158, 11, 0.4)',
    particle: '#fbbf24',
  },
  dark: {
    gradient: 'from-gray-900 via-slate-900 to-zinc-900',
    bgGradient: 'linear-gradient(-45deg, #0f172a, #1e293b, #334155, #475569)',
    accent: 'from-gray-300 to-slate-300',
    glow: 'rgba(148, 163, 184, 0.3)',
    particle: '#94a3b8',
  },
};

export function getTheme(themeName) {
  return themeConfig[themeName] || themeConfig.purple;
}

export function getThemeClass(themeName) {
  const theme = getTheme(themeName);
  return theme.gradient;
}
