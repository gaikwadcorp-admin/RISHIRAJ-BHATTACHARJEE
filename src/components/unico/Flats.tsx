import React from 'react';

const Flats = React.memo(
  ({ name, carpetArea }: { name: string; carpetArea: number }) => {
    return (
      <div className="flex flex-col gap-2">
        <h2 className="uppercase lg:text-sm font-bold text-nowrap text-red-500">
          {name}{" "}
          <span className="text-base text-black font-medium italic capitalize">
            ({carpetArea} Sq.Ft)
          </span>
        </h2>
      </div>
    );
  }
);
Flats.displayName = "Flats";

export default Flats;