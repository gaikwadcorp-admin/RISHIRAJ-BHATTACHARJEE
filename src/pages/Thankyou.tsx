import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useEffect } from "react";

const Thankyou = () => {

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "google_ads_conversion",
      conversion_id: "AW-17770513038",
      conversion_label: "nvfICPzhic8bEI6F0plC",
    });
  }, []);

  useEffect(() => {
    const fileType = localStorage.getItem("downloadFile");
    localStorage.removeItem("downloadFile");

    const fileMap: Record<string, string> = {
      brochure: "/pdfs/brochure.pdf",
      siteplan: "/pdfs/siteplan.pdf",
    };

    const pdfURL = fileMap[fileType ?? ""] || null;

    if (pdfURL) {
      const link = document.createElement("a");
      link.href = pdfURL;
      link.download = pdfURL.split("/").pop() || "download.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, []);

  return (
    <div className="bg-black text-white min-h-screen flex flex-col">
      <Header />
      <div className="flex-grow flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Thank You!</h1>
        <p className="text-lg md:text-xl mb-8">Your download will begin shortly.</p>
        <p className="text-lg md:text-xl mb-8">Your submission has been received. We will be in touch shortly.</p>
        <Link to="/" className="bg-[#E74238] text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-red-700 transition-colors">
          Go to Homepage
        </Link>
      </div>
      <Footer />
    </div>
  );
};

export default Thankyou;
