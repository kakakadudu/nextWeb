const config = {
  plugins: {
    "postcss-import": {},
    tailwindcss: {},
    autoprefixer: {
      overrideBrowserslist: [
        "> 1%", // 全球使用率 > 1% 的浏览器
        "last 2 versions", // 每个浏览器的最后两个版本
        "not ie <= 8", // 排除 IE8 及以下
        "iOS >= 8", // iOS 8+
        "Android >= 4.4", // Android 4.4+
      ],
    },
    "postcss-preset-env": {
      // 添加现代 CSS 特性的 polyfill
      stage: 3,
      features: {
        "nesting-rules": true,
      },
    },
  },
};

export default config;
