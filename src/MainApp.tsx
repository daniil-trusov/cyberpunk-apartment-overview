import './App.css';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import type { ItemInfo } from './types';
import { useSectionScroll } from './utils';

import { Layout } from '@/components/Layout';
import { Section } from '@/components/Section';
import { Tutorial } from '@/components/modals/Tutorial';
import { ItemInfoPanel, Menu, Quiz } from './components/modals';

export const MainApp = () => {
  const [showTutorial, setShowTutorial] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentItem, setCurrentItem] = useState<ItemInfo | null>(null);

  const scrollAllowed = !showTutorial && !showMenu && !showQuiz && !currentItem;

  const {
    isTransitioning,
    sectionId,
    currentSection,
    sectionCount,
    scrollToNext,
    scrollToPrev,
    scrollToSection,
  } = useSectionScroll(scrollAllowed);

  const isLastSection = sectionId === sectionCount - 1;

  return (
    <>
      {sectionId === 0 && showTutorial && (
        <Tutorial closeTutorial={() => setShowTutorial(false)} />
      )}

      {showMenu && (
        <Menu
          currentSectionId={sectionId}
          scrollToSection={scrollToSection}
          closeMenu={() => setShowMenu(false)}
        />
      )}

      {currentItem && (
        <ItemInfoPanel
          item={currentItem}
          onClose={() => setCurrentItem(null)}
        />
      )}

      {showQuiz && <Quiz closeQuiz={() => setShowQuiz(false)} />}

      <Layout
        isTransitioning={isTransitioning}
        scrollToNext={scrollToNext}
        scrollToPrev={scrollToPrev}
        onOpenMenu={() => setShowMenu(true)}
      >
        <div className="relative z-0 h-screen w-full overflow-hidden bg-black">
          <AnimatePresence mode="wait">
            <motion.div
              key={sectionId}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1, ease: 'easeInOut' }}
            >
              <Section
                sectionInfo={currentSection}
                parallaxActive={!showTutorial}
                onSelectItem={setCurrentItem}
                onStartQuiz={
                  isLastSection ? () => setShowQuiz(true) : undefined
                }
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </Layout>
    </>
  );
};
