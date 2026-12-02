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
  const { filterBy, handleOnReset } = useModel();

  return (
    <>
      <Article className={styles.container} id="travels">
        <Header>
          <Prefix>Wanderings / Summits</Prefix>
          Travels
        </Header>
        <Items filterBy={filterBy} travels={travels} />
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
    fixed left-2 bottom-2 right-2 z-30
    flex items-center justify-between gap-2
    px-3 py-2
    text-tiny
    uppercase
    tracking-wider
    border border-current/22.5
    rounded-full
    bg-(--background)
    shadow-xl/50

    sm:left-auto
    sm:text-xtiny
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
