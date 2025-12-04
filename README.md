# CSS Variable JS

A small project that demonstrates how to control CSS custom properties via JavaScript to create an interactive experience.

## Features
- Mouse-driven controls that use cursor coordinates to update CSS variables in real time.
- Live visual feedback that responds to pointer movement without requiring extra libraries.
- Simple layout with a central graphic (see `image.png`) that showcases the variable-based styling.

## Getting Started
1. Open `index.html` in any modern browser; no build pipeline is required.
2. `app.js` listens for pointer movement and updates CSS variables on the root element.
3. `style.css` pulls those variables into transforms, colors, and filters so the graphics react immediately.

## Project Structure
```
css_Variable_JS/
├── index.html     # Clock-in layout plus root element that hosts the interactive area
├── style.css      # CSS custom properties and styles for the responsive scene
├── app.js         # Script that maps pointer movement to CSS variable updates
├── image.png      # Decorative graphic used in the layout
```