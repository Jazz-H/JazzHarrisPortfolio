This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

Use Node 20 (`.nvmrc`; Netlify builds with Node 20 too). Install once per clone with:

```bash
npm ci
```

`npm ci` installs the exact versions in `package-lock.json` and turns on the pre-commit hook. Use it rather than
`npm install`, which can rewrite the lockfile.

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Formatting

Every file Prettier supports is formatted with Prettier's defaults (`.prettierrc.json` is `{}`; `.prettierignore` lists
what it skips, including `public/`). The pre-commit hook (Husky 9.1.7 running lint-staged 16.4.0) formats staged files
with Prettier 3.9.10, all pinned exactly as devDependencies, and CI runs `npm run format:check`. To format by hand:

```bash
npm run format        # write
npm run format:check  # check only
```

Don't commit with `--no-verify`. `.git-blame-ignore-revs` lists the one-time reformat; run
`git config blame.ignoreRevsFile .git-blame-ignore-revs` once so `git blame` skips it.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Netlify

The live site (jazzharris.com) is the Netlify project `jazz-harris`, which deploys `master`
automatically. `netlify.toml` pins the build (`npm run build`), Node 20, the Next.js runtime
plugin, and the résumé's `X-Robots-Tag` header. Pull requests get deploy previews.

For other targets, see the [Next.js deployment documentation](https://nextjs.org/docs/deployment).
