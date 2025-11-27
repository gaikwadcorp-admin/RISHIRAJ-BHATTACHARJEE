import React, { useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import UnitCard from "./UnitCard";
import { DownloadFormDialog } from "@/components/DownloadFormDialog";

interface TabConfig {
  [key: string]: {
    cards: { name: string; imgUrl: string }[];
    flats: { name: string; carpetArea: number }[];
    images: { name: string; imgUrl: string }[];
  };
}

const TabContent: React.FC<{
  value: string;
  tabConfig: TabConfig;
  handleSubmitWithRedirect: (
    formData: { name: string; mobile: string; email: string },
    fileType: "brochure" | "siteplan"
  ) => void;
}> = React.memo(({ value, tabConfig, handleSubmitWithRedirect }) => {
  const { cards } = tabConfig[value as keyof typeof tabConfig];
  const [isViewed, setIsViewed] = useState(false);


  const isSingleCard = cards.length === 1;

  const checkboxLabel = (
    <>
      I authorise Gaikwad Corp & its representatives to contact me with updates
      and notifications via Email/SMS/What'sApp/Call. This will override
      DND/NDNC.
      <br />
      <br />
      By submitting your details you agree to the Terms & Conditions
    </>
  );

  return (
    <TabsContent
      value={value}
      className="flex flex-col items-center justify-center gap-8"
    >
      <div
        className={
          isSingleCard
            ? "flex justify-center w-1/4" // ✅ Full width to keep background intact
            : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 w-full justify-items-center"
        }
      >
        {cards.map((card, index) => (
          <UnitCard key={index} imgUrl={card.imgUrl} name={card.name} isViewed={isViewed} setIsViewed={setIsViewed} />
        ))}
      </div>
      <div className="flex gap-12 w-full">
        <DownloadFormDialog
          triggerText="Download Site Plan"
          dialogTitle="Personal Details"
          onSubmit={(formData) =>
            handleSubmitWithRedirect(formData, "siteplan")
          }
          checkboxLabel={checkboxLabel}
          buttonClassName="bg-white text-black rounded-lg text-center px-8 py-4 w-full"
          dialogContentClassName=""
        />
        <DownloadFormDialog
          triggerText="Download Brochure"
          dialogTitle="Personal Details"
          onSubmit={(formData) =>
            handleSubmitWithRedirect(formData, "brochure")
          }
          checkboxLabel={checkboxLabel}
          buttonClassName="bg-white text-black rounded-lg text-center px-8 py-4 w-full"
          dialogContentClassName=""
        />
      </div>
    </TabsContent>
  );
});
TabContent.displayName = "TabContent";

export default TabContent;
