# Little Lemon — React Capstone

Responsive React table-booking app with accessible form controls, client-side validation, date-dependent demo time slots, reservation confirmation, local browser persistence, and automated tests.

## Requirements
- Node.js 18+
- npm

## Run
```bash
npm install
npm run dev
```

## Test and build
```bash
npm test
npm run build
npm run preview
```

## Publish to GitHub
Create an empty GitHub repository, then run from this folder:
```bash
git init
git add .
git commit -m "Build Little Lemon booking capstone"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Replace the remote URL with your own repository URL.

## Structure
- `src/components/BookingForm.jsx` — booking form and validation
- `src/components/Header.jsx` — navigation
- `src/data/availability.js` — sample available times
- `src/test/BookingForm.test.jsx` — component tests
- `src/styles.css` — responsive styles

## Important
This is a front-end demonstration. Reservations are saved in this browser's `localStorage`; there is no backend or live restaurant inventory. Availability is sample data. The visual design is an original interpretation of the Little Lemon brief. If your course provides a specific reference design or starter repository, compare against it before submitting.
