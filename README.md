# Wabi Jabesa — Personal Portfolio

Personal portfolio website for **Wabi Jabesa**, an Information Systems student and aspiring full-stack developer. It presents professional background, selected projects, and ways to get in touch.

## Live website

**[Visit the portfolio](https://wabija6.github.io/portfolio/)**

## Website sections

- **Home** — introduction and portfolio overview
- **About** — background and skills
- **Projects** — selected work
- **Contact** — contact information and form
- **Certificate** — downloadable certificate PDF

## Technology

- HTML, CSS, and JavaScript for the website
- Node.js and Express for the API
- MySQL for backend data

The repository also contains backend routes for blog, contact, newsletter, and project data. The backend requires its own server and database configuration; the GitHub Pages site serves the static portfolio frontend.

## Repository structure

```text
.
├── index.html          # Home page
├── about.html          # About page
├── projects.html       # Projects page
├── contact.html        # Contact page
├── css/                # Stylesheets
├── js/                 # Browser-side JavaScript
├── images/             # Site images
├── pdf/                # Downloadable documents
├── server.js           # Express API entry point
├── routes/             # API routes
└── package.json        # Backend dependencies and scripts
```

## Local development

Open `index.html` in a browser or use a local static-file server to preview the frontend. The backend is a separate Node.js application; from the repository root, install its dependencies with `npm install` and run `npm start` after configuring the required database and environment settings.

Do not commit database credentials or other secrets to the repository.

## Deployment

The frontend is published with GitHub Pages from this repository. Updates pushed to the configured publishing branch are reflected on the live site after GitHub Pages finishes deploying.