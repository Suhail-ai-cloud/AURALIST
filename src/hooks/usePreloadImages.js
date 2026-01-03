import { useEffect, useState } from "react";

export default function usePreloadImages(imageUrls = []) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!imageUrls.length) {
      setLoaded(true);
      return;
    }

    let loadedCount = 0;
    const total = imageUrls.length;

    imageUrls.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = img.onerror = () => {
        loadedCount++;
        if (loadedCount === total) {
          setLoaded(true);
        }
      };
    });
  }, [imageUrls]);

  return loaded;
}
