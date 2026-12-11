# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this is

Early-stage frontend for Nemili, currently the stock Vite + React template with Storybook added. The design brief is `test_page.md` and the brand source of truth is `Brandbook_Nemili_Revisión.pdf` (colors, Familjen Grotesk typography, pebble logo). When the brief and the current code disagree, the brandbook wins.

Stack versions are newer than most training data: React 19, Vite 8, TypeScript 6, Storybook 11, Vitest 5. Check current APIs rather than assuming older ones.

## Commands

```sh
npm run dev               # app at http://localhost:5173
npm run build             # tsc -b && vite build; tsc -b is also the type check
npm run lint              # ESLint, includes eslint-plugin-storybook rules
npm run storybook         # http://localhost:6006
npm run build-storybook   # static output in storybook-static/

npx vitest --project storybook run                                   # all story tests
npx vitest --project storybook run src/App.stories.tsx               # one file
npx vitest --project storybook run src/App.stories.tsx -t "Css Check" # one story
```

`-t` matches the story's display name, which Storybook derives from the export name (`CssCheck` becomes `"Css Check"`).

## Architecture

- **Stories are the test suite.** There is no separate unit test setup. `vite.config.ts` defines a single Vitest project, `storybook`, that runs every `*.stories.tsx` in headless Chromium through Playwright, through `@storybook/addon-vitest`. Each story's render plus its `play` function is one test; `@storybook/addon-a11y` checks run with them.
- **Styling is plain CSS.** `src/index.css` holds the global styles and the CSS variables (theme tokens); `main.tsx` imports it and so does `.storybook/preview.tsx`, so stories render like the app. Component CSS is imported by the component itself. Dark mode is only a `prefers-color-scheme` media query that swaps the variables; there's no class or attribute to toggle.
- **`#root` carries layout.** `index.css` styles the `#root` mount node from `index.html` (width, centering, flex column). Page-level stories wrap the component in `<div id="root">` (see `src/App.stories.tsx`) to match.
- **`public/` is shared.** Vite serves it and `.storybook/main.ts` serves it via `staticDirs`; `App` uses the `/icons.svg` sprite from there.

## Story conventions in this repo

- Put stories in a `*.stories.tsx` file next to the component. Write CSF3 with `Meta`/`StoryObj` from `@storybook/react-vite` and no custom `title`.
- Tag AI-written story files `['ai-generated']`; a file that still fails its tests keeps `'needs-work'` too.
- Keep exactly one `CssCheck` story in the project. It asserts a concrete `getComputedStyle` value to prove the global CSS loaded in the preview (it's in `src/App.stories.tsx`).
- In `play` functions, import `expect`/`waitFor` from `storybook/test`; take `canvas` and `userEvent` from the play arguments. Add a `play` only when it proves something the render alone doesn't, such as an interaction, state shown through an aria attribute, or async content arriving.
- Put shared setup (providers, CSS, mocks) in `.storybook/preview.tsx`, not in individual stories.
