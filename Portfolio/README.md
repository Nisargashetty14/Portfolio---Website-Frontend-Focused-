# Personal Portfolio Website

Responsive personal portfolio website built with HTML, CSS, and JavaScript for an internship-focused full stack Java project submission.

## Features

- Home section with profile avatar, bio, CTA buttons, and social links
- About section for background, education, frontend skills, and backend skills
- Projects showcase with images, descriptions, tags, and links
- Blog section with clickable technical article popups
- Contact form with live JavaScript validation
- Dark mode toggle with saved preference
- Accent color, font size, and compact layout customization
- Smooth scrolling, section highlighting, and reveal animations
- Responsive layout using CSS grid, flexbox, and media queries

## Tech Stack

- HTML5
- CSS3
- JavaScript

Optional backend extension:

- Java
- Spring MVC
- MySQL

## How To Run

Open `index.html` directly in a browser.

## Customization Checklist

1. Replace `Nisarga Shetty` with your full name if needed.
2. Update the bio, education, and skill content in `index.html`.
3. Replace social URLs with your real LinkedIn, GitHub, and email links.
4. Replace the SVG images in `assets/` with your real profile picture and project screenshots.
5. Update every `Code` and `Demo` project link.
6. Deploy the folder on Netlify, Vercel, GitHub Pages, or any static hosting platform.

## Suggested Spring MVC Extension

For the optional backend requirement, create a Spring MVC contact endpoint that receives form submissions:

- `GET /` serves the portfolio page
- `POST /contact` validates name, email, and message
- Store messages in MySQL or send them through email

The current version keeps the project frontend-focused as requested.
