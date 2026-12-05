import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export default function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const boxSize = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  const titleSize =
    size === 'sm' ? 'text-sm' : 'text-sm sm:text-[15px]';

  return (
    <Link href="/" className="inline-flex items-center gap-3 group">
      <div
        className={`relative ${boxSize} flex-shrink-0 transition-transform duration-200 group-hover:scale-105`}
      >
        <Image
          src="/media/brand/logo-mark.svg"
          alt="Shree Krishna Construction Logo"
          fill
          sizes="40px"
          className="object-contain drop-shadow-xs"
          priority
        />
      </div>
      <div className="flex flex-col">
        <span
          className={`${titleSize} font-semibold tracking-tight text-charcoal leading-tight group-hover:text-forest-900 transition-colors`}
        >
          Shree Krishna Construction
        </span>
        <span className="text-[11px] text-charcoal-subtle tracking-wide">
          Ujjain, Madhya Pradesh
        </span>
      </div>
    </Link>
  );
}
