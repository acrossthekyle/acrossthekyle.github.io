import type { Travel } from '@/types';

import {
  Item,
  ItemHeading,
  ItemList,
  ItemListItemAnchor,
  ItemListItemCategory,
  ItemListItemIcon,
  ItemListItemLocation,
  ItemListItemTitle,
} from './components';
import { organize } from './utils';

type Props = {
  filterBy: string;
  onFilter: (value: string) => void;
  travels: Travel[];
};

export default function Items({ filterBy, onFilter, travels }: Props) {
  return (
    <ul>
      {organize(travels, filterBy).map((item) => (
        <Item key={item[0]}>
          <ItemHeading>{item[0]}</ItemHeading>
          <ItemList>
            {item[1].map((travel) => (
              <li key={travel.id}>
                <ItemListItemAnchor id={travel.id}>
                  <ItemListItemTitle>{travel.title}</ItemListItemTitle>
                  <ItemListItemLocation
                    country={travel.country}
                    region={travel.region}
                  />
                  <ItemListItemIcon />
                </ItemListItemAnchor>
                <ItemListItemCategory
                  onFilter={onFilter}
                  value={travel.category}
                />
              </li>
            ))}
          </ItemList>
        </Item>
      ))}
    </ul>
  );
};
