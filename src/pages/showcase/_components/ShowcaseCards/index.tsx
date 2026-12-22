/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {ReactNode} from 'react';
import clsx from 'clsx';
import Translate from '@docusaurus/Translate';
import {isNewTool, sortedAwesomeAI} from '@site/src/data/awesome-ai-list';
import {type AwesomeAI} from '@site/src/data/types';
import Heading from '@theme/Heading';
import ShowcaseCard from '../ShowcaseCard';
import {useFilteredProjects} from '../../_utils';

import styles from './styles.module.css';

const newProjects = sortedAwesomeAI
  .filter((awesomeAI) => isNewTool(awesomeAI))
  .sort((a, b) => b.addedAt.localeCompare(a.addedAt));

function HeadingNoResult() {
  return (
    <Heading as="h2">
      <Translate id="showcase.usersList.noResult">No result</Translate>
    </Heading>
  );
}

function HeadingNewProjects() {
  return (
    <Heading as="h2">
      <Translate id="showcase.newList.title">🆕 New this month</Translate>
    </Heading>
  );
}

function HeadingAllProjects() {
  return (
    <Heading as="h2">
      <Translate id="showcase.usersList.allProjects">All projects</Translate>
    </Heading>
  );
}

function CardList({heading, items}: {heading?: ReactNode; items: AwesomeAI[]}) {
  return (
    <div className="container">
      {heading}
      <ul className={clsx('clean-list', styles.cardList)}>
        {items.map((item) => (
          <ShowcaseCard key={item.slug} awesomeAI={item} />
        ))}
      </ul>
    </div>
  );
}

function NoResultSection() {
  return (
    <section className="margin-top--lg margin-bottom--xl">
      <div className="container padding-vert--md text--center">
        <HeadingNoResult />
      </div>
    </section>
  );
}

export default function ShowcaseCards() {
  const filteredProjects = useFilteredProjects();

  if (filteredProjects.length === 0) {
    return <NoResultSection />;
  }

  return (
    <section className="margin-top--lg margin-bottom--xl">
      {filteredProjects.length === sortedAwesomeAI.length ? (
        <>
          {newProjects.length > 0 && (
            <div className="margin-top--lg">
              <CardList heading={<HeadingNewProjects />} items={newProjects} />
            </div>
          )}
          <div className="margin-top--lg">
            <CardList heading={<HeadingAllProjects />} items={sortedAwesomeAI} />
          </div>
        </>
      ) : (
        <CardList items={filteredProjects} />
      )}
    </section>
  );
}
