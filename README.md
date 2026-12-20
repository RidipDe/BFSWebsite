# BFSWebsite

## Educational Archive

The **Educational Archive** navigation tab opens `/educational-archive`. Each PDF
appears in a responsive file card with its original filename, an **Open PDF**
link (new tab), and a **Download** link.

Archive PDFs are stored in `src/assets/educational-archive`. To add a file, keep
its original filename and add its import and entry in
`src/pages/EducationalArchivePage.tsx`. Webpack includes the PDFs in the build
under `dist/educational-archive`, so the links work on the deployed site.

    1  ls
    2  git clone https://github.com/RidipDe/BFSWebsite
    3  node start
    4  npm start
    5  ls
    6  cd BFSWebsite/
    7  npm start
    8  sudo apt update
    9  sudo apt install nodejs npm
   10  node -v
   11  npm -v
   12  npm install
   13  npm start
   14  history

## Responsive layout

The Node.js site uses fluid grids and wrapping content for phones, tablets, and
desktop displays, retaining the existing theme and colors. Navigation switches
to a keyboard-accessible menu below 1024px. Event cards use responsive grids,
and galleries use viewport-bounded image dialogs for portrait and
landscape viewing. Interactive controls support touch and keyboard input.

When changing content or styles, check narrow screens (320px), tablet portrait
and landscape, desktop, and wide displays. Keep grid minimums bounded by `100%`
and allow long addresses and email addresses to wrap rather than hiding overflow.