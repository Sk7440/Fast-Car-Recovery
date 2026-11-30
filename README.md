# Fast Car Recovery — Claude Code kit

## What's inside

- **`MASTER_PROMPT.md`**: the full build brief for Claude Code.
- **`design-reference/`**: the approved website design (HTML source), the photos, the logo set and screenshots.

## How to run it

1. Create an empty folder for the new site and copy **both** `MASTER_PROMPT.md` and `design-reference/` into it.
2. Open Claude Code in that folder and switch to **plan mode** (Shift+Tab).
3. Paste everything in `MASTER_PROMPT.md` below the line `---`.
4. Claude Code will reply with a plan and a list of questions (section 3 of the prompt). Answer them with the client's real details: phone, WhatsApp, domain, hours, pricing policy, coverage limits and logo approval. Then approve the plan.
5. Let it work phase by phase. After each phase, check the summary, then reply "continue".

## Before going live

- Every placeholder in `lib/site.ts` must be replaced. A production build (`SITE_ENV=production pnpm build`) refuses to run while any placeholder remains, on purpose.
- Read the area-page facts listed in the final report and correct anything that isn't true on the ground.
- Set up the Google Business Profile, Search Console and the sitemap submission (listed in the final report).
