import { motion } from 'motion/react';

type Props = {
  resultText: string;
  closeQuiz: () => void;
};

export const Results: React.FC<Props> = ({ resultText, closeQuiz }) => {
  return (
    <motion.div
      className="text-center text-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      <p className="mb-10 text-2xl font-bold text-white uppercase">
        Result:{' '}
        <span className="text-3xl text-yellow-300">This is YOUR spot!</span>
      </p>

      <p className="mb-6 text-lg">{resultText}</p>
      <motion.button
        className="mt-4 h-12 w-58 bg-[url('@/assets/graphics/btn_primary.svg')] px-4 py-2 font-bold text-white uppercase transition-transform duration-300 hover:scale-105"
        whileTap={{ scale: 0.95 }}
        onClick={closeQuiz}
      >
        Buy It Now
      </motion.button>
    </motion.div>
  );
};
