import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

export function useHLSVideo(videoUrl: string) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(videoUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoaded(true);
        video.play().catch((err) => {
          console.warn('Autoplay prevented or interrupted:', err);
        });
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.warn('HLS network error, attempting recovery...');
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.warn('HLS media error, attempting recovery...');
              hls?.recoverMediaError();
              break;
            default:
              console.warn('Fatal HLS error, falling back to dark background.');
              setHasError(true);
              hls?.destroy();
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native Apple HLS support (Safari)
      video.src = videoUrl;
      video.addEventListener('loadedmetadata', () => {
        setIsLoaded(true);
        video.play().catch(() => {});
      });
      video.addEventListener('error', () => {
        setHasError(true);
      });
    } else {
      setHasError(true);
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [videoUrl]);

  return { videoRef, isLoaded, hasError };
}
