import { useEffect, useRef } from 'react';
import {
  ADSENSE_CLIENT,
  ADSENSE_ENABLED,
  AD_SLOTS,
  isValidClient,
  isValidSlot,
} from '../config/ads';

const SCRIPT_ID = 'clockly-adsense-script';

// The AdSense script tag sits in index.html. This also finds a script that
// AdBanner added itself, so the script never loads twice.
function findAdsenseScript() {
  return (
    document.getElementById(SCRIPT_ID) ||
    document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
  );
}

function loadAdsenseScript(client) {
  if (findAdsenseScript()) return;
  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    client
  )}`;
  document.head.appendChild(script);
}

// Reusable Google AdSense banner.
//
// Props:
//   slot   - AdSense ad slot ID. Defaults to the slot that matches the placement.
//   format - AdSense data-ad-format value (default "auto" for responsive ads).
//
// Without a valid publisher ID and slot ID the component renders nothing.
// No placeholder or fake advertisement is ever shown.
export default function AdBanner({ slot = AD_SLOTS.main, format = 'auto', className = '' }) {
  const pushedRef = useRef(false);
  const usable = ADSENSE_ENABLED && isValidClient(ADSENSE_CLIENT) && isValidSlot(slot);

  useEffect(() => {
    if (!usable || pushedRef.current) return undefined;
    loadAdsenseScript(ADSENSE_CLIENT);

    // The AdSense script defines window.adsbygoogle. If the script is not ready
    // yet, wait for its load event, then ask for one ad fill.
    const push = () => {
      if (pushedRef.current) return;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushedRef.current = true;
      } catch {
        // The ad will be requested again on the next page view.
      }
    };

    if (window.adsbygoogle && window.adsbygoogle.loaded) {
      push();
      return undefined;
    }

    const script = findAdsenseScript();
    if (script) script.addEventListener('load', push, { once: true });
    const fallback = window.setTimeout(push, 2500);
    return () => window.clearTimeout(fallback);
  }, [usable]);

  if (!usable) return null;

  return (
    <aside className={`ad-slot ${className}`.trim()} aria-label="Advertisement">
      <span className="ad-label" aria-hidden="true">
        Advertisement
      </span>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
