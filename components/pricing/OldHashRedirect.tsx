'use client';

import { useEffect } from 'react';

// Old /pricing/photography-videography#… anchors → new pages (PRICING_SPEC 3.1).
const MAP: Record<string, string> = {
  '#photoshoots': '/pricing/portraits',
  '#events': '/pricing/events',
  '#real-estate': '/pricing/real-estate',
  '#photo-video-shoots': '/pricing/video-shoots',
  '#social-content': '/pricing/video-shoots',
  '#special': '/pricing/creative#monthly-plans',
};

export default function OldHashRedirect() {
  useEffect(() => {
    const target = MAP[window.location.hash];
    if (target) window.location.replace(target);
  }, []);
  return null;
}
