import { dev, type OS as System } from './engine';

/** The visitor's desktop system; phones and tablets get the neutral 'other'. */
function detectOS(): System {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } };
  const ua = nav.userAgent || '', uad = nav.userAgentData, p = uad?.platform || nav.platform || '';
  if (uad?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return 'other';
  if (/mac/i.test(p) || /Macintosh/.test(ua)) return nav.maxTouchPoints > 1 ? 'other' : 'mac';
  if (/win/i.test(p) || /Windows/.test(ua)) return 'win';
  return 'other';
}

export const OS: System = dev.os ?? detectOS();
