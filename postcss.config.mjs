/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {
      overrideBrowserslist: ['> 0.2%', 'last 2 versions', 'not dead'] 
    },
  },
};

export default config;
