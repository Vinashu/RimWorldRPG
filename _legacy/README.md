# Legacy files

These files are no longer used. They are not part of the rulebook build, no live document or script links to them, and neither `AGENTS.md` nor any prompt depends on them. They are kept for history, and each one sits at the same relative path it had in the repo root.

The build, the tests and `npm run pdf` never read this folder.

| File | Why it is here |
| --- | --- |
| `OLD_STYLE_GUIDE.md` | An early style guide, replaced by [STYLE_GUIDE.md](../STYLE_GUIDE.md). Nothing referred to it. |
| `prompts/Prompt A — Create the editorial scaffolding.md` | A one-off agent prompt. What it produced, `CODEX_BRIEF.md` and `STYLE_GUIDE.md`, is still live. |
| `prompts/Prompt B — Make a rulebook “editorial map”.md` | A one-off prompt. Its output, `EDITORIAL_MAP.md`, is still live. |
| `prompts/Prompt C — Fix the book in controlled passes.md` | A one-off editing pass prompt, replaced by `RPG_COMPLETION_PLAN.md` and `FIX_PLAN.md`. |
| `prompts/Prompt D — Consistency + glossary sweep (after chapters are “Ready”).md` | A one-off prompt. The sweep is now automated by `scripts/consistency_check.js` and `glossary/glossary.yml`. |
| `prompts/Prompt E - Enforce Template.md` | A one-off prompt. `CHAPTER_TEMPLATE.md` is still live. |
| `prompts/Prompt F - Create Glossary System.md` | A one-off prompt. Its output, `glossary/` and `chapters/ZZ_Glossary.md`, is live. |
| `prompts/Prompt G - Add auto-markup.md` | A one-off prompt. Glossary auto-linking is now part of `scripts/build_rulebook.js`. |
