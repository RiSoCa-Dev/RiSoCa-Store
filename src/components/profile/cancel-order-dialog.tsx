'use client';

import * as React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CancelOrderDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: () => void;
}

export function CancelOrderDialog({ isOpen, onOpenChange, onConfirm }: CancelOrderDialogProps) {
  const [inputValue, setInputValue] = React.useState('');
  const isConfirmationDisabled = inputValue.toLowerCase() !== 'cancel';

  React.useEffect(() => {
    if (isOpen) {
      setInputValue('');
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (!isConfirmationDisabled) {
      onConfirm();
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to cancel?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. To confirm, please type <strong>cancel</strong> in the box below.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-2 py-4">
            <Label htmlFor="cancel-confirm-input" className="sr-only">
                Type CANCEL to confirm
            </Label>
            <Input 
                id="cancel-confirm-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder='Type "cancel"'
                autoComplete="off"
            />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Close</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={isConfirmationDisabled}
          >
            Confirm Cancellation
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
