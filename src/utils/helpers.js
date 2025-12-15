export const getIconColorClasses = (color, darkMode = false) => {
  const colors = {
    blue: {
      bg: darkMode ? 'bg-blue-500/10' : 'bg-blue-500/10',
      text: darkMode ? 'text-blue-400' : 'text-blue-600',
      border: 'border-blue-500/20'
    },
    orange: {
      bg: darkMode ? 'bg-orange-500/10' : 'bg-orange-500/10',
      text: darkMode ? 'text-orange-400' : 'text-orange-600',
      border: 'border-orange-500/20'
    },
    green: {
      bg: darkMode ? 'bg-green-500/10' : 'bg-green-500/10',
      text: darkMode ? 'text-green-400' : 'text-green-600',
      border: 'border-green-500/20'
    },
    yellow: {
      bg: darkMode ? 'bg-yellow-500/10' : 'bg-yellow-500/10',
      text: darkMode ? 'text-yellow-400' : 'text-yellow-600',
      border: 'border-yellow-500/20'
    }
  };

  return colors[color] || colors.blue;
};

export const getProgressColor = (progress) => {
  if (progress === 100) return 'bg-orange-500';
  if (progress >= 80) return 'bg-green-500';
  if (progress >= 60) return 'bg-orange-500';
  if (progress >= 40) return 'bg-blue-500';
  return 'bg-blue-500';
};
