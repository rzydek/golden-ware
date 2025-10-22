---
title: 'Laying the Foundation for My Digital Playground: The "Why" Behind the Stack'
slug: 'laying-the-foundation-for-my-digital-playground'
author: 'Robert Żydek'
publicationDate: '2025-10-21'
category: 'Architecture'
readingTime: '12 Min'
image: '/architecture-banner.png'
---

In a world saturated with blogging platforms and headless CMS solutions, the question is fair: why build one from scratch?

For me, the goal was never just to have a blog. It was to build a platform - a personal R&D lab where I could experiment with the full stack, from server architecture to pixel-perfect UI animations, and document the process along the way. This site is more than a collection of articles; it's a living project, designed for continuous evolution.

Every ambitious project, however, needs a pragmatic starting point. Before diving into AI integrations or server-side rendering, I needed a solid, performant foundation. This post is the story of that foundation: a deliberately simple, "Git-based" content architecture designed for control, speed, and an excellent developer experience.

### The Monorepo Advantage: An Integrated Workspace with Nx

Before diving into the code, let's talk about the project's home. The entire codebase (frontend, backend, and shared libraries) lives in a single repository, managed by <b>Nx</b>. This isn't just about putting everything in one folder; it's about creating a truly integrated development environment.

<b>For a full-stack application like this, a monorepo is a superpower.</b>

- <b>Seamless Code Sharing</b>: My api (NestJS) and web (Angular) apps can effortlessly share code, like the BlogPost models, from a shared library (libs/models). This guarantees type safety across the entire stack and eliminates code duplication. There's no need to publish and manage private NPM packages.
- <b>Intelligent Tooling</b>: Nx builds a dependency graph of the entire project. When I change a component in my ui library, Nx knows it only needs to re-test and rebuild the web app, not the api. This "affected" command saves immense amounts of time in CI/CD pipelines.
- <b>Consistent Tooling</b>: ESLint, Prettier, and TypeScript configurations are defined once at the root, ensuring a consistent code style and quality across all my projects without configuration drift.
- <b>Atomic Changes</b>: A single pull request can contain a change to the API, the frontend, and the UI library all at once. This makes developing and reviewing features that span the full stack incredibly straightforward.

This monorepo setup, orchestrated by Nx, is the secret weapon that makes building a full-stack application as a solo developer not just manageable, but genuinely enjoyable.

### The Package Manager: Why pnpm?

In a monorepo, the package manager matters. I chose pnpm for two critical reasons:


1. <b>Speed</b>: pnpm is significantly faster than npm or yarn because it uses a content-addressable store. It downloads each version of a package only once and links it to projects that need it, saving both time and disk space.
2. <b>Strictness</b>: pnpm creates a non-flat node_modules directory. This means a project can only access dependencies it has explicitly declared in its package.json. This prevents "phantom dependency" bugs, where code accidentally relies on a package that a sub-dependency happened to install. It enforces cleaner, more reliable dependency management, which is vital for long-term project health.

### The Backend: Structure and Scalability with NestJS

For the backend API, I chose <b>NestJS</b>. While a simple Express server would have worked, NestJS provides a level of structure that pays dividends as a project grows.

- <b>An Opinionated Framework</b>: NestJS is built on top of Express but provides a powerful, Angular-inspired architecture with modules, controllers, and injectable services. This "opinionated" nature means I spend less time making boilerplate decisions and more time writing business logic.
- <b>Dependency Injection</b>: Just like in Angular, NestJS has a first-class dependency injection system. This makes my code modular, decoupled, and incredibly easy to test.
- <b>TypeScript First</b>: NestJS is built from the ground up with TypeScript, offering a superb developer experience with autocompletion and strong typing that catches errors before they ever reach production.

For this blog's V1, a simple BlogService reads Markdown files from disk and serves them. But because it's built with NestJS, I have a clear path to swap this out for a database connection or a more complex service later without having to refactor the entire application.

### The Frontend: Why I Still Bet on Angular

In a world of countless JavaScript frameworks, I chose <b>Angular</b> for its robustness, comprehensive feature set, and recent innovations.

- <b>A Complete Platform</b>: Angular isn't just a view library; it's a full-fledged platform. It comes with a powerful router, dependency injection, an HTTP client, and form management tools out of the box. This means fewer decisions to make about third-party libraries and a more cohesive development experience.
- <b>Modern Features</b>: This project fully embraces the latest, most exciting Angular features:
  - <b>Standalone Components</b>: Every component is standalone, eliminating the need for NgModules and simplifying the entire architecture.
  - <b>Angular Signals</b>: Component state is managed with Signals (input(), computed()). This provides a simple, reactive model that leads to highly performant, fine-grained change detection.
  - <b>New Control Flow</b>: The templates use the new built-in @if and @for syntax, which is more ergonomic and performant than the old directives.
- <b>Scalability: Angular</b>'s structured nature and strong opinions make it incredibly scalable. As this "playground" grows, I know the framework will provide the guardrails I need to keep the codebase clean and maintainable.

### The Styling Engine: Speed and Consistency with Tailwind CSS

For styling, I've gone all-in on <b>Tailwind CSS</b>. I've moved away from writing traditional CSS or SCSS files for components.

- <b>Utility-First is Speed</b>': Instead of thinking of a class name, opening a CSS file, writing styles, and then going back to my HTML, I apply pre-existing utility classes directly in the template. This dramatically speeds up the process of building and iterating on UIs.
- <b>No Magic Strings</b>': With Tailwind, all my design tokens (colors, spacing, fonts) are defined in a central tailwind.config.js file. I'm not guessing hex codes or pixel values; I'm using consistent, pre-defined values like bg-surface or p-4.
- <b>Theming Made Simple</b>': Tailwind's dark: variant, combined with CSS variables, makes implementing a robust theme-switching system almost trivial. By defining semantic color variables, my components automatically adapt to light or dark mode.
- <b>The @tailwindcss/typography Plugin</b>': This plugin is a lifesaver. It automatically applies beautiful typographic styles to the raw HTML rendered from my Markdown files. A single prose class saves me from writing hundreds of lines of custom CSS for h1, p, ul, etc.

### This is Just the Beginning: The Roadmap

This initial setup is the bedrock, but the exciting part is what gets built on top of it. This blog is a living project, and here is a glimpse of what I'm planning to tackle next (and write about, of course):

- <b>AI Integration</b>: Using AI tools for content summarization, search, and generation.
- <b>Integrating Analytics</b>: To understand what content resonates most with readers, I'll be integrating a privacy-focused analytics solution. This will be a look into tracking engagement effectively without relying on the usual third-party giants.
- <b>Advanced UI Components</b>: e.g. Crafting a command-palette (CMD+K) for navigation.
- <b>SEO and Server-Side Rendering (SSR)</b>: A deep dive into Angular's SSR capabilities.
- <b>A Deep Dive into the Monorepo</b>: A detailed, step-by-step post on how to configure a full-stack Nx monorepo from scratch, covering everything we've discussed here and more.

This platform is my space to learn in public. Thanks for joining me on day one. I can't wait to share what comes next.
