# Cloudflare Workers deployment

This repository is prepared for Cloudflare Workers using `@opennextjs/cloudflare`.
It is a frontend-only Next.js application. No Cloudflare login, resource creation,
or deployment is performed by this repository preparation.

## Verified versions

- Repository slug derived from the current `origin` URL: `afdhaer-1`.
- Requested GitHub repository name: `xeureka/Afdher`.
- Package and Worker name: `afdher`.
- Node: `v24.18.0` locally; `.nvmrc` is `24` and `package.json` requires Node `>=22`.
- pnpm: `11.23.0`.
- Next.js: `16.4.5`.
- React and React DOM: `19.3.1`.
- OpenNext Cloudflare: `1.20.19`.
- Wrangler: `4.170.0`.

The current Git remote is still `git@github.com:xeureka/afdhaer-1.git`, because
that is the authenticated remote that accepted the baseline push. The requested
`https://github.com/xeureka/Afdher.git` URL could not be read anonymously in this
environment. Before connecting Workers Builds, select the actual `xeureka/Afdher`
repository in the Cloudflare dashboard and ensure the authenticated Git remote is
also pointed at that repository if it is the intended canonical repository.

## Why OpenNext

Cloudflare's current Next.js page recommends vinext for new or migrated projects.
The official OpenNext documentation still documents `@opennextjs/cloudflare` for
existing Next.js applications, including this project's Next 16 range. The project
follows the explicit OpenNext requirement for this task. OpenNext's current peer
range for version `1.20.19` is `next >=15.5.29 <16 || >=16.4.5`. Next 16.5.0
passed the standard build but failed the local Workers preview with a dynamic
`functions-config-manifest.json` require rejected by workerd. Next 16.4.5 is the
newest version tested here that passes both the OpenNext build and Workers preview,
so it is pinned exactly rather than using a caret range.

References checked on 2026-12-02:

- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- https://opennext.js.org/cloudflare/get-started
- https://opennext.js.org/cloudflare/howtos/dev-deploy
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/

## Cloudflare dashboard settings

In Workers Builds, connect the Git repository `xeureka/Afdher` and production
branch `main`.

- Worker name: `afdher`.
- Root directory: repository root (`/`).
- Build command: `pnpm exec opennextjs-cloudflare build`.
- Deploy command: `pnpm exec opennextjs-cloudflare deploy`.
- Preview command, if enabled: `pnpm exec opennextjs-cloudflare preview`.
- Package manager: detected from `pnpm-lock.yaml`; `package.json` pins `pnpm@11.23.0`.
- Build variable: `NODE_VERSION=24`.
- Runtime secrets: none required by the current frontend-only application.

The OpenNext Workers Builds guide recommends running the adapter directly in the
Build and Deploy fields. The package scripts remain available for local use and
are intentionally not used as both dashboard fields because each script includes
its own build step.

Do not add a GitHub Actions workflow. Workers Builds is the intended CI/CD path.

## Local commands

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm run build:cf
pnpm preview
```

The `deploy` and `upload` scripts are present for an authorized operator, but were
not run during this task:

```bash
pnpm deploy
pnpm upload
```

## Configuration in the repository

- `wrangler.jsonc` defines Worker `afdher`, `.open-next/worker.js`, the static
  asset binding, self-reference service binding, Cloudflare Images binding,
  `nodejs_compat`, `global_fetch_strictly_public`, and observability.
- `open-next.config.ts` uses `defineCloudflareConfig({})`.
- `next.config.ts` calls `initOpenNextCloudflareForDev()` for local binding-aware
  development.
- `public/_headers` caches immutable Next static assets for one year.
- `cloudflare-env.d.ts` was generated with `pnpm run cf-typegen` and is committed
  because it describes the checked-in bindings.
- No `NEXT_INC_CACHE_R2_BUCKET` is configured. The app is statically generated
  and does not use ISR or revalidation, so an R2 incremental cache is unnecessary.
- No D1 or KV binding is configured because the app has no database or server-side
  state requirement.
- `.env.example` documents that no runtime secrets are currently required;
  `.dev.vars.example` contains the documented local `NEXTJS_ENV` setting.

## Images and static assets

The Worker has an `IMAGES` binding following the OpenNext image optimization
configuration. The application primarily uses statically imported local images,
and the configuration was accepted by the local OpenNext build. Cloudflare Images
must be enabled and configured in the dashboard before production image
optimization requests can use that binding; no account resource was created here.

The repository's public static assets are all below 5 MiB in the local scan. The
root `images/` source archive contains client videos that are not copied into the
OpenNext static asset output. One tracked source video is `42,436,270` bytes,
which is above Cloudflare's `25 MiB` static-asset per-file limit and must not be
published as a Worker static asset without a separate media-hosting decision.
Other tracked source media over 5 MiB are listed in the final task report.

## Limits and measurements

OpenNext documents a compressed Worker limit of 3 MiB on the Workers Free plan and
10 MiB on Workers Paid. The local OpenNext build completed successfully and wrote
`.open-next/worker.js` at `2,216` bytes. A full authenticated Wrangler upload-size
report was not run because this task forbids deployment/authentication; Cloudflare's
dashboard or a dry-run in an authenticated environment should be used for the
final compressed bundle measurement.

## Troubleshooting

- **Install scripts blocked:** pnpm 11 uses `pnpm-workspace.yaml` `allowBuilds` for
  `esbuild`, `sharp`, `unrs-resolver`, and `workerd`. Run `pnpm install --frozen-lockfile`
  from a fresh clone; do not approve packages interactively in CI.
- **Node mismatch:** use Node 24 or another Node version satisfying `>=22`, and
  set the Workers Builds variable `NODE_VERSION=24`.
- **Worker name mismatch:** the dashboard Worker name must be exactly `afdher`,
  matching `wrangler.jsonc` and the self-reference service binding.
- **Build recursion:** keep `"build": "next build"` unchanged. The adapter invokes
  it; never point `build` at `opennextjs-cloudflare build`.
- **Missing bindings in local dev:** copy `.dev.vars.example` to `.dev.vars` and
  run `pnpm dev`; `.dev.vars` is ignored and contains no secret in the example.
- **Image binding errors:** confirm the dashboard has the Cloudflare Images
  binding available for the Worker. The repository does not create or configure
  that account resource.
- **Worker size errors:** inspect the compressed size in Wrangler output. Large
  source videos belong in external media storage or a separately configured asset
  pipeline, not in the Worker bundle.

## Rollback

The `pre-cloudflare-prep` tag identifies the exact pre-Cloudflare-preparation
commit. In Workers Builds, select a previous successful deployment/version in the
Cloudflare dashboard to roll back. Locally, restore the repository to an approved
commit using normal Git review; no destructive reset was performed here.
