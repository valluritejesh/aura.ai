import React, { useState } from 'react';
import { getValidImageUrl } from '../../config/imageConfig';

interface ProductImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  category?: string;
  aspectRatio?: 'square' | 'portrait' | 'auto';
  className?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  category,
  aspectRatio = 'portrait',
  className = '',
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const initialSrc = getValidImageUrl(src, category);
  const [imgSrc, setImgSrc] = useState(initialSrc);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(getValidImageUrl('', category));
    }
  };

  const handleLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div className={`relative overflow-hidden bg-slate-900/60 ${className}`}>
      {/* Skeleton Shimmer Loading Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 animate-pulse" />
      )}

      {/* Main Image */}
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        onError={handleError}
        onLoad={handleLoad}
        className={`w-full h-full object-cover transition-all duration-500 ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
        {...props}
      />
    </div>
  );
};
