'use client';

import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface PageBannerProps {
  imageUrl: string;
  imageHint: string;
  title: string;
  description: string;
  className?: string;
}

export function PageBanner({ imageUrl, imageHint, title, description, className }: PageBannerProps) {
  return (
    <div className={cn("relative w-full h-full rounded-lg overflow-hidden", className)}>
      <Image
        src={imageUrl}
        alt={title}
        fill
        className="object-cover"
        data-ai-hint={imageHint}
      />
    </div>
  );
}
