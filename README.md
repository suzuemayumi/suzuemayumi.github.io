# suzuemayumi.github.io

Mayumi Suzue-Pan's personal website. It is plain HTML, CSS and JavaScript, so there is nothing to build: edit a file and the site changes.

| To change | Edit |
| --- | --- |
| Colors and fonts | the variables at the top of `css/site.css` |
| Homepage objects | the images in `assets/pocket/` (keep the file names) |
| Where the objects sit | the numbers in `css/home.css` |
| Bio and photo | `about.html` |
| Projects | `data/projects.js` (instructions at the top) |
| Media pieces | `data/media.js` (works the same way) |
| CV | `cv.html`, and replace `assets/Mayumi-Suzue-Pan-CV.pdf` |
| Tab and bookmark icons | `favicon.svg` and `favicon.ico` (tab, bookmarks), `assets/icons/` (phone home screens) |
| Picture shown when the link is shared | `assets/share.jpg` (1200 x 630) |
| Email and links | `contact.html`; the LinkedIn and GitHub links are also in the footer of every page |

The header, menu and footer are repeated in every page, so a change to one needs making in each `.html` file.

To preview on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

Font licenses are in `assets/fonts/LICENSES.txt`.
