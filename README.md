# Creators.app: Login & Booking Flows

Frontend implementation of the Figma assignment (login/registration + bookings/availability).

**Live:** https://booking-app-beige-two.vercel.app
**Stack:** React, Vite, Tailwind CSS, React Router, lucide-react

## Run locally
npm install
npm run dev

## Test credentials (mock auth, no backend)
| Flow | Input | Result |
|---|---|---|
| Existing email | aanya@example.com + any 8+ char password | Logs in, goes to Bookings |
| Wrong password | wrongpass | Error state |
| New email | any other email, password with letters+numbers+symbols | Create account, then Profile |
| Existing mobile | 9876543210 + any 6-digit code | Logs in |
| New mobile | any other 10-digit number + any code | Profile completion |
| Wrong code | 000000 | Error state |
| Taken username | admin / test / taken | Error state |

## Screens
- Landing, Sign in (email / mobile), Password, Create password, Forgot password, OTP, Profile completion, Crop photo, Welcome
- Bookings intro, Availability & pricing (weekly hours, copy hours, unavailable days, booking rules, unsaved-changes dialogs)

## Notes
- Auth and data are mocked in the browser (localStorage); no backend.
- Built desktop-first at 1440px to match the Figma frames.
