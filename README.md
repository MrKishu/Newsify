NEWSIFY WEB
===========

A simple news website built with plain HTML, CSS and JavaScript.
It shows top headlines by category, lets you search, and opens each story
in a clean reading view. No login. No sign up. No framework.

News comes from the GNews API (https://gnews.io).


FEATURES
--------
- Categories: All, World, Technology, Business, Sports, Entertainment,
  Science, Health
- All view shows 31 stories: one big lead story plus 30 cards
- Desktop layout with 2 or 3 columns (switch with the buttons at the top right)
- Responsive: 3 columns on wide screens, 2 on tablets, 1 on phones
- Search bar for any topic
- Article view with big image, source, date and a "Read full article" button
- Refresh button to load the latest news
- Light and dark theme (follows your system, button to switch)
- Loading placeholders while news loads
- Clear messages for errors ("Unable to load news.") and empty results
  ("No news found.")
- Demo mode with sample stories, so the site works before you add a key
- Saves results for 15 minutes to protect your daily API limit


FILES
-----
index.html   The page structure (header, categories, news grid, article view)
style.css    All the design: colors, layout, cards, dark theme
script.js    All the logic: API calls, search, categories, article view

Keep all three files in the same folder.


QUICK START
-----------
1. Get a free key at https://gnews.io (create an account, copy your API key).
2. Open script.js in any editor.
3. At the very top, find this line:

       API_KEY: "YOUR_API_KEY_HERE",

   Put your key between the quotes:

       API_KEY: "abc123yourkey",

4. Save the file.
5. Run the site from a local server (see the next section).

Until you add a key, the site shows sample stories and a small
"Demo mode" bar at the top. The bar disappears once a key is set.


RUNNING IT LOCALLY (IMPORTANT)
------------------------------
Do NOT double-click index.html or use "Open in Browser" from your editor.
The page will open from a file address (file:///...). GNews free keys
only work from localhost, so the news will fail to load.

Use one of these instead:

Option A: Python
  1. Open a terminal in the project folder.
  2. Run:  python -m http.server 8000
  3. Open http://localhost:8000 in your browser.

Option B: VS Code Live Server
  1. Install the "Live Server" extension.
  2. Right click index.html and choose "Open with Live Server".

Option C: Node
  1. Run:  npx serve
  2. Open the address it prints.


SETTINGS
--------
All settings are at the top of script.js, inside CONFIG.

API_KEY          Your GNews key.
COUNTRY          Two letter country code for headlines. Default: "in" (India).
                 Examples: "us", "gb", "au".
LANG             Language code. Default: "en".
CACHE_MINUTES    How long to keep results before asking the API again.
                 Default: 15.
ALL_LIMIT        How many stories to show in the All view. Default: 31
                 (1 lead story + 30 cards). 31 keeps the last row full
                 in both 2 and 3 column layouts.


HOW IT WORKS
------------
Category tabs
  Each tab makes one request to the GNews top-headlines endpoint and shows
  up to 10 stories. This is the limit of the free plan.

All view
  Makes 8 requests, one at a time with a short pause (general, world,
  technology, business, sports, entertainment, science, health).
  It mixes the results so categories are spread out, removes duplicates,
  and shows up to 31 stories.

Search
  Uses the GNews search endpoint. Returns up to 10 stories.

Caching
  Results are saved in your browser (localStorage) for 15 minutes.
  The Refresh button skips the saved copy and loads fresh news.

Security
  All text from the API is escaped before it is shown. Only links that start
  with http or https are used.


API LIMITS (FREE PLAN)
----------------------
- 100 requests per day
- Up to 10 stories per request
- News is delayed by about 12 hours
- For development and testing, non-commercial use only

One full refresh of the All view uses 8 requests. That is about 12 full
refreshes per day. Switching between categories after that is free for
15 minutes because of the cache. Avoid pressing Refresh many times.


TROUBLESHOOTING
---------------
"Unable to load news."
  The message under it tells you the reason. Common ones:

  Browser blocked the request
    You opened the file directly. Use localhost (see above).

  Key rejected (401 or 403)
    The key is wrong, has extra spaces, or the site is not running from
    localhost. Copy the key again from your GNews dashboard.

  Limit reached (429)
    You used up the daily or per-second limit. Wait and try again.

Still stuck?
  Press F12, open the Console tab, and read the error. Lines that start
  with "Newsify:" come from this site.

Demo bar still showing
  The key is empty or still says YOUR_API_KEY_HERE. Check script.js.

Images missing on some cards
  Some publishers block hotlinked images or send no image at all.
  The card then shows a grey "No image" box. This is normal.

Changes do not show up
  Hard refresh with Ctrl + Shift + R. To clear saved results, open the
  browser console and run:  localStorage.clear()


HOSTING (VERCEL, NETLIFY, GITHUB PAGES)
---------------------------------------
The site is static, so any static host works.

Vercel
  1. Put the three files in a GitHub repository.
  2. In Vercel choose Add New, Project, and import the repository.
  3. Deploy. No build settings are needed.

Two warnings before you go live:

1. The free GNews key may stop working on a public domain. The free plan is
   meant for development and testing, and browser calls are documented as
   localhost only. Test it after deploying.

2. Your key sits in script.js, so anyone can read it in the page source.
   Someone could use up your daily requests and the site would show
   "Unable to load news." for everyone.

Better setup for a public site
  Use a small server function (for example a Vercel serverless function)
  that holds the key, calls GNews, and sends the result to the page.
  The browser then never sees the key, and the server can cache results
  for all visitors. This needs one extra file and a small change in
  script.js.

If you plan to earn money from the site, you need a paid GNews plan.


CHANGING THE LOOK
-----------------
Colors, fonts and spacing live in style.css.

- The first block (:root) holds the light theme colors.
- The block below it (:root[data-theme="dark"]) holds the dark theme colors.
- --accent is the main blue. Change it to restyle buttons and highlights.
- The card grid is controlled by the .grid rules. Change the 1100px and 700px
  values to move the breakpoints.

To add or remove categories, edit these two lists in script.js:
  CATS       The names shown as tabs.
  API_CATS   The matching GNews category names (lowercase).
GNews supports: general, world, nation, business, technology,
entertainment, sports, science, health.


KNOWN LIMITS
------------
- The free plan only gives 10 stories per category tab.
- The article view shows a short preview. GNews does not send the full
  article text, so the full story opens on the publisher's site.
- Demo mode has 5 sample stories per category and random placeholder photos.
  They do not match the headlines. Demo mode is only for testing the layout.
- This website was rebuilt from the Newsify Android app's feature list.
  The original app's layout files were not available, so colors and card
  styling are a new design.


CREDITS
-------
News data: GNews API (https://gnews.io)
Fonts: Newsreader and DM Sans from Google Fonts
