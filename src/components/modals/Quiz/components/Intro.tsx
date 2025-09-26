import { motion } from 'motion/react';

type Props = {
  onStart: () => void;
  onClose: () => void;
};

export const Intro: React.FC<Props> = ({ onStart, onClose }) => {
  return (
    <motion.div
      className="flex flex-col items-center text-center text-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="mb-6 text-2xl font-bold text-white">
        Still unsure if this apartment fits your vibe?
        <br /> <span className="text-3xl text-yellow-300">Take the quiz!</span>
      </h3>

      <p className="mb-4 max-w-lg text-lg text-white">
        Spill the truth about your lifestyle and preferences. In a few clicks
        you`ll know if this place screams{' '}
        <span className="text-xl font-bold">you</span> or not.
      </p>

      <p className="mb-10 text-sm text-gray-300">
        Spoiler: it`s not just about the color of the walls.
      </p>

      <motion.button
        className="mb-6 h-12 w-58 bg-[url('@/assets/graphics/btn_primary.svg')] px-4 py-2 font-bold text-yellow-300 uppercase transition-transform duration-300 hover:scale-110"
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
      >
        Begin Quiz
      </motion.button>

      <motion.button
        className="text-sm text-gray-300 underline"
        whileTap={{ scale: 0.95 }}
        onClick={onClose}
      >
        Keep Exploring
      </motion.button>
    </motion.div>
  );
};
