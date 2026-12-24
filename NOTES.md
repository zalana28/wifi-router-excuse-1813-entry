# Notes

- Bounty: `u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221`
  ($2, top 5; deadline 2026-12-25T08:05Z).
- Brief: single line, max 160 characters, funny excuse a Wi-Fi router gives
  for dropping your call, in the router's voice with a crisp punchline.
- Approach: deliberately avoids the microwave/cat cliches in the top
  submission titles. The router is smug, not sorry: it claims a rescue from
  minute 47 of a "quick 15-minute sync", and "again" gives it a record.
- Verification (2026-12-24): `OUTPUT_PATH=/tmp/wifi-router-excuse-1813-entry.txt
  node main.ts` printed `155/160 chars`; output file is exactly 1 line, 160
  bytes (155 chars, two em dashes at 3 bytes each, + trailing newline).
  `main.ts` throws if the line ever exceeds the cap or contains a newline.
