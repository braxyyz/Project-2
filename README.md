# Personal Creative Portfolio

## Overview

This project is a personal creative portfolio website created to showcase creative work, photography, design projects, and web development skills.

The website includes:

- A homepage with featured projects and interactive project cards
- A detail page highlighting a featured creative project
- A contact page with a responsive contact form
- Interactive JavaScript features such as saved items, a character counter, dark mode, and expandable content

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 6

## AI Usage Statement

Artificial Intelligence (AI) was used as a support tool during the development of this project.

### Content Generation

AI was used to help generate written content for the website, including:

- Project card descriptions
- Project details and case study content on the detail page
- FAQ questions and answers

The content was reviewed and edited before being added to the site.

### JavaScript Debugging

AI was used to help identify and fix JavaScript errors that occurred while developing the website.

One issue happened because the same `main.js` file was loaded on multiple pages. Some JavaScript features were looking for elements such as the gallery, character counter, and read more section even when those elements did not exist on the current page.

This caused errors such as:

```javascript
Cannot read properties of null

The if statement checked whether the element exists before trying to use it. If the element was found, the code runs normally. If the element does not exist on that page, the code is skipped.

Without these checks, JavaScript would stop with an error when it tried to access elements that were not present, causing other features on the page to stop working as well.

AI helped explain the error messages, identify why the elements were returning null, and suggest the use of conditional checks to prevent the errors.

### Images

All images used in this project are either:

- Original photographs taken by me, or
- Copyright-free images obtained from sources that allow educational and portfolio use

No copyrighted images were intentionally used without permission.

## Accessibility Features

The website includes:

- Alternative text for images
- Semantic HTML elements
- Accessible form labels
- ARIA attributes where appropriate
- Responsive layouts for mobile, tablet, and desktop devices

## Author

**Braxton Rayan**  
University of Toronto Mississauga