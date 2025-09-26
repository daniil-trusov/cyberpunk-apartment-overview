import {
  PARALLAX_BACKGROUND_OFFSET,
  PARALLAX_BACKGROUND_SCALE,
  PARALLAX_INITIAL_STATE,
} from '@/constants';
import { useParallax } from '@/utils';
import { motion } from 'motion/react';

type Props = {
  background: string;
  children: React.ReactNode;
  active?: boolean;
};

export const ParallaxBackground: React.FC<Props> = ({
  background,
  children,
  active = true,
}) => {
  const state = active ? useParallax() : PARALLAX_INITIAL_STATE;

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <motion.div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: `url(${background})`,
          transformStyle: 'preserve-3d',
          transformOrigin: 'center center',
          width: `${PARALLAX_BACKGROUND_SCALE}%`,
          height: `${PARALLAX_BACKGROUND_SCALE}%`,
          top: `-${PARALLAX_BACKGROUND_OFFSET}%`,
          left: `-${PARALLAX_BACKGROUND_OFFSET}%`,
        }}
        animate={{
          x: state.x,
          y: state.y,
          rotateX: state.rotX,
          rotateY: state.rotY,
        }}
        transition={{ type: 'tween', duration: 0.5, ease: 'easeOut' }}
      />

      <div className="relative z-10 flex h-full">{children}</div>
    </div>
  );
};
