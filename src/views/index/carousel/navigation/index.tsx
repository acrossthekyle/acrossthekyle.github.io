'use client';

import Navigate from './navigate';
import Pills from './pills';

type Props = {
  current: number;
  onChange: (index: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  total: number;
};

export default function Navigation({
  current,
  onChange,
  onNext,
  onPrevious,
  total,
}: Props) {
  return (
    <nav aria-label="supplementary navigation">
      <Navigate isPrevious onClick={onPrevious} />
      <Pills current={current} onClick={onChange} total={total} />
      <Navigate onClick={onNext} />
    </nav>
  );
};
