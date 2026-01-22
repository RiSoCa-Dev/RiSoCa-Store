'use client';
import { useState, useEffect } from 'react';

export default function TermsPage() {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    // This will only run on the client, after initial hydration
    setLastUpdated(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      <div className="prose prose-lg max-w-none">
        <p className="text-muted-foreground">Last updated: {lastUpdated || '...'}</p>
        
        <h2 className="text-2xl font-semibold mt-8">1. Introduction</h2>
        <p>
          Welcome to RiSoCa Store! Your access to and use of our service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
        </p>
        <p>
          By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.
        </p>

        <h2 className="text-2xl font-semibold mt-8">2. General Terms of Use</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>You agree to use our services only for lawful purposes and in good faith.</li>
          <li>You are responsible for ensuring that any information you provide is accurate.</li>
          <li>The materials on this website, including the logo, design, and product images, are owned or licensed by RiSoCa Store. You may not reproduce, reverse engineer, or otherwise misuse any part of the service or its materials without our prior written permission.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">3. Ordering and Payment Process</h2>
        <p>
          RiSoCa Store operates on an "order online, pay in-store" model. Here’s how it works:
        </p>
        <ol className="list-decimal pl-6 space-y-2">
          <li><strong>Placing an Order:</strong> You can browse products and add them to your cart. To finalize your order, proceed to checkout where a unique QR code for your order will be generated.</li>
          <li><strong>QR Code Generation:</strong> Your order is confirmed once a QR code is generated. This QR code represents your pending order and must be presented at our physical store for fulfillment.</li>
          <li><strong>Order Expiration:</strong> Please note that your order and its corresponding QR code will expire one (1) hour after it is generated. After this period, the order will be automatically cancelled, and the items will be returned to our inventory.</li>
          <li><strong>In-Store Fulfillment:</strong> To complete your purchase, visit our physical store, present your QR code to the cashier, and pay for your items. We accept Cash and GCash as payment methods.</li>
          <li><strong>Order Status:</strong> Once payment is complete, your order status will be updated to "Paid". If an order is not fulfilled within the one-hour window, its status will be changed to "Expired" or "Cancelled".</li>
        </ol>
        
        <h2 className="text-2xl font-semibold mt-8">4. Links to Other Websites</h2>
        <p>
          Our Service may contain links to third-party websites or services that are not owned or controlled by RiSoCa Store. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.
        </p>

        <h2 className="text-2xl font-semibold mt-8">5. Termination</h2>
        <p>
          We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
        </p>

        <h2 className="text-2xl font-semibold mt-8">6. Changes to Terms</h2>
        <p>
          We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is substantial, we will provide notice on our website. What constitutes a substantial change will be determined at our sole discretion.
        </p>

        <h2 className="text-2xl font-semibold mt-8">7. Contact Us</h2>
        <p>
          If you have any questions about these Terms, please contact us.
        </p>
      </div>
    </div>
  );
}
