/**
 * Local Lighthouse runs on this machine: the antivirus (Kaspersky) injects its own script and
 * stylesheet into every page Chrome loads, which visitors never get. Blocking its host keeps the
 * scores about the site.
 */
export default {
  lighthouseOptions: {
    blockedUrlPatterns: ['*.kaspersky-labs.com'],
  },
};
