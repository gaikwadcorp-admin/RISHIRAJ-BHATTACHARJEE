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

    console.log("CRM Response:", res.data);

    if (res.data?.status === "success") {
      toast.success("Your download will start shortly!");
      return true;
    } else {
      // Priority: data.status contains the detailed error (e.g., "Mobile No. should be greater than 9")
      // data.message usually contains generic messages like "failed"
      const errorMessage = res.data?.status || res.data?.message || "Unknown error occurred";
      
      // Only show the error if it's not "failed" (which is too generic)
      const displayMessage = errorMessage === "failed" 
        ? (res.data?.message || "An error occurred") 
        : errorMessage;
      
      toast.error(`❌ ${displayMessage}`);
      console.error("CRM Error Response:", res.data);
      return false;
    }
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      // Same priority for catch block
      const errorMsg = error.response?.data?.status || error.response?.data?.message || error.message;
      toast.error(`🚨 ${errorMsg}`);
      console.error("CRM Submit Error:", error.response?.data || error.message);
    } else {
      toast.error("🚨 An unexpected error occurred");
      console.error("CRM Submit Error:", error);
    }
    return false;
  }
};

export const handleSubmitWithCRM = async (
  formData: { name: string; mobile: string; email: string },
  fileType: "brochure" | "siteplan"
): Promise<boolean> => {
  const success = await submitToCRM({
    name: formData.name,
    mobile: formData.mobile,
    email: formData.email,
    preferences: fileType === "brochure" ? "Download Brochure" : "Download Site Plan",
  });

  if (success) {
    // Store file type for Thankyou page
    localStorage.setItem("downloadFile", fileType);
    
    // Wait 3 seconds for GTM to fire before navigating to HTML page
    setTimeout(() => {
      window.location.href = "/thankyou.html";
    }, 3000);
  }
  
  return success;
};