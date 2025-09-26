import { SECTIONS } from '@/constants';
import { useEffect, useMemo, useRef, useState } from 'react';

export const useSectionScroll = (scrollAllowed: boolean) => {
  const [sectionId, setSectionId] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const sectionCount = SECTIONS.length;

  const scrollAllowedRef = useRef(scrollAllowed);
  useEffect(() => {
    scrollAllowedRef.current = scrollAllowed;
  }, [scrollAllowed]);

  const currentSection = useMemo(() => SECTIONS[sectionId], [sectionId]);

  const startTransition = (callback: () => void) => {
    if (isTransitioning) {
      return;
    }

    setIsTransitioning(true);
    callback();

    timeoutRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 100);
  };

  const scrollToNext = () => {
    if (!scrollAllowedRef.current) {
      return;
    }
    startTransition(() => setSectionId((prev) => (prev + 1) % sectionCount));
  };

  const scrollToPrev = () => {
    if (!scrollAllowedRef.current) {
      return;
    }
    startTransition(() =>
      setSectionId((prev) => (prev - 1 + sectionCount) % sectionCount)
    );
  };

  const scrollToSection = (index: number) => {
    startTransition(() =>
      setSectionId(((index % sectionCount) + sectionCount) % sectionCount)
    );
  };

  useEffect(() => {
    const handleScroll = (e: WheelEvent) => {
      if (isTransitioning) {
        return;
      }

      if (e.deltaY > 0) {
        scrollToNext();
      } else if (e.deltaY < 0) {
        scrollToPrev();
      }
    };

    window.addEventListener('wheel', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    isTransitioning,
    sectionId,
    currentSection,
    sectionCount,
    scrollToNext,
    scrollToPrev,
    scrollToSection,
  };
};
