import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF2F4] via-[#E5EAEB] to-[#D6E0DF] text-[#354F4B] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-serif text-lg font-medium tracking-tight text-[#11181C]">
          {fallbackTitle || 'Vespera House'}
        </span>
        <span className="text-xs text-[#526066] mt-1 max-w-[220px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
