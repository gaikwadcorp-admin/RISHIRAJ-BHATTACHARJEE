import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TabsContentUnico,
  TabsListUnico,
  TabsTriggerUnico,
  TabsUnico,
} from "@/components/ui/tabs-unico";
import { tabConfig } from "@/components/unico/data";
import React, { Suspense, useState } from "react";
import { DownloadFormDialog } from "@/components/DownloadFormDialog";
import { useNavigate } from "react-router-dom";
import { handleSubmitWithCRM } from "@/lib/submitToCRM";
import { LoadingOverlay } from "@/components/LoadingOverlay";

const Carousel = React.lazy(() => import("@/components/unico/Carousel"));
const TabContent = React.lazy(() => import("@/components/unico/TabContent"));

const Plans = () => {
  const [showPlans, setShowPlans] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmitWithRedirect = (
    formData: { name: string; mobile: string; email: string },
    fileType: "brochure" | "siteplan"
  ) => {
    setLoading(true);
    handleSubmitWithCRM(formData, fileType);

    // Wait 3 seconds for GTM to fire before navigating
    setTimeout(() => {
      navigate("/thankyou");
    }, 3000);
  };

  const handleSubmitWithoutRedirect = (formData: {
    name: string;
    mobile: string;
    email: string;
  }) => {
    console.log("View button form submitted:", formData);
    // You can trigger analytics or API call here
  };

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
    <>
      {/* Mobile */}
      <div className="relative bg-[#17262A] text-white montserrat-regular lg:hidden gap-6">
        <div className="relative py-[20px] flex flex-col items-center justify-center overflow-hidden">
          {/* Background Pattern with Opacity */}
          <div className="absolute inset-0 bg-[url('/gray-pattern.png')] bg-[length:1500px_900px] bg-repeat bg-bottom opacity-10 z-0"></div>

          {/* Content above background */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full">
            <h2 className="text-2xl lg:text-xl font-semibold">PLANS</h2>

            {/* Tabs */}
            <div className="mx-auto my-6 self-center w-full">
              <TabsUnico defaultValue="residential">
                <TabsListUnico className="border sm:mx-auto">
                  <TabsTriggerUnico value="residential">
                    Residential
                  </TabsTriggerUnico>
                  <TabsTriggerUnico value="commercial">
                    Commercial
                  </TabsTriggerUnico>
                </TabsListUnico>

                {/* Residential Content */}
                <TabsContentUnico value="residential">
                  <div className="relative">
                    {/* ✅ Apply blur ONLY to the Carousel */}
                    <div>
                      <Suspense fallback={<div>Loading...</div>}>
                        <Carousel images={tabConfig.residential.images} />
                      </Suspense>
                    </div>

                    {/* ✅ Overlay with View Button - NOT blurred */}
                    {!showPlans && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <DownloadFormDialog
                          triggerText="View"
                          dialogTitle="Personal Details"
                          onSubmit={handleSubmitWithoutRedirect}
                          checkboxLabel={checkboxLabel}
                          buttonClassName="bg-white rounded-2xl flex items-center justify-center mb-30 px-6 py-2 text-black"
                          dialogContentClassName="w-[90%]"
                          onSuccess={() => setShowPlans(true)}
                        />
                      </div>
                    )}
                  </div>
                </TabsContentUnico>

                {/* Commercial Content */}
                <TabsContentUnico value="commercial">
                  <div className="relative">
                    <div>
                      <Suspense fallback={<div>Loading...</div>}>
                        <Carousel images={tabConfig.commercial.images} />
                      </Suspense>
                    </div>

                    {!showPlans && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <DownloadFormDialog
                          triggerText="View"
                          dialogTitle="Personal Details"
                          onSubmit={handleSubmitWithoutRedirect}
                          checkboxLabel={checkboxLabel}
                          buttonClassName="bg-white rounded-2xl flex items-center justify-center mb-30 px-6 py-2 text-black"
                          dialogContentClassName="w-[90%]"
                          onSuccess={() => setShowPlans(true)}
                        />
                      </div>
                    )}
                  </div>
                </TabsContentUnico>
              </TabsUnico>
            </div>
          </div>
        </div>
      </div>

      {/* Web */}
      <div className="hidden bg-[#17262A] text-white lg:flex flex-col items-center justify-center montserrat-regular">
        <div className="relative p-10 w-full overflow-hidden">
          {/* Pattern with reduced opacity */}
          <div className="absolute inset-0 opacity-10 bg-[url('/gray-pattern.png')] bg-[length:1500px_900px] bg-repeat bg-bottom z-0" />

          {/* Content on top of the background pattern */}
          <div className="relative z-10">
            <h2 className="text-4xl font-semibold pb-8 text-center">PLANS</h2>
            <div className="flex justify-center">
              <Tabs
                defaultValue="residential"
                className="flex flex-col items-center justify-center gap-8 w-full max-w-4xl xl:max-w-[90%]"
              >
                <TabsList>
                  <TabsTrigger value="residential">Residential</TabsTrigger>
                  <TabsTrigger value="commercial">Commercial</TabsTrigger>
                </TabsList>
                {Object.keys(tabConfig).map((value) => (
                  <Suspense fallback={<div>Loading...</div>} key={value}>
                    <TabContent
                      value={value}
                      tabConfig={tabConfig}
                      handleSubmitWithRedirect={handleSubmitWithRedirect}
                    />
                  </Suspense>
                ))}
              </Tabs>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && <LoadingOverlay message="Please wait..." />}
    </>
  );
};

export default Plans;
