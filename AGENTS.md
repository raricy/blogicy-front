# Repository Guidelines

<!-- BEGIN:nextjs-agent-rules -->
## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Design Skills

Use `impeccable` by default for the Blogicy interface. Use `taste-skill:design-taste-frontend` for standalone promotional landing pages.

## Coding and Testing

- Keep credentials in the ignored `.env` file and use placeholders in `.env.example`.

## Commits and Pull Requests

Follow the history's short, imperative Conventional Commit style, such as `feat(routes): add validation` or `docs: add readme`. In a pull request, summarize the behavior change, list the checks you ran, and call out any database or configuration changes. Link the relevant issue when one exists.

## Code style guidelines

Use the following guidelines to maintain a consistent code style across the repository: [Google TS/JS Style Guide](https://google.github.io/styleguide/tsguide.html).

## Boundaries

### Allowed without prompting

- Read files, list directories
- Single file linting, type checking, formatting

### Require approval first

- Package installations
- Git operations (`git push`, `git commit`)
- File deletion
- Running full build or E2E test suites

### Never Do

- Never hardcode API keys, secrets, or local environment variables.
