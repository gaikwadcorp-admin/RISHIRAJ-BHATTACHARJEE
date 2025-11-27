import axios from "axios";
import { toast } from "react-toastify";

interface LeadFormData {
  name: string;
  mobile: string;
  email: string;
  preferences?: string;
}

export const submitToCRM = async (
  data: LeadFormData,
  sourceDetail: string = "Website"
): Promise<boolean> => {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const payload = new URLSearchParams({
    DataFrom: "T",
    ApiKey: "e6c61b1d-20c9-40b1-908e-19aba154bb77",
    EnquiryDate: today,
    Salutation: "",
    FirstName: data.name,
    MiddleName: "",
    LastName: "",
    MobileNo: data.mobile,
    WhatsAppMobileNo: data.mobile,
    AlternateMobileNo: "",
    Email: data.email,
    Preferences: data.preferences || "",
    Source: "Digitals",
    SourceDetail: sourceDetail,
    SourceDescription: "",
    DigitalAgencyName: "Hip Social",
    Remark: "",
    AgeRange: "",
    CurrentLivingPlace: "",
    NativePlace: "",
    Industry: "",
    CompanyName: "",
    Budget: "",
    PossessionReq: "",
    BuyingPurpose: "",
    BookingPlanWithin: "",
    PreferredBankForLoan: "",
    Country: "India",
    State: "",
    City: "",
    PinCode: "",
    DOB: "",
    PanNo: "",
  });

  console.log("CRM Payload:", payload);

  try {
    const res = await axios.post(
      "https://gaikwadcorp.maksoftbox.com/MDocBoxAPI/MdocAddEnquiryORTeleCalling",
      payload,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    console.log(res)

    if (res.data?.status === "success") {
      toast.success("✅ Downloaded successfully!");
      return true;
    } else {
      toast.error("❌ Failed: " + res.data?.message || "Unknown error");
      return false;
    }
  } catch (error: unknown) {
    toast.error("🚨 CRM error occurred");
    console.error("CRM Submit Error:", error);
    return false;
  }
};

export const handleSubmitWithCRM = async (
  formData: { name: string; mobile: string; email: string },
  fileType: "brochure" | "siteplan"
) => {
  const success = await submitToCRM({
    name: formData.name,
    mobile: formData.mobile,
    email: formData.email,
    preferences: fileType === "brochure" ? "Download Brochure" : "Download Site Plan",
  });

  if (success) {
    // Just store file type for Thankyou page
    localStorage.setItem("downloadFile", fileType);

    // Redirect to Thankyou page which handles the download
    window.location.href = "/thankyou";
  }
};