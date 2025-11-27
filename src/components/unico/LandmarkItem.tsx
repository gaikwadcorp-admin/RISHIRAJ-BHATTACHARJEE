import React from 'react';

const LandmarkItem = React.memo(
  ({ name, distance }: { name: string; distance: string }) => (
    <li className="flex items-center justify-between">
      <p className="font-medium">{name}</p>
      <p className="whitespace-nowrap">{distance}</p>
    </li>
  )
);
LandmarkItem.displayName = "LandmarkItem";

export default LandmarkItem;