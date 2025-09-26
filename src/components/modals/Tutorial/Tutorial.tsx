import { TUTORIAL_ITEMS } from '@/constants';
import { motion } from 'motion/react';
import { DarkOverlay } from '../../shared';
import { TutorialItem } from './components';

type Props = {
  closeTutorial: () => void;
};

export const Tutorial: React.FC<Props> = ({ closeTutorial }) => {
  return (
    <DarkOverlay className="px-4">
      <motion.div
        className="relative z-10 flex w-[80%] max-w-4xl flex-col items-center justify-center rounded-xs bg-neutral-900/80 p-8 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        <div className="grid w-full grid-cols-3 gap-8">
          {TUTORIAL_ITEMS.map(({ icon: Icon, text }, index) => (
            <TutorialItem index={index} Icon={Icon} text={text} />
          ))}
        </div>

        <motion.button
          className="mt-10 h-12 w-58 bg-[url('@/assets/graphics/btn_primary.svg')] px-6 py-3 text-lg font-bold text-white uppercase transition-transform duration-300 hover:scale-105"
          onClick={closeTutorial}
          whileTap={{ scale: 0.95 }}
        >
          Begin Journey
        </motion.button>
      </motion.div>
    </DarkOverlay>
  );
};
