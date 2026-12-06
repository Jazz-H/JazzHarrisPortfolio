## Purpose & direction

**For:** visitors to jazzharris.com deciding whether to work with Jazz: prospective clients, employers and recruiters. Jazz alone maintains it.
**Job:** show her finished work (websites, apps, agents, dashboards, design) as credible case studies, and make it easy to contact her.
**Direction:** add finished case studies as real assets land (`docs/PROJECT-IDEAS-BACKLOG.md`), keep the About section current with her role, keep the LOFT Living prototype working.
**Never:** unfinished, placeholder or fabricated work on the site; real or confidential company data (internal tools are shown through data-free diagrams); her personal contact details exposed to search engines or scrapers.
**Constraints:** Next.js (pages router) on Netlify (project `jazz-harris`, deploys `master`), Node 20; the contact form is a Netlify Form whose fields must match `public/forms/project-request.html`; no backend or database; budget unknown.

Layout: By-Feature (the Next.js `pages/` stay where Next wants them)

- `features/portfolio/`: the one-page site (Work, About and Contact, all still in `components/Portfolio.jsx`).
- `features/loft-living/`: the LOFT Living prototype (`components/`, `models/`).
- `shared/`: `components/` and `hooks/` that belong to no single Area (today only `pages/404.js` uses them).
- `pages/`, `styles/`, `public/`: Next.js's own folders.

## Agent skills

Matt Pocock's skills come from the `mattpocock-skills` plugin (`claude-plugins-official`), turned on for every Claude Code session in this repo by `.claude/settings.json`; it updates itself.

### Issue tracker

Issues and specs live in this repo's GitHub Issues (gh CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root, created only when a term or decision gets settled. See `docs/agents/domain.md`.
