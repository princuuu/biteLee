# BiteLee Architecture Notes

## Core principles
- Build for a mobile-first, dark, premium nutrition-and-delivery experience.
- Keep UI components focused on one concern and reuse shared data from Zustand.
- Keep nutrition calculations in lib so they can be reused by any page or component.

## Folder structure
- app/: Next.js route pages and layout.
- components/: reusable UI components.
- lib/: utility logic such as nutrition formulas.
- store/: Zustand state stores.
- types/: shared TypeScript types.
- public/: static assets and manifest files.

## Naming conventions
- Use kebab-case for folders and file names when they represent routes or assets.
- Use PascalCase for React components.
- Use camelCase for functions, variables, and store methods.
- Keep state selectors and actions descriptive and domain-specific.
