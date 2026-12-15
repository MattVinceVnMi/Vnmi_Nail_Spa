'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export function LazyImage({ className, ...props }) {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.01 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={containerRef} className="absolute inset-0 block">
      {visible && <Image {...props} className={className} loading="lazy" />}
    </span>
  );
}
