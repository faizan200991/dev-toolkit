# Local development

## Requirements

- Node.js 22.12 or newer (`node -v`)
- npm 10+

## Setup

```bash
git clone https://github.com/<your-username>/dev-toolkit.git
cd dev-toolkit
npm ci
npm run dev
```

## Before you push

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

CI runs exactly these (plus `npm ci`) on every pull request and push to `main`.

## Coverage thresholds

`npm run test:coverage` runs the full suite and checks aggregate V8 coverage. CI fails if any
metric falls below its minimum in `vite.config.ts`. Use `npm run test` for a faster run without
coverage.

The initial thresholds round each measured percentage down to a whole number. The baseline
was measured at `5fa3d91` with Node.js 22.24.0 and Vitest 5.1.2 (201 tests).

| Metric     | Baseline | Minimum |
| ---------- | -------: | ------: |
| Statements |   94.53% |     94% |
| Branches   |   92.80% |     92% |
| Functions  |   95.81% |     95% |
| Lines      |   95.16% |     95% |

If coverage drops, open `coverage/index.html` to find untested paths and add cases for them.

## Tips

- `npm run test:watch` re-runs tests as you edit.
- `npm run preview` serves the production build, which is the best way to check routing and refresh behaviour.
- Copy `.env.example` to `.env.local` to override repository/site URLs.
- The Web Crypto API (used by the hash tool) needs HTTPS or `localhost`.
- Check both light and dark mode, and keyboard-only operation, for any UI change.

## Project layout

See the Architecture section of the [README](../README.md).
