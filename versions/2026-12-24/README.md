# Stoa prototype, 12.24.2026 (React + Mantine)

Open `index.html` in a browser. No server or install needed.

Built from the Figma page "Stoa - Draft 12.23.2026" with React and Mantine (@mantine/core). Mock data is carried over from the 2026-12-23 version.

## Change and rebuild
    cd source
    npm install
    npm run dev     # live preview
    npm run build   # rewrites ../index.html, ../app.js, ../data.js

## Screens (add after index.html)
    #/r19/default  #/r19/one  #/r19/zero  #/r19/collapsed  #/r19/alerts-drawer
    #/r20/thresholds  #/r55/account-settings
    #/r2/collapsed  #/r2/expanded  #/r2/half-hour  #/r2/collect  #/r2/closed
    #/r2/timeslot  #/r2/store-settings  #/r21/restriction
    #/r24/signin  #/r24/signin-validation  #/r24/signin-error  #/r24/signin-mobile

## Differences from Figma
- The capacity chart is drawn to match Figma (Mantine core has no chart component).
- Euclid Flex is used only if installed on the computer; otherwise headings fall back to Inter.
- "1 notification" and "0 notifications" keep the same table data as the default screen.
- The two "Reopen" frames have no screen here.
- Orders, In-store picking and Couriers are placeholders.
