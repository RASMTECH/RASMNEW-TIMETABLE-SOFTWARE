RASM 360 TIMETABLE — ANDROID CHROME INSTALLATION FIX

WHAT IS INCLUDED
- index.html: the latest RASM 360 timetable application supplied for this update
- manifest.webmanifest: correct app identity, launch path, display mode and Android icons
- service-worker.js: GitHub Pages subfolder-safe service worker with an updated cache version
- icons/icon-192.png and icons/icon-512.png: required install icons

IMPORTANT: UPLOAD THE CONTENTS OF THIS FOLDER, NOT THE FOLDER ITSELF.

GITHUB PAGES STEPS
1. Open the GitHub repository that publishes your RASM 360 Timetable website.
2. Open the repository's published root (the same folder that contains the current index.html).
3. Replace the existing index.html with this package's index.html.
4. Upload/replace manifest.webmanifest and service-worker.js in that same root.
5. Upload the icons folder so both icons are at icons/icon-192.png and icons/icon-512.png.
6. Keep the files together in the repository root. Do not put them inside an extra nested RASM360_Timetable_Android_PWA_Fix folder.
7. In GitHub Settings > Pages, confirm the published branch and folder are the ones you updated.
8. Wait for GitHub Pages to finish deploying, then open the published HTTPS site in Chrome on the Android phone.

ANDROID CHROME INSTALL STEPS
1. Open the published HTTPS address directly in Google Chrome (not an in-app browser, ZIP preview, or local HTML file).
2. Reload the page after deployment and wait for it to finish loading.
3. Tap Chrome's three-dot menu (⋮).
4. Choose Install app. If Chrome shows Add to Home screen instead, choose it and confirm Add.
5. If an older RASM 360 shortcut/app is already installed, remove that old shortcut first, then repeat the steps above.

VERIFY THESE FILES AFTER DEPLOYMENT
Open each URL by adding these paths to the end of your site address:
- /manifest.webmanifest — should display JSON, not a 404 page
- /service-worker.js — should display JavaScript, not a 404 page
- /icons/icon-192.png — should display the RASM 360 icon
- /icons/icon-512.png — should display the RASM 360 icon

The manifest uses relative paths (./), so it works when the GitHub Pages project is published in a repository subfolder such as /Timetable/ or /Timetable-appp/.

NOTE
The app still needs an internet connection for Firebase login and cloud features. The service worker provides app-shell/navigation caching; it does not make Firebase services work offline.
