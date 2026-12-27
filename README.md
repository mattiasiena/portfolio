# Mattia Siena, portfolio

Personal portfolio of [Mattia Siena](https://www.linkedin.com/in/mattia-siena-354b94441), a computer science student at the University of Bari looking for a first role in software development or network management.

**Live site: [mattts.it](https://mattts.it)** ([English](https://mattts.it/?lang=en), [Italian](https://mattts.it/?lang=it))

It is a static site of five pages, in Italian and English, written in plain HTML, CSS and JavaScript. There is no framework, no dependency to install and no build step.

![Home page: on the left the name Mattia Siena and the sentence “I’m looking for my first role in software development or network management”, on the right a four-dimensional cube, on a dark plum background with thin contour lines](docs/home.jpg)

## Pages

Every page shares the same header, with the link to the home page, the navigation and the language switch, and the same footer, with direct links to single sections and to the LinkedIn and GitHub profiles.

The screenshots show the English version.

### Home

[`index.html`](index.html), the screenshot above. Name, the role Mattia is looking for, links to the profile and LinkedIn, and an interactive four-dimensional cube over slowly moving contour lines.

### Profile

[`profilo.html`](profilo.html). Introduction, availability, skills and work experience.

![Profile page: three sentences about studies, networking courses and the role Mattia is looking for, then skills and work experience](docs/profile.jpg)

### Projects

[`progetti.html`](progetti.html). Two projects so far:

- **Calendario**, a desktop calendar for [Windows](https://github.com/mattiasiena/P1_calender) and [Linux](https://github.com/mattiasiena/P1_Calender_Linux), made with TypeScript, Electron, React and SQLite.
- **[Puniscici](https://puniscici.mattts.it)**, a party card game for adults that runs in the browser, made with HTML, CSS and JavaScript ([code](https://github.com/mattiasiena/Puniscici)).

![Projects page: Calendario and Puniscici, each with a description, the technologies used and its links](docs/projects.jpg)

### Education

[`studi.html`](studi.html). Degree, diploma and Cisco certificates.

![Education page: degree in progress at the University of Bari, technical diploma and a list of five Cisco certificates with their years](docs/education.jpg)

### Contact

[`contatti.html`](contatti.html). LinkedIn and GitHub profiles, and availability.

![Contact page: links to the LinkedIn and GitHub profiles, with a note on availability](docs/contact.jpg)

## The four-dimensional cube

The home page shows a tesseract, the four-dimensional version of a cube: 16 vertices, 32 edges and 24 faces. It is computed, not a recorded animation:

1. Each vertex has four coordinates: x, y, z and w.
2. The orientation is a 4×4 matrix, updated by rotating in planes such as x–z or z–w.
3. The figure is projected from four dimensions to three, then from three to the screen.
4. The result is drawn on a 2D canvas. Colour shows the position along the fourth dimension: peach is near, violet is far.

When the page opens, the figure grows one dimension at a time: point, line, square, cube, tesseract.

On computers and tablets it can be turned and moved:

| Action | Mouse | Touch | Keyboard |
|---|---|---|---|
| Turn | Drag | One finger | Arrow keys |
| Move | Right button, or Shift and drag | Two fingers | Shift and arrow keys |
| Turn through the fourth dimension | Wheel | Pinch | `+` and `-` |
| Back to its place | Double click | | Enter |
| Stop or restart the idle motion, background included | | | Space |

The wheel controls the cube only when the whole page fits in the window. Otherwise it scrolls, as usual.

On phones the cube is only there to be watched: it moves by itself, and a finger on it scrolls the page. A phone is a touch screen up to 720 pixels wide, or up to 500 pixels high when held sideways.

If the device asks for reduced motion, the cube stays still.

The code is in [`js/cube.js`](js/cube.js).

## The contour lines

The background looks like a topographic map whose terrain never stops changing. It fills the first screen of the home page; on the other pages it is fainter and sits only behind the title, away from the text.

1. Three-dimensional Perlin noise gives a height to every point of a grid. Two dimensions are the screen, the third is time.
2. The marching squares algorithm draws a line through the points at the same height, for 15 heights.
3. The lines fade behind the menu and the text, so the words stay easy to read.

The terrain changes slowly, so it is redrawn at most 30 times a second, and only while it is on screen. Moving to another page, it carries on from where it was. The code is in [`js/contours.js`](js/contours.js).

## Two languages

- Italian text lives in the HTML files, so the site can be read even without JavaScript.
- English text lives in [`js/en.js`](js/en.js). Each entry matches a `data-t` attribute in the HTML.
- On the first visit the site follows the browser language: Italian if the browser is in Italian, English otherwise. After that it remembers the visitor's choice.
- Adding `?lang=en` or `?lang=it` to an address opens the page in that language, which is handy for sharing.

If an English entry is missing, the page keeps the Italian text and the browser console lists the missing key.

## Accessibility

- The cube and the rest of the site work from the keyboard, with visible focus.
- With the system's reduced motion setting on, the cube moves only when the visitor moves it and the background stays still.
- The layout adapts to phones, tablets and desktops.

## Structure

```
├── index.html        Home
├── profilo.html      Profile
├── progetti.html     Projects
├── studi.html        Education
├── contatti.html     Contact
├── css/style.css     Styles, with the page colours at the top of the file
├── js/main.js        Language switch, used by every page
├── js/en.js          English text
├── js/cube.js        Four-dimensional cube
├── js/contours.js    Animated background, used by every page
├── favicon.svg
├── CNAME             Address of the live site, read by GitHub Pages
└── docs/             Screenshots used in this file
```

## Run it locally

```bash
git clone https://github.com/mattiasiena/portfolio.git
cd portfolio
python -m http.server 4173
```

Then open <http://localhost:4173>. Any other static server works too.

The font, JetBrains Mono, is loaded from Google Fonts. Without a connection the site falls back to a monospaced system font.

## Publishing

GitHub Pages publishes the `main` branch at [mattts.it](https://mattts.it): every push updates the live site, usually within a couple of minutes. The `CNAME` file holds the domain, so it has to stay in the repository.

## Editing

- **Text:** change the Italian in the HTML file and the English in `js/en.js`, under the same key.
- **Header and footer:** they are repeated in each HTML file, so a new link has to be added to all five.
- **Projects:** each one is an `<article>` in `progetti.html`. To add another, copy the first and give its texts new keys, in `js/en.js` too. The page description names the projects, so update it in both files, then add the project to the footer of all five pages.
- **Text size:** every page uses the same size, the `--text` variable at the top of `css/style.css`. Only the main titles are larger and the notes (`class="note"`) smaller. Headings in the left column (`h2`) stand out by weight: they are bold, like the page titles.
- **Screenshots:** the images in `docs/` are not updated automatically. Take them again when the texts change.
- **Colours:** page colours are the variables at the top of `css/style.css`. The cube and the contour lines have their own, in `js/cube.js` and `js/contours.js`.
