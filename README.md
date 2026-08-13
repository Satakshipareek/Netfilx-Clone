# Netflix Clone

A responsive Netflix-inspired streaming platform UI built with **HTML5, CSS3, and vanilla JavaScript (ES6+ modules)**.

> Demo / portfolio project. Not affiliated with Netflix, Inc. Movie posters are generic placeholder images, not real artwork.
Live Demo - https://netfilx-clone-lake.vercel.app/ 
## Features

- Netflix-style hero section with "Get Started" email capture
- Responsive navbar with language selector, theme toggle, and profile dropdown
- Horizontally scrollable Trending Movies row with ranking numbers and slider controls
- Live movie search (filters without a page reload)
- Movie Details modal (poster, title, year, genre, rating, description, Play, Add/Remove My List)
- Frontend/demo authentication (Sign In / Sign Up / Logout) using JavaScript + localStorage
- My List (watchlist) and Watch History, both persisted locally
- Dark / Light theme toggle, saved to localStorage
- Interactive FAQ accordion
- Reusable toast notification component
- Fully responsive: desktop, laptop, tablet, mobile

## Project structure

```
netflix-clone/
├── index.html
├── css/
│   ├── variables.css
│   ├── main.css
│   ├── navbar.css
│   ├── hero.css
│   ├── trending.css
│   ├── faq.css
│   ├── footer.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── data/
│   │   ├── movies.js
│   │   └── faq.js
│   ├── components/
│   │   └── toast.js
│   └── features/
│       ├── authentication.js
│       ├── watchlist.js
│       └── history.js
└── assets/
    ├── icons/
    └── images/
```

## Running locally

Because the JavaScript uses ES modules, open it through a local server rather than double-clicking the file:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

## Notes

- All persistence (auth session, My List, watch history, theme) uses `localStorage` — it is client-side only and resets if you clear browser storage.
- The authentication system is for demonstration only and is **not** production-grade or secure.
