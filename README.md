# Netflix Clone

## Live Demo Link

Live demo: _Not deployed yet._

Repository: [My_First_Project](https://github.com/SoumyadeepMishra/My_First_Project)

## Motivation

This project recreates the core visual experience of Netflix using React and Vite. It was built to practice component-based UI development, client-side routing, external API integration, dynamic movie rows, and responsive streaming-style layouts.

## Features

- Netflix-inspired home page with hero banner, navigation bar, movie rows, and footer.
- Dynamic movie categories powered by The Movie Database (TMDB) API.
- Horizontally scrollable title cards for browsing movies.
- Movie detail/player route that loads trailer videos from TMDB and embeds YouTube playback.
- Login page with sign-in/sign-up UI state switching.
- Sticky navigation bar that changes background on scroll.
- Local image assets for branding, cards, icons, hero artwork, and page backgrounds.

## Architecture

The app is a client-side React single page application built with Vite.

- `main.jsx` mounts the React app and wraps it with `BrowserRouter`.
- `App.jsx` defines the main routes:
  - `/` renders the home page.
  - `/login` renders the authentication UI.
  - `/player/:id` renders the trailer player for a selected movie.
- `Home` composes the main Netflix-style page from `Navbar`, hero content, multiple `TitleCards` rows, and `Footer`.
- `TitleCards` fetches movie lists from TMDB by category and links each movie card to the player route.
- `Player` fetches video metadata for a movie ID and embeds the selected YouTube trailer.
- Styling is organized beside each component/page with plain CSS modules by folder convention.

## Folder Structure

```text
netflix-clone/
+-- public/
|   +-- background_banner.jpg
|   +-- netflix_favicon.ico
+-- src/
|   +-- assets/
|   |   +-- cards/
|   |   |   +-- card1.jpg ... card14.jpg
|   |   |   +-- Cards_data.js
|   |   +-- hero_banner.jpg
|   |   +-- hero_title.png
|   |   +-- logo.png
|   |   +-- icons and social assets
|   +-- components/
|   |   +-- Footer/
|   |   +-- Navbar/
|   |   +-- TitleCards/
|   +-- pages/
|   |   +-- Home/
|   |   +-- Login/
|   |   +-- Player/
|   +-- App.jsx
|   +-- index.css
|   +-- main.jsx
+-- index.html
+-- package.json
+-- vite.config.js
+-- README.md
```

## Database Design

This project does not use a local database. Movie data and video metadata are fetched directly from TMDB.

Current data flow:

```text
React UI -> TMDB Movie API -> Movie lists and video metadata -> React state -> UI rendering
```

Recommended future database design if authentication and watchlists are added:

```text
users
- id
- name
- email
- password_hash
- created_at

watchlist
- id
- user_id
- tmdb_movie_id
- title
- poster_path
- created_at

watch_history
- id
- user_id
- tmdb_movie_id
- watched_at
- progress_seconds
```

## Screenshots

Add screenshots after deployment or local capture:

```text
screenshots/home.png
screenshots/login.png
screenshots/player.png
```

Suggested README embeds:

```md
![Home Page](screenshots/home.png)
![Login Page](screenshots/login.png)
![Player Page](screenshots/player.png)
```

## Tech Stack

- React 19
- Vite 7
- React Router DOM 7
- JavaScript
- CSS
- TMDB API
- YouTube iframe embed
- ESLint

## Installation

1. Clone the repository:

```bash
git clone https://github.com/SoumyadeepMishra/My_First_Project.git
cd My_First_Project
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Preview the production build:

```bash
npm run preview
```

## Environment Variables

The current implementation has the TMDB bearer token inside the source code. For production, move it to a local environment file.

Recommended `.env`:

```env
VITE_TMDB_BEARER_TOKEN=your_tmdb_bearer_token_here
```

Recommended usage:

```js
Authorization: `Bearer ${import.meta.env.VITE_TMDB_BEARER_TOKEN}`
```

## Challenges Faced

- Fetching and rendering dynamic movie rows from an external API.
- Connecting movie cards to a separate player route using dynamic route parameters.
- Creating horizontal card scrolling without showing default scrollbars.
- Handling movies that may not have trailer data available.
- Matching the Netflix-style visual layout with reusable React components.

## Solutions Implemented

- Used `react-router-dom` for page navigation and dynamic `/player/:id` routes.
- Stored API results in React state and rendered rows with `.map()`.
- Used `useRef` to control horizontal card scrolling with the mouse wheel.
- Added fallback player text when no trailer key is available.
- Split the UI into focused components: `Navbar`, `TitleCards`, `Footer`, and pages.

## Testing

Current testing is manual.

Recommended checks:

- Run `npm run lint` to validate code style and catch common issues.
- Run `npm run build` to confirm the app compiles for production.
- Manually test:
  - Home page movie rows load from TMDB.
  - Horizontal card scrolling works.
  - Clicking a movie opens `/player/:id`.
  - Player route shows a trailer or fallback message.
  - Login page switches between sign-in and sign-up states.

## Optimization

- Vite provides fast development reloads and optimized production builds.
- Images are reused from local assets where possible.
- Component-level CSS keeps styles scoped by feature folder.

Potential improvements:

- Add loading skeletons while TMDB requests are in progress.
- Add error UI for failed API requests.
- Lazy-load images and route-level pages.
- Memoize repeated movie row rendering where needed.
- Move API configuration into a reusable service module.

## Security

- Move TMDB credentials into environment variables before deployment.
- Never commit real API keys or bearer tokens to the repository.
- Add authentication only through a secure backend or trusted auth provider.
- Validate and sanitize any future user-generated data.
- Use HTTPS deployment for production.

## Future Improvements

- Add real authentication with Firebase, Supabase, Auth0, or a custom backend.
- Add user profiles, watchlists, and continue-watching history.
- Add search and genre filtering.
- Add loading states, error states, and empty states.
- Improve mobile responsiveness for navigation and card rows.
- Add automated tests with Vitest and React Testing Library.
- Deploy the app on Vercel, Netlify, or GitHub Pages.

## Learnings

- Building a React app with Vite from scratch.
- Organizing reusable UI components and route-based pages.
- Using React hooks such as `useState`, `useEffect`, and `useRef`.
- Fetching data from a third-party API and rendering dynamic lists.
- Working with route parameters for detail/player pages.
- Styling a media-focused UI with plain CSS.

## Author Details

**Author:** Soumyadeep Mishra  
**Email:** soumyadeepmishra14@gmail.com  
**GitHub:** [SoumyadeepMishra](https://github.com/SoumyadeepMishra)
