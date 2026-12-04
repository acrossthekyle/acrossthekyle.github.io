'use client';

import tw from '@/styles';

import { IMAGES } from './constants';
import Items from './items';
import { useModel } from './model';
import Navigation from './navigation';

export default function Carousel() {
  const {
    current,
    handleOnChange,
    handleOnNext,
    handleOnPrevious,
    swipeable,
  } = useModel();

  return (
    <section
      aria-label="image carousel"
      className={styles.container}
      {...swipeable}
    >
      <Items current={current} />
      <Navigation
        current={current}
        onChange={handleOnChange}
        onNext={handleOnNext}
        onPrevious={handleOnPrevious}
        total={IMAGES.length}
      />
    </section>
  );
};

const styles = tw({
  container: `
    relative z-0
    col-span-1 order-1

    sm:fixed
    sm:top-0
    sm:right-0
    sm:bottom-0
    sm:w-1/2
    lg:relative
    lg:top-auto
    lg:right-auto
    lg:bottom-auto
    lg:w-full
    lg:order-2
  `,
});
