'use client';

import { useState } from 'react';
import { useSwipeable } from 'react-swipeable';

import { IMAGES } from './constants';

export function useModel() {
  const [current, setCurrent] = useState(0);

  const handleOnNext = () => {
    setCurrent(previous => previous === IMAGES.length - 1 ? 0 : previous + 1);
  };

  const handleOnPrevious = () => {
    setCurrent(previous => previous === 0 ? IMAGES.length - 1 : previous - 1);
  };

  const handleOnChange = (index: number) => {
    setCurrent(index);
  };

  const swipeable = useSwipeable({
    onSwipedLeft: () => handleOnNext(),
    onSwipedRight: () => handleOnPrevious(),
    trackMouse: true,
  });

  return {
    current,
    handleOnChange,
    handleOnNext,
    handleOnPrevious,
    swipeable,
  };
};
