import {useCallback, useEffect, useMemo} from 'react';
import {translate} from '@docusaurus/Translate';
import {useHistory, useLocation} from '@docusaurus/router';
import {
  usePluralForm,
  useQueryString,
  useQueryStringList,
} from '@docusaurus/theme-common';
import type {CategoryType, TagType, AwesomeAI} from '@site/src/data/types';
import {sortedAwesomeAI, CategoryList} from '@site/src/data/awesome-ai-list';

export function useSearchName() {
  return useQueryString('name');
}

export function useTags() {
  return useQueryStringList('tags');
}

export function useCategories() {
  return useQueryStringList('categories');
}

/**
 * Categories used to be tags, so old links look like `?tags=mediaGeneration`.
 * Moves such values to `?categories=` once on load.
 */
export function useLegacyCategoryLinks() {
  const location = useLocation();
  const history = useHistory();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tags = params.getAll('tags');
    const legacy = tags.filter((tag) => CategoryList.includes(tag as CategoryType));
    if (legacy.length === 0) {
      return;
    }
    params.delete('tags');
    tags.filter((tag) => !legacy.includes(tag)).forEach((tag) => params.append('tags', tag));
    const categories = params.getAll('categories');
    legacy
      .filter((category) => !categories.includes(category))
      .forEach((category) => params.append('categories', category));
    history.replace({...location, search: params.toString()});
  }, [location, history]);
}

type Operator = 'OR' | 'AND';

export function useOperator() {
  const [searchOperator, setSearchOperator] = useQueryString('operator');
  const operator: Operator = searchOperator === 'AND' ? 'AND' : 'OR';
  const toggleOperator = useCallback(() => {
    const newOperator = operator === 'OR' ? 'AND' : null;
    setSearchOperator(newOperator);
  }, [operator, setSearchOperator]);
  return [operator, toggleOperator] as const;
}

function matches<T extends string>(selected: T[], values: T[], operator: Operator) {
  if (selected.length === 0) {
    return true;
  }
  return operator === 'AND'
    ? selected.every((value) => values.includes(value))
    : selected.some((value) => values.includes(value));
}

function filterProjects({
  projects,
  categories,
  tags,
  operator,
  searchName,
}: {
  projects: AwesomeAI[];
  categories: CategoryType[];
  tags: TagType[];
  operator: Operator;
  searchName: string | null;
}) {
  const query = searchName?.trim().toLowerCase();
  return projects.filter(
    (project) =>
      (!query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query)) &&
      matches(categories, project.categories, operator) &&
      matches(tags, project.tags, operator),
  );
}

export function useFilteredProjects() {
  const [categories] = useCategories();
  const [tags] = useTags();
  const [searchName] = useSearchName();
  const [operator] = useOperator();
  return useMemo(
    () =>
      filterProjects({
        projects: sortedAwesomeAI,
        categories: categories as CategoryType[],
        tags: tags as TagType[],
        operator,
        searchName,
      }),
    [categories, tags, operator, searchName],
  );
}

export function useSiteCountPlural() {
  const {selectMessage} = usePluralForm();
  return (projectsCount: number) =>
    selectMessage(
      projectsCount,
      translate(
        {
          id: 'showcase.filters.resultCount',
          description:
            'Pluralized label for the number of items found on the showcase. Use as much plural forms (separated by "|") as your language support (see https://www.unicode.org/cldr/cldr-aux/charts/34/supplemental/language_plural_rules.html)',
          message: '1 project|{projectsCount} projects',
        },
        {projectsCount},
      ),
    );
}
