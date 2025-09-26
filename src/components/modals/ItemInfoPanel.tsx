import { motion } from 'motion/react';

import type { ItemInfo } from '@/types';

import { DarkOverlay } from '@/components/shared';

type Props = {
  item: ItemInfo;
  onClose: () => void;
};

export const ItemInfoPanel: React.FC<Props> = ({ item, onClose }) => {
  return (
    <DarkOverlay className="px-4" onClose={onClose}>
      <motion.div
        className="absolute z-51 flex w-[80%] max-w-128 flex-col items-center justify-center rounded-xs border border-yellow-300 bg-neutral-900/80 px-8 py-10 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        <div className="flex flex-col justify-center gap-8">
          <p className="text-2xl font-bold text-yellow-300 uppercase">
            {item.title}
          </p>

          <p className="text-lg text-white">{item.description}</p>
        </div>
      </motion.div>
    </DarkOverlay>
  );
};
