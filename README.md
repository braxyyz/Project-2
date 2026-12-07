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

### Image Sizing and Layout

AI was used to help understand how to make the project card images display consistently. The images originally had different dimensions and aspect ratios, which could make the cards look uneven.

To fix this, the images were placed inside containers using Bootstrap's `ratio ratio-16x9` classes. The images were then styled with `w-100`, `h-100`, and `object-fit-cover`. This makes each image fill the same 16:9 space while cropping any extra portions as needed, keeping the cards visually consistent without stretching the images.

### JavaScript Debugging

AI was used to help identify and fix JavaScript errors that occurred while developing the website.

One issue happened because the same `main.js` file was loaded on multiple pages. Some JavaScript features were looking for elements such as the gallery, character counter, and read more section even when those elements did not exist on the current page.

This caused errors such as:

`Cannot read properties of null`

The issue was fixed by using conditional `if` statements to check whether an element exists before trying to use it. If the element is found, the code runs normally. If it does not exist on that page, the code is skipped.

Without these checks, JavaScript could produce errors when trying to access elements that were not present, potentially preventing other features from working properly.

AI helped explain the error messages, identify why the elements were returning `null`, and suggest conditional checks to prevent these errors.

### Learning Resources and References

In addition to AI, course materials and online resources were used throughout development.

These included:

- Labs 6, 7, and 8, which provided examples and guidance for HTML, CSS, Bootstrap, and JavaScript
- [W3Schools](https://www.w3schools.com/) for code examples, explanations, and troubleshooting
- Other online tutorials and documentation for understanding Bootstrap components, CSS styling, JavaScript functionality, and debugging errors

These resources were used to understand code examples, adapt template code, and troubleshoot issues during development.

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
