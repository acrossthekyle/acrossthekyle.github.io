'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export function useModel() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filterBy, setFilterBy] = useState('everything');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilterBy(searchParams.get('filter') || 'everything');
  }, [pathname, searchParams]);

  const handleOnReset = () => {
    router.push('/', {
      scroll: false,
    });
  };

  return {
    filterBy,
    handleOnReset,
  };
}
