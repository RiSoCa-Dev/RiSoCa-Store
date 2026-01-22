'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  maxStock: number;
}

export function QuantitySelector({
  quantity,
  onQuantityChange,
  maxStock,
}: QuantitySelectorProps) {
  const increment = () => {
    if (quantity < maxStock) {
      onQuantityChange(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value)) {
      value = 1;
    }
    if (value > maxStock) {
      value = maxStock;
    }
    if (value < 1) {
      value = 1;
    }
    onQuantityChange(value);
  };

  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={decrement}
        disabled={quantity <= 1}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <Input
        type="number"
        className="w-16 h-8 text-center"
        value={quantity}
        onChange={handleInputChange}
        min="1"
        max={maxStock}
      />
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={increment}
        disabled={quantity >= maxStock}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
