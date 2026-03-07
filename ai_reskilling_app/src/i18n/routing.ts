import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ja', 'en'],
  defaultLocale: 'ja',
  // Japanese at '/', English at '/en'
  localePrefix: {
    mode: 'as-needed', // /ja -> /, /en -> /en
  },
});
