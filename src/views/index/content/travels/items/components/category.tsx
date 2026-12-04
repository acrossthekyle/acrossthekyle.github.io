'use client';

import tw from '@/styles';

type Props = {
  onFilter: (value: string) => void;
  value: string;
};

export default function Category({ onFilter, value }: Props) {
  return (
    <button
      className={styles.container}
      onClick={() => onFilter(value.toLowerCase())}
      type="button"
    >
      {value}
    </button>
  );
};

const styles = tw({
  container: `
    w-fit
    mt-1
    py-1 px-2
    capitalize
    border border-current/22.5
    rounded-full
    tracking-wide
    uppercase
    text-tiny
    bg-transparent

    motion-safe:duration-300

    hover:bg-(--foreground)/5

    sm:text-xtiny
  `,
});
