/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';

import {
  Categories,
  CategoryList,
  Tags,
  TagList,
  isNewTool,
} from '@site/src/data/awesome-ai-list';
import {type AwesomeAI} from '@site/src/data/types';
import {sortBy} from '@site/src/utils/jsUtils';
import Heading from '@theme/Heading';
import FavoriteIcon from '../FavoriteIcon';
import {CodeIcon, GitHubIcon, GlobeIcon} from '../LinkIcons';
import styles from './styles.module.css';

function TagItem({
  label,
  description,
  color,
  variant,
}: {
  label: string;
  description: string;
  color: string;
  variant: 'category' | 'tag';
}) {
  return (
    <li className={clsx(styles.tag, variant === 'category' && styles.category)} title={description}>
      <span className={styles.textLabel}>{label.toLowerCase()}</span>
      <span className={styles.colorLabel} style={{backgroundColor: color}} />
    </li>
  );
}

function ShowcaseCardLabels({awesomeAI}: {awesomeAI: AwesomeAI}) {
  // Main category first, then the rest in the global order, then tags
  const [mainCategory, ...otherCategories] = awesomeAI.categories;
  const categories = [
    mainCategory,
    ...sortBy(otherCategories, (category) => CategoryList.indexOf(category)),
  ];
  const tags = sortBy(
    awesomeAI.tags.filter((tag) => tag !== 'favorite'),
    (tag) => TagList.indexOf(tag),
  );

  return (
    <>
      {categories.map((category) => (
        <TagItem key={category} variant="category" {...Categories[category]} />
      ))}
      {tags.map((tag) => (
        <TagItem key={tag} variant="tag" {...Tags[tag]} />
      ))}
    </>
  );
}

function getCardImage(awesomeAI: AwesomeAI): string {
  return (
    awesomeAI.preview ??
    // TODO make it configurable
    `https://slorber-api-screenshot.netlify.app/${encodeURIComponent(
      awesomeAI.website,
    )}/showcase`
  );
}

function IconLink({href, label, children}: {href: string; label: string; children: React.ReactNode}) {
  return (
    <Link href={href} className={styles.iconLink} title={label} aria-label={label}>
      {children}
    </Link>
  );
}

function ShowcaseCard({awesomeAI}: {awesomeAI: AwesomeAI}) {
  const image = getCardImage(awesomeAI);
  const isGitHubSource = awesomeAI.source?.includes('github.com') ?? false;
  return (
    <li key={awesomeAI.slug} className="card shadow--md">
      <div className={clsx('card__image', styles.showcaseCardImage)}>
        <img src={image} alt={awesomeAI.title} loading="lazy" />
      </div>
      <div className="card__body">
        <div className={clsx(styles.showcaseCardHeader)}>
          <Heading as="h4" className={styles.showcaseCardTitle}>
            <Link href={awesomeAI.website} className={styles.showcaseCardLink}>
              {awesomeAI.title}
            </Link>
          </Heading>
          {isNewTool(awesomeAI) && (
            <span
              className={clsx('badge badge--success', styles.newBadge)}
              title={translate({id: 'showcase.card.new', message: 'Added in the last 30 days'})}>
              new
            </span>
          )}
          {awesomeAI.tags.includes('favorite') && (
            <FavoriteIcon size="medium" style={{marginRight: '0.25rem'}} />
          )}
          <IconLink
            href={awesomeAI.website}
            label={translate({id: 'showcase.card.websiteLink', message: 'Website'})}>
            <GlobeIcon />
          </IconLink>
          {awesomeAI.source && (
            <IconLink
              href={awesomeAI.source}
              label={translate({id: 'showcase.card.sourceLink', message: 'Source code'})}>
              {isGitHubSource ? <GitHubIcon /> : <CodeIcon />}
            </IconLink>
          )}
        </div>
        <p className={styles.showcaseCardBody}>{awesomeAI.description}</p>
      </div>
      <ul className={clsx('card__footer', styles.cardFooter)}>
        <ShowcaseCardLabels awesomeAI={awesomeAI} />
      </ul>
    </li>
  );
}

export default React.memo(ShowcaseCard);
