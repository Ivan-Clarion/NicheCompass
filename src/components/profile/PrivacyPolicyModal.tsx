import { X } from "lucide-react";

const PrivacyPolicyModal = ({ setIsModalOpen }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl h-3/4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Privacy Policy</h2>
          <button onClick={() => setIsModalOpen(false)}>
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        <div className="overflow-auto h-full pr-4">
          <h3 className="text-lg font-bold mb-2">1. Introduction</h3>
          <p className="mb-4 text-gray-700">
            Welcome to Niche Compass. We are committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, disclose, and
            safeguard your information when you use our application. Please read
            this privacy policy carefully. If you do not agree with the terms of
            this privacy policy, please do not access the application.
          </p>

          <h3 className="text-lg font-bold mb-2">2. Collection of Your Information</h3>
          <p className="mb-4 text-gray-700">
            We may collect information about you in a variety of ways. The
            information we may collect on the Application includes:
            <br />
            <strong>Personal Data:</strong> Personally identifiable information,
            such as your name, email address, and demographic information, that
            you voluntarily give to us when you register with the Application.
            <br />
            <strong>Derivative Data:</strong> Information our servers automatically
            collect when you access the Application, such as your IP address,
            your browser type, your operating system, your access times, and the
            pages you have viewed directly before and after accessing the
            Application.
          </p>

          <h3 className="text-lg font-bold mb-2">3. Use of Your Information</h3>
          <p className="mb-4 text-gray-700">
            Having accurate information about you permits us to provide you with a
            smooth, efficient, and customized experience. Specifically, we may use
            information collected about you via the Application to:
            <br />
            - Create and manage your account.
            <br />
            - Email you regarding your account or order.
            <br />
            - Fulfill and manage purchases, orders, payments, and other
            transactions related to the Application.
            <br />
            - Increase the efficiency and operation of the Application.
          </p>

          <h3 className="text-lg font-bold mb-2">4. Contact Us</h3>
          <p className="text-gray-700">
            If you have questions or comments about this Privacy Policy, please
            contact us at: privacy@nichecompass.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyModal;
