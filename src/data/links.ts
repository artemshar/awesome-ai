// Imported both by the site and by Node scripts in /scripts, keep it dependency-free.

export const REPO_URL = "https://github.com/artemshar/awesome-ai";
export const SITE_URL = "https://artemshar.github.io/awesome-ai/";
export const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
export const SUBMIT_ISSUE_URL = `${REPO_URL}/issues/new?template=submit-tool.yml`;

export const NEW_TOOL_TEMPLATE = `# yaml-language-server: $schema=../tool.schema.json
# 1. Rename the file above to <your-tool-name>.yml: lowercase letters, digits and dashes
# 2. Fill in the fields, then press "Commit changes..." and "Propose changes"
# Guide: ${CONTRIBUTING_URL}
title: Your Tool
description: One or two plain sentences about what the tool does
website: https://example.com
# source: https://github.com/you/your-tool  # uncomment if the code is public
categories: [developmentEnvironment]  # 1-3 categories, the first one is the main
tags: [proprietary]  # opensource or proprietary, plus mcp if it ships an MCP server
`;

// GitHub opens its web editor with a prefilled file and forks the repo for
// contributors without write access, so the whole PR can be made in the browser.
export const ADD_TOOL_URL =
  `${REPO_URL}/new/main/data/tools?filename=your-tool-name.yml&value=` +
  encodeURIComponent(NEW_TOOL_TEMPLATE);
