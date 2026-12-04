import { ChangeEvent, useState } from 'react';

export function useModel() {
  const [value, setValue] = useState('');

  const handleOnSelect = (event: ChangeEvent<HTMLSelectElement>) => {
    const target = event.target.value.toLowerCase();

    setValue(target);

    const element = document.getElementById(target === '' ? 'content' : target);

    if (element) {
      if (target === '') {
        element.scrollTo({
          top: 0,
          left: 0,
          behavior: 'smooth',
        });
      } else {
        element.scrollIntoView({
          behavior: 'smooth',
        });
      }
    }
  };

  return {
    handleOnSelect,
    value,
  }
};
