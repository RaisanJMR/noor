import { defineConfig } from 'wxt';

// Firefox add-on ID. It cannot change once the add-on is published on AMO,
// so replace this placeholder before the first submission.
const GECKO_ID = 'noor-newtab@example.com';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],

  // Manifest V3 for every target (WXT defaults Firefox and Safari to MV2).
  manifestVersion: 3,

  manifest: ({ browser }) => ({
    name: 'Noor',
    description:
      'A calm new tab page with a Quranic verse in Arabic and translation.',
    permissions: ['storage'],
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          id: GECKO_ID,
          // Noor collects and transmits nothing.
          data_collection_permissions: { required: ['none'] },
        },
      },
    }),
  }),
});
