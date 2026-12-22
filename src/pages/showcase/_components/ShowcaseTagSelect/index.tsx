/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, {
  useCallback,
  type ComponentProps,
  type ReactNode,
  type ReactElement,
  useId,
} from 'react';
import {useCategories, useTags} from '../../_utils';

import styles from './styles.module.css';

export type FilterParam = 'tags' | 'categories';

function useFilterState(param: FilterParam, value: string) {
  const [tags, setTags] = useTags();
  const [categories, setCategories] = useCategories();
  const [list, setList] = param === 'tags' ? [tags, setTags] : [categories, setCategories];
  const isSelected = list.includes(value);
  const toggle = useCallback(() => {
    setList((current) => {
      return current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
    });
  }, [value, setList]);

  return [isSelected, toggle] as const;
}

interface Props extends ComponentProps<'input'> {
  param: FilterParam;
  value: string;
  label: string;
  description: string;
  count?: number;
  icon: ReactElement<ComponentProps<'svg'>>;
}

export default function ShowcaseTagSelect({
  icon,
  label,
  description,
  count,
  param,
  value,
  ...rest
}: Props): ReactNode {
  const id = useId();
  const [isSelected, toggle] = useFilterState(param, value);
  return (
    <>
      <input
        type="checkbox"
        id={id}
        checked={isSelected}
        onChange={toggle}
        className="screen-reader-only"
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            toggle();
          }
        }}
        {...rest}
      />
      <label htmlFor={id} className={styles.checkboxLabel} title={description}>
        {label}
        {count !== undefined && <span className={styles.count}>{count}</span>}
        {icon}
      </label>
    </>
  );
}
