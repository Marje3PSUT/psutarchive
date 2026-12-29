type SupportPlacement = 'banner' | 'download' | 'footer';

export const useSupport = () => {
  const BANNER_DISMISSED_AT_KEY = 'support_banner_dismissed_at';
  const TOAST_SHOWN_AT_KEY = 'support_toast_shown_at';
  const TOAST_DISMISSALS_KEY = 'support_toast_dismissals';
  const HOUR = 60 * 60 * 1000;

  const { url, banner, downloadToast } = useAppConfig().support;
  const toastIsOpen = useState('support-toast', () => false);

  const readNumber = (key: string): number => {
    try {
      return Number(localStorage.getItem(key)) || 0;
    } catch (e) {
      return 0;
    }
  };

  const saveNumber = (key: string, value: number): boolean => {
    try {
      localStorage.setItem(key, value.toString());
      return true;
    } catch (e) {
      return false;
    }
  };

  const getSupportUrl = (placement: SupportPlacement) => `${url}?utm_source=psutarchive&utm_medium=${placement}`;

  const isBannerActive = (): boolean => {
    if (!banner.enabled) return false;
    if (!banner.dateRanges.length) return true;

    const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Amman' });

    return banner.dateRanges.some(({ from, to }) => from <= today && today <= to);
  };

  const isBannerDismissed = (): boolean =>
    Date.now() - readNumber(BANNER_DISMISSED_AT_KEY) < banner.dismissDays * 24 * HOUR;

  const dismissBanner = () => {
    saveNumber(BANNER_DISMISSED_AT_KEY, Date.now());
  };

  /**
   * Inline script to hide a dismissed banner before the first paint
   */
  const bannerHeadScript =
    `try{if(Date.now()-Number(localStorage.getItem('${BANNER_DISMISSED_AT_KEY}'))<${banner.dismissDays * 24 * HOUR})` +
    `document.documentElement.classList.add('support-banner-dismissed')}catch(e){}`;

  const showDownloadToast = () => {
    if (readNumber(TOAST_DISMISSALS_KEY) >= downloadToast.maxDismissals) return;
    if (Date.now() - readNumber(TOAST_SHOWN_AT_KEY) < downloadToast.intervalHours * HOUR) return;

    if (saveNumber(TOAST_SHOWN_AT_KEY, Date.now())) toastIsOpen.value = true;
  };

  const dismissDownloadToast = () => {
    toastIsOpen.value = false;
    saveNumber(TOAST_DISMISSALS_KEY, readNumber(TOAST_DISMISSALS_KEY) + 1);
  };

  return {
    getSupportUrl,
    isBannerActive,
    isBannerDismissed,
    dismissBanner,
    bannerHeadScript,
    toastIsOpen,
    showDownloadToast,
    dismissDownloadToast,
  };
};
