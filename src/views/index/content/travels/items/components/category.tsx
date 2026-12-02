import Link from 'next/link';

import tw from '@/styles';

type Props = {
  value: string;
};

export default function Category({ value }: Props) {
  return (
    <Link
      className={styles.container}
      href={`/?filter=${value.toLowerCase()}`}
    >
      {value}
    </Link>
  );
};

const styles = tw({
  container: `
    w-fit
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
