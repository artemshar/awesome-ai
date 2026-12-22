// The list lives in data/tools/*.yml. `npm run build-data` (run automatically
// before start/build) compiles it into ./generated/tools.json.
import {sortBy} from "@site/src/utils/jsUtils";
import type {AwesomeAI} from "@site/src/data/types";
import data from "./generated/tools.json";

export {Categories, CategoryList, Tags, TagList} from "./taxonomy";

const AwesomeAIList = data.tools as AwesomeAI[];

export const NEW_DAYS = 30;

// Relative to the data build date, not "now", so server and client render the same.
export function isNewTool(tool: AwesomeAI): boolean {
  return (Date.parse(data.generatedAt) - Date.parse(tool.addedAt)) / 86_400_000 < NEW_DAYS;
}

function sortAwesomeAI() {
  let result = AwesomeAIList;
  // Sort by site name
  result = sortBy(result, (tool) => tool.title.toLowerCase());
  // Sort by favorite tag, favorites first
  result = sortBy(result, (tool) => !tool.tags.includes("favorite"));
  return result;
}

export const sortedAwesomeAI = sortAwesomeAI();
