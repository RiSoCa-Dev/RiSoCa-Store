'use client';
import { useState, useEffect } from 'react';

export default function PrivacyPage() {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    // This will only run on the client, after initial hydration
    setLastUpdated(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <div className="prose prose-lg max-w-none">
        <p className="text-muted-foreground">Last updated: {lastUpdated || '...'}</p>
        
        <h2 className="text-2xl font-semibold mt-8">1. Introduction</h2>
        <p>
          RiSoCa Store ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our web application. By using the service, you agree to the collection and use of information in accordance with this policy.
        </p>

        <h2 className="text-2xl font-semibold mt-8">2. Information We Collect</h2>
        <p>
          Since our application currently operates with guest users and local storage, we collect a very limited amount of information. The information we handle includes:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Order Information:</strong> When you place an order, we store your selected items, quantities, variants, and the total amount. This information is linked to a locally generated order ID and is stored in your browser's local storage.</li>
          <li><strong>Cart Information:</strong> Items you add to your cart are stored temporarily in your browser's local storage to maintain your session.</li>
          <li><strong>Profile Information:</strong> Any personal details you choose to save in the profile section, such as your name, are stored in your browser's local storage. We do not transmit this data to a server.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">3. How We Use Your Information</h2>
        <p>
          The information we collect is used solely for the purpose of providing and improving the service. Specifically, we use it to:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Manage your shopping cart and process your orders.</li>
          <li>Generate a QR code for in-store order fulfillment.</li>
          <li>Maintain a history of your orders for your convenience.</li>
          <li>Personalize your experience by remembering your profile details.</li>
        </ul>
        <p>
          All data is stored on your local device and is not sent to a remote server. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.
        </p>

        <h2 className="text-2xl font-semibold mt-8">4. Data Storage and Security</h2>
        <p>
          Your cart, order history, and profile data are stored in your browser's <strong>local storage</strong>. This means the data resides on your device and is not stored on our servers. While this enhances privacy, the security of this data also depends on the security of your own device and browser.
        </p>

        <h2 className="text-2xl font-semibold mt-8">5. QR Code Generation</h2>
        <p>
          When you place an order, we generate a QR code that contains a unique URL pointing to your order details. This URL is used by our in-store staff to retrieve and process your order. The QR code itself does not contain personal information.
        </p>

        <h2 className="text-2xl font-semibold mt-8">6. Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
        </p>

        <h2 className="text-2xl font-semibold mt-8">7. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us.
        </p>
      </div>
    </div>
  );
}
