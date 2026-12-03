# Malak's portfolio (v0.1)

React + Vite, Supabase behind it. Dark, calm, with soft animation.

## Run it
    npm install
    npm run dev        # opens at http://localhost:5173

It works without Supabase (uses placeholder data in src/data.js).

## Connect Supabase
1. Create a project at supabase.com.
2. SQL Editor: paste and run supabase/schema.sql.
3. Copy .env.example to .env and fill the two values (Project Settings > API: URL and anon key).
4. Restart npm run dev. Projects now load from the database, and the contact form saves messages to the messages table.
Never share the service_role key. The anon key is the only one this site uses.

## Where the animations live
- Headline rising word by word: Hero.jsx + .word in styles.css
- Scroll fade-in: hooks.js (useReveal) + .reveal in styles.css
- Card tilt and light: Projects.jsx (Card) + .card in styles.css
- Cursor light and drifting blobs: hooks.js (useMouseGlow) + .glow / .orb in styles.css

## Make it yours
Edit src/data.js (name, text, links, skills). Colors are the variables at the top of styles.css.

## Arabic / English
Button in the nav. English is default, choice is remembered, Arabic switches the page to right-to-left. All text for both languages is in src/data.js (`content.en` and `content.ar`). If projects come from Supabase, add `title_ar` and `summary_ar` columns (already in schema.sql) to translate them.

## Dark / Light
Theme button in the nav. Dark is the default, the choice is remembered, and colours live in the `:root` variables at the top of src/styles.css (`:root[data-theme="light"]` overrides them).
