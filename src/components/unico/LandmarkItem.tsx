import React from 'react';

const LandmarkItem = React.memo(
  ({ name, distance }: { name: string; distance: string }) => (
    <li className="flex items-center justify-between gap-2">
      <p className="font-medium text-xs sm:text-sm lg:text-base">{name}</p>
      <p className="whitespace-nowrap text-xs sm:text-sm lg:text-base">{distance}</p>
    </li>
  )
);
LandmarkItem.displayName = "LandmarkItem";

export default LandmarkItem;