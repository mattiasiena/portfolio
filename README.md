# Mattia Siena, portfolio

Personal portfolio of [Mattia Siena](https://www.linkedin.com/in/mattia-siena-354b94441), a computer science student at the University of Bari looking for a first role in software development or network management.

**Live site: [mattts.it](https://mattts.it)** ([English](https://mattts.it/?lang=en), [Italian](https://mattts.it/?lang=it))

It is a static site in Italian and English: one main page, plus a page about each project. It is written in plain HTML, CSS and JavaScript. There is no framework, no dependency to install and no build step.

![Home: on the left the name Mattia Siena and the sentence “I’m looking for my first role in software development or network management”, on the right a four-dimensional cube, on a dark plum background with thin contour lines](docs/home.jpg)

## Sections

The sections are all in [`index.html`](index.html). The header stays at the top while scrolling and holds the link to the start of the page, a drop-down menu with the four sections, and the language switch. The menu underlines the section being read.

The screenshots show the English version.

### Home

The first screen, shown above: name, the role Mattia is looking for, links to the CV and LinkedIn, and an interactive four-dimensional cube over slowly moving contour lines.

### Profile

Introduction, availability, skills and work experience.

![Profile section: a short introduction, studies, networking courses and availability, then skills and work experience](docs/profile.jpg)

### Projects

Two projects so far:

- **Calendario**, a desktop app for bookings and notes, for Windows and Linux, made with TypeScript, Electron, React and SQLite. Its code is private, so its title opens a small “Page locked” window instead of a link.
- **[Puniscici](https://puniscici.mattts.it)**, a party card game for adults that runs in the browser, made with HTML, CSS and JavaScript ([code](https://github.com/mattiasiena/Puniscici)).

![Projects section: Calendario and Puniscici, each with a description and the technologies used](docs/projects.jpg)

The note next to each project links to its own page, with a longer description and a link to write an email about it: [`calendario.html`](calendario.html) describes version 0.1.5 for Windows, shows screenshots of it and says how it can be adapted, and [`puniscici.html`](puniscici.html) shows screenshots of the game, explains how to play and invites visitors to ask for a game of their own.

![Top of the Calendario page: a short description, the month view of the app and its home screen](docs/project-page.jpg)

### Education

Degree, diploma and Cisco certificates.

![Education section: degree in progress at the University of Bari, technical diploma and a list of five Cisco certificates with their years](docs/education.jpg)

### Contact and footer

LinkedIn and GitHub profiles, and availability. The footer has the email address, repeats the links to the sections, has a button to go back to the top, and explains copyright, privacy and cookies.

![Contact section with links to LinkedIn and GitHub, and the footer with the email address, section links, a Back to top button and notes on copyright, privacy and cookies](docs/contact.jpg)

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
| Turn through the fourth dimension | | Pinch | `+` and `-` |
| Back to its place | Double click | | Enter |
| Stop or restart the idle motion, background included | | | Space |

The mouse wheel always scrolls the page. On tablets the cube takes only the right half of the screen, so a finger on the left half scrolls too.

On phones the cube is only there to be watched: it moves by itself, and a finger on it scrolls the page. A phone is a touch screen up to 720 pixels wide, or up to 500 pixels high when held sideways.

If the device asks for reduced motion, the cube stays still. When it is out of view, it is not drawn.

The code is in [`js/cube.js`](js/cube.js).

## The contour lines

The background looks like a topographic map whose terrain never stops changing. It fills the first screen. Between one section and the next it is fainter: it fades in at the end of the first, passes behind the title of the second and fades out where its text begins. The length of the fades is set at the top of `css/style.css` (`--blend` and `--fade`).

1. Three-dimensional Perlin noise gives a height to every point of a grid. Two dimensions are the screen, the third is time.
2. The marching squares algorithm draws a line through the points at the same height, for 15 heights.
3. The lines fade behind the menu and the text, so the words stay easy to read.

The terrain changes slowly, so it is redrawn at most 30 times a second, and only the part on screen. It is a single terrain, shared by the whole page. The code is in [`js/contours.js`](js/contours.js).

## Two languages

- Italian text lives in the HTML pages, so the site can be read even without JavaScript.
- English text lives in [`js/en.js`](js/en.js). Each entry matches a `data-t` attribute in the HTML.
- On the first visit the site follows the browser language: Italian if the browser is in Italian, English otherwise. After that it remembers the visitor's choice.
- Adding `?lang=en` or `?lang=it` to the address opens the site in that language, which is handy for sharing.

If an English entry is missing, the page keeps the Italian text and the browser console lists the missing key.

## Privacy

- The site sets no cookies and has no forms, analytics or ads.
- The browser keeps only the chosen language and the state of the animations.
- The font is served by the site itself, so no request goes to other services when the page opens. GitHub, which hosts the pages, logs visitors' IP addresses for security.

If any of this changes, for example by adding analytics, the notes in the footer have to change too.

## Accessibility

- The menu, the cube and the rest of the site work from the keyboard, with visible focus. Esc closes the menu.
- With the system's reduced motion setting on, the cube moves only when the visitor moves it, the background stays still and the titles appear at once.
- While a title is animated, screen readers still get it as a whole. Before and after, it is plain text.
- The layout adapts to phones, tablets and desktops.

## Structure

```
├── index.html        Main page, with all the sections, in Italian
├── calendario.html   Page about Calendario
├── puniscici.html    Page about Puniscici
├── css/style.css     Styles, with the page colours at the top of the file
├── js/main.js        Language switch
├── js/en.js          English text
├── js/titles.js      Animated titles of the main page
├── js/menu.js        Drop-down menu
├── js/popup.js       “Page locked” window
├── js/contours.js    Animated background
├── js/cube.js        Four-dimensional cube
├── fonts/            JetBrains Mono and its licence
├── img/              Screenshots of the projects, and the pattern of their frame
├── favicon.svg
├── Mattia-Siena-CV.pdf  CV opened from the home page
├── profilo.html      Old addresses: each one leads
├── progetti.html     to its section of index.html
├── studi.html
├── contatti.html
├── CNAME             Address of the live site, read by GitHub Pages
└── docs/             Screenshots used in this file
```

The site used to have five pages. The four old files only redirect, so links shared in the past still work.

## Run it locally

```bash
git clone https://github.com/mattiasiena/portfolio.git
cd portfolio
python -m http.server 4173
```

Then open <http://localhost:4173>. Any other static server works too.

The font, [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), is in `fonts/`, under the [SIL Open Font License](fonts/OFL.txt). The file covers Western European languages; other alphabets would fall back to a system font.

## Publishing

GitHub Pages publishes the `main` branch at [mattts.it](https://mattts.it): every push updates the live site, usually within a couple of minutes. The `CNAME` file holds the domain, so it has to stay in the repository.

## Editing

- **Text:** change the Italian in the HTML page and the English in `js/en.js`, under the same key.
- **Styles and scripts:** after changing a file in `css/` or `js/`, raise the number after `?v=` in every link in `index.html`, `calendario.html` and `puniscici.html`. Browsers keep these files for ten minutes, and the new number makes them fetch the new ones at once. This includes `js/en.js`.
- **Projects:** each one is an `<article>` in the Projects section. To add another, copy the Puniscici one and give its texts new keys, in `js/en.js` too. To give it a page too, copy `calendario.html`, change the name in `data-page` and add its title and description to `pages` in `js/en.js`.
- **CV:** to update it, replace `Mattia-Siena-CV.pdf` and keep the same name, so the link on the home page still works.
- **Images:** they go in `img/`, as WebP. The wide ones also have a narrower crop for phones, with `-telefono` in the name. The description goes in `alt`, and its English version in `js/en.js`, under the key in `data-t-alt`. The bookings and notes in the Calendario screenshots are made up; the Puniscici ones come from the README of the game. The frame around them is not part of the files: it is drawn by `.shot` in `css/style.css`, with the contour lines in `img/cornice.svg`.
- **Header and footer:** they are repeated in `calendario.html` and `puniscici.html`. Change them there too.
- **Sections:** each one is a `<section class="part">` with an `id`. A new one also needs a link in the menu and in the footer.
- **Text size:** all the text has the same size, the `--text` variable at the top of `css/style.css`. Only the main titles are larger and the notes (`class="note"`) smaller. Headings in the left column (`h3`) stand out by weight: they are bold, like the section titles.
- **Title animation:** on the main page a cursor types `print("Profile")`, then the code goes away and the title stays. It plays once for each of the four section titles, when it comes into view. The speed is set at the top of `js/titles.js`, the colours are in the “Titoli animati” part of `css/style.css`.
- **Screenshots:** the images in `docs/` are not updated automatically. Take them again when the texts change.
- **Colours:** page colours are the variables at the top of `css/style.css`. The cube and the contour lines have their own, in `js/cube.js` and `js/contours.js`.
