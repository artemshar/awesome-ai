import type {ReactNode, CSSProperties} from 'react';
import clsx from 'clsx';
import Translate from '@docusaurus/Translate';
import FavoriteIcon from '@site/src/pages/showcase/_components/FavoriteIcon';
import {
  Categories,
  CategoryList,
  Tags,
  TagList,
  sortedAwesomeAI,
} from '@site/src/data/awesome-ai-list';
import type {CategoryType, TagType} from '@site/src/data/types';
import Heading from '@theme/Heading';
import ShowcaseTagSelect from '../ShowcaseTagSelect';
import OperatorButton from '../OperatorButton';
import ClearAllButton from '../ClearAllButton';
import {useFilteredProjects, useSiteCountPlural} from '../../_utils';

import styles from './styles.module.css';

const categoryCounts = Object.fromEntries(
  CategoryList.map((category) => [
    category,
    sortedAwesomeAI.filter((tool) => tool.categories.includes(category)).length,
  ]),
) as Record<CategoryType, number>;

const tagCounts = Object.fromEntries(
  TagList.map((tag) => [
    tag,
    sortedAwesomeAI.filter((tool) => tool.tags.includes(tag)).length,
  ]),
) as Record<TagType, number>;

function TagCircleIcon({color, style}: {color: string; style?: CSSProperties}) {
  return (
    <span
      style={{
        backgroundColor: color,
        width: 10,
        height: 10,
        borderRadius: '50%',
        ...style,
      }}
    />
  );
}

function CategoryListItem({category}: {category: CategoryType}) {
  const {label, description, color} = Categories[category];
  return (
    <li className={styles.tagListItem}>
      <ShowcaseTagSelect
        param="categories"
        value={category}
        label={label}
        description={description}
        count={categoryCounts[category]}
        icon={<TagCircleIcon color={color} style={{marginLeft: 8}} />}
      />
    </li>
  );
}

function TagListItem({tag}: {tag: TagType}) {
  const {label, description, color} = Tags[tag];
  return (
    <li className={styles.tagListItem}>
      <ShowcaseTagSelect
        param="tags"
        value={tag}
        label={label}
        description={description}
        count={tagCounts[tag]}
        icon={
          tag === 'favorite' ? (
            <FavoriteIcon size="small" style={{marginLeft: 8}} />
          ) : (
            <TagCircleIcon color={color} style={{marginLeft: 8}} />
          )
        }
      />
    </li>
  );
}

function FilterGroup({title, children}: {title: ReactNode; children: ReactNode}) {
  return (
    <div className={styles.filterGroup}>
      <Heading as="h3" className={styles.filterGroupTitle}>
        {title}
      </Heading>
      <ul className={clsx('clean-list', styles.tagList)}>{children}</ul>
    </div>
  );
}

function HeadingText() {
  return (
    <div className={styles.headingText}>
      <Heading as="h2">
        <Translate id="showcase.filters.title">Filters</Translate>
      </Heading>
    </div>
  );
}

function HeadingButtons() {
  return (
    <div className={styles.headingButtons} style={{alignItems: 'center'}}>
      <OperatorButton />
      <ClearAllButton />
    </div>
  );
}

function HeadingRow() {
  return (
    <div className={clsx('margin-bottom--sm', styles.headingRow)}>
      <HeadingText />
      <HeadingButtons />
    </div>
  );
}

export default function ShowcaseFilters(): ReactNode {
  const filteredProjects = useFilteredProjects();
  const siteCountPlural = useSiteCountPlural();

  return (
    <section className={clsx("container margin-top--l margin-bottom--lg", styles.headingContainer)}>
      <span className={styles.headingCount}>{siteCountPlural(filteredProjects.length)}</span>
      <HeadingRow />
      <FilterGroup title={<Translate id="showcase.filters.categories">Categories</Translate>}>
        {CategoryList.map((category) => (
          <CategoryListItem key={category} category={category} />
        ))}
      </FilterGroup>
      <FilterGroup title={<Translate id="showcase.filters.tags">Tags</Translate>}>
        {TagList.map((tag) => (
          <TagListItem key={tag} tag={tag} />
        ))}
      </FilterGroup>
    </section>
  );
}
