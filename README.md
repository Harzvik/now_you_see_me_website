# now you see me.

A single-page site for the documentary, built with plain HTML, CSS and JavaScript. No build step or API keys.

Run `python3 -m http.server 8000` from the repository root and open
`http://localhost:8000`. Relative asset paths also work when hosted in a subdirectory.

## Assets and integrations

- The supplied Google Drive stills are served as local WebP files. The opening loop is an optimized GIF from the supplied Drive GIF, with a lighter phone version and a still-image toggle. Reduced-motion and supported data-saving settings start on the poster.
- The Spleis campaign is embedded with a direct link as a fallback. Instagram opens in a new tab. The Instagram tiles are a static preview, not a live feed; a live grid would need a supported integration and credentials.
- Crew portraits and a standalone sponsor mark weren't in the supplied asset folder. The crew and sponsor are credited as text rather than using unrelated images or placing unfinished guide material on the page.
