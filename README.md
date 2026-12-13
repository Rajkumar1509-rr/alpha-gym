# APEX Athletics — Premium Gym Website

A responsive, single-page gym marketing website concept. Built with HTML, CSS and vanilla JavaScript. No build step is required.

## Run locally
Open `index.html` in a browser, or use VS Code Live Server. You can also run:
`python -m http.server 5500`
Then visit `http://localhost:5500`.

## Before giving this to a real client
1. Confirm the gym's real business name, address, opening hours, facilities and membership prices.
2. Replace demo copy and programme details with the client's approved information.
3. Add the WhatsApp number or contact email in the `APEX_CONFIG` object at the top of `script.js`.
4. Add real coach photos, names and qualifications only after the gym confirms them.
5. Test the enquiry flow on a phone.

The lead form currently opens WhatsApp or email only when configured. It does not write enquiries to a database or store personal information. With no contact setting, it displays a demo-mode notice.

## Deploy on Netlify
- Connect this GitHub repository to a new Netlify site.
- Build command: leave blank.
- Publish directory: `.` (repository root).
- Deploy the `main` branch.

Third-party Google Fonts, GSAP, Three.js and Unsplash photos load over the internet. The main site layout and CSS hero artwork still work if animation libraries are unavailable.

## Demo disclaimer
APEX Athletics is a fictional concept brand for presentation. Verify all business information before using this site as a live client website.
