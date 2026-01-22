'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface QrScannerProps {
  onScanSuccess: () => void;
}

export function QrScanner({ onScanSuccess }: QrScannerProps) {
  const scannerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!scannerRef.current) return;

    const scanner = new Html5QrcodeScanner(
      scannerRef.current.id,
      { 
        qrbox: {
            width: 250,
            height: 250,
        },
        fps: 10,
        supportedFormats: [Html5QrcodeSupportedFormats.QR_CODE],
      },
      false
    );

    const handleSuccess = (decodedText: string) => {
      console.log(`Scan result: ${decodedText}`);
      toast({
        title: 'Scan Successful',
        description: 'Order found.',
      });
      
      // Assuming the QR code is a URL to the order details page
      if (decodedText.includes('/order/')) {
        const orderId = decodedText.substring(decodedText.lastIndexOf('/') + 1);
        // Here you would typically fetch the order and maybe show details
        // For now, we'll just show a toast and close the dialog
         toast({
            title: `Order Scanned: #${orderId.split('_')[1]}`,
            description: "Ready to process payment.",
        });
      }
      
      scanner.clear();
      onScanSuccess();
    };

    const handleError = (error: any) => {
      // console.warn(`Scan error: ${error}`);
    };

    scanner.render(handleSuccess, handleError);

    return () => {
      if (scanner) {
        scanner.clear().catch(error => {
          console.error('Failed to clear scanner', error);
        });
      }
    };
  }, [onScanSuccess, toast, router]);

  return <div id="html5-qrcode-scanner" ref={scannerRef}></div>;
}
