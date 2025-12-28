# Puzzle Box

A responsive sliding-puzzle game (3x3) with web + mobile support and simple PWA features so it can be installed on devices. This repository contains the minimal files required to run the game and host it on GitHub Pages.

Features
- 3x3 sliding puzzle (touch, click, keyboard)
- Shuffle, reset, move counter, timer
- Responsive layout for phones and desktops
- PWA manifest + service worker (offline caching)
- Easy to host on GitHub Pages

How to use locally
1. Clone the repo:
   git clone https://github.com/UmairBaig8/PuzzleBox.git
2. Serve locally (optional, recommended):
   - Using Python 3:
     python3 -m http.server 8000
     then open http://localhost:8000
   - Or use any static server you prefer.

How to deploy to GitHub Pages
Option A — Publish from main branch (root)
1. Commit all files to your `main` (or default) branch.
   git add .
   git commit -m "Add Puzzle Box game"
   git push origin main
2. In GitHub UI, go to this repository -> Settings -> Pages.
3. Under "Build and deployment", choose "Deploy from a branch".
4. Select branch `main` and folder `/ (root)`, then Save.
5. GitHub will provide the site URL (usually https://<username>.github.io/PuzzleBox).

Option B — Publish from `gh-pages` branch
1. Create a gh-pages branch with the built files (for simple static sites the root files are fine).
   git checkout -b gh-pages
   git push origin gh-pages
2. In Settings -> Pages, select `gh-pages` branch and `/ (root)`.
3. Save and wait for the site to become available.

Notes
- If you want a custom image for the puzzle, replace the image URLs in `index.html` or add assets to the repository and update `imageSelect` values.
- The manifest references placeholder icons; replace with repository icons if you want a proper install icon.
- Service worker is intentionally minimal — good for caching static assets. Modify as needed.

If you'd like, I can:
- Push these files into the `UmairBaig8/PuzzleBox` repository for you and enable a `gh-pages` branch (or push to main).
- Add CI/workflow to auto-deploy to GitHub Pages on push.

Tell me if you want me to commit the files now and which branch you'd like me to push to (main or gh-pages).
