import Footer from "../components/Footer";
import Header from "../components/Header";

const PrivacyPolicy = () => {
  return (
    <div className="text-[#24343B]">
      <div className="bg-[#24343B]/85">
        <Header />
      </div>
      <div className="container mx-auto px-4 py-8 md:py-16">
        <h1 className="text-3xl md:text-5xl font-bold text-center mb-8 md:mb-12">
          Privacy Policy
        </h1>
        <div className="space-y-8 text-lg">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Introduction</h2>
            <p>
              Your privacy is important to us. This Privacy Policy explains how
              we collect, use, disclose, and safeguard your information when you
              visit our website.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Information We Collect</h2>
            <p>
              We may collect personal information from you such as your name,
              email address, and phone number when you voluntarily provide it to
              us. We may also collect non-personal information, such as browser
              type, operating system, and web pages visited to help us manage
              our website.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">
              How We Use Your Information
            </h2>
            <p>
              We may use the information we collect from you to personalize your
              experience, improve our website, and to send periodic emails.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Information Sharing</h2>
            <p>
              We do not sell, trade, or otherwise transfer to outside parties
              your personally identifiable information.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Data Security</h2>
            <p>
              We implement a variety of security measures to maintain the safety
              of your personal information when you enter, submit, or access
              your personal information.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal
              information. You can also object to the processing of your
              personal data.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new Privacy Policy on
              this page.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, you can
              contact us at: [Your Contact Information]
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
