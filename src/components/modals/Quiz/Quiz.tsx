import { motion } from 'motion/react';
import { useState } from 'react';

import { QUIZ } from '@/constants';
import type { QuizChar, QuizOption } from '@/types';

import { DarkOverlay } from '@/components/shared';
import { Intro, Question, Results } from './components';

type Props = {
  closeQuiz: () => void;
};

export const Quiz: React.FC<Props> = ({ closeQuiz }) => {
  const [started, setStarted] = useState(false);
  const [currentQuestionId, setCurrentQuestionId] = useState(0);
  const [scores, setScores] = useState<Record<QuizChar, number>>({
    practicality: 0,
    style: 0,
    solo: 0,
  });

  const question = QUIZ.questions[currentQuestionId];

  const handleAnswer = (option: QuizOption) => {
    setScores((prev) => ({
      ...prev,
      [option.score]: (prev[option.score] || 0) + 1,
    }));

    if (currentQuestionId < QUIZ.questions.length - 1) {
      setCurrentQuestionId((prev) => prev + 1);
    } else {
      setCurrentQuestionId(currentQuestionId + 1);
    }
  };

  const getResult = () => {
    const maxScore = (Object.entries(scores) as [QuizChar, number][]).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0];

    return maxScore ? QUIZ.results[maxScore] : '';
  };

  return (
    <DarkOverlay className="px-4" onClose={closeQuiz}>
      <motion.div
        className="relative z-10 flex w-[90%] max-w-2xl flex-col items-center justify-center rounded-xs border-yellow-300 bg-neutral-900/90 px-8 py-10 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        {!started ? (
          <Intro onStart={() => setStarted(true)} onClose={closeQuiz} />
        ) : currentQuestionId < QUIZ.questions.length ? (
          <Question
            questionInfo={question}
            questionNumber={currentQuestionId + 1}
            onSelectAnswer={handleAnswer}
          />
        ) : (
          <Results resultText={getResult()} closeQuiz={closeQuiz} />
        )}
      </motion.div>
    </DarkOverlay>
  );
};
