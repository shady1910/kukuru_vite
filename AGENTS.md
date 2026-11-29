# Repository Guidelines

## Project Structure

- `index.html` contains the full static page. Keep content and anchor navigation usable with JavaScript disabled.
- `src/css/main.css` defines the Tailwind CSS theme and custom styles. `src/js/main.js` loads browser behavior from `src/js/modules/`.
- Store local fonts in `src/assets/fonts/` and raster source images in `src/assets/images/originals/`. Run `npm run images:optimize` to generate WebP files in `src/assets/images/optimized/` and reference those in the page.
- `public/` holds files Vite copies as-is. `scripts/` contains maintenance tools, `tests/` contains Playwright specs, and `dist/` is generated build output.

## Build, Test, and Development Commands

- Use `nvm use` for Node 22 (22.16.0 or later), then run `npm ci`.
- Run `npm run dev` for the Vite development server. Use `npm run build` to generate `dist/` and `npm run preview` to inspect the production build locally.
- Use `npm run format` to apply Prettier. Run `npm run check` before submitting changes to check formatting, lint, and run accessibility tests.

## Project Context

- Read docs/PROJECT.md for project requirements.
- Read docs/DESIGN.md before making UI changes.

## Testing Guidelines

Install the browser with `npx playwright install chromium --only-shell`, then run `npm run test:a11y`. Playwright starts Vite automatically and runs desktop and mobile Chromium checks with axe. Follow the `tests/*.spec.js` naming pattern and use descriptive test titles. Preserve coverage for skip-link focus, mobile keyboard navigation, and anchor links with JavaScript disabled. Check focus order and responsive layout manually when changing navigation or layout.

## Commits and Pull Requests

Use concise, imperative commit subjects such as “Update Vite build for offline use.” In pull requests, describe the change and its verification, link related issues when applicable, and include screenshots for visible changes. Commit `package-lock.json` alongside dependency changes.
