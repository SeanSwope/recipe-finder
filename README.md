# Frontend Mentor - Recipe finder website solution

This is a solution to the [Recipe finder website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/recipe-finder-website--Ui-TZTPxN). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Project structure](#project-structure)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the home, about, recipes index, and recipe detail pages
- Search for recipes by name or ingredient
- Filter recipes by max prep or cook time
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Final Project

The application includes Home, About, Recipe Listing, and Recipe Detail pages.
Recipe data is bundled locally in `src/data.json`, and the listing provides
case-insensitive search by recipe name or ingredient and preparation/cooking
time filters. Each time filter matches recipes up to the largest selected
number of minutes; when both filters are active, recipes must satisfy both.
Search can be used on its own or alongside the time filters.

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: https://github.com/SeanSwope/recipe-finder
- Live Site URL: https://seanswope.github.io/recipe-finder/

## My process

### Built with

- [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [React Router](https://reactrouter.com/) for client-side routing
- [Tailwind CSS](https://tailwindcss.com/), CSS custom properties, Flexbox, and Grid
- [Vite](https://vite.dev/) for development and builds
- [ESLint](https://eslint.org/) for linting

### What I learned

I'm currently taking a course to get certified in React. These challenges have been a good way to try my new knowlegde.

### Project structure

- `src/pages/` contains the home, about, recipes, and recipe detail pages.
- `src/components/` contains shared UI, including navigation and recipe cards.
- `src/data.json` contains the local recipe data.
- `src/index.css` defines Tailwind theme tokens and shared typography.
- `vite.config.ts` configures the deployment base path.

### Continued development

- Continue refining responsive layouts across screen sizes.
- Test keyboard navigation, focus management, and screen reader behavior.
- Add automated tests for filtering and navigation.

### AI Collaboration

An AI assistant was used to discuss Tailwind layout, dropdown positioning, and
responsive styling. Its suggestions were evaluated against the running
application; some initial diagnoses required further investigation.

## Author

- Frontend Mentor - [@SeanSwope](https://www.frontendmentor.io/profile/SeanSwope)
