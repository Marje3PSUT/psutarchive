type DateRange = {
  /** First day the banner is shown (YYYY-MM-DD inclusive) */
  from: string;
  /** Last day the banner is shown (YYYY-MM-DD inclusive) */
  to: string;
};

export default defineAppConfig({
  support: {
    url: 'https://ko-fi.com/psutarchive',
    banner: {
      enabled: true,
      // Leave empty to always show the banner
      dateRanges: [] as DateRange[],
      // Days before the banner comes back after it's dismissed
      dismissDays: 5,
    },
    downloadToast: {
      // Minimum hours between 2 toasts
      intervalHours: 6,
      // Stop showing after it's been dismissed this many times
      maxDismissals: 5,
    },
  },
});
