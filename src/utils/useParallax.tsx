import {
  PARALLAX_INITIAL_STATE,
  PARALLAX_MAX_OFFSET,
  PARALLAX_MAX_ROTATION,
} from '@/constants';
import { useEffect, useState } from 'react';

export const useParallax = () => {
  const [state, setState] = useState(PARALLAX_INITIAL_STATE);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * PARALLAX_MAX_OFFSET;
      const y = (e.clientY / innerHeight - 0.5) * PARALLAX_MAX_OFFSET;
      const rotX = (e.clientY / innerHeight - 0.5) * -PARALLAX_MAX_ROTATION;
      const rotY = (e.clientX / innerWidth - 0.5) * PARALLAX_MAX_ROTATION;

      setState({ x, y, rotX, rotY });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return { ...state };
};
