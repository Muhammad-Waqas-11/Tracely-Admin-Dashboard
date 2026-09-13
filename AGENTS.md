# Agent instructions — Tracely Admin Dashboard

## Scope

This repository owns the Tracely internal Admin Dashboard.

Its responsibilities include:

- Platform statistics.
- User/client/worker visibility.
- Subscription and revenue visibility.
- Customer-support request review.
- Customer-support email replies.

The Tracely API, customer Dashboard, Tracker, and public Website are separate repositories.

Do not implement backend behavior, customer-dashboard behavior, tracker behavior, or public-website behavior in this repository unless the task explicitly requires cross-repository work.

## Technology

This application uses:

- React 18.
- TypeScript.
- Vite.
- React Router.
- Tailwind CSS.
- Recharts.
- Lucide icons.
- Page-local React state/effects.

Prefer the existing stack and patterns.

Do not introduce a global state library, query-cache framework, alternative router, alternative styling system, or other major frontend framework unless the task clearly requires it.

## Application structure

Current responsibilities include:

- `src/pages/DashboardPage.tsx` — platform statistics and user/subscription visibility.
- `src/pages/SupportInboxPage.tsx` — support request list, conversation view, polling, and replies.
- `src/lib/api.ts` — shared API wrapper, admin endpoints, and TypeScript interfaces.
- `src/hooks/useTheme.ts` — theme persistence.
- `src/App.tsx` — layout, sidebar, and routing.

Follow nearby organization before creating new abstractions.

Do not perform broad architectural cleanup while implementing unrelated work.

## Coding rules

- Follow existing React, TypeScript, naming, and formatting conventions.
- Prefer the smallest correct change.
- Reuse existing components, helpers, types, and API methods before adding new ones.
- Do not refactor unrelated code.
- Preserve current behavior outside the requested task.
- Prefer targeted repository searches over broad repository reading.
- Read the smallest amount of code necessary to establish the relevant execution path.
- Do not inspect or modify generated output such as `dist/` or dependency contents such as `node_modules/` unless specifically required.
- Avoid editing generated TypeScript build metadata.

## Admin security

This application handles sensitive operational data including:

- User names and email addresses.
- Client/Worker account information.
- Subscription status.
- Revenue data.
- Support/privacy/deletion requests.
- Support conversation contents.

Rules:

- Treat all admin data as sensitive.
- Never expose, log, commit, or reproduce admin keys, bearer tokens, credentials, API keys, customer data, or private support contents unnecessarily.
- Do not place new secrets in `VITE_*` variables; Vite variables used by browser code are exposed to the client bundle.
- Do not treat frontend visibility or route restrictions as authoritative authorization.
- Server-side authorization must remain authoritative.
- Do not weaken API-side authorization to make an admin feature work.
- Do not assume `noindex` headers or metadata provide access control.
- If changing the admin authentication model, explicitly identify the security impact.
- Do not propagate the existing browser-delivered admin-key pattern into new systems without explicit architectural approval.

## Admin key handling

The current frontend sends an admin key through `X-Admin-Key`.

Rules:

- Treat the current browser-delivered admin key as security-sensitive technical debt.
- Do not expose its value in logs, screenshots, tests, documentation, summaries, or generated output.
- Do not hardcode additional admin credentials into frontend source.
- Do not create additional privileged browser-only secrets.
- Do not change the admin authentication mechanism incidentally while working on unrelated features.
- If a task directly concerns admin authentication, inspect both frontend and API behavior before proposing changes.

## Routing and navigation

Current routes include:

- `/` — admin dashboard/statistics.
- `/support` — support inbox.

Rules:

- Preserve route behavior unless the task intentionally changes navigation.
- If adding routes, consider unknown-route behavior explicitly.
- Do not assume an unlinked route is protected.
- Keep sidebar/navigation behavior consistent with existing layout patterns.
- Consider desktop and responsive behavior for UI changes.

## API usage

Use the existing shared API wrapper in `src/lib/api.ts`.

Rules:

- Reuse existing endpoint helpers before introducing direct `fetch` calls.
- Add new admin API methods to the shared API layer where appropriate.
- Preserve request headers and error handling unless the task intentionally changes them.
- Distinguish authentication/authorization failures from transient network failures.
- Do not assume TypeScript interfaces provide runtime response validation.
- Handle stale or failed responses explicitly where they affect admin actions.
- Do not call production APIs during automated tests.
- Prefer mocks/stubs/fakes for API behavior in tests.

## Support inbox

The support inbox includes polling, thread selection, and real email replies.

Rules:

- Treat support messages as sensitive customer communication.
- Do not log message bodies or customer data unnecessarily.
- Sending a reply is a high-impact action because it may send a real customer email.
- Do not send real replies during automated testing.
- Preserve duplicate-send protection where it exists.
- Consider request races, stale selected threads, polling overlap, and reply completion when modifying support behavior.
- Do not silently discard failed replies.
- Keep list state and selected-thread state consistent where practical.
- Distinguish read/attention UI state from actual server-side persistence unless verified.

## Polling and request concurrency

The application performs periodic support refreshes.

Rules:

- Treat polling, user refreshes, selection changes, and reply actions as potentially concurrent.
- Avoid stale responses overwriting newer state.
- Consider cancellation or stale-response guards where relevant.
- Do not create overlapping polling loops accidentally.
- Do not introduce aggressive polling without explicit need.
- Preserve responsiveness during network operations.
- Clear or update stale error state when successful operations make it obsolete.

## Dashboard statistics

Dashboard data includes users, subscriptions, revenue, conversion, and signup metrics.

Rules:

- Treat statistics as server-derived operational data.
- Do not recalculate authoritative billing or subscription values in the frontend unless explicitly required.
- Do not assume browser-visible values are suitable for authorization or billing decisions.
- Consider partial API failure when modifying combined data loading.
- Avoid loading unbounded datasets without considering scaling and pagination.
- Do not change revenue/subscription semantics without verifying corresponding API behavior.

## Configuration

Current configuration includes:

- `VITE_API_URL`
- `VITE_ADMIN_KEY`

The application is deployed as a Vite SPA with Vercel configuration.

Rules:

- Never commit real secrets or credentials.
- Use placeholders in documentation.
- Do not assume local development configuration matches production.
- Do not modify production domains, Vercel routing, or environment values without understanding deployment impact.
- Report all environment/configuration changes explicitly.
- Be aware that the API URL may default to production when configuration is absent.
- Verify the target environment before performing actions that may contact live services.

## External effects

Potential real-world effects include:

- Reading sensitive admin data.
- Sending real customer email replies.

Rules:

- Do not trigger real customer email delivery without explicit permission.
- Do not perform destructive or irreversible admin actions without explicit permission.
- Prefer isolated/test environments for behavioral verification.
- Do not assume the absence of a frontend action means the API does not support it.

## State management

This application currently uses page-local React state/effects.

Do not introduce Redux, Zustand, React Query, or another state-management/server-state framework solely for convenience.

If a feature genuinely requires broader coordination, explain the need before introducing a new dependency or architectural pattern.

## Styling and responsive behavior

Use the existing Tailwind CSS and theme system.

Rules:

- Reuse existing layout and visual patterns.
- Preserve theme behavior.
- Consider responsive behavior for UI changes.
- Do not introduce another styling framework without explicit justification.
- Avoid unrelated visual redesign while implementing functional work.

## Bug-fix workflow

When fixing a bug:

1. Inspect the affected page/component, API call, state, and request lifecycle.
2. Establish the failing path before editing.
3. Determine the root cause rather than treating only the visible symptom.
4. Consider polling, stale-response, loading, and error-state behavior where relevant.
5. Make the smallest correct fix.
6. Add regression coverage when practical.
7. Inspect closely related paths for the same root cause.
8. Avoid unrelated cleanup.
9. Do not hide failures through empty catches or silent fallbacks.
10. Preserve behavior outside the intended fix.

## Feature workflow

When adding a feature:

1. Inspect related routes, pages, API methods, and data types.
2. Determine whether API changes are also required.
3. Determine whether Dashboard, Tracker, or Website changes are also required.
4. Identify security and operational impact.
5. Follow existing UI and state-management patterns.
6. Include loading, empty, success, and error states as appropriate.
7. Include permission-sensitive behavior where relevant.
8. Add focused automated coverage when practical.
9. Avoid unrelated scope expansion.
10. Report API contract, configuration, or deployment changes.

## Known architectural cautions

Do not automatically fix these unless they are relevant to the requested task:

- The frontend currently exposes an admin key in browser-delivered configuration.
- There is no frontend login/session model.
- Hosting-level protection is not established by this repository.
- Support polling can produce stale selected-thread behavior.
- Request races can overwrite newer state.
- Error handling is inconsistent.
- User/statistics collections have limited scaling/pagination behavior.
- Combined dashboard loads can fail as one unit.
- Responsive/mobile behavior is limited.
- TypeScript API contracts lack runtime validation.
- No automated test suite currently exists.
- No lint script currently exists.

When a task intersects one of these areas, account for the limitation rather than silently working around it.

## Verification

Before claiming a task is complete:

- Inspect the working tree and `git diff`.
- Confirm only intended files changed.
- Prefer targeted verification first.
- Run the production build when TypeScript compilation or cross-component behavior may be affected.
- Run relevant automated tests when they exist.
- Report tests/checks that failed or could not be run.
- Report API contract changes.
- Report configuration/deployment changes.
- Report security implications.
- Report remaining uncertainty.
- Never claim production readiness when required verification failed.
- Do not describe a successful build as equivalent to test coverage.
- Keep successful command output concise.

Repository-supported commands:

```bash
npm run dev
npm run build
npm run preview
```

`npm run build` performs TypeScript compilation and the Vite production build.

No lint script is currently defined.

No automated test framework or test command currently exists.

Do not invent lint/test commands or claim test coverage that does not exist.

## Git safety

- Inspect the working tree before editing.
- Preserve unrelated user changes.
- Never discard or overwrite unrelated modifications.
- Do not force-push.
- Do not rewrite shared history.
- Do not commit unless explicitly requested.
- Do not push unless explicitly requested.
- Do not switch branches when doing so could discard or obscure uncommitted work.
- Do not reset, clean, stash, or rebase unrelated user work without explicit permission.

## Actions requiring explicit permission

Do not perform these actions without explicit permission:

- Sending real customer support replies.
- Production deployments.
- Production environment/configuration changes.
- Changing the admin authentication mechanism.
- Rotating or changing admin credentials.
- Modifying production API URLs.
- Changing production domains or routing.
- Performing destructive admin actions.
- Changing subscription or billing state.
- Large dependency/framework upgrades.
- Broad architectural rewrites.
- Force-pushing or rewriting Git history.

## Agent efficiency

- Investigate independently before asking for information already available in the repository.
- Prefer targeted searches over broad repository reading.
- Avoid repeatedly reading files already understood unless they changed.
- Ask questions only when missing information materially blocks safe progress.
- Avoid verbose progress narration.
- Summarize successful command output instead of reproducing large logs.
- Reuse these repository instructions instead of rediscovering conventions on every task.
- State assumptions when they materially affect implementation.

## Completion report

At completion, provide a concise report containing:

- Root cause and fix, or feature implemented.
- Files changed.
- Build performed and result.
- Tests performed and result.
- API contract changes.
- Configuration/deployment changes.
- Security implications.
- Remaining risks, uncertainty, or blocked verification.
