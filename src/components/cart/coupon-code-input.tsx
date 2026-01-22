'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function CouponCodeInput() {
    const { toast } = useToast();
    const [couponCode, setCouponCode] = React.useState('');

    const handleApplyCoupon = () => {
        if(couponCode.trim() !== '') {
            toast({
                title: 'Coupon Applied!',
                description: `Coupon "${couponCode}" has been applied.`,
            });
        } else {
             toast({
                variant: 'destructive',
                title: 'Invalid Coupon',
                description: 'Please enter a valid coupon code.',
            });
        }
    };

    return (
        <div className="flex w-full items-center space-x-2">
            <Input 
                type="text" 
                placeholder="Coupon Code" 
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
            />
            <Button type="submit" onClick={handleApplyCoupon}>
                Apply
            </Button>
        </div>
    );
}
