module.exports = {
  presets: ['@babel/preset-env', ['@babel/preset-react', { runtime: 'automatic' }]],
  plugins: [
    // Only include react-refresh/babel in development mode
    process.env.NODE_ENV === 'development' && 'react-refresh/babel',
  ].filter(Boolean), // Remove falsy values (e.g., when NODE_ENV !== 'development')
};
