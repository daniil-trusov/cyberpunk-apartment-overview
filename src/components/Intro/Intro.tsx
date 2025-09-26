import { ButtonStyled } from '@/components/shared';
import { motion } from 'motion/react';

type Props = {
  onStart: () => void;
};

export const Intro: React.FC<Props> = ({ onStart }) => {
  return (
    <motion.div
      className="flex h-screen w-screen flex-col items-center justify-center bg-neutral-900 px-6 text-center text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="mb-8 text-4xl font-bold text-yellow-300 uppercase">
        Welcome!
      </h1>

      <p className="mb-12 max-w-xl text-xl text-white">
        Forget ordinary tours. Welcome to the{' '}
        <span className="font-bld text-yellow-300">Neo-Flat View</span> — a
        full-sensory preview of your next living module. Scan the rooms, decode
        the assets, and visualize your upgraded life.
      </p>

      <p className="mb-12 max-w-xl text-xl text-white">
        Still not convinced? Initiate the quiz — the algorithm will calculate if
        this apartment truly syncs with your taste and lifestyle.
      </p>

      <ButtonStyled
        variant="regular"
        textColor="yellow"
        className="px-8 py-3 text-xl"
        onClick={onStart}
      >
        Begin
      </ButtonStyled>

      <p className="absolute bottom-8 text-xs text-gray-400">
        Neo-Flat Company™ accepts zero liability for emotional breakdowns,
        existential crises, or sudden urges to redecorate triggered during this
        simulation.
      </p>
    </motion.div>
  );
};
