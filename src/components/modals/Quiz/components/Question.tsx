import { motion } from 'motion/react';

import type { QuizOption, QuizQuestion } from '@/types/types';

type Props = {
  questionInfo: QuizQuestion;
  questionNumber: number;
  onSelectAnswer: (option: QuizOption) => void;
};

export const Question: React.FC<Props> = ({
  questionInfo,
  questionNumber,
  onSelectAnswer,
}) => {
  return (
    <>
      <motion.div
        className="mb-2 text-sm text-gray-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
      >
        Question {questionNumber}
      </motion.div>

      <motion.h3
        className="mb-8 text-center text-2xl font-bold text-white"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
      >
        {questionInfo.question}
      </motion.h3>

      <div className="flex w-full justify-center-safe gap-6">
        {questionInfo.options.map((option) => (
          <motion.button
            key={option.text}
            className="h-24 max-w-xs flex-1 rounded-xs border border-yellow-300 bg-black px-4 py-2 font-bold text-yellow-100 uppercase transition-transform duration-300 hover:scale-110 hover:text-yellow-300"
            onClick={() => onSelectAnswer(option)}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            {option.text}
          </motion.button>
        ))}
      </div>
    </>
  );
};
