# mdowl CLI

Agent-agnostic CLI for managing Markdown notes, skills, prompts, and your knowledge base.

Works with any AI agent (Grok, Claude, Codex, and others) from the terminal or as part of an agent workflow.

## What it does

- Search and manage your mdowl notes (second brain)
- Full CRUD for skills and prompts
- Versioning of skills and notes
- Copy content to the clipboard
- Sync with the web and PWA app
- Install private or public skills

## Usage

```bash
npx @mdowlapp/mdowl
```

Or install it globally:

```bash
npm install -g @mdowlapp/mdowl
mdowl
```

Designed as the tool agents use to read from and write to your personal knowledge base and skill library. Fully agent-agnostic.

Website: [mdowl.app](https://mdowl.app/)

## Local setup

Requires Node.js 18 or newer.

```bash
npm install
```

`npm install` runs `prepare`, which compiles `src/cli.ts` to `dist/cli.js`.

```bash
npm link
mdowl
```

Remove the link later with `npm unlink -g @mdowlapp/mdowl`.
