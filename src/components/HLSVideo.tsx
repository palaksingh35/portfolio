import React from 'react';
import { useHLSVideo } from '../hooks/useHLSVideo';

interface HLSVideoProps {
  src: string;
  className?: string;
}

export const HLSVideo: React.FC<HLSVideoProps> = ({ src, className = '' }) => {
  const { videoRef, isLoaded, hasError } = useHLSVideo(src);

  if (hasError) {
    // Fall back to clean dark gradient
    return (
      <div className={`absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#141414] to-[#0a0a0a] ${className}`} />
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className={`h-full w-full object-cover transition-opacity duration-1000 ${
          isLoaded ? 'opacity-35' : 'opacity-0'
        }`}
      />
      {/* Dark overlay with bottom fade into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/80 to-[#0a0a0a]" />
    </div>
  );
};
