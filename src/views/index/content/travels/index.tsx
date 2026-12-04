'use client';

import { upperFirst } from 'lodash';
import { X } from 'lucide-react';

import tw from '@/styles';
import type { Travel } from '@/types';

import {
  Article,
  Header,
  Prefix,
} from '../components';

import Items from './items';
import { useModel } from './model';

type Props = {
  travels: Travel[];
};

export default function Travels({ travels }: Props) {
  const { filterBy, handleOnFilter, handleOnReset } = useModel();

  return (
    <>
      <Article className={styles.container} id="travels">
        <Header>
          <Prefix>Wanderings / Summits</Prefix>
          Travels
        </Header>
        <Items
          filterBy={filterBy}
          onFilter={handleOnFilter}
          travels={travels}
        />
      </Article>
      {filterBy !== 'everything' && (
        <button
          className={styles.filtering}
          onClick={handleOnReset}
          type="button"
        >
          <span className={styles.prefix}>Travels Filtered By:</span>
          <span className={styles.value}>
            {upperFirst(filterBy)}
            <X className={styles.icon} />
          </span>
        </button>
      )}
    </>
  );
};

const styles = tw({
  container: `
    border-y border-current/12.5
  `,
  filtering: `
    fixed left-2 bottom-4 z-30
    flex items-center justify-between gap-2
    px-3 py-2
    text-tiny
    uppercase
    tracking-wider
    border border-current/22.5
    rounded-full
    bg-(--background)
    shadow-xl/50

    motion-safe:duration-300

    hover:border-current/27.5

    sm:left-6
    sm:bottom-6
    sm:text-xtiny
    lg:left-1/2
    lg:-translate-x-1/2
  `,
  prefix: `
    text-current/75
  `,
  value: `
    flex items-center gap-2
  `,
  icon: `
    size-2.75
  `,
});
