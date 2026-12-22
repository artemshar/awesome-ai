# Contributing to Awesome AI

Thanks for helping grow this curated list of AI tools, platforms, and resources. Humans and coding agents are both welcome.

Every tool is one small YAML file in [`data/tools`](data/tools). `README.md` and the website are generated from these files automatically after merge, so **never edit `README.md` by hand**.

## Fastest way: add a file in the browser

1. Press **[+ Add your tool](https://github.com/artemshar/awesome-ai/new/main/data/tools?filename=your-tool-name.yml&value=%23%20yaml-language-server%3A%20%24schema%3D..%2Ftool.schema.json%0Atitle%3A%20Your%20Tool%0Adescription%3A%20One%20or%20two%20plain%20sentences%20about%20what%20the%20tool%20does%0Awebsite%3A%20https%3A%2F%2Fexample.com%0Acategories%3A%20%5BdevelopmentEnvironment%5D%0Atags%3A%20%5Bproprietary%5D%0A)**. GitHub opens a prefilled file. If you can't push to this repo, GitHub forks it for you.
2. Rename `your-tool-name.yml` to your tool's name (lowercase letters, digits and dashes, for example `my-tool.yml`).
3. Fill in the fields (see the format below) and press **Commit changes...** and then **Propose changes**.
4. Open the pull request. The **Validate tools** check explains any problem right in the PR.

No clone, no `npm install`, no README regeneration.

## Prefer a form?

Use the **[Submit a tool](https://github.com/artemshar/awesome-ai/issues/new?template=submit-tool.yml)** issue form. A maintainer will turn it into a file.

## File format

`data/tools/my-tool.yml`:

```yaml
# yaml-language-server: $schema=../tool.schema.json
title: My Tool
description: One or two plain sentences about what the tool does
website: https://my-tool.dev
source: https://github.com/me/my-tool   # only if the code is public
categories: [developmentEnvironment, codeGeneration]
tags: [opensource, mcp]
```

| Field | Required | Notes |
|-------|----------|-------|
| `title` | yes | Display name, up to 60 characters |
| `description` | yes | 1–2 factual sentences, 10–300 characters, no marketing hype |
| `website` | yes | Official URL |
| `categories` | yes | 1–3 categories. **The first one is the main category**: it decides the README section |
| `tags` | yes | Exactly one of `opensource` / `proprietary`, plus `mcp` if the tool ships an MCP server |
| `source` | no | Repository URL for open source tools. Shown as a GitHub icon on the site and a stars badge in the README |
| `preview` | no | Preview image URL. Omit it to use an automatic screenshot of the website |
| `addedAt` | no | **Don't set it.** It is filled in automatically after merge and powers the "New this month" section |

The first line (`# yaml-language-server: ...`) turns on autocompletion and validation in VS Code with the [YAML extension](https://marketplace.visualstudio.com/items?itemName=redhat.vscode-yaml).

### Categories

What the tool is for. Pick 1–3, the most fitting one first.

| Key | Meaning |
|-----|---------|
| `foundationModels` | Core models and APIs |
| `developmentEnvironment` | IDEs, code assistants, testing, documentation |
| `appDevelopment` | Full-stack, UI/UX and backend generators |
| `mediaGeneration` | Image, video and audio |
| `businessProductivity` | Business and productivity |
| `infrastructureOperations` | Model serving, deployment, security |
| `researchEducation` | Research and learning |
| `versionControl` | Git clients, PRs, code review |
| `codeGeneration` | Code generators and CLI helpers |
| `pluginsIntegrations` | Plugins and integrations |
| `contentGeneration` | Text and content |
| `projectManagement` | Tasks and project workflows |
| `aiAgentsWorkflows` | Agents and automation |

### Tags

Properties that cut across categories.

| Key | Meaning |
|-----|---------|
| `opensource` | Source code is public (add `source`) |
| `proprietary` | Closed source |
| `mcp` | Ships a Model Context Protocol (MCP) server |
| `favorite` | Maintainers only, don't add it in submissions |

## What the PR check validates

- the file name and the YAML syntax
- required fields, URL format, description length
- categories and tags come from the lists above, with exactly one of `opensource` / `proprietary`
- no duplicates: the same title or website already in the list
- no `favorite` tag in new submissions
- website and source URLs respond (a warning only, some sites block bots)

## Guidelines

- Search the list first, skip duplicates.
- Link to the official website, not a landing page with tracking parameters.
- Keep descriptions short and factual: what it does and for whom.
- One tool per pull request.

## Local development

Requires Node.js 22.18 or newer: the scripts import TypeScript files natively.

```bash
git clone https://github.com/artemshar/awesome-ai.git
cd awesome-ai
npm install
npm run validate          # check data/tools
npm start                 # site preview, compiles data/tools first
npm run generate-readme   # preview the README locally, don't commit it
```

How it fits together:

- `data/tools/*.yml` holds the list itself, one file per tool.
- `data/tool.schema.json` is the JSON Schema used for editor autocompletion.
- `src/data/taxonomy.ts` defines categories and tags (labels, descriptions, colors).
- `scripts/build-data.mjs` compiles the YAML into `src/data/generated/tools.json` for the site. It runs automatically before `start`, `build` and `deploy`.
- `scripts/generate-readme.mjs` builds `README.md`.
- `.github/workflows/validate.yml` validates pull requests.
- `.github/workflows/update.yml` runs after merge to `main` and daily. It stamps `addedAt`, regenerates the README and deploys the site.

## Need help?

- **[Submit a tool](https://github.com/artemshar/awesome-ai/issues/new?template=submit-tool.yml)**: suggest a listing
- **Issues**: bugs and site improvements
- **Pull requests**: ready-made list updates are welcome

Thanks for contributing, and may your robots stay friendly.

*You don't need to be afraid of animals, you just need to be able to get along with them.*
