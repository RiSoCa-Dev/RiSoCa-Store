'use client';

import * as React from 'react';
import QRCode from "react-qr-code";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface ViewQrCodeDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  orderId?: string;
  qrCodeValue?: string;
}

export function ViewQrCodeDialog({ isOpen, onOpenChange, orderId, qrCodeValue }: ViewQrCodeDialogProps) {
  
  const handleClose = () => {
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Order QR Code</DialogTitle>
        </DialogHeader>
        
        {qrCodeValue ? (
          <div className="flex flex-col items-center justify-center p-8 gap-6">
            <div className="bg-white p-4 rounded-lg">
                <QRCode value={qrCodeValue} size={256} />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Present this QR code at the store for order #{orderId?.split('_')[1]}.
              <br />
              Payment can be made with <span className="font-bold">Cash or GCash</span>.
            </p>
          </div>
        ) : (
          <p className="py-8 text-center text-muted-foreground">
            No QR Code available for this order.
          </p>
        )}

        <DialogFooter>
            <Button onClick={handleClose} className="w-full">Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
