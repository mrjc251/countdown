// Google AdSense configuration.
//
// Set these variables in a .env file (see .env.example):
//   VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
//   VITE_ADSENSE_SLOT_MAIN=1234567890
//   VITE_ADSENSE_SLOT_TOOL=1234567890
//
// Ads are shown only when both a publisher ID and a slot ID are present.
// Never put a fake publisher ID here.

const env = import.meta.env || {};

export const ADSENSE_CLIENT = (env.VITE_ADSENSE_CLIENT || '').trim();

export const AD_SLOTS = {
  main: (env.VITE_ADSENSE_SLOT_MAIN || '').trim(),
  tool: (env.VITE_ADSENSE_SLOT_TOOL || '').trim(),
};

const CLIENT_PATTERN = /^ca-pub-\d{10,}$/;
const SLOT_PATTERN = /^\d{6,}$/;

export function isValidClient(client) {
  return CLIENT_PATTERN.test(client || '');
}

export function isValidSlot(slot) {
  return SLOT_PATTERN.test(slot || '');
}

// True only when a valid publisher ID and at least one slot ID are configured.
export const ADSENSE_ENABLED =
  isValidClient(ADSENSE_CLIENT) && Object.values(AD_SLOTS).some(isValidSlot);
