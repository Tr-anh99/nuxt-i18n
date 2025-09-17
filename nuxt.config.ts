// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  modules: ["@nuxtjs/i18n"],
  devtools: { enabled: false },

  i18n: {
    defaultLocale: "en",
    locales: [
      {
        code: 'vi',
        name: 'Tiếng Việt',
        files: [{ path: 'vi.json', cache: true }, { path: 'index-backend.ts', cache: true }],
        language: 'vi-VN',
        dir: 'ltr',
      },
      {
        code: 'en',
        name: 'English',
        language: 'en-US',
        files: [{ path: 'en.json', cache: true }, { path: 'index-backend.ts', cache: true }],
        dir: 'ltr',
      },
    ],
    detectBrowserLanguage: false,
  },

  
  routeRules: {
    '/api/**': {
      cors: true,
    },
  },
});
